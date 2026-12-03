#!/usr/bin/env node
/* ============================================
 * 本地 AI 静态服务器
 * --------------------------------------------
 * 作用：把仓库当成静态站跑起来（http://127.0.0.1:8080/app.html），
 *       同时实现前端一直在请求的 POST /api/ai，把它转发到本机模型，
 *       于写作批改 / 口语对话 / TOLC 讲解这些需要 API 的功能在离线也能用。
 *
 * 用法：
 *   node tools/local-ai-server.mjs                    # 默认后端 = DSH 自带的 magpie 网关
 *   LEARNIT_AI_BACKEND=ollama node tools/local-ai-server.mjs    # 换成完全本地的 Ollama
 *   LEARNIT_AI_BACKEND=deepseek DEEPSEEK_API_KEY=sk-xxx node tools/local-ai-server.mjs
 *
 * 注意：必须通过这个 http 服务打开页面，不能双击 app.html 用 file:// 打开。
 * 浏览器禁止 file:// 页面访问 127.0.0.1，也禁止 https 页面访问本机端口。
 * ============================================ */

import http from "node:http";
import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.HOST || "127.0.0.1";

const BACKEND = (process.env.LEARNIT_AI_BACKEND || "magpie").toLowerCase();
const OLLAMA_URL = process.env.OLLAMA_URL || "http://127.0.0.1:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen3.5:4b";
const OLLAMA_TIMEOUT = Number(process.env.OLLAMA_TIMEOUT || 300000);
const MAGPIE_URL = process.env.MAGPIE_URL || "http://127.0.0.1:3425/v1";
// 实测这批最稳：deepseek-v4.1-flash 1.2s 出结果、不吐 reasoning_content
const MAGPIE_MODEL = process.env.MAGPIE_MODEL || "workbuddy/deepseek-v4.1-flash";
const DEEPSEEK_URL = process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/v1/chat/completions";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8"
};

// magpie 的 key 放在 ~/.dsh/.env 里，键名 MAGPIE_GATEWAY_KEY
function magpieKey() {
  if (process.env.MAGPIE_GATEWAY_KEY) return process.env.MAGPIE_GATEWAY_KEY;
  try {
    const envFile = path.join(os.homedir(), ".dsh", ".env");
    const line = fs.readFileSync(envFile, "utf8")
      .split(/\r?\n/)
      .find(l => l.trim().startsWith("MAGPIE_GATEWAY_KEY="));
    if (line) return line.slice(line.indexOf("=") + 1).trim();
  } catch (e) { /* 没有就退化成空 key */ }
  return "magpie";
}

// 前端发来的 OpenAI 格式 payload -> 各家后端 -> 统一回 OpenAI 格式
async function callModel(payload) {
  const messages = Array.isArray(payload.messages) ? payload.messages : [];
  const temperature = typeof payload.temperature === "number" ? payload.temperature : 0.7;
  // 前端写的 max_tokens 是按 DeepSeek 的尺度定的，本地 4B 模型照单全收就太慢，压一压
  const maxTokens = Math.min(Number(payload.max_tokens) || 1200, 2000);

  if (BACKEND === "ollama") {
    // 必须用原生 /api/chat + think:false：
    // qwen3.x 走 OpenAI 兼容端点时思维链会独占 content，调用方拿到空字符串。
    const res = await fetchWithTimeout(OLLAMA_URL + "/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.OLLAMA_MODEL || OLLAMA_MODEL,
        messages,
        stream: false,
        think: false,
        options: { temperature, num_predict: maxTokens }
      })
    }, OLLAMA_TIMEOUT);
    if (!res.ok) throw new Error("Ollama " + res.status + ": " + (await res.text()).slice(0, 300));
    const data = await res.json();
    const content = data.message && data.message.content;
    if (!content) throw new Error("Ollama 返回了空内容（模型可能把 token 全用在思维链上了）");
    return { choices: [{ message: { role: "assistant", content } }], model: data.model || OLLAMA_MODEL };
  }

  if (BACKEND === "magpie") {
    // magpie 是 DSH 自己的网关，没开 CORS，只能由这个服务端转发
    const res = await fetchWithTimeout(MAGPIE_URL + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + magpieKey() },
      body: JSON.stringify({
        model: process.env.MAGPIE_MODEL || MAGPIE_MODEL,
        messages,
        temperature,
        max_tokens: maxTokens,
        stream: false,
        reasoning_effort: "none"
      })
    }, OLLAMA_TIMEOUT);
    if (!res.ok) throw new Error("magpie " + res.status + ": " + (await res.text()).slice(0, 300));
    const data = await res.json();
    const msg = data.choices && data.choices[0] && data.choices[0].message;
    if (!msg) throw new Error("magpie 返回格式不对");
    // 个别模型（如 hy4flash）会把整段回答塞进 reasoning_content，content 是 null。
    // 前端只读 content，这种情况会把 undefined 渲染成空白，所以在网关这一层兜住。
    if (typeof msg.content !== "string" || msg.content.trim() === "") {
      if (typeof msg.reasoning_content === "string" && msg.reasoning_content.trim() !== "") {
        msg.content = msg.reasoning_content;
      } else {
        throw new Error("magpie 返回了空内容（模型=" + (data.model || "?") + "）");
      }
    }
    return data;
  }

  if (BACKEND === "deepseek") {
    const key = process.env.DEEPSEEK_API_KEY;
    if (!key) throw new Error("LEARNIT_AI_BACKEND=deepseek 但没设 DEEPSEEK_API_KEY");
    const res = await fetchWithTimeout(DEEPSEEK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
      body: JSON.stringify({
        model: process.env.DEEPSEEK_MODEL || "deepseek-chat",
        messages, temperature, max_tokens: maxTokens, stream: false
      })
    }, 120000);
    if (!res.ok) throw new Error("DeepSeek " + res.status + ": " + (await res.text()).slice(0, 300));
    return await res.json();
  }

  throw new Error("未知的 LEARNIT_AI_BACKEND: " + BACKEND);
}

