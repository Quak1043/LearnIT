/* ============================================
 * B2 口语模拟（AI 对话）模块
 * ============================================ */

const SpeakingModule = {
  // 12 个 CILS/CELI B2 口语常见话题。prompt 是给 AI 考官的具体指令：
  // 意大利语提问 + 中文引导，写清楚该问哪 3-4 个问题，别让 AI 自由发挥成"随便聊聊"
  _topics: [
    { id: "env", title: "L'ambiente e il cambiamento climatico", desc: "环境与气候变化",
      prompt: "Chiedi allo studente: 1) quali comportamenti quotidiani mette in atto per ridurre il proprio impatto ambientale; 2) se ritiene che le azioni individuali siano davvero efficaci o se serva soprattutto una legislazione più severa; 3) un esempio concreto di problema ambientale nella sua città o nel suo paese. Poi chiedigli di immaginare come sarà la situazione tra vent'anni." },
    { id: "work", title: "Il mondo del lavoro", desc: "职场与工作",
      prompt: "Chiedi allo studente: 1) che tipo di lavoro fa o vorrebbe fare e perché; 2) se preferisce lavorare in ufficio o da remoto, e quali vantaggi e svantaggi vede nello smart working; 3) come immagina il mondo del lavoro tra dieci anni (intelligenza artificiale, nuove professioni). Approfondisci con una domanda su un'esperienza personale di lavoro o tirocinio." },
    { id: "tech", title: "La tecnologia e la società", desc: "科技与社会",
      prompt: "Chiedi allo studente: 1) quanto tempo passa ogni giorno con lo smartphone e se lo considera un problema; 2) se la tecnologia ha migliorato o peggiorato le relazioni tra le persone, chiedendo un esempio concreto; 3) quali novità tecnologiche degli ultimi anni hanno cambiato di più la sua vita. Concludi chiedendogli se accetterebbe di vivere una settimana senza internet." },
    { id: "health", title: "La salute e il benessere", desc: "健康与福祉",
      prompt: "Chiedi allo studente: 1) cosa fa concretamente per mantenersi in forma (sport, alimentazione, sonno); 2) se ritiene che lo stile di vita degli italiani sia sano, e perché; 3) come gestisce lo stress nello studio o nel lavoro. Poi chiedigli un consiglio che darebbe a un amico che dorme poco e mangia male." },
    { id: "edu", title: "L'istruzione e la formazione", desc: "教育与培训",
      prompt: "Chiedi allo studente: 1) quale scuola o università ha frequentato e perché ha scelto quel percorso; 2) se il sistema scolastico del suo paese prepara davvero al mondo del lavoro, con un esempio; 3) che corso o competenza vorrebbe imparare adesso e come pensa di farlo. Concludi chiedendogli se studierà l'italiano anche in futuro e con quale obiettivo." },
    { id: "viaggi", title: "I viaggi e le vacanze", desc: "旅行与度假",
      prompt: "Chiedi allo studente: 1) qual è il viaggio più bello che ha fatto e perché gli è rimasto in mente; 2) se preferisce viaggiare da solo, in coppia o in gruppo, e quali vantaggi vede in ciascuno; 3) come organizza un viaggio (prenotazioni, budget, itinerario) e cosa non può mai mancare nella valigia. Chiudi chiedendogli una città italiana che vorrebbe visitare e cosa lo attrae." },
    { id: "cucina", title: "La cucina e la cultura del cibo", desc: "饮食文化",
      prompt: "Chiedi allo studente: 1) qual è il piatto tipico della sua regione o del suo paese e come si prepara; 2) se cucina abitualmente e quali difficoltà incontra; 3) cosa pensa della cucina italiana rispetto a quella del suo paese, con un confronto concreto. Poi chiedigli se è d'accordo con chi dice che mangiare insieme in famiglia è importante." },
    { id: "media", title: "I media e i social network", desc: "媒体与社交媒体",
      prompt: "Chiedi allo studente: 1) quali social network usa e per quali scopi (informarsi, lavoro, svago); 2) come si informa e se si fida dei media tradizionali o delle fonti online; 3) quali rischi vede nell'uso dei social, chiedendo un esempio concreto di notizia falsa o di dipendenza. Concludi chiedendogli se pubblicherebbe mai contenuti personali per lavoro." },
    { id: "famiglia", title: "La famiglia e le generazioni", desc: "家庭与代际",
      prompt: "Chiedi allo studente: 1) com'è composta la sua famiglia e che rapporto ha con i genitori o i nonni; 2) quali differenze vede tra la vita dei giovani di oggi e quella dei suoi genitori alla stessa età; 3) se ritiene giusto che i figli adulti vivano con i genitori più a lungo rispetto al passato. Concludi chiedendogli che consiglio darebbe a un giovane che vuole andare a vivere da solo." },
    { id: "citta", title: "La vita in città e in campagna", desc: "城市生活",
      prompt: "Chiedi allo studente: 1) dove vive adesso e cosa gli piace o non gli piace del suo quartiere; 2) quali sono secondo lui i problemi principali delle città moderne (traffico, costo degli affitti, inquinamento, solitudine); 3) se preferirebbe abitare in centro, in periferia o in campagna, motivando la scelta. Poi chiedigli un'idea concreta per rendere le città più vivibili." },
    { id: "futuro", title: "Il lavoro dei sogni e il futuro", desc: "职业规划",
      prompt: "Chiedi allo studente: 1) qual è il lavoro dei suoi sogni e quali competenze gli mancano per raggiungerlo; 2) se preferisce la stabilità di un posto fisso o la flessibilità di lavorare come freelance, motivando la risposta; 3) dove vorrebbe vivere e lavorare tra cinque anni e perché. Concludi chiedendogli cosa farebbe se, dopo la laurea, non trovasse lavoro nel suo settore." },
    { id: "solidarieta", title: "La solidarietà e il volontariato", desc: "社会福利与志愿",
      prompt: "Chiedi allo studente: 1) se ha mai fatto volontariato o aiutato qualcuno in difficoltà, e come si è sentito; 2) quali problemi sociali della sua zona richiedono più aiuto secondo lui; 3) se ritiene che lo Stato o i cittadini debbano occuparsi dei più deboli, con un esempio. Chiudi chiedendogli un progetto di volontariato che organizzerebbe nella sua città." },
  ],
  _chatHistory: [],
  _currentTopic: null,
  _recognition: null,

  render(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">口语模拟</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">AI 扮演考官发起对话，聊完可以出一份评估</p>
        <div id="topicList"></div>
        <div id="speakingHistory"></div>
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

    this.renderHistory(container);
  },

  // 历史口语练习：结束练习时落库，刷新/重进都还在
  async renderHistory(container) {
    const box = container.querySelector("#speakingHistory");
    if (!box) return;

    let all = [];
    try {
      all = await window.IDB.getAll(window.IDB.STORES.speaking);
    } catch { return; }

    const list = all
      .filter(r => r && Array.isArray(r.messages) && r.messages.length > 0)
      .sort((a, b) => (b.date || 0) - (a.date || 0))
      .slice(0, 10);

    if (list.length === 0) return;
    if (!box.isConnected) return;

    box.innerHTML = `
      <h3 style="margin:32px 0 16px" class="anim-fade-in-up">练习记录</h3>
      ${list.map(r => `
        <div class="card card-hover" style="margin-bottom:12px;cursor:pointer" data-speaking-id="${Utils.escapeHtml(r.id || "")}">
          <div class="card-body" style="padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div style="min-width:0">
              <div style="font-weight:600;margin-bottom:2px;font-family:var(--font-serif);font-style:italic">${Utils.escapeHtml(r.topic || "口语练习")}</div>
              <div style="font-size:12px;color:var(--text-muted)">${r.date ? Utils.dateKey(new Date(r.date)) : ""} · ${r.messages.length} 条对话</div>
            </div>
            <div style="font-size:22px;font-weight:700;font-family:var(--font-serif);color:${((r.evaluation || {}).score || 0) >= 70 ? "var(--color-success)" : ((r.evaluation || {}).score || 0) >= 50 ? "var(--color-warning)" : "var(--color-error)"}">${(r.evaluation || {}).score || "—"}</div>
          </div>
        </div>
      `).join("")}
      <div id="savedSpeakingDetail"></div>
    `;

    box.querySelectorAll("[data-speaking-id]").forEach(el => {
      el.addEventListener("click", () => {
        const rec = list.find(r => r.id === el.dataset.speakingId);
        if (rec) this.showSaved(container, rec);
      });
    });
  },

  showSaved(container, rec) {
    const area = container.querySelector("#savedSpeakingDetail");
    if (!area) return;
    const msgs = rec.messages.map(m => `
      <div class="chat-message ${m.role === "ai" || m.role === "assistant" ? "ai" : "user"}">
        <div class="message-meta">${m.role === "ai" || m.role === "assistant" ? "🤖 考官" : "🙋 你"}</div>
        ${Utils.escapeHtml(m.content).replace(/\n/g, "<br>")}
      </div>
    `).join("");
    area.innerHTML = `
      <div class="card" style="margin-top:8px;margin-bottom:16px">
        <div class="card-body">
          <h3 style="margin-bottom:8px;font-family:var(--font-serif);font-style:italic">${Utils.escapeHtml(rec.topic || "口语练习")}</h3>
          <p style="font-size:12px;color:var(--text-muted)">${rec.date ? Utils.dateKey(new Date(rec.date)) : ""}</p>
        </div>
      </div>
      ${rec.evaluation ? this._evaluationHtml(rec.evaluation) : ""}
      <div class="chat-container" style="margin-top:16px">${msgs}</div>
    `;
    area.scrollIntoView({ behavior: "smooth" });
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
          <button class="btn btn-secondary" id="finishBtn" onclick="SpeakingModule.finishChat()" title="结束这次对话，让 AI 给一份评估">结束评估</button>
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

    // 话题自带 prompt：写清楚这一步该问哪几个问题，避免 AI 问得空泛
    const topicGuide = (this._currentTopic && this._currentTopic.prompt)
      ? ("\nPercorso di domande previsto per questo tema: " + this._currentTopic.prompt)
      : "";

    const systemPrompt = `Sei un esaminatore di italiano B2. Stai conducendo un esame orale sul tema: "${this._currentTopic.title}".${topicGuide}
Regole:
1. Poni una domanda alla volta in italiano.
2. Se è la prima volta (l'utente dice "start"), fai la prima domanda del percorso indicato sopra.
3. Rispondi alle risposte dello studente, segui il percorso di domande e fai una domanda di follow-up.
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

  // 结束对话：让 AI 给一份 B2 口语评估，然后把整段练习落库
  async finishChat() {
    if (!this._chatHistory || this._chatHistory.length === 0) {
      Utils.toast("还没有对话内容，先说几句吧", "info");
      return;
    }
    if (this._finishing) return;
    this._finishing = true;

    const btn = document.getElementById("finishBtn");
    if (btn) { btn.disabled = true; btn.textContent = "评估中..."; }

    const apiKey = Utils.lsGet("deepseek_api_key", "");
    const transcript = this._chatHistory
      .map(m => `${m.role === "user" ? "Studente" : "Esaminatore"}: ${m.content}`)
      .join("\n");

    const evalPrompt = `Sei un esaminatore di italiano B2. Valuta questa prova orale sul tema "${this._currentTopic ? this._currentTopic.title : ""}".
Trascrizione:
${transcript}

Rispondi SOLO in JSON:
{"score":0,"fluency":0,"accuracy":0,"range":0,"feedback":"评估意见，用中文写，100 字以内","tips":["建议1","建议2"]}
score / fluency / accuracy / range 都是 0-100 的整数。`;

    try {
      const raw = await Utils.callDeepSeek(
        [{ role: "system", content: evalPrompt }, { role: "user", content: "Valuta la prova." }],
        apiKey,
        { temperature: 0.3, maxTokens: 600 }
      );

      let evaluation;
      try {
        const m = String(raw).match(/\{[\s\S]*\}/);
        evaluation = JSON.parse(m ? m[0] : raw);
      } catch {
        evaluation = { score: 0, feedback: String(raw).slice(0, 300), tips: [] };
      }

      // 落库：整段对话 + 评估
      try {
        await window.IDB.set(window.IDB.STORES.speaking, `speaking_${Date.now()}`, {
          topic: this._currentTopic ? this._currentTopic.title : "口语练习",
          messages: this._chatHistory.slice(),
          evaluation,
          date: Date.now()
        });
      } catch (e) {
        console.warn("[speaking] 保存练习记录失败:", e);
      }

      const messages = document.getElementById("chatMessages");
      if (messages) {
        const el = document.createElement("div");
        el.className = "chat-message ai";
        el.innerHTML = this._evaluationHtml(evaluation);
        messages.appendChild(el);
        messages.scrollTop = messages.scrollHeight;
      }
    } catch (error) {
      Utils.toast(`评估失败: ${error.message}`, "error");
    } finally {
      this._finishing = false;
      const b = document.getElementById("finishBtn");
      if (b) { b.disabled = false; b.textContent = "结束评估"; }
    }
  },

  // 评估卡片：总分 + 三个维度 + 中文反馈 + 建议
  _evaluationHtml(ev) {
    const num = v => (typeof v === "number" && isFinite(v) ? Math.round(v) : "—");
    const color = v => (num(v) >= 70 ? "var(--color-success)" : num(v) >= 50 ? "var(--color-warning)" : "var(--color-error)");
    const dims = [["流利度", ev.fluency], ["准确度", ev.accuracy], ["表达范围", ev.range]];
    return `
      <div class="card" style="margin-top:16px;border-left:4px solid var(--color-primary)">
        <div class="card-body">
          <h3 style="margin-bottom:16px">口语评估</h3>
          <div style="text-align:center;margin-bottom:16px">
            <div style="font-size:44px;font-weight:700;color:${color(ev.score)};font-family:var(--font-serif)">${num(ev.score)}</div>
            <div style="font-size:13px;color:var(--text-muted)">总分 / 100</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px">
            ${dims.map(([name, v]) => `
              <div style="text-align:center;padding:12px;background:var(--bg-input);border-radius:12px">
                <div style="font-size:20px;font-weight:700;color:${color(v)}">${num(v)}</div>
                <div style="font-size:12px;color:var(--text-muted)">${name}</div>
              </div>
            `).join("")}
          </div>
          ${ev.feedback ? `<p style="font-size:14px;line-height:1.7;margin-bottom:12px">${Utils.escapeHtml(ev.feedback)}</p>` : ""}
          ${Array.isArray(ev.tips) && ev.tips.length > 0
            ? `<div class="tip-banner"><div class="tip-content"><div class="tip-label">改进建议</div>${ev.tips.map(t => `<p style="margin-bottom:4px">${Utils.escapeHtml(t)}</p>`).join("")}</div></div>`
            : ""}
        </div>
      </div>
    `;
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
