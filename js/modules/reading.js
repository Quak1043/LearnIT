/* ============================================
 * B2 阅读理解模块
 * ============================================ */

const ReadingModule = {
  render(container) {
    const passages = window.ReadingData?.passages || [];
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">阅读理解</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">选择文章开始练习</p>
        <div id="readingList"></div>
      </div>
    `;

    const list = container.querySelector("#readingList");
    passages.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "card card-hover anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.marginBottom = "12px";
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;align-items:center;gap:12px">
            <span class="badge badge-primary">${p.topic}</span>
            <span class="badge badge-success">${p.questions?.length || 5} 题</span>
          </div>
          <h3 style="margin:12px 0 4px;font-family:var(--font-serif);font-size:var(--fs-md)">${p.title}</h3>
          <p style="font-size:var(--fs-sm);color:var(--text-muted)">${p.text.substring(0, 100)}...</p>
        </div>
      `;
      el.addEventListener("click", () => this.startPassage(p));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  startPassage(passage) {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <span class="badge badge-primary">${passage.topic}</span>
          <h2 style="margin:12px 0 8px;font-family:var(--font-serif)">${passage.title}</h2>
          <p class="text-muted" style="font-size:12.5px;margin:0">💡 点击正文里的单词可以查释义、加入生词本</p>
        </div>
        <div class="card anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="card-body" style="line-height:1.8;font-family:var(--font-serif);font-size:var(--fs-md);color:var(--text-primary)">
            ${passage.text.split("\n\n").map(p => `<p style="margin-bottom:16px">${this._renderParagraph(p)}</p>`).join("")}
          </div>
        </div>
        <div class="anim-fade-in-up delay-2">
          <button class="btn btn-primary btn-lg" style="width:100%" onclick="ReadingModule.startQuestions('${passage.id}')">开始答题 (${passage.questions.length} 题)</button>
        </div>
      </div>
    `;
    this._currentPassage = passage;

    // mainContent 在路由切换间是同一个节点，事件只绑一次，避免重复绑定导致浮层弹两次
    if (!main._readingWordBound) {
      main._readingWordBound = true;
      main.addEventListener("click", (e) => {
        const wordEl = e.target.closest && e.target.closest(".read-word");
        if (!wordEl) return;
        this._openPop(wordEl);
      });
    }
    this._bindGlobals();
  },

  // ===== 点词查义 =====

  /**
   * 把一段正文切成 token：word（可点击）/ raw（标点、空白，原样转义输出）。
   * 词里允许带撇号，避免把 l'invecchiamento 拆成 l + invecchiamento。
   */
  _tokenize(text) {
    const re = /[A-Za-zÀ-ÖØ-öø-ÿ]+(?:['\u2019][A-Za-zÀ-ÖØ-öø-ÿ]+)*/g;
    const out = [];
    let last = 0;
    let m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push({ raw: text.slice(last, m.index) });
      out.push({ word: m[0] });
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push({ raw: text.slice(last) });
    return out;
  },

  _renderParagraph(text) {
    return this._tokenize(text)
      .map((tok) => {
        if (tok.raw !== undefined) return Utils.escapeHtml(tok.raw);
        const w = tok.word;
        return `<span class="read-word" data-w="${Utils.escapeHtml(w.toLowerCase())}" style="cursor:pointer;border-radius:3px;transition:background .15s">${Utils.escapeHtml(w)}</span>`;
      })
      .join("");
  },

  _closePop() {
    if (this._popEl && this._popEl.parentNode) this._popEl.parentNode.removeChild(this._popEl);
    this._popEl = null;
    this._popWord = "";
  },

  _bindGlobals() {
    if (this._globalsBound) return;
    this._globalsBound = true;

    // 点页面其它地方关闭（capture 阶段先判断，避免和词的点击互相打架）
    document.addEventListener(
      "click",
      (e) => {
        if (!this._popEl) return;
        if (this._popEl.contains(e.target)) return;
        if (e.target.closest && e.target.closest(".read-word")) return;
        this._closePop();
      },
      true
    );

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this._closePop();
    });

    // 滚动时关闭：浮层用 fixed 定位，不关会飘在错误的位置
    window.addEventListener("scroll", () => this._closePop(), true);
    window.addEventListener("hashchange", () => this._closePop());
  },

  _openPop(wordEl) {
    const word = (wordEl.dataset.w || "").trim();
    if (!word) return;
    this._closePop();

    let translation = "";
    try {
      translation = window.TolciContextMenu?._lookup?.(word) || "";
    } catch (e) {
      translation = "";
    }

    const pop = document.createElement("div");
    pop.id = "readingWordPop";
    pop.style.cssText =
      "position:fixed;z-index:2000;min-width:210px;max-width:280px;background:var(--bg-card,#fff);" +
      "border:1px solid var(--border-light,#e5e7eb);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.18);" +
      "padding:12px 14px;font-family:var(--font-sans,system-ui,sans-serif);text-align:left";
    pop.innerHTML = `
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px">
        <div style="font-weight:700;font-size:16px;color:var(--color-primary-dark,#1f4d8f);word-break:break-word">${Utils.escapeHtml(wordEl.textContent || word)}</div>
        <span class="pop-close" style="cursor:pointer;color:var(--text-muted,#888);font-size:15px;line-height:1;padding:2px">✕</span>
      </div>
      <div class="pop-trans" style="font-size:13px;margin-top:6px;line-height:1.5;color:${translation ? "var(--text-secondary,#555)" : "var(--text-muted,#888)"}">${translation ? Utils.escapeHtml(translation) : "词典中没有这个词"}</div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <button class="btn btn-secondary btn-sm pop-speak" style="flex:1">🔊 朗读</button>
        <button class="btn btn-primary btn-sm pop-add" style="flex:1">➕ 加入生词本</button>
      </div>
    `;

    document.body.appendChild(pop);
    this._popEl = pop;
    this._popWord = word;

    // 定位：固定在词的下方，放不下就翻到上方，左右不超出视口
    const rect = wordEl.getBoundingClientRect();
    const pr = pop.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - pr.width / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - pr.width - 8));
    let top = rect.bottom + 8;
    if (top + pr.height > window.innerHeight - 8) top = Math.max(8, rect.top - pr.height - 8);
    pop.style.left = left + "px";
    pop.style.top = top + "px";

    pop.querySelector(".pop-close").addEventListener("click", (e) => {
      e.stopPropagation();
      this._closePop();
    });

    pop.querySelector(".pop-speak").addEventListener("click", (e) => {
      e.stopPropagation();
      Utils.speak(wordEl.textContent || word, "it-IT");
    });

    pop.querySelector(".pop-add").addEventListener("click", (e) => {
      e.stopPropagation();
      this._addToVocab(word, translation, pop);
    });

    // 已在生词本里的词，打开时就把按钮标出来（写入是异步的，回来再改）
    this._markIfSaved(word, pop);
  },

  async _markIfSaved(word, pop) {
    try {
      const card = await window.Storage.get(window.IDB.STORES.flashcards, "reading_" + word.toLowerCase());
      if (!card) return;
      const btn = pop.querySelector(".pop-add");
      if (!btn) return;
      btn.textContent = "✓ 已在生词本";
    } catch (e) {
      // 读不到就当没存过，不影响点词查义
    }
  },

  async _addToVocab(word, translation, pop) {
    const id = "reading_" + word.toLowerCase();
    try {
      const existing = await window.Storage.get(window.IDB.STORES.flashcards, id);
      if (existing) {
        Utils.toast("已在生词本里", "info");
        return;
      }
      const card = {
        id,
        word,
        translation,
        example: "",
        custom: true,
        source: "reading",
        ...window.SM2.createCard()
      };
      await window.Storage.set(window.IDB.STORES.flashcards, id, card);
      Utils.toast("已加入生词本", "success");
      const btn = pop && pop.querySelector(".pop-add");
      if (btn) btn.textContent = "✓ 已在生词本";
    } catch (e) {
      console.error("[Reading] 加入生词本失败:", e);
      Utils.toast("加入生词本失败，请重试", "error");
    }
  },

  startQuestions(passageId) {
    const passage = window.ReadingData.passages.find(p => p.id === passageId);
    if (!passage) return;
    this._closePop();
    const main = document.getElementById("mainContent");
    QuizEngine.start(main, passage.questions, {
      module: "reading",
      showTip: true
    });
  }
};

window.ReadingModule = ReadingModule;
