const DEEPSEEK_URL = "https://api.deepseek.com/v1/chat/completions";

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  // 只接受几个白名单字段。绝对不从请求体里取 key：
  // 否则任何人把这个函数当免费中转站，用服务端的 key 烧钱。
  const { model, messages, temperature } = body;

  const key = process.env.DEEPSEEK_API_KEY;
  if (!key) {
    res.status(503).json({ error: "No DeepSeek API key configured on the server" });
    return;
  }

  // 可选：设了共享口令就要求带上，挡住陌生站点盗用
  const gate = process.env.API_PROXY_TOKEN;
  if (gate && req.headers["x-proxy-token"] !== gate) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    res.status(400).json({ error: "messages is required" });
    return;
  }

  // 体积 / 长度上限：这条路径没有登录，必须自己兜住成本
  const totalChars = messages.reduce((n, m) => n + String(m && m.content || "").length, 0);
  if (messages.length > 40 || totalChars > 20000) {
    res.status(413).json({ error: "Request too large" });
    return;
  }

  try {
    const r = await fetch(DEEPSEEK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
      body: JSON.stringify({
        model: model || "deepseek-chat",
        messages,
        temperature: typeof temperature === "number" ? temperature : 0.7,
        max_tokens: 1500, // 固定上限，别让调用方决定花多少
        stream: false
      })
    });
    const text = await r.text();
    // 上游报错时不要把原始返回（可能含 key 提示/内部信息）透给调用方
    if (!r.ok) {
      console.error("[api/ai] upstream", r.status, text.slice(0, 500));
      res.status(502).json({ error: "Upstream request failed" });
      return;
    }
    res.status(200).setHeader("Content-Type", "application/json").send(text);
  } catch (e) {
    res.status(500).json({ error: e && e.message ? e.message : String(e) });
  }
};
