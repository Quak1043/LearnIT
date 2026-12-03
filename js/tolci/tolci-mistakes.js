/* ============================================
 * TOLC-I 错题本模块
 * ============================================
 * 背景：TOLC-I 的错题数据一直在写，但整个仓库没有任何读取入口。
 *   - 写入点 1：js/tolci/tolci-practice.js:702 _recordMistake()  source="tolci-practice"
 *   - 写入点 2：js/tolci/tolci-mockexam.js:455 错题自动入库         source="tolci-mockexam"
 *   - store：js/utils/storage.js:25 tolciMistakes（DB_VERSION=5）
 * 本模块只读 tolciMistakes，提供：统计 / 学科筛选 / 卡片回看 / 重做 / 标记已解决。
 *
 * 【已知副作用 · 重做功能】
 * 重做走的是通用 quiz-engine，而 QuizEngine.handleChoice() 判错时会调
 * Utils.addMistake(...) 往 B2 错题本（mistakes store）里写一条 module="tolci:math" 之类的记录。
 * 也就是说：重做 TOLC 题答错后，B2 错题本会多出一条以 "tolci:学科" 分组的记录。
 * 这是可接受的（B2 错题本按 module 分组能正常显示），而且 TOLC 自己的 tolciMistakes
 * 不会因为重做而重复写入（QuizEngine 不写 tolciMistakes）。若以后想彻底隔离，
 * 需要给 QuizEngine 加一个"不记 B2 错题本"的开关，那属于 LEAD 的 js/modules/quiz-engine.js。
 * ============================================ */

