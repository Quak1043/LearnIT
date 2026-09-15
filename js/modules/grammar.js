/* ============================================
 * B2 语法练习模块
 * ============================================ */

const GrammarModule = {
  _selectedCategory: null,

  render(container) {
    const cats = window.GrammarData?.categories || [];
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">语法专项练习</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">选择语法分类开始练习</p>
        <div id="grammarList"></div>
      </div>
    `;

    const list = container.querySelector("#grammarList");
    cats.forEach((cat, i) => {
      const el = document.createElement("div");
      el.className = "list-item anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="list-item-icon" style="font-size:24px">${cat.icon}</div>
        <div class="list-item-content">
          <div class="list-item-title">${cat.name} <span style="font-family:var(--font-serif);font-style:italic;color:var(--text-muted);font-weight:400">— ${cat.nameIt}</span></div>
          <div class="list-item-subtitle">${cat.description}</div>
        </div>
        <span class="badge badge-primary">${cat.questionCount} 题</span>
      `;
      el.addEventListener("click", () => this.startCategory(cat.id));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  startCategory(catId) {
    const allQuestions = window.GrammarData?.questions?.[catId] || [];
    if (allQuestions.length === 0) {
      Utils.toast("该分类暂无题目", "warning");
      return;
    }
    const main = document.getElementById("mainContent");
    QuizEngine.start(main, allQuestions, {
      module: "grammar",
      showTip: true
    });
  },

  // 语法详解页
  renderDetail(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <h2 style="margin-bottom:16px" class="anim-fade-in-up">语法详解</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">选择知识点查看详细讲解</p>
        <div id="grammarDetailList"></div>
      </div>
    `;

    const explanations = window.GrammarData?.explanations || {};
    const list = container.querySelector("#grammarDetailList");
    let i = 0;
    Object.entries(explanations).forEach(([key, exp]) => {
      const el = document.createElement("div");
      el.className = "list-item anim-hidden";
      el.style.animationDelay = `${i * 40}ms`;
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="list-item-icon">📖</div>
        <div class="list-item-content">
          <div class="list-item-title">${exp.title}</div>
        </div>
        <span style="color:var(--text-muted)">›</span>
      `;
      el.addEventListener("click", () => this.showDetail(key));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
      i++;
    });
  },

  showDetail(key) {
    const exp = window.GrammarData?.explanations?.[key];
    if (!exp) return;

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-fade-in-up" style="margin-bottom:16px">
          <div class="card-body">
            <h2 style="margin-bottom:16px">${exp.title}</h2>
            <div style="line-height:1.8;color:var(--text-secondary)">${exp.content}</div>
          </div>
        </div>
        ${exp.examples ? `
          <div class="card anim-fade-in-up delay-1" style="margin-bottom:16px">
            <div class="card-body">
              <h3 style="margin-bottom:12px">例句</h3>
              ${exp.examples.map(ex => `<p style="font-family:var(--font-serif);font-style:italic;color:var(--color-primary);margin-bottom:8px;font-size:var(--fs-md)">${ex}</p>`).join("")}
            </div>
          </div>
        ` : ""}
        ${exp.notes ? `
          <div class="card anim-fade-in-up delay-2">
            <div class="card-body">
              <h3 style="margin-bottom:12px">注意事项</h3>
              <ul style="padding-left:20px;color:var(--text-secondary)">
                ${exp.notes.map(n => `<li style="margin-bottom:8px">${n}</li>`).join("")}
              </ul>
            </div>
          </div>
        ` : ""}
        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up delay-3">
          <button class="btn btn-secondary" onclick="App.goBack()">返回</button>
        </div>
      </div>
    `;
  }
};

window.GrammarModule = GrammarModule;
