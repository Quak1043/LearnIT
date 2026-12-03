/* ============================================
 * B2 写作练习 + AI 批改模块
 * ============================================ */

const WritingModule = {
  _prompts: [
    { id: "w1", type: "书信", title: "Lettera formale", prompt: "Scrivi una lettera formale al direttore di un'azienda per candidarti per una posizione di lavoro. (150-200 parole)", minWords: 120 },
    { id: "w2", type: "议论文", title: "Saggio argomentativo", prompt: "Sei d'accordo o no con l'affermazione che i social media abbiano un impatto negativo sulle relazioni umane? Argomenta la tua tesi. (200-250 parole)", minWords: 150 },
    { id: "w3", type: "描述图表", title: "Descrizione di un grafico", prompt: "Descrivi il grafico che mostra l'andamento del turismo in Italia dal 2019 al 2023, evidenziando le tendenze principali. (150-200 parole)", minWords: 120 },
    { id: "w4", type: "书信", title: "Email informale", prompt: "Scrivi un'email a un amico per raccontargli della tua esperienza di studio all'estero in Italia. (150-200 parole)", minWords: 120 },
    { id: "w5", type: "议论文", title: "Tema sull'ambiente", prompt: "Quali azioni individuali possono contribuire alla lotta contro il cambiamento climatico? Discuti con esempi specifici. (200-250 parole)", minWords: 150 },
  ],

  render(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">写作练习</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">AI 逐句批改，返回地道修改建议和整体评分</p>
        <div id="writingList"></div>
        <div id="writingHistory"></div>
      </div>
    `;

    const list = container.querySelector("#writingList");
    this._prompts.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "card card-hover anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.marginBottom = "12px";
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <span class="badge badge-primary">${p.type}</span>
          <h3 style="margin:12px 0 4px;font-family:var(--font-serif);font-size:var(--fs-md)">${p.title}</h3>
          <p style="font-size:var(--fs-sm);color:var(--text-muted)">${p.prompt.substring(0, 80)}...</p>
        </div>
      `;
      el.addEventListener("click", () => this.startWriting(p));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });

    this.renderHistory(container);
  },

  // 历史作文：交卷时写进 writings store，刷新/重进都还在
  async renderHistory(container) {
    const box = container.querySelector("#writingHistory");
    if (!box) return;

    let all = [];
    try {
      all = await window.IDB.getAll(window.IDB.STORES.writings);
    } catch { return; }

    const list = all
      .filter(r => r && typeof r.text === "string")
      .sort((a, b) => (b.date || 0) - (a.date || 0))
      .slice(0, 10);

    if (list.length === 0) return;
    if (!box.isConnected) return;

    box.innerHTML = `
      <h3 style="margin:32px 0 16px" class="anim-fade-in-up">我的作文</h3>
      ${list.map(r => `
        <div class="card card-hover" style="margin-bottom:12px;cursor:pointer" data-writing-id="${Utils.escapeHtml(r.id || "")}">
          <div class="card-body" style="padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div style="min-width:0">
              <div style="font-weight:600;margin-bottom:2px">${Utils.escapeHtml(r.title || "写作练习")}</div>
              <div style="font-size:12px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">
                ${r.date ? Utils.dateKey(new Date(r.date)) : ""} · ${r.text.trim().split(/\s+/).filter(Boolean).length} 词 · ${Utils.escapeHtml(r.text.trim().slice(0, 40))}...
              </div>
            </div>
            <div style="font-size:22px;font-weight:700;font-family:var(--font-serif);color:${(r.totalScore || 0) >= 70 ? "var(--color-success)" : (r.totalScore || 0) >= 50 ? "var(--color-warning)" : "var(--color-error)"}">${r.totalScore || "—"}</div>
          </div>
        </div>
      `).join("")}
      <div id="savedWritingDetail"></div>
    `;

    box.querySelectorAll("[data-writing-id]").forEach(el => {
      el.addEventListener("click", () => {
        const rec = list.find(r => r.id === el.dataset.writingId);
        if (rec) this.showSaved(container, rec);
      });
    });
  },

  // 打开一篇历史作文：原文 + 当时的批改结果
  showSaved(container, rec) {
    const area = container.querySelector("#savedWritingDetail");
    if (!area) return;
    document.getElementById("writingText")?.blur?.();
    area.innerHTML = `
      <div class="card" style="margin-top:8px;margin-bottom:16px">
        <div class="card-body">
          <h3 style="margin-bottom:12px">${Utils.escapeHtml(rec.title || "作文")}</h3>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:12px">${rec.date ? Utils.dateKey(new Date(rec.date)) : ""}</p>
          <p style="font-family:var(--font-serif);white-space:pre-wrap;line-height:1.8">${Utils.escapeHtml(rec.text)}</p>
        </div>
      </div>
      ${this._correctionHtml(rec.result || {})}
    `;
    area.scrollIntoView({ behavior: "smooth" });
  },

  startWriting(prompt) {
    // 记下当前题目：submitCorrection 里原来靠 document.querySelector("h2").textContent
    // 反查，还不把题目发给 AI，等于让 AI 猜在改哪篇作文
    this._currentPrompt = prompt;
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <span class="badge badge-primary">${prompt.type}</span>
          <h2 style="margin:12px 0 8px;font-family:var(--font-serif)">${prompt.title}</h2>
        </div>

        <div class="card anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="card-body">
            <h4 style="margin-bottom:12px">📝 写作要求</h4>
            <p style="font-family:var(--font-serif);font-style:italic;font-size:var(--fs-md);color:var(--color-primary);line-height:1.7">${prompt.prompt}</p>
            ${prompt.minWords ? `<p style="margin-top:12px;font-size:var(--fs-sm);color:var(--text-muted)">最少 <strong style="color:var(--color-warning)">${prompt.minWords}</strong> 词（按空格切分统计）</p>` : ""}
          </div>
        </div>

        <div class="anim-fade-in-up delay-2" style="margin-bottom:24px">
          <label class="input-label">你的作文（意大利语）</label>
          <textarea id="writingText" class="input-field" rows="12" placeholder="Scrivi qui il tuo testo in italiano..." style="font-family:var(--font-serif);font-size:var(--fs-md);line-height:1.8"></textarea>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px">
            <span id="wordCount" style="font-size:var(--fs-sm);color:var(--text-muted)">0 词</span>
            <button class="btn btn-primary" id="submitBtn" onclick="WritingModule.submitCorrection()">提交 AI 批改</button>
          </div>
        </div>

        <div id="correctionResult"></div>
      </div>
    `;

    const textarea = document.getElementById("writingText");
    textarea.addEventListener("input", () => this.updateWordCount());
    this.updateWordCount();
  },

  // 意语作文的词数 = 按空白切分的 token 数；不足 minWords 标黄，达标标绿
  _countWords(text) {
    return String(text || "").trim().split(/\s+/).filter(Boolean).length;
  },

  updateWordCount() {
    const textarea = document.getElementById("writingText");
    const el = document.getElementById("wordCount");
    if (!textarea || !el) return;
    const words = this._countWords(textarea.value);
    const min = (this._currentPrompt && this._currentPrompt.minWords) || 0;
    el.textContent = min ? `${words} / ${min} 词` : `${words} 词`;
    el.style.color = !min ? "var(--text-muted)" : (words < min ? "var(--color-warning)" : "var(--color-success)");
    el.style.fontWeight = min && words >= min ? "600" : "400";
  },

  async submitCorrection() {
    const text = document.getElementById("writingText").value.trim();
    const btn = document.getElementById("submitBtn");

    if (text.length < 20) {
      Utils.toast("请输入更多内容再提交", "warning");
      return;
    }

    // 词数不够不发给 AI：既省钱也防误提交。按钮不 disabled，用 toast 说清楚还差多少
    const words = this._countWords(text);
    const minWords = (this._currentPrompt && this._currentPrompt.minWords) || 0;
    if (minWords && words < minWords) {
      Utils.toast(`还差 ${minWords - words} 词（当前 ${words} / 最少 ${minWords}）`, "warning");
      return;
    }

    // 优先使用 FirebaseConfig 中配置的默认 API Key，其次使用用户自定义的
    const apiKey = Utils.lsGet("deepseek_api_key", "");

    btn.disabled = true;
    btn.textContent = "AI 批改中...";
    document.getElementById("correctionResult").innerHTML = '<div class="loading-container"><div class="spinner"></div><p>AI 正在逐句批改...</p></div>';

    const task = this._currentPrompt;
    const taskLine = task ? `La consegna era: "${task.title} — ${task.prompt}". Valuta se il testo risponde alla consegna.` : "";
    const systemPrompt = `Sei un esaminatore di italiano B2 (livello CILS/CELI/PLIDA). Correggi il testo dell'studente. ${taskLine}
Per ogni frase, fornisci:
1. La frase originale
2. La frase corretta (se necessario)
3. Spiegazione dell'errore in cinese (中文)
4. Tipo di errore (grammatica, lessico, sintassi, ortografia)

Alla fine, fornisci:
- Un punteggio totale da 0 a 100
- Valutazione in 4 categorie: Grammatica, Lessico, Coesione, Contenuto (ogni 0-25)
- Due suggerimenti generali in cinese

Rispondi in formato JSON:
{"sentences":[{"original":"","corrected":"","explanation":"","errorType":""}],"totalScore":0,"scores":{"grammar":0,"vocabulary":0,"cohesion":0,"content":0},"suggestions":["",""]}`;

    try {
      const response = await Utils.callDeepSeek([
        { role: "system", content: systemPrompt },
        { role: "user", content: `Correggi questo testo:\n\n${text}` }
      ], apiKey, { temperature: 0.3, maxTokens: 3000 });

      let result;
      try {
        const jsonMatch = response.match(/\{[\s\S]*\}/);
        result = JSON.parse(jsonMatch ? jsonMatch[0] : response);
      } catch {
        result = { sentences: [], totalScore: 0, scores: {}, suggestions: [], rawResponse: response };
      }

      this.displayCorrection(result);
      Utils.recordStudyLog("writing", 1, 0);

      // 作文和批改结果落库，写作才有历史可回看
      try {
        await window.IDB.set(window.IDB.STORES.writings, `writing_${Date.now()}`, {
          title: task ? task.title : "自由写作",
          prompt: task ? task.prompt : "",
          text,
          wordCount: words,
          minWords: minWords || undefined,
          result,
          date: Date.now()
        });
      } catch (e) {
        console.warn("[writing] 保存作文失败:", e);
      }
    } catch (error) {
      Utils.toast(`批改失败: ${error.message}`, "error");
      const box = document.getElementById("correctionResult");
      if (box) box.innerHTML = "";
    } finally {
      btn.disabled = false;
      btn.textContent = "提交 AI 批改";
    }
  },

  // 批改结果的 HTML，历史回看和当场批改共用同一份渲染
  _correctionHtml(result) {
    let html = `
      <div class="anim-fade-in-up">
        <div class="card" style="margin-bottom:16px;border-left:4px solid var(--color-primary)">
          <div class="card-body">
            <h3 style="margin-bottom:16px">AI 批改结果</h3>
            <div style="text-align:center;margin:24px 0">
              <div style="font-size:48px;font-weight:700;color:${result.totalScore >= 70 ? "var(--color-success)" : result.totalScore >= 50 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${result.totalScore || "N/A"}</div>
              <div style="font-size:14px;color:var(--text-muted)">总分 / 100</div>
            </div>
    `;

    if (result.scores) {
      html += `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:16px">`;
      const scoreNames = { grammar: "语法", vocabulary: "词汇", cohesion: "衔接", content: "内容" };
      Object.entries(result.scores).forEach(([key, val]) => {
        html += `
          <div style="text-align:center;padding:12px;background:var(--bg-input);border-radius:12px">
            <div style="font-size:20px;font-weight:700;color:var(--color-primary)">${val}/25</div>
            <div style="font-size:12px;color:var(--text-muted)">${scoreNames[key] || key}</div>
          </div>
        `;
      });
      html += `</div>`;
    }

    html += `</div></div>`;

    // 逐句批改
    if (result.sentences && result.sentences.length > 0) {
      html += `<div class="card" style="margin-bottom:16px"><div class="card-body"><h3 style="margin-bottom:16px">逐句批改</h3>`;
      result.sentences.forEach((s, i) => {
        const hasError = s.corrected && s.corrected !== s.original;
        html += `
          <div style="margin-bottom:16px;padding-bottom:16px;border-bottom:1px solid var(--border-light)">
            <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">第 ${i + 1} 句 ${s.errorType ? `· <span class="badge badge-error" style="font-size:10px">${s.errorType}</span>` : ""}</div>
            <p style="font-family:var(--font-serif);font-style:italic;color:var(--text-secondary);margin-bottom:4px">原文：${Utils.escapeHtml(s.original)}</p>
            ${hasError ? `<p style="font-family:var(--font-serif);color:var(--color-success);margin-bottom:4px">修改：${Utils.escapeHtml(s.corrected)}</p>` : ""}
            ${s.explanation ? `<p style="font-size:14px;color:var(--text-secondary)">${Utils.escapeHtml(s.explanation)}</p>` : ""}
          </div>
        `;
      });
      html += `</div></div>`;
    }

    // 建议
    if (result.suggestions && result.suggestions.length > 0) {
      html += `<div class="tip-banner"><div class="tip-content"><div class="tip-label">改进建议</div>`;
      result.suggestions.forEach(s => html += `<p style="margin-bottom:4px">${Utils.escapeHtml(s)}</p>`);
      html += `</div></div>`;
    }

    if (result.rawResponse) {
      html += `<div class="card" style="margin-top:16px"><div class="card-body"><p>${Utils.escapeHtml(result.rawResponse)}</p></div></div>`;
    }

    html += `</div>`;
    return html;
  },

  displayCorrection(result) {
    const area = document.getElementById("correctionResult");
    if (!area) return;
    area.innerHTML = this._correctionHtml(result) +
      `<div style="text-align:center;margin-top:24px"><button class="btn btn-secondary" onclick="App.goBack()">返回</button></div>`;
    area.scrollIntoView({ behavior: "smooth" });
  }
};

window.WritingModule = WritingModule;
