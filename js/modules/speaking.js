/* ============================================
 * B2 口语模拟（AI 对话）模块
 * ============================================ */

const SpeakingModule = {
  _topics: [
    { id: "env", title: "L'ambiente e il cambiamento climatico", desc: "环境与气候变化" },
    { id: "work", title: "Il mondo del lavoro", desc: "职场与工作" },
    { id: "tech", title: "La tecnologia e la società", desc: "科技与社会" },
    { id: "health", title: "La salute e il benessere", desc: "健康与福祉" },
    { id: "edu", title: "L'istruzione e la formazione", desc: "教育与培训" },
  ],
  _chatHistory: [],
  _currentTopic: null,
  _recognition: null,

  render(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">口语模拟</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">AI 扮演考官发起对话，评估流利度与准确性</p>
        <div id="topicList"></div>
      </div>
    `;

    const list = container.querySelector("#topicList");
    this._topics.forEach((t, i) => {
      const el = document.createElement("div");
      el.className = "list-item anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="list-item-icon">🗣️</div>
        <div class="list-item-content">
          <div class="list-item-title" style="font-family:var(--font-serif);font-style:italic">${t.title}</div>
          <div class="list-item-subtitle">${t.desc}</div>
        </div>
        <span style="color:var(--text-muted)">›</span>
      `;
      el.addEventListener("click", () => this.startChat(t));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  startChat(topic) {
    this._currentTopic = topic;
    this._chatHistory = [];
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="chat-container">
        <div style="padding:16px;text-align:center;border-bottom:1px solid var(--border-light)">
          <span class="badge badge-primary">主题</span>
          <h3 style="margin-top:8px;font-family:var(--font-serif);font-style:italic">${topic.title}</h3>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-input-area">
          <textarea id="chatInput" class="input-field" rows="2" placeholder="用意大利语回答..." style="flex:1;max-height:100px;resize:none"></textarea>
          <button class="btn btn-ghost" id="micBtn" onclick="SpeakingModule.toggleSpeech()" title="语音输入" style="padding:12px">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
          </button>
          <button class="btn btn-primary" onclick="SpeakingModule.sendMessage()">发送</button>
        </div>
      </div>
    `;

    document.getElementById("chatInput").addEventListener("keypress", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        this.sendMessage();
      }
    });

    // AI 发起对话
    setTimeout(() => this.aiRespond("start"), 500);
  },

  async sendMessage() {
    const input = document.getElementById("chatInput");
    const text = input.value.trim();
    if (!text) return;

    input.value = "";
    this._chatHistory.push({ role: "user", content: text });
    this.renderMessage("user", text);

    await this.aiRespond(text);
  },

  async aiRespond(userInput) {
    // 优先使用 FirebaseConfig 中配置的默认 API Key，其次使用用户自定义的
    const apiKey = Utils.lsGet("deepseek_api_key", "");

    // 显示加载
    const messages = document.getElementById("chatMessages");
    const loadingEl = document.createElement("div");
    loadingEl.className = "chat-message ai";
    loadingEl.innerHTML = '<span style="opacity:0.6">AI 正在思考...</span>';
    messages.appendChild(loadingEl);
    messages.scrollTop = messages.scrollHeight;

    const systemPrompt = `Sei un esaminatore di italiano B2. Stai conducendo un esame orale sul tema: "${this._currentTopic.title}".
Regole:
1. Poni una domanda alla volta in italiano.
2. Se è la prima volta (l'utente dice "start"), fai una domanda di apertura.
3. Rispondi alle risposte dello studente e fai una domanda di follow-up.
4. Ogni 3-4 messaggi, fornisci una breve valutazione in cinese (中文) su accuratezza grammaticale e fluidità.
5. Usa un italiano naturale e a livello B2.
6. Mantieni le risposte concise (massimo 2-3 frasi).`;

    const apiMessages = [
      { role: "system", content: systemPrompt },
      ...this._chatHistory.map(m => ({ role: m.role === "ai" ? "assistant" : "user", content: m.content }))
    ];

    if (userInput === "start") {
      apiMessages.push({ role: "user", content: "Inizia l'esame. (start)" });
    }

    try {
      const response = await Utils.callDeepSeek(apiMessages, apiKey, { temperature: 0.8, maxTokens: 300 });
      loadingEl.remove();
      this._chatHistory.push({ role: "assistant", content: response });
      this.renderMessage("ai", response);
      Utils.recordStudyLog("speaking", 1, 0);
    } catch (error) {
      loadingEl.remove();
      this.renderMessage("ai", `❌ 错误: ${error.message}`);
    }
  },

  renderMessage(role, text) {
    const messages = document.getElementById("chatMessages");
    const el = document.createElement("div");
    el.className = `chat-message ${role === "ai" ? "ai" : "user"}`;
    el.innerHTML = `<div class="message-meta">${role === "ai" ? "🤖 考官" : "🙋 你"}</div>${Utils.escapeHtml(text).replace(/\n/g, "<br>")}`;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  },

  toggleSpeech() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      Utils.toast("浏览器不支持语音识别，请使用文字输入", "warning");
      return;
    }

    if (this._recognition) {
      this._recognition.stop();
      this._recognition = null;
      document.getElementById("micBtn").style.color = "";
      return;
    }

    this._recognition = new SR();
    this._recognition.lang = "it-IT";
    this._recognition.continuous = false;
    this._recognition.interimResults = false;

    this._recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      document.getElementById("chatInput").value = transcript;
    };

    this._recognition.onend = () => {
      this._recognition = null;
      document.getElementById("micBtn").style.color = "";
    };

    this._recognition.onerror = (event) => {
      Utils.toast(`语音识别错误: ${event.error}`, "error");
      this._recognition = null;
      document.getElementById("micBtn").style.color = "";
    };

    this._recognition.start();
    document.getElementById("micBtn").style.color = "var(--color-error)";
    Utils.toast("正在聆听...请用意大利语说话", "info");
  }
};

window.SpeakingModule = SpeakingModule;
