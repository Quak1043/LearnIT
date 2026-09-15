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
        </div>
        <div class="card anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="card-body" style="line-height:1.8;font-family:var(--font-serif);font-size:var(--fs-md);color:var(--text-primary)">
            ${passage.text.split("\n\n").map(p => `<p style="margin-bottom:16px">${p}</p>`).join("")}
          </div>
        </div>
        <div class="anim-fade-in-up delay-2">
          <button class="btn btn-primary btn-lg" style="width:100%" onclick="ReadingModule.startQuestions('${passage.id}')">开始答题 (${passage.questions.length} 题)</button>
        </div>
      </div>
    `;
    this._currentPassage = passage;
  },

  startQuestions(passageId) {
    const passage = window.ReadingData.passages.find(p => p.id === passageId);
    if (!passage) return;
    const main = document.getElementById("mainContent");
    QuizEngine.start(main, passage.questions, {
      module: "reading",
      showTip: true
    });
  }
};

window.ReadingModule = ReadingModule;
