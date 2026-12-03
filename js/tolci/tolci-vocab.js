/* ============================================
 * TOLC-I 学术词汇本模块
 * ============================================
 * 功能：
 *   1. 按学科分类筛选（全部/数学/逻辑/物理/化学/通用）
 *   2. 词汇卡片：意大利语单词、中文释义、原始上下文、添加日期、来源学科
 *   3. 搜索功能
 *   4. "加入闪卡复习"按钮 → 同步到 B2 闪卡系统（source: "tolci"）
 *   5. 数据存储在 IndexedDB 的 tolciVocab 集合
 *   6. addToVocab 静态方法供其他模块调用
 * ============================================ */

const TolciVocabModule = {
  // 深色主题下 #3E4A5C 这个深蓝灰会糊进背景里，标题和统计数字基本看不见。
  // 做成 getter 而不是写死常量：内联 style 和 Chart.js 的 color 都直接读它。
  get TOLCI_COLOR() {
    return (window.Theme && window.Theme.resolved() === "dark") ? "#8FA3BA" : "#3E4A5C";
  },

  // 学科筛选标签
  _filters: [
    { id: "all",       name: "全部",  icon: "📚" },
    { id: "math",      name: "数学",  icon: "📈" },
    { id: "logic",     name: "逻辑",  icon: "🔍" },
    { id: "physics",   name: "物理",  icon: "⚙️" },
    { id: "chemistry", name: "化学",  icon: "🧪" },
    { id: "general",   name: "通用",  icon: "📖" }
  ],

  _currentFilter: "all",
  _searchKeyword: "",
  _allVocab: [],

  /**
   * 渲染词汇本页面
   * @param {HTMLElement} container - 主容器
   */
  async render(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <!-- 标题 -->
        <div class="anim-fade-in-up" style="margin-bottom:20px">
          <h2 style="margin:0 0 4px;font-size:var(--fs-xl);color:${this.TOLCI_COLOR}">📚 学术词汇本</h2>
          <p class="text-muted" style="margin:0;font-size:14px">TOLC-I 学术术语 · 意中对照 · 闪卡同步</p>
        </div>

        <!-- 搜索框 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:16px">
          <input type="text" class="input-field" id="vocabSearch" placeholder="🔍 搜索单词或释义..." style="width:100%">
        </div>

        <!-- 筛选标签 -->
        <div class="anim-fade-in-up delay-2" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px" id="filterTags">
          ${this._filters.map(f => `
            <button class="btn btn-sm ${f.id === 'all' ? 'btn-primary' : 'btn-ghost'}" data-filter="${f.id}" style="font-size:13px">
              ${f.icon} ${f.name}
            </button>
          `).join("")}
        </div>

        <!-- 统计条 -->
        <div class="anim-fade-in-up delay-3" id="vocabStats" style="margin-bottom:16px;font-size:13px;color:var(--text-muted)"></div>

        <!-- 词汇列表 -->
        <div id="vocabList"></div>
      </div>
    `;

    // 加载数据
    this._allVocab = await this._loadVocab();

    // 渲染列表
    this._renderVocabList(container);

    // 绑定搜索
    const searchInput = container.querySelector("#vocabSearch");
    searchInput.addEventListener("input", Utils.debounce((e) => {
      this._searchKeyword = e.target.value.trim().toLowerCase();
      this._renderVocabList(container);
    }, 300));

    // 绑定筛选
    container.querySelectorAll("[data-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        this._currentFilter = btn.dataset.filter;
        container.querySelectorAll("[data-filter]").forEach(b => {
          b.classList.remove("btn-primary");
          b.classList.add("btn-ghost");
        });
        btn.classList.remove("btn-ghost");
        btn.classList.add("btn-primary");
        this._renderVocabList(container);
      });
    });
  },

  /**
   * 从 IndexedDB 加载词汇数据
   */
  async _loadVocab() {
    try {
      const data = await window.IDB.getAll("tolciVocab");
      data.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      return data;
    } catch (e) {
      console.error("[TolciVocab] 加载词汇失败:", e);
      return [];
    }
  },

  /**
   * 渲染词汇列表
   */
  _renderVocabList(container) {
    const listEl = container.querySelector("#vocabList");
    const statsEl = container.querySelector("#vocabStats");

    // 过滤
    let filtered = this._allVocab;
    if (this._currentFilter !== "all") {
      filtered = filtered.filter(v => v.subject === this._currentFilter);
    }
    if (this._searchKeyword) {
      filtered = filtered.filter(v =>
        (v.word || "").toLowerCase().includes(this._searchKeyword) ||
        (v.translation || "").toLowerCase().includes(this._searchKeyword)
      );
    }

    // 统计
    statsEl.textContent = `共 ${filtered.length} 个词汇${this._searchKeyword ? ` · 搜索"${this._searchKeyword}"` : ""}`;

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="empty-state" style="padding:48px 24px">
          <div class="empty-icon">📚</div>
          <h3>${this._searchKeyword ? "未找到匹配词汇" : "词汇本为空"}</h3>
          <p>${this._searchKeyword ? "试试其他关键词" : "在练习中右键点击意大利语单词即可添加"}</p>
        </div>
      `;
      return;
    }

    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", general: "通用" };
    const subjectColors = { math: "#3E4A5C", logic: "#5B7B9C", physics: "#D49A3D", chemistry: "#5B8C5A", general: "#A0522D" };
    const subjectIcons = { math: "📈", logic: "🔍", physics: "⚙️", chemistry: "🧪", general: "📖" };

    listEl.innerHTML = filtered.map((v, i) => `
      <div class="card anim-hidden" style="margin-bottom:12px;animation-delay:${i * 30}ms" data-vocab-id="${v.id}">
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <div style="flex:1">
              <div style="font-size:18px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif);margin-bottom:4px">
                ${Utils.escapeHtml(v.word || "")}
              </div>
              <div style="font-size:14px;color:var(--text-secondary);margin-bottom:6px">
                ${Utils.escapeHtml(v.translation || "")}
              </div>
            </div>
            <span class="badge badge-primary" style="font-size:11px;background:rgba(${this._hexToRgb(subjectColors[v.subject] || "#A0522D")},0.12);color:${subjectColors[v.subject] || "var(--color-primary)"};white-space:nowrap">
              ${subjectIcons[v.subject] || ""} ${subjectNames[v.subject] || v.subject || ""}
            </span>
          </div>
          ${v.context ? `
            <div style="background:var(--bg-input);padding:10px 14px;border-radius:8px;font-size:13px;color:var(--text-secondary);font-style:italic;margin-bottom:8px;line-height:1.6">
              "${Utils.escapeHtml(v.context)}"
            </div>
          ` : ""}
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:11px;color:var(--text-muted)">
              📅 ${Utils.formatDate(v.addedAt || Date.now())}${v.sourceId ? ` · 来源: ${v.sourceId}` : ""}
            </span>
            <div style="display:flex;gap:8px">
              <button class="btn btn-ghost btn-sm" onclick="TolciVocabModule._addToFlashcard('${v.id}')" style="font-size:12px">
                ${v.flashcardSynced ? "✓ 已同步" : "🃏 加入闪卡"}
              </button>
              <button class="btn btn-ghost btn-sm" onclick="TolciVocabModule._deleteVocab('${v.id}')" style="font-size:12px;color:var(--color-error)">删除</button>
            </div>
          </div>
        </div>
      </div>
    `).join("");

    // 触发动画
    listEl.querySelectorAll(".anim-hidden").forEach(el => {
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  /**
   * 加入闪卡复习系统
   */
  async _addToFlashcard(vocabId) {
    const vocab = this._allVocab.find(v => v.id === vocabId);
    if (!vocab) return;

    if (vocab.flashcardSynced) {
      Utils.toast("该词汇已同步到闪卡系统", "info");
      return;
    }

    try {
      // 同步到 B2 闪卡系统
      const flashcardId = `tolci_fc_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
      // 字段名必须和 B2 闪卡模块一致（word / translation / dueDate），
      // 否则写进去的卡在 flashcards.js 里显示为 undefined、也不会进复习队列
      const flashcard = {
        id: flashcardId,
        word: vocab.word,
        translation: vocab.translation,
        context: vocab.context || "",
        subject: vocab.subject,
        source: "tolci",
        sourceId: vocab.id,
        ...window.SM2.createCard(),
        createdAt: Date.now()
      };

      await window.IDB.set(window.IDB.STORES.flashcards, flashcardId, flashcard);

      // 更新词汇记录标记
      vocab.flashcardSynced = true;
      vocab.flashcardId = flashcardId;
      await window.IDB.set("tolciVocab", vocab.id, vocab);

      Utils.toast("已加入闪卡复习系统", "success");

      // 重新渲染
      this._renderVocabList(document.getElementById("mainContent"));
    } catch (e) {
      console.error("[TolciVocab] 加入闪卡失败:", e);
      Utils.toast("加入闪卡失败", "error");
    }
  },

  /**
   * 删除词汇
   */
  async _deleteVocab(vocabId) {
    if (!window.confirm("确定删除这个词汇吗？")) return;

    const vocab = this._allVocab.find(v => v.id === vocabId);
    if (vocab?.flashcardId) {
      await window.IDB.delete(window.IDB.STORES.flashcards, vocab.flashcardId);
    }
    await window.IDB.delete("tolciVocab", vocabId);
    this._allVocab = this._allVocab.filter(v => v.id !== vocabId);
    Utils.toast("已删除", "success");
    this._renderVocabList(document.getElementById("mainContent"));
  },

  /**
   * hex 转 rgb 字符串
   */
  _hexToRgb(hex) {
    const r = parseInt(hex.slice(1,3), 16);
    const g = parseInt(hex.slice(3,5), 16);
    const b = parseInt(hex.slice(5,7), 16);
    return `${r},${g},${b}`;
  }
};

/**
 * 静态方法：添加词汇到词汇本
 * 供其他模块（如右键菜单、练习模块）调用
 * @param {string} word - 意大利语单词
 * @param {string} translation - 中文释义
 * @param {string} context - 原始上下文句子
 * @param {string} subject - 来源学科
 * @param {string} sourceId - 来源 ID（题目ID等）
 */
TolciVocabModule.addToVocab = async function(word, translation, context, subject = "general", sourceId = "") {
  if (!word) return false;

  try {
    // 检查是否已存在
    const existing = await window.IDB.getAll("tolciVocab");
    const found = existing.find(v => v.word === word && v.subject === subject);
    if (found) {
      Utils.toast(`"${word}" 已在词汇本中`, "info", 2000);
      return false;
    }

    const vocabId = `tolci_v_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;
    const record = {
      id: vocabId,
      word: word.trim(),
      translation: translation || "",
      context: context || "",
      subject,
      sourceId,
      addedAt: Date.now(),
      flashcardSynced: false,
      flashcardId: null
    };

    await window.IDB.set("tolciVocab", vocabId, record);
    Utils.toast(`已添加 "${word}" 到词汇本`, "success", 2000);
    return true;
  } catch (e) {
    console.error("[TolciVocab] 添加词汇失败:", e);
    Utils.toast("添加词汇失败", "error");
    return false;
  }
};

window.TolciVocabModule = TolciVocabModule;