async function fetchWithTimeout(url, options, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

function readBody(req, limit = 200000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", c => {
      size += c.length;
      if (size > limit) { reject(new Error("请求体太大")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
    req.on("error", reject);
  });
}

async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === "/" ) rel = "/index.html";
  // 目录请求补 index.html
  if (rel.endsWith("/")) rel += "index.html";
  const filePath = path.join(ROOT, rel);
  // 防目录穿越：解析后必须还在仓库里
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403).end("Forbidden");
    return;
  }
  try {
    const stat = await fsp.stat(filePath);
    if (stat.isDirectory()) return serveStatic(req, res, pathname.replace(/\/?$/, "/") + "index.html");
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      // 别让浏览器缓存住旧文件，改完代码刷新就能看到
      "Cache-Control": "no-cache"
    });
    fs.createReadStream(filePath).pipe(res);
  } catch (e) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 " + rel);
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  const pathname = url.pathname;

  if (pathname === "/api/ai") {
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Headers": "Content-Type, x-proxy-token",
        "Access-Control-Allow-Methods": "POST, OPTIONS"
      }).end();
      return;
    }
    if (req.method !== "POST") {
      res.writeHead(405, { "Content-Type": "application/json" }).end('{"error":"只接受 POST"}');
      return;
    }
    const started = Date.now();
    try {
      const body = JSON.parse(await readBody(req));
      if (!Array.isArray(body.messages) || body.messages.length === 0) {
        res.writeHead(400, { "Content-Type": "application/json" }).end('{"error":"缺少 messages"}');
        return;
      }
      const result = await callModel(body);
      const content = result.choices[0].message.content;
      console.log("[" + new Date().toLocaleTimeString() + "] /api/ai " + BACKEND +
        " " + (Date.now() - started) + "ms " + content.length + " 字符");
      res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(result));
    } catch (err) {
      console.error("[/api/ai] 失败:", err.message, err.stack);
      res.writeHead(502, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ error: String(err.message || err) }));
    }
    return;
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end("Method Not Allowed");
    return;
  }
  serveStatic(req, res, pathname);
});

function activeModel() {
  if (BACKEND === "ollama") return (process.env.OLLAMA_MODEL || OLLAMA_MODEL) + " @ " + OLLAMA_URL;
  if (BACKEND === "magpie") return (process.env.MAGPIE_MODEL || MAGPIE_MODEL) + " @ " + MAGPIE_URL;
  return (process.env.DEEPSEEK_MODEL || "deepseek-chat") + " @ " + DEEPSEEK_URL;
}

function backendHint() {
  if (BACKEND === "magpie") return "提示: 需要 magpie.exe 在跑（DSH 自带，开机自启）。";
  if (BACKEND === "ollama") return "提示: 需要 Ollama 在跑（ollama serve），模型用 ollama list 查看。";
  return "提示: 需要网络 + DEEPSEEK_API_KEY。";
}

server.listen(PORT, HOST, () => {
  console.log("");
  console.log("  LearnIT 本地站已启动: http://" + HOST + ":" + PORT + "/app.html");
  console.log("  AI 后端: " + BACKEND + " (" + activeModel() + ")");
  console.log("  " + backendHint());
  console.log("");
});
