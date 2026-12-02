#!/usr/bin/env node
// 重新生成 js/data/glossary-data.js（悬浮翻译扩充词表）
//
// 干什么：
//   1. 扫 js/data/reading-data.js、js/data/listening-data.js、js/tolci/data/tolci-reading-data.js
//      三套正文语料，统计每个词形出现次数
//   2. 挑出还没被 B2 词库 / TOLC 词典覆盖的高频词（默认取前 1700 个，含虚词）
//   3. 按 50 个一批丢给 magpie 网关翻译成中文，结果缓存到 _gloss_raw.json（可断点续跑）
//   4. 清理掉括号注释、非中文残留，写成 window.GlossaryData
//
// 为什么要它：悬浮翻译原来只查 B2(508) + TOLC(332) 词库，正文覆盖率 5.6%。
//   靠改匹配算法上不去——缺的是词条本身。补完词表覆盖率 ~90%。
//
// 用法：
//   node tools/build-glossary.mjs                 # 走默认 magpie 网关
//   node tools/build-glossary.mjs --limit 900     # 只取前 900 个高频词
//   MAGPIE_URL=http://127.0.0.1:3425/v1 node tools/build-glossary.mjs
//
// 需要 magpie 在跑（DSH 自带的网关），key 默认 magpie，可用 MAGPIE_KEY 覆盖。

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const GATEWAY = (process.env.MAGPIE_URL || "http://127.0.0.1:3425/v1").replace(/\/+$/, "");
const KEY = process.env.MAGPIE_KEY || "magpie";
const MODEL = process.env.MAGPIE_MODEL || "workbuddy/deepseek-v4.1-flash";
const RAW_CACHE = path.join(ROOT, "_gloss_raw.json");
const OUT_FILE = path.join(ROOT, "js", "data", "glossary-data.js");

const argLimit = process.argv.includes("--limit")
  ? Number(process.argv[process.argv.indexOf("--limit") + 1]) || 1700
  : 1700;

// 虚词：不翻译就永远命中不了，但它们占了语料 39% 的 token，所以也一起翻
const STOPWORDS = "il lo la i gli le un uno una di a da in con su per tra fra e o ma che chi cui non si ci ne mi ti vi è sono sei siamo siete erano era essere stato stata stati state ha ho hai abbiamo avete hanno aveva avevo avere come più meno molto poco anche ancora già sempre mai qui qua là dove quando perché così questo questa questi queste quello quella quelli quelle suo sua suoi sue mio mia miei tuo tua noi voi loro lui lei del dello della dei degli delle al allo alla ai agli alle nel nello nella nei negli nelle sul sullo sulla sui sugli sulle dal dallo dalla dai dagli dalle se però quindi inoltre infatti invece mentre dopo prima durante senza sotto sopra contro attraverso oltre presso verso ai dal".split(
  " "
);

const ARTICLES =
  /^(il|lo|la|i|gli|le|un|uno|una|del|dello|della|dei|degli|delle|nel|nello|nella|nei|negli|nelle|sul|sullo|sulla|sui|sugli|sulle|al|allo|alla|ai|agli|alle|dal|dallo|dalla|dai|dagli|dalle)\s+/;

const WORD_RE = /[A-Za-zÀ-ÿ]+(?:['\u2019][A-Za-zÀ-ÿ]+)*/g;

function loadData(rel) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, rel), "utf8"), sandbox);
  return sandbox.window;
}