const TolciMistakesModule = {
  // 学科配置：id 与题目数据里的 subject 取值一一对应（核实自 tolci-practice.js:31 _subjectConfig）
  _subjects: [
    { id: "math",      name: "数学", color: "#3E4A5C" },
    { id: "logic",     name: "逻辑", color: "#5B7B9C" },
    { id: "physics",   name: "物理", color: "#D49A3D" },
    { id: "chemistry", name: "化学", color: "#5B8C5A" },
    { id: "reading",   name: "阅读", color: "#A0522D" }
  ],

  _all: [],            // 当前全部错题（已按日期倒序）
  _filter: "all",      // all / unresolved / 学科 id
  _root: null,         // 本页内部根节点（#mainContent 复用，监听器必须绑在这层）
  _container: null,    // 外部容器（重渲染用）

  // 学科 id -> 题库数据（知识点 id 要翻译成中文名）
  _dataMap() {
    return {
      math: window.TolciMathData,
      logic: window.TolciLogicData,
      physics: window.TolciPhysicsData,
      chemistry: window.TolciChemistryData,
      reading: window.TolciReadingData
    };
  },

  _subjectInfo(id) {
    const info = this._subjects.find(s => s.id === id);
    return info || { id: id || "", name: id || "未知", color: "#8A8A8A" };
  },

  // topicId -> 中文知识点名；查不到就原样显示 id，不猜
  _topicName(subject, topicId) {
    if (!topicId) return "";
    const data = this._dataMap()[subject];
    const topics = data && Array.isArray(data.topics) ? data.topics : [];
    const t = topics.find(x => x.id === topicId);
    return t ? t.name : topicId;
  },

  _sourceLabel(source) {
    if (source === "tolci-practice") return "专项练习";
    if (source === "tolci-mockexam") return "全真模考";
    return "练习";
  },

  _esc(text) {
    return Utils.escapeHtml(text === undefined || text === null ? "" : String(text));
  },

  // 取某个答案索引对应的选项文本（越界/缺 options 时只显示字母）
  _optionText(record, index) {
    const opts = Array.isArray(record.options) ? record.options : [];
    const text = opts[index];
    return text === undefined || text === null ? "" : String(text);
  },

  /**
   * 渲染错题本页面
   * @param {HTMLElement} container - 主内容容器
   * @param {boolean} keepFilter - 保留当前筛选（标记已解决后重渲染用）；默认回到"全部"
   */
  async render(container, keepFilter) {
    this._container = container || document.getElementById("mainContent");
    // 从路由进页面时重置筛选；页面内操作引起的重渲染保留筛选，避免用户视角跳回顶部
    if (!keepFilter) this._filter = "all";

    // 读全部 TOLC 错题；读失败不能白屏，按空列表处理
    let all = [];
    try {
      all = await window.IDB.getAll(window.IDB.STORES.tolciMistakes);
    } catch (e) {
      console.error("[TolciMistakes] 读取错题失败:", e);
      all = [];
    }
    // 脏数据（没有 id 的老记录）先丢掉：按钮全靠 id 定位
    all = (all || []).filter(m => m && m.id);
    // 新的排前面
    all.sort((a, b) => (b.date || 0) - (a.date || 0));
    this._all = all;

    const total = all.length;
    const unresolved = all.filter(m => !m.resolved).length;
    const resolved = total - unresolved;

    // 学科筛选 tab（带计数）
    const isActive = (filter) => (this._filter === filter ? " active" : "");
    const subjectTabs = this._subjects.map(s => {
      const count = all.filter(m => m.subject === s.id).length;
      return '<button class="filter-tab' + isActive(s.id) + '" data-filter="' + s.id + '">' +
        this._esc(s.name) + ' (' + count + ')</button>';
    }).join("");

    // 有未解决错题的学科才给"重练本学科"入口
    const redoSubjectBtns = this._subjects.map(s => {
      const count = all.filter(m => m.subject === s.id && !m.resolved).length;
      if (count === 0) return "";
      return '<button class="btn btn-sm btn-ghost" data-action="redo-subject" data-subject="' + s.id +
        '" style="border:1px solid ' + s.color + ';color:' + s.color + '">🔁 重练' +
        this._esc(s.name) + ' (' + count + ')</button>';
    }).join("");

    this._container.innerHTML =
      '<div class="container-narrow" id="tolciMistakesRoot">' +
        '<div class="anim-fade-in-up" style="margin-bottom:20px">' +
          '<div style="display:flex;align-items:center;gap:12px">' +
            '<div style="width:44px;height:44px;border-radius:12px;background:#3E4A5C;display:flex;align-items:center;justify-content:center;font-size:22px;color:#FFF8F0;flex-shrink:0">❌</div>' +
            '<div>' +
              '<h2 style="margin:0;font-size:var(--fs-lg);color:#3E4A5C">TOLC-I 错题本</h2>' +
              '<p style="margin:2px 0 0;font-size:13px;color:var(--text-muted)">专项练习与全真模考里答错的题，都在这里</p>' +
            '</div>' +
          '</div>' +
        '</div>' +

        // 顶部统计：总数 / 未解决 / 已解决
        '<div class="anim-fade-in-up delay-1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px">' +
          '<div class="card card-body" style="text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:700;color:#3E4A5C;font-family:var(--font-serif)">' + total + '</div>' +
            '<div style="font-size:12px;color:var(--text-muted)">总错题</div>' +
          '</div>' +
          '<div class="card card-body" style="text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:700;color:var(--color-error);font-family:var(--font-serif)">' + unresolved + '</div>' +
            '<div style="font-size:12px;color:var(--text-muted)">未解决</div>' +
          '</div>' +
          '<div class="card card-body" style="text-align:center;padding:16px">' +
            '<div style="font-size:24px;font-weight:700;color:var(--color-success);font-family:var(--font-serif)">' + resolved + '</div>' +
            '<div style="font-size:12px;color:var(--text-muted)">已解决</div>' +
          '</div>' +
        '</div>' +

        // 筛选项
        '<div class="filter-tabs anim-fade-in-up delay-2">' +
          '<button class="filter-tab' + isActive("all") + '" data-filter="all">全部 (' + total + ')</button>' +
          '<button class="filter-tab' + isActive("unresolved") + '" data-filter="unresolved">未解决 (' + unresolved + ')</button>' +
          subjectTabs +
        '</div>' +

        // 重练本学科
        (redoSubjectBtns
          ? '<div class="anim-fade-in-up delay-3" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">' +
              '<span style="font-size:12px;color:var(--text-muted);align-self:center">重练本学科：</span>' +
              redoSubjectBtns +
            '</div>'
          : "") +

        '<div id="tolciMistakesList"></div>' +
      '</div>';

    this._root = this._container.querySelector("#tolciMistakesRoot");
    if (!this._root) return;

    // 监听器绑在本页内部根节点上：#mainContent 是复用的，绑那层会随每次进页面叠加
    this._root.addEventListener("click", (e) => this._handleClick(e));

    this._renderList();
  },

  /**
   * 事件委托：筛选 tab / 标记已解决 / 重做单题 / 重练本学科
   * @param {Event} e
   */
  _handleClick(e) {
    const target = e.target;
    if (!target || !target.closest) return;

    // 1) 筛选 tab
    const tab = target.closest(".filter-tab[data-filter]");
    if (tab && this._root && this._root.contains(tab)) {
      this._filter = tab.getAttribute("data-filter");
      const tabs = this._root.querySelectorAll(".filter-tab");
      for (let i = 0; i < tabs.length; i++) tabs[i].classList.remove("active");
      tab.classList.add("active");
      this._renderList();
      return;
    }

    // 2) 卡片按钮
    const btn = target.closest("[data-action]");
    if (!btn) return;
    const action = btn.getAttribute("data-action");

    if (action === "resolve") {
      this._resolveMistake(btn.getAttribute("data-id"));
      return;
    }

    if (action === "redo") {
      const record = this._all.find(m => m.id === btn.getAttribute("data-id"));
      if (record) this._startRedo([record]);
      return;
    }

    if (action === "redo-subject") {
      const subject = btn.getAttribute("data-subject");
      this._startRedoForSubject(subject);
    }
  },

  /**
   * 按当前筛选渲染列表
   */
  _renderList() {
    if (!this._root) return;
    const list = this._root.querySelector("#tolciMistakesList");
    if (!list) return;

    let mistakes = this._all;
    if (this._filter === "unresolved") {
      mistakes = mistakes.filter(m => !m.resolved);
    } else if (this._filter !== "all") {
      mistakes = mistakes.filter(m => m.subject === this._filter);
    }

    if (mistakes.length === 0) {
      list.innerHTML =
        '<div class="empty-state">' +
          '<div class="empty-icon">✅</div>' +
          '<h3>暂无 TOLC 错题</h3>' +
          '<p>' + (this._all.length > 0 ? "当前筛选下没有错题" : "去专项练习或全真模考里练几题吧") + '</p>' +
        '</div>';
      return;
    }

    list.innerHTML = mistakes.map(m => this._renderCard(m)).join("");
  },

  /**
   * 渲染单条错题卡片
   * @param {Object} m - tolciMistakes 记录
   */
  _renderCard(m) {
    const subject = this._subjectInfo(m.subject);
    const topicName = this._topicName(m.subject, m.topicId);
    const userLetter = m.userAnswerText || (typeof m.userAnswer === "number" ? String(m.userAnswer + 1) : "");
    const correctLetter = m.correctAnswerText || (typeof m.correctAnswer === "number" ? String(m.correctAnswer + 1) : "");
    const userOption = this._optionText(m, m.userAnswer);
    const correctOption = this._optionText(m, m.correctAnswer);
    const dateStr = m.date ? Utils.formatDate(m.date) : "";
    const idAttr = this._esc(m.id);

    const keywords = Array.isArray(m.keywords) ? m.keywords.filter(k => k) : [];

    return '<div class="card" style="margin-bottom:12px;' + (m.resolved ? "opacity:0.6" : "") + '">' +
      '<div class="card-body" style="padding:16px 20px">' +
        // 徽章行
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px">' +
          '<span class="badge" style="font-size:11px;background:' + subject.color + ';color:#FFF8F0">' + this._esc(subject.name) + '</span>' +
          (topicName ? '<span class="badge badge-primary" style="font-size:11px">📌 ' + this._esc(topicName) + '</span>' : "") +
          (m.resolved
            ? '<span class="badge badge-success">已解决</span>'
            : '<span class="badge badge-error">未解决</span>') +
          '<span class="badge badge-primary" style="font-size:11px">' + this._esc(this._sourceLabel(m.source)) + '</span>' +
          (dateStr ? '<span style="margin-left:auto;font-size:12px;color:var(--text-muted)">' + this._esc(dateStr) + '</span>' : "") +
        '</div>' +
        // 题干
        '<p style="font-weight:600;margin:0 0 10px;line-height:1.6">' + this._esc(m.question) + '</p>' +
        // 你的答案
        '<p style="color:var(--color-error);font-size:14px;margin:0 0 4px">你的答案：' +
          this._esc(userLetter) + (userOption ? " · " + this._esc(userOption) : "") + '</p>' +
        // 正确答案
        '<p style="color:var(--color-success);font-size:14px;margin:0 0 8px">正确答案：' +
          this._esc(correctLetter) + (correctOption ? " · " + this._esc(correctOption) : "") + '</p>' +
        // 解析
        (m.explanation
          ? '<div class="explanation-card" style="margin-top:8px"><p style="margin:0">' + this._esc(m.explanation) + '</p></div>'
          : "") +
        // 关键词
        (keywords.length
          ? '<p style="font-size:12px;color:var(--text-muted);margin:8px 0 0">意语关键词：' +
              keywords.map(k => this._esc(k)).join(" / ") + '</p>'
          : "") +
        // 操作
        '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px">' +
          '<button class="btn btn-sm btn-primary" data-action="redo" data-id="' + idAttr + '">🔁 重做这道</button>' +
          (m.resolved
            ? ""
            : '<button class="btn btn-sm btn-secondary" data-action="resolve" data-id="' + idAttr + '">✅ 标记已解决</button>') +
        '</div>' +
      '</div>' +
    '</div>';
  },

  /**
   * 把一条 tolciMistakes 记录还原成 QuizEngine 认得的题目对象
   * TOLC 原始字段：options + correctAnswer(数字索引)
   * QuizEngine 判分读 q.correct !== undefined ? q.correct : q.answer，所以塞 correct 即可
   * @param {Object} m
   * @returns {Object}
   */
  _toQuestion(m) {
    return {
      id: m.questionId || m.id,
      question: m.question || "",
      options: Array.isArray(m.options) ? m.options : [],
      correct: typeof m.correctAnswer === "number" ? m.correctAnswer : 0,
      explanation: m.explanation || "",
      // topic 会被 QuizEngine 同步写进 B2 错题本的 topic 字段，带上更好查
      topic: m.topicId || "",
      type: "choice"
    };
  },

  /**
   * 重做一组错题（丢给通用 QuizEngine）
   * @param {Array} records - tolciMistakes 记录数组
   */
  _startRedo(records) {
    const main = document.getElementById("mainContent");
    if (!main || !window.QuizEngine) {
      Utils.toast("练习引擎未就绪", "error");
      return;
    }
    const questions = records.map(m => this._toQuestion(m));
    if (questions.length === 0) return;
    // module 统一用 "tolci:" + 学科：自适应出题按它记权重，也和 tolci-practice 的 module 命名保持一致
    const subject = records[0].subject || "unknown";
    window.QuizEngine.start(main, questions, { module: "tolci:" + subject });
  },

  /**
   * 重练本学科：该 subject 未解决错题（最多 20 条，同题只留最新一条）
   * @param {string} subject - math/logic/physics/chemistry/reading
   */
  _startRedoForSubject(subject) {
    // 同一道题可能错了好几次，按 questionId 去重，只保留最新（列表已按日期倒序）
    const seen = {};
    const picked = [];
    this._all.forEach(m => {
      if (m.subject !== subject || m.resolved) return;
      const key = m.questionId || m.id;
      if (seen[key]) return;
      seen[key] = true;
      picked.push(m);
    });
    const records = picked.slice(0, 20);
    if (records.length === 0) {
      Utils.toast("该学科没有未解决的错题", "info");
      return;
    }
    this._startRedo(records);
  },

  /**
   * 标记已解决：resolved 改 true 后写回 IndexedDB，再重渲染本页
   * @param {string} id - 错题记录 id
   */
  async _resolveMistake(id) {
    const record = this._all.find(m => m.id === id);
    if (!record) return;
    record.resolved = true;
    record.resolvedAt = Date.now();
    try {
      await window.IDB.set(window.IDB.STORES.tolciMistakes, record.id, record);
    } catch (e) {
      console.error("[TolciMistakes] 写回错题失败:", e);
      Utils.toast("保存失败，请重试", "error");
      return;
    }
    Utils.toast("已标记为已解决", "success");
    // 整页重渲染：统计数字和"重练本学科"按钮都要跟着变；keepFilter=true 让用户停在原来的筛选上
    await this.render(this._container, true);
  }
};

window.TolciMistakesModule = TolciMistakesModule;
