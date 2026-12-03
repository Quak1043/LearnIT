/* ============================================
 * B2 词汇闪卡系统模块（艾宾浩斯 SM2）
 * ============================================ */

const FlashcardsModule = {
  _currentCards: [],
  _currentIndex: 0,
  _reviewMode: false,

  // 视图：'study' 学习视图（默认）/ 'manage' 我的词库管理视图
  _view: "study",
  // 管理视图的筛选条件与数据缓存
  _manageFilter: "all",
  _manageCards: [],
  _editOverlay: null,

  async render(container) {
    if (this._view === "manage") return this.renderManage(container);

    // 获取闪卡状态
    const allCards = await window.IDB.getAll(window.IDB.STORES.flashcards);
    // 新卡（从未复习）不算"待复习"，否则两个统计会重叠
    const dueCards = allCards.filter(c => c.lastReview && c.dueDate <= Date.now());
    const newCards = allCards.filter(c => !c.lastReview);

    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">词汇闪卡</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">基于艾宾浩斯遗忘曲线的间隔重复学习</p>

        <!-- 统计卡片 -->
        <div class="anim-fade-in-up delay-2" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px">
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:var(--color-primary)">${dueCards.length}</div>
            <div style="font-size:12px;color:var(--text-muted)">待复习</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:var(--color-warning)">${newCards.length}</div>
            <div style="font-size:12px;color:var(--text-muted)">新卡片</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:var(--color-success)">${allCards.length}</div>
            <div style="font-size:12px;color:var(--text-muted)">总计</div>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="anim-fade-in-up delay-3" style="display:flex;gap:12px;margin-bottom:24px;flex-wrap:wrap">
          <button class="btn btn-primary btn-lg" style="flex:1;min-width:200px" onclick="FlashcardsModule.startReview()">开始复习 (${dueCards.length} 张待复习)</button>
          <button class="btn btn-secondary btn-lg" id="openManageBtn" onclick="FlashcardsModule.openManage()">📚 我的词库（${allCards.length}）</button>
        </div>

        <!-- 自建词库 -->
        <div class="anim-fade-in-up delay-4" style="margin-bottom:24px">
          <button class="btn btn-secondary" onclick="FlashcardsModule.addCustomCard()">+ 添加自定义单词</button>
        </div>

        <!-- 主题选择 -->
        <div class="anim-fade-in-up delay-5">
          <h3 style="margin-bottom:12px">按主题学习新词</h3>
          <div id="topicList"></div>
        </div>
      </div>
    `;

    // 渲染主题列表
    const topics = window.VocabularyData?.topics || [];
    const topicList = container.querySelector("#topicList");
    topics.forEach((t, i) => {
      const words = window.VocabularyData?.words?.[t.id] || [];
      const el = document.createElement("div");
      el.className = "list-item anim-hidden";
      el.style.animationDelay = `${(i + 6) * 40}ms`;
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="list-item-icon">${t.icon || "📚"}</div>
        <div class="list-item-content">
          <div class="list-item-title">${Utils.escapeHtml(t.name)}</div>
          <div class="list-item-subtitle">${words.length} 词 · ${Utils.escapeHtml(t.nameIt)}</div>
        </div>
        <button class="btn btn-sm btn-primary" onclick="event.stopPropagation();FlashcardsModule.learnTopic('${t.id}')">学习</button>
      `;
      topicList.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  // ===== 视图切换 =====
  openManage() {
    this._view = "manage";
    this._manageFilter = "all";
    this.render(document.getElementById("mainContent"));
  },

  backToStudy() {
    this._view = "study";
    this.render(document.getElementById("mainContent"));
  },

  // ===== 我的词库（管理视图）=====
  async renderManage(container) {
    const allCards = await window.IDB.getAll(window.IDB.STORES.flashcards);
    // 学习库按添加顺序比较稳定：先按单词排序，避免每次刷新顺序乱跳
    allCards.sort((a, b) => String(a.word || "").localeCompare(String(b.word || ""), "it"));
    this._manageCards = allCards;

    const now = Date.now();
    const stats = {
      all: allCards.length,
      due: allCards.filter(c => c.lastReview && c.dueDate <= now).length,
      fresh: allCards.filter(c => !c.lastReview).length,
      leech: allCards.filter(c => !!c.leech).length,
      custom: allCards.filter(c => !!c.custom).length
    };

    const statCard = (id, value, label, color) => `
      <div class="card card-body" style="text-align:center;padding:12px 6px">
        <div id="${id}" style="font-size:22px;font-weight:700;color:${color}">${value}</div>
        <div style="font-size:12px;color:var(--text-muted)">${label}</div>
      </div>
    `;

    const tab = (filter, label, count) => `
      <button class="filter-tab ${this._manageFilter === filter ? "active" : ""}" data-filter="${filter}"
        onclick="FlashcardsModule.setManageFilter('${filter}')" style="white-space:nowrap">${label} (${count})</button>
    `;

    container.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:16px">
          <div>
            <h2 style="margin-bottom:4px">我的词库</h2>
            <p class="text-muted" style="font-size:13px;margin:0">共 ${allCards.length} 张卡片</p>
          </div>
          <button class="btn btn-sm btn-secondary" id="backToStudyBtn" onclick="FlashcardsModule.backToStudy()">← 返回学习</button>
        </div>

        <div class="anim-fade-in-up delay-1" style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px">
          ${statCard("mngStatAll", stats.all, "全部", "var(--color-primary)")}
          ${statCard("mngStatDue", stats.due, "待复习", "var(--color-warning)")}
          ${statCard("mngStatNew", stats.fresh, "新卡", "var(--color-success)")}
          ${statCard("mngStatLeech", stats.leech, "顽固卡", "var(--color-error)")}
        </div>

        <div class="filter-tabs anim-fade-in-up delay-2" id="manageTabs" style="display:flex;gap:8px;margin-bottom:12px;overflow-x:auto;padding-bottom:4px">
          ${tab("all", "全部", stats.all)}
          ${tab("due", "待复习", stats.due)}
          ${tab("new", "新卡", stats.fresh)}
          ${tab("leech", "顽固", stats.leech)}
          ${tab("custom", "自建", stats.custom)}
        </div>

        <div id="manageList" class="anim-fade-in-up delay-3"></div>
      </div>
    `;

    this.renderManageList();
  },

  setManageFilter(filter) {
    this._manageFilter = filter;
    const main = document.getElementById("mainContent");
    const tabs = main ? main.querySelectorAll("#manageTabs .filter-tab") : [];
    tabs.forEach(t => t.classList.toggle("active", t.dataset.filter === filter));
    this.renderManageList();
  },

  // 当前筛选下的卡片
  _filteredCards() {
    const now = Date.now();
    const cards = this._manageCards || [];
    switch (this._manageFilter) {
      case "due": return cards.filter(c => c.lastReview && c.dueDate <= now);
      case "new": return cards.filter(c => !c.lastReview);
      case "leech": return cards.filter(c => !!c.leech);
      case "custom": return cards.filter(c => !!c.custom);
      default: return cards;
    }
  },

  renderManageList() {
    const list = document.getElementById("manageList");
    if (!list) return;

    const cards = this._filteredCards();

    if (cards.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">📚</div>
          <h3>${this._manageFilter === "all" ? "还没有卡片" : "这个筛选下没有卡片"}</h3>
          <p>还没有卡片，去按主题学习新词吧</p>
        </div>
      `;
      return;
    }

    // 性能：超过 200 张只渲染前 200，配合筛选使用
    const CAP = 200;
    const shown = cards.slice(0, CAP);

    const rows = shown.map(card => {
      const key = this._safeKey(card.id);
      const now = Date.now();
      const isDue = card.lastReview && card.dueDate <= now;
      let badge = "";
      if (card.leech) {
        badge = '<span class="badge badge-error">🔴 顽固卡</span>';
      } else if (!card.lastReview) {
        badge = '<span class="badge badge-primary">🆕 新卡</span>';
      } else if (isDue) {
        badge = '<span class="badge badge-warning">⏰ 待复习</span>';
      } else {
        badge = '<span class="badge badge-success">✅ 已排期</span>';
      }

      return `
        <div class="list-item manage-row" data-id="${Utils.escapeHtml(String(card.id))}" style="margin-bottom:8px;align-items:center;gap:12px">
          <div class="list-item-content" style="min-width:0">
            <div class="list-item-title" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span style="word-break:break-word">${Utils.escapeHtml(card.word || "")}</span>
              ${badge}
              ${card.custom ? '<span class="badge badge-accent">自建</span>' : ""}
            </div>
            <div class="list-item-subtitle" style="word-break:break-word">${Utils.escapeHtml(card.translation || "")}</div>
            <div style="font-size:11px;color:var(--text-muted);margin-top:4px">复习 ${Number(card.repetitions) || 0} 次 · 忘记 ${Number(card.lapses) || 0} 次</div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:nowrap;flex-shrink:0">
            <button class="btn btn-sm btn-secondary" data-action="speak" title="朗读" onclick="FlashcardsModule.speakCard('${key}')">🔊</button>
            <button class="btn btn-sm btn-secondary" data-action="edit" title="编辑" onclick="FlashcardsModule.editCard('${key}')">✏️</button>
            <button class="btn btn-sm btn-secondary" data-action="reset" title="重置进度" onclick="FlashcardsModule.resetProgress('${key}')">🔄</button>
            <button class="btn btn-sm btn-secondary" data-action="delete" title="删除" onclick="FlashcardsModule.deleteCard('${key}')">🗑</button>
          </div>
        </div>
      `;
    }).join("");

    const capHint = cards.length > CAP
      ? `<div class="badge badge-warning" style="display:block;padding:10px 12px;margin-bottom:12px;font-weight:500">只显示前 ${CAP} 张，用筛选缩小范围（共 ${cards.length} 张）</div>`
      : "";

    list.innerHTML = capHint + rows;
  },

  // ===== 单卡操作 =====
  speakCard(id) {
    const card = (this._manageCards || []).find(c => c.id === id);
    if (!card || !card.word) return;
    if (!Utils.speak(card.word, "it-IT")) Utils.toast("浏览器不支持语音合成", "error");
  },

  editCard(id) {
    const card = (this._manageCards || []).find(c => c.id === id);
    if (!card) return;
    this._editId = id;

    const overlay = Utils.showModal("编辑卡片", `
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">意大利语单词</label>
        <input type="text" id="editWord" class="input-field" placeholder="es. sporcare">
      </div>
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">中文释义</label>
        <input type="text" id="editTranslation" class="input-field" placeholder="es. 弄脏">
      </div>
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">例句（可选）</label>
        <input type="text" id="editExample" class="input-field" placeholder="es. Non sporcare il tavolo!">
      </div>
      <div style="display:flex;gap:8px">
        <button class="btn btn-secondary" style="flex:1" onclick="FlashcardsModule.cancelEdit()">取消</button>
        <button class="btn btn-primary" style="flex:1" id="saveEditBtn" onclick="FlashcardsModule.saveEditCard()">保存</button>
      </div>
    `);

    // 用 .value 赋值而不是拼进 HTML，避免引号把内容截断，也不用额外转义
    overlay.querySelector("#editWord").value = card.word || "";
    overlay.querySelector("#editTranslation").value = card.translation || "";
    overlay.querySelector("#editExample").value = card.example || "";
    this._editOverlay = overlay;
  },

  async saveEditCard() {
    const id = this._editId;
    const card = (this._manageCards || []).find(c => c.id === id);
    if (!card) {
      Utils.toast("卡片不存在", "error");
      return;
    }
    const wordEl = document.getElementById("editWord");
    const transEl = document.getElementById("editTranslation");
    const exEl = document.getElementById("editExample");
    const word = (wordEl ? wordEl.value : "").trim();
    const translation = (transEl ? transEl.value : "").trim();
    const example = (exEl ? exEl.value : "").trim();

    if (!word || !translation) {
      Utils.toast("请填写单词和释义", "error");
      return;
    }

    await window.Storage.set(window.IDB.STORES.flashcards, id, {
      ...card,
      word,
      translation,
      example
    });

    if (this._editOverlay) {
      this._editOverlay.remove();
      this._editOverlay = null;
    }
    Utils.toast("已保存", "success");
    this.renderManage(document.getElementById("mainContent"));
  },

  cancelEdit() {
    if (this._editOverlay) {
      this._editOverlay.remove();
      this._editOverlay = null;
    }
    this._editId = null;
  },

  async resetProgress(id) {
    const card = (this._manageCards || []).find(c => c.id === id);
    if (!card) return;
    const reset = SM2.resetCard(card);
    await window.Storage.set(window.IDB.STORES.flashcards, id, reset);
    Utils.toast(`已重置「${card.word || "该卡片"}」的进度`, "success");
    this.renderManage(document.getElementById("mainContent"));
  },

  deleteCard(id) {
    const card = (this._manageCards || []).find(c => c.id === id);
    if (!card) return;
    this._deleteId = id;
    const overlay = Utils.showModal("删除卡片", `
      <p style="margin-bottom:8px">确定删除「<strong>${Utils.escapeHtml(card.word || "")}</strong>」吗？</p>
      <p class="text-muted" style="font-size:13px;margin-bottom:16px">删除后学习进度也会一起丢掉，无法恢复。</p>
      <div style="display:flex;gap:8px">
        <button class="btn btn-secondary" style="flex:1" onclick="FlashcardsModule.cancelDelete()">取消</button>
        <button class="btn btn-primary" style="flex:1;background:var(--color-error)" id="confirmDeleteBtn" onclick="FlashcardsModule.confirmDelete()">删除</button>
      </div>
    `);
    this._deleteOverlay = overlay;
  },

  cancelDelete() {
    if (this._deleteOverlay) {
      this._deleteOverlay.remove();
      this._deleteOverlay = null;
    }
    this._deleteId = null;
  },

  async confirmDelete() {
    const id = this._deleteId;
    if (!id) return;
    await window.Storage.delete(window.IDB.STORES.flashcards, id);
    if (this._deleteOverlay) {
      this._deleteOverlay.remove();
      this._deleteOverlay = null;
    }
    this._deleteId = null;
    Utils.toast("已删除", "success");
    this.renderManage(document.getElementById("mainContent"));
  },

  // 把 id 塞进 onclick 字符串里用的安全化处理（防引号截断）
  _safeKey(v) {
    return String(v === undefined || v === null ? "" : v)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'");
  },

  async startReview() {
    const allCards = await window.IDB.getAll(window.IDB.STORES.flashcards);
    const dueCards = SM2.getDueCards(allCards);

    if (dueCards.length === 0) {
      Utils.toast("没有待复习的卡片", "info");
      return;
    }

    this._currentCards = dueCards;
    this._currentIndex = 0;
    this._reviewMode = true;
    this.renderCard();
  },

  async learnTopic(topicId) {
    const words = window.VocabularyData?.words?.[topicId] || [];
    if (words.length === 0) {
      Utils.toast("该主题暂无词汇", "warning");
      return;
    }

    // 已学过的卡要接着用库里的进度，不能每次从第 1 张新建
    const allCards = await window.IDB.getAll(window.IDB.STORES.flashcards);
    const byId = new Map(allCards.map(c => [c.id, c]));

    this._currentCards = words.map(w => {
      const id = `vocab_${w.id}`;
      const existing = byId.get(id);
      if (existing) return existing;
      return {
        id,
        word: w.word,
        translation: w.translation,
        example: w.example,
        exampleTranslation: w.exampleTranslation,
        phonetic: w.phonetic,
        ...SM2.createCard()
      };
    });
    this._currentIndex = 0;
    this._reviewMode = false;
    this.renderCard();
  },

  renderCard() {
    const card = this._currentCards[this._currentIndex];
    if (!card) {
      this.finishReview();
      return;
    }

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div style="text-align:center;margin-bottom:16px" class="anim-fade-in">
          <span class="text-muted">第 ${this._currentIndex + 1} / ${this._currentCards.length} 张</span>
        </div>

        <div class="flashcard anim-fade-in-up" id="flashcard" onclick="FlashcardsModule.flipCard()">
          <div class="flashcard-inner" id="flashcardInner">
            <div class="flashcard-front">
              <div class="flashcard-word" style="display:flex;align-items:center;justify-content:center;gap:10px">
                <span>${Utils.escapeHtml(card.word)}</span>
                <!-- 发音按钮：必须 stopPropagation，否则冒泡到卡片的 flipCard 会把卡翻过去 -->
                <button onclick="event.stopPropagation();FlashcardsModule.speakWord()" title="朗读单词"
                  style="background:rgba(255,255,255,0.25);border:none;border-radius:50%;width:36px;height:36px;font-size:16px;line-height:1;cursor:pointer;color:inherit;flex:none">🔊</button>
              </div>
              ${card.phonetic ? `<div class="flashcard-phonetic">/${Utils.escapeHtml(card.phonetic)}/</div>` : ""}
              ${card.leech ? `
                <div id="leechHint" style="margin-top:14px;padding:8px 12px;border-radius:8px;background:rgba(220,53,69,0.12);color:var(--color-error);font-size:13px;font-weight:600;line-height:1.4">
                  🔴 顽固卡：已忘记 ${Number(card.lapses) || 0} 次，试试造个句子记住它
                </div>` : ""}
              <div class="flashcard-hint">点击翻转查看释义</div>
            </div>
            <div class="flashcard-back">
              <div class="flashcard-translation">${Utils.escapeHtml(card.translation)}</div>
              ${card.example ? `<div class="flashcard-example" style="display:flex;align-items:center;justify-content:center;gap:8px">"${Utils.escapeHtml(card.example)}"
                <button onclick="event.stopPropagation();FlashcardsModule.speakExample()" title="朗读例句"
                  style="background:var(--bg-input);border:none;border-radius:50%;width:28px;height:28px;font-size:13px;line-height:1;cursor:pointer;flex:none">🔊</button>
              </div>` : ""}
              ${card.exampleTranslation ? `<p style="font-size:13px;color:var(--text-muted);margin-top:8px">${Utils.escapeHtml(card.exampleTranslation)}</p>` : ""}
              <div class="flashcard-hint">选择评分</div>
            </div>
          </div>
        </div>

        <div class="flashcard-rating" id="ratingButtons" style="display:none">
          <button class="rating-btn rating-again" onclick="FlashcardsModule.rateCard(0)">忘了</button>
          <button class="rating-btn rating-hard" onclick="FlashcardsModule.rateCard(1)">困难</button>
          <button class="rating-btn rating-good" onclick="FlashcardsModule.rateCard(2)">良好</button>
          <button class="rating-btn rating-easy" onclick="FlashcardsModule.rateCard(3)">简单</button>
        </div>
      </div>
    `;
  },

  // 朗读当前卡片的单词（听发音，不翻卡）
  speakWord() {
    const card = this._currentCards[this._currentIndex];
    if (!card || !card.word) return;
    if (!Utils.speak(card.word, "it-IT")) Utils.toast("浏览器不支持语音合成", "error");
  },

  // 朗读背面例句整句
  speakExample() {
    const card = this._currentCards[this._currentIndex];
    if (!card || !card.example) return;
    if (!Utils.speak(card.example, "it-IT")) Utils.toast("浏览器不支持语音合成", "error");
  },

  flipCard() {
    const card = document.getElementById("flashcard");
    card.classList.toggle("flipped");
    const rating = document.getElementById("ratingButtons");
    if (card.classList.contains("flipped")) {
      rating.style.display = "flex";
    } else {
      rating.style.display = "none";
    }
  },

  async rateCard(rating) {
    const card = this._currentCards[this._currentIndex];
    const updated = SM2.review(card, rating);

    // 保存到存储
    await window.Storage.set(window.IDB.STORES.flashcards, card.id, updated);

    Utils.recordStudyLog("flashcards", 1, 0);

    this._currentIndex++;
    this.renderCard();
  },

  async finishReview() {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:48px 24px">
          <div style="font-size:64px;margin-bottom:16px">🎉</div>
          <h2 style="margin-bottom:8px">复习完成！</h2>
          <p class="text-muted" style="margin-bottom:24px">你完成了 ${this._currentCards.length} 张卡片的复习</p>
          <button class="btn btn-primary" onclick="App.navigate('flashcards')">返回</button>
        </div>
      </div>
    `;
  },

  addCustomCard() {
    const overlay = Utils.showModal("添加自定义单词", `
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">意大利语单词</label>
        <input type="text" id="customWord" class="input-field" placeholder="es. sporcare">
      </div>
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">中文释义</label>
        <input type="text" id="customTranslation" class="input-field" placeholder="es. 弄脏">
      </div>
      <div class="form-group" style="margin-bottom:16px">
        <label class="input-label">例句（可选）</label>
        <input type="text" id="customExample" class="input-field" placeholder="es. Non sporcare il tavolo!">
      </div>
      <button class="btn btn-primary" style="width:100%" onclick="FlashcardsModule.saveCustomCard()">保存</button>
    `);
  },

  async saveCustomCard() {
    const word = document.getElementById("customWord").value.trim();
    const translation = document.getElementById("customTranslation").value.trim();
    const example = document.getElementById("customExample").value.trim();

    if (!word || !translation) {
      Utils.toast("请填写单词和释义", "error");
      return;
    }

    const cardId = `custom_${Date.now()}`;
    const card = {
      id: cardId,
      word,
      translation,
      example,
      custom: true,
      ...SM2.createCard()
    };

    await window.Storage.set(window.IDB.STORES.flashcards, cardId, card);
    Utils.toast("添加成功！", "success");
    document.querySelector(".modal-overlay").remove();
    this.render(document.getElementById("mainContent"));
  }
};

window.FlashcardsModule = FlashcardsModule;