function normalizeKey(key) {
  let k = String(key || "").toLowerCase().trim();
  k = k.replace(/^l['\u2019]/, "");
  k = k.replace(ARTICLES, "");
  return k.trim();
}

const stripTags = (t) => t.replace(/<[^>]+>/g, " ").replace(/&[a-z]+;/g, " ");

// 递归收集所有长字符串（正文、题干、选项、解析），跳过 id/title 这类元字段
function collectText(value, depth, out) {
  if (!value || depth > 7) return;
  if (typeof value === "string") {
    if (value.length > 30) out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((v) => collectText(v, depth + 1, out));
    return;
  }
  if (typeof value === "object") {
    for (const k of Object.keys(value)) {
      if (["id", "level", "topic", "title"].includes(k)) continue;
      collectText(value[k], depth + 1, out);
    }
  }
}

function corpusTexts() {
  const out = [];
  for (const [rel, keys] of [
    ["js/data/reading-data.js", ["ReadingData"]],
    ["js/data/listening-data.js", ["ListeningData"]],
    ["js/tolci/data/tolci-reading-data.js", ["TolciReadingData"]],
  ]) {
    const w = loadData(rel);
    for (const k of keys) collectText(w[k], 0, out);
  }
  return out.map(stripTags);
}

function buildFrequency(docs) {
  const freq = new Map();
  for (const doc of docs) {
    for (const raw of doc.match(WORD_RE) || []) {
      const w = raw.toLowerCase().replace(/\u2019/g, "'");
      freq.set(w, (freq.get(w) || 0) + 1);
    }
  }
  return freq;
}

function existingKeys() {
  const w = loadData("js/data/vocabulary.js");
  const keys = new Set();
  for (const topic of Object.values(w.VocabularyData?.words || {})) {
    if (!Array.isArray(topic)) continue;
    for (const item of topic) {
      if (item?.word && item.translation) {
        keys.add(item.word.toLowerCase());
        keys.add(normalizeKey(item.word));
      }
    }
  }
  const tolci = loadData("js/tolci/data/tolci-vocab-data.js");
  for (const k of Object.keys(tolci.TolciVocabData?.dictionary || {})) {
    keys.add(k.toLowerCase());
    keys.add(normalizeKey(k));
  }
  return keys;
}

function isCovered(word, covered) {
  if (covered.has(word) || covered.has(normalizeKey(word))) return true;
  const n = normalizeKey(word);
  if (n.length >= 5 && covered.has(n.replace(/[aeiou]$/, ""))) return true;
  if (word.length >= 5 && covered.has(word.replace(/[aeiou]$/, ""))) return true;
  return false;
}

function pickCandidates(freq, limit) {
  const covered = existingKeys();
  const ranked = [...freq.entries()]
    .filter(([w, c]) => c >= 2 && w.length >= 3 && !STOPWORDS.includes(w) && !isCovered(w, covered))
    .sort((a, b) => b[1] - a[1])
    .map(([w]) => w);
  const stop = [...freq.entries()]
    .filter(([w]) => STOPWORDS.includes(w))
    .sort((a, b) => b[1] - a[1])
    .map(([w]) => w);
  return [...new Set([...ranked.slice(0, limit), ...stop])];
}

async function translate(words) {
  const body = {
    model: MODEL,
    temperature: 0.1,
    max_tokens: 2500,
    reasoning_effort: "none",
    messages: [
      {
        role: "system",
        content:
          "你是意汉词典编纂工具。输入是意大利语词形数组，输出严格 JSON 对象：键为原词形，值为最常用的中文释义（不超过 12 个汉字，只给核心义项，不要例句/词性标注/括号）。动词变位给基础义。专有名词、缩写、无法确定返回 null。只输出 JSON 本体，不要 markdown，不要解释。",
      },
      { role: "user", content: JSON.stringify(words) },
    ],
  };
  const res = await fetch(GATEWAY + "/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + KEY },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("gateway HTTP " + res.status);
  const json = await res.json();
  const content = json?.choices?.[0]?.message?.content || "";
  const a = content.indexOf("{");
  const b = content.lastIndexOf("}");
  if (a < 0 || b < 0) throw new Error("no JSON in reply");
  return JSON.parse(content.slice(a, b + 1));
}

// 括号里全是词形/格标记注释，悬浮提示放不下，直接去掉
const MANUAL_FIX = {
  composta: "组成的",
  "dall'ia": "来自人工智能",
  dna: "DNA",
  react: "React 框架",
  django: "Django 框架",
  radiografie: "X光片",
  sanguinis: "血液",
  dell: "部分冠词",
  lotta: "斗争",
  vostra: "你们的",
};

function clean(raw) {
  const out = {};
  for (let [key, value] of Object.entries(raw)) {
    if (typeof value !== "string") continue;
    key = key.toLowerCase().trim();
    value = value.trim();
    if (MANUAL_FIX[key] !== undefined) value = MANUAL_FIX[key];
    value = value
      .replace(/（[^）]*）/g, "")
      .replace(/\([^)]*\)/g, "")
      .trim()
      .replace(/[，,；;、]$/, "")
      .trim();
    if (!value) continue;
    if (value.length > 14) value = value.slice(0, 14);
    if (out[key] && out[key].length <= value.length) continue;
    out[key] = value;
  }
  return out;
}

function emit(words) {
  const keys = Object.keys(words).sort();
  const lines = keys.map((k) => {
    const key = k.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    const val = words[k].replace(/"/g, '\\"');
    return '    "' + key + '": "' + val + '"';
  });
  const body =
    "// 悬浮翻译扩充词表：按 reading / listening / TOLC reading 三套语料统计出的高频词，\n" +
    "// 逐条给中文核心义项。作为 B2 词库与 TOLC 词典的兜底——两者都不命中时才用这里，\n" +
    "// 所以同一个词在 B2 词库里有更精确的义项时不会被这里覆盖。\n" +
    "// 用法见 js/tolci/tolci-context-menu.js 的 _dictIndex()。\n" +
    "// 重新生成：node tools/build-glossary.mjs（离线批量翻译，需 magpie 网关）\n\n" +
    "window.GlossaryData = {\n  words: {\n" +
    lines.join(",\n") +
    "\n  }\n};\n";
  fs.writeFileSync(OUT_FILE, body);
  return Buffer.byteLength(body);
}

async function main() {
  console.log("[1/4] 扫描语料…");
  const freq = buildFrequency(corpusTexts());
  const totalTokens = [...freq.values()].reduce((s, c) => s + c, 0);
  console.log("      不同词形 " + freq.size + "，总 token " + totalTokens);

  console.log("[2/4] 挑选候选词…");
  const wanted = pickCandidates(freq, argLimit);
  console.log("      候选 " + wanted.length + "（含 " + STOPWORDS.length + " 个虚词）");

  console.log("[3/4] 翻译（缓存 " + path.basename(RAW_CACHE) + "，可断点续跑）…");
  let cache = {};
  if (fs.existsSync(RAW_CACHE)) cache = JSON.parse(fs.readFileSync(RAW_CACHE, "utf8"));
  const todo = wanted.filter((w) => cache[w] === undefined);
  const BATCH = 50;
  let fails = 0;
  for (let i = 0; i < todo.length; i += BATCH) {
    const chunk = todo.slice(i, i + BATCH);
    try {
      const got = await translate(chunk);
      for (const w of chunk) {
        const v = got[w];
        if (typeof v === "string" && v.trim()) cache[w] = v.trim();
        else if (v === null) cache[w] = null;
      }
      process.stdout.write("      已翻 " + Math.min(i + BATCH, todo.length) + "/" + todo.length + "\r");
    } catch (err) {
      fails++;
      if (fails > 40) {
        console.error("\n      失败太多次，先停。已翻的都在缓存里，重跑会接着来。");
        break;
      }
      await new Promise((r) => setTimeout(r, 900));
    }
    fs.writeFileSync(RAW_CACHE, JSON.stringify(cache));
    await new Promise((r) => setTimeout(r, 80));
  }
  console.log("");

  console.log("[4/4] 清理并写出 " + path.relative(ROOT, OUT_FILE) + "…");
  const words = clean(cache);
  const bytes = emit(words);
  console.log("      " + Object.keys(words).length + " 条，" + bytes + " 字节");
}

main().catch((err) => {
  console.error("失败：" + err.message);
  process.exitCode = 1;
});
