/* ============================================
 * B2 词汇闪卡系统模块（艾宾浩斯 SM2）
 * ============================================ */

const FlashcardsModule = {
  _currentCards: [],
  _currentIndex: 0,
  _reviewMode: false,

  async render(container) {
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
        <div class="anim-fade-in-up delay-3" style="display:flex;gap:12px;margin-bottom:24px">
          <button class="btn btn-primary btn-lg" style="flex:1" onclick="FlashcardsModule.startReview()">开始复习 (${dueCards.length} 张待复习)</button>
        </div>

        <!-- 主题选择 -->
        <div class="anim-fade-in-up delay-4">
          <h3 style="margin-bottom:12px">按主题学习新词</h3>
          <div id="topicList"></div>
        </div>

        <!-- 自建词库 -->
        <div class="anim-fade-in-up delay-5" style="margin-top:24px">
          <h3 style="margin-bottom:12px">我的词库</h3>
          <button class="btn btn-secondary" onclick="FlashcardsModule.addCustomCard()">+ 添加自定义单词</button>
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
      el.style.animationDelay = `${(i + 5) * 40}ms`;
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="list-item-icon">${t.icon || "📚"}</div>
        <div class="list-item-content">
          <div class="list-item-title">${t.name}</div>
          <div class="list-item-subtitle">${words.length} 词 · ${t.nameIt}</div>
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
              ${card.phonetic ? `<div class="flashcard-phonetic">/${card.phonetic}/</div>` : ""}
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
