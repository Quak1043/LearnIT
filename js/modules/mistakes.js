/* ============================================
 * B2 错题本模块
 * ============================================ */

const MistakesModule = {
  _filter: "all",

  async render(container) {
    const allMistakes = await window.IDB.getAll(window.IDB.STORES.mistakes);
    const unresolved = allMistakes.filter(m => !m.resolved);

    // 按模块分组
    const modules = {};
    allMistakes.forEach(m => {
      const key = m.module || "other";
      if (!modules[key]) modules[key] = [];
      modules[key].push(m);
    });

    const moduleNames = {
      grammar: "语法", reading: "阅读", listening: "听力", writing: "写作",
      speaking: "口语", mockexam: "模考", dictation: "听写",
      conjugation: "动词变位", prepositions: "介词", culture: "文化阅读"
    };

    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">错题本</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:16px">共 ${allMistakes.length} 道错题，${unresolved.length} 道未解决</p>

        <!-- 筛选标签 -->
        <div class="filter-tabs anim-fade-in-up delay-2">
          <button class="filter-tab active" data-filter="all" onclick="MistakesModule.filterMistakes('all', event)">全部 (${allMistakes.length})</button>
          <button class="filter-tab" data-filter="unresolved" onclick="MistakesModule.filterMistakes('unresolved', event)">未解决 (${unresolved.length})</button>
          ${Object.entries(modules).map(([key, items]) => 
            `<button class="filter-tab" data-filter="${key}" onclick="MistakesModule.filterMistakes('${key}', event)">${moduleNames[key] || key} (${items.length})</button>`
          ).join("")}
        </div>

        <div id="mistakesList"></div>
      </div>
    `;

    this._allMistakes = allMistakes;
    this.renderList();
  },

  filterMistakes(filter, evt) {
    this._filter = filter;
    document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
    // 原来靠隐式全局 event，部分浏览器/严格模式下 event 为 undefined 会抛错
    const tab = (evt && evt.target) || document.querySelector(`.filter-tab[data-filter="${filter}"]`);
    if (tab && tab.classList) tab.classList.add("active");
    this.renderList();
  },

  renderList() {
    let mistakes = this._allMistakes;
    if (this._filter === "unresolved") {
      mistakes = mistakes.filter(m => !m.resolved);
    } else if (this._filter !== "all") {
      mistakes = mistakes.filter(m => m.module === this._filter);
    }

    const list = document.getElementById("mistakesList");
    if (!list) return;

    if (mistakes.length === 0) {
      list.innerHTML = `<div class="empty-state"><div class="empty-icon">✅</div><h3>暂无错题</h3><p>继续保持！</p></div>`;
      return;
    }

    list.innerHTML = mistakes.map((m, i) => {
      // 早期错题记录没有存原始题目（questionId / options 都是 null），没法还原成可答题的题目对象
      const canRedo = !!(m.questionId || m.options);
      const idKey = this._safeKey(m.id);
      const modKey = this._safeKey(m.module);

      // 操作按钮：重做这道 / 重练本类 / 标记已解决
      let actions = "";
      if (!m.resolved) {
        actions = '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">';
        actions += canRedo
          ? '<button class="btn btn-sm btn-primary" onclick="MistakesModule.redo(\'' + idKey + '\')">重做这道</button>'
          : '<button class="btn btn-sm btn-primary" disabled title="这条错题记录较早，未存原始题目">重做这道</button>';
        actions += '<button class="btn btn-sm btn-secondary" onclick="MistakesModule.retryModule(\'' + modKey + '\')">重练本类</button>';
        actions += '<button class="btn btn-sm btn-secondary" onclick="MistakesModule.resolve(\'' + idKey + '\')">标记已解决</button>';
        actions += '</div>';
      }

      return `
      <div class="card anim-fade-in-up" style="margin-bottom:12px;${m.resolved ? "opacity:0.6" : ""}">
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <span class="badge ${m.resolved ? "badge-success" : "badge-error"}">${m.resolved ? "已解决" : "未解决"}</span>
            ${m.module ? `<span class="badge badge-primary" style="font-size:11px">${Utils.escapeHtml(m.module)}</span>` : ""}
          </div>
          <p style="font-weight:600;margin-bottom:8px">${Utils.escapeHtml(m.question)}</p>
          <p style="color:var(--color-error);font-size:14px;margin-bottom:4px">你的答案：${Utils.escapeHtml(String(m.userAnswer))}</p>
          <p style="color:var(--color-success);font-size:14px;margin-bottom:8px">正确答案：${Utils.escapeHtml(String(m.correctAnswer))}</p>
          ${m.explanation ? `<div class="explanation-card" style="margin-top:8px"><p>${Utils.escapeHtml(m.explanation)}</p></div>` : ""}
          ${m.topic ? `<p style="font-size:12px;color:var(--text-muted);margin-top:8px">知识点：${Utils.escapeHtml(m.topic)}</p>` : ""}
          ${actions}
        </div>
      </div>
      `;
    }).join("");
  },

  // 把 id / 模块名塞进 onclick 字符串里用的安全化处理（防引号截断）
  _safeKey(v) {
    return String(v === undefined || v === null ? "" : v)
      .replace(/\\/g, "\\\\")
      .replace(/'/g, "\\'");
  },

  // 把一条错题记录还原成 quiz-engine 能吃的题目对象
  _toQuestion(m) {
    const hasOptions = Array.isArray(m.options) && m.options.length > 0;
    return {
      id: m.questionId || m.id,
      question: m.question,
      options: hasOptions ? m.options : undefined,
      // correct 为 null 时不能直接传 undefined 以外的值，否则会被当成"答案就是 null"
      correct: m.correct === null || m.correct === undefined ? undefined : m.correct,
      type: m.type || (hasOptions ? "choice" : "fill"),
      explanation: m.explanation || "",
      topic: m.topic || ""
    };
  },

  // 重做一道错题：用原始题目信息重新走一遍 QuizEngine
  async redo(id) {
    const all = this._allMistakes || [];
    const m = all.find(x => x.id === id);
    if (!m) {
      Utils.toast("没找到这条错题", "error");
      return;
    }
    if (!m.questionId && !m.options) {
      Utils.toast("这条错题记录较早，未存原始题目", "error");
      return;
    }

    const main = document.getElementById("mainContent");
    if (!main) return;

    // 单题练习：QuizEngine 的 complete() 里"再来一组"用的就是这里的数组，单元素不会崩
    await window.QuizEngine.start(main, [this._toQuestion(m)], {
      module: m.module || "unknown",
      showTip: false,
      onComplete: () => this._patchBackButton(main)
    });
  },

  // 重练本类：同类且有原始题目的未解决错题（最多 20 条）一起再来一遍
  async retryModule(moduleName) {
    const all = this._allMistakes || [];
    const seen = {};
    const picked = [];
    all.forEach(m => {
      if (m.resolved) return;
      if (m.module !== moduleName) return;
      if (!m.questionId) return;
      if (seen[m.questionId]) return; // 同一道题错多次只练一次
      seen[m.questionId] = true;
      picked.push(m);
    });

    if (picked.length === 0) {
      Utils.toast("这类错题没有存原始题目，无法重做", "error");
      return;
    }

    const questions = picked.slice(0, 20).map(m => this._toQuestion(m));
    const main = document.getElementById("mainContent");
    if (!main) return;

    await window.QuizEngine.start(main, questions, {
      module: moduleName,
      showTip: false,
      onComplete: () => this._patchBackButton(main)
    });
  },

  // 重做结束后 QuizEngine 的"返回"按钮走的是 App.goBack()，会跳回上一个路由而不是错题本，
  // 这里把它改成直接回错题本
  _patchBackButton(main) {
    if (!main) return;
    const btns = main.querySelectorAll("button");
    for (let i = 0; i < btns.length; i++) {
      const b = btns[i];
      if (b.textContent && b.textContent.trim() === "返回") {
        b.textContent = "返回错题本";
        b.setAttribute("onclick", "MistakesModule.render(document.getElementById('mainContent'))");
        break;
      }
    }
  },

  async resolve(id) {
    await Utils.resolveMistake(id);
    Utils.toast("已标记为已解决", "success");
    this.render(document.getElementById("mainContent"));
  }
};

window.MistakesModule = MistakesModule;
