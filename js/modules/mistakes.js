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

    list.innerHTML = mistakes.map((m, i) => `
      <div class="card anim-fade-in-up" style="margin-bottom:12px;${m.resolved ? "opacity:0.6" : ""}">
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px">
            <span class="badge ${m.resolved ? "badge-success" : "badge-error"}">${m.resolved ? "已解决" : "未解决"}</span>
            ${m.module ? `<span class="badge badge-primary" style="font-size:11px">${m.module}</span>` : ""}
          </div>
          <p style="font-weight:600;margin-bottom:8px">${Utils.escapeHtml(m.question)}</p>
          <p style="color:var(--color-error);font-size:14px;margin-bottom:4px">你的答案：${Utils.escapeHtml(String(m.userAnswer))}</p>
          <p style="color:var(--color-success);font-size:14px;margin-bottom:8px">正确答案：${Utils.escapeHtml(String(m.correctAnswer))}</p>
          ${m.explanation ? `<div class="explanation-card" style="margin-top:8px"><p>${Utils.escapeHtml(m.explanation)}</p></div>` : ""}
          ${m.topic ? `<p style="font-size:12px;color:var(--text-muted);margin-top:8px">知识点：${m.topic}</p>` : ""}
          ${!m.resolved ? `<button class="btn btn-sm btn-secondary" style="margin-top:8px" onclick="MistakesModule.resolve('${m.id}')">标记已解决</button>` : ""}
        </div>
      </div>
    `).join("");
  },

  async resolve(id) {
    await Utils.resolveMistake(id);
    Utils.toast("已标记为已解决", "success");
    this.render(document.getElementById("mainContent"));
  }
};

window.MistakesModule = MistakesModule;
