/* ============================================
 * 文化阅读模块
 * ============================================ */

const CultureModule = {
  articles: [],
  currentArticle: null,
  currentQuestionIndex: 0,

  async render(container) {
    if (!window.CultureData || !window.CultureData.articles) {
      container.innerHTML = `<div class="empty-state"><p>文化数据未加载</p></div>`;
      return;
    }
    this.articles = window.CultureData.articles;

    container.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">文化阅读</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">意大利历史、艺术、社会与习俗</p>

        <div class="home-grid" id="articlesGrid"></div>
      </div>
    `;

    this.renderArticleList();
  },

  renderArticleList() {
    const grid = document.getElementById("articlesGrid");
    grid.innerHTML = this.articles.map((article, i) => `
      <div class="module-card anim-hidden" style="animation-delay:${(i+1)*60}ms" onclick="CultureModule.readArticle('${article.id}')">
        <div class="module-card-icon">${this.getCategoryIcon(article.category)}</div>
        <h3>${Utils.escapeHtml(article.title)}</h3>
        <p>${article.category}</p>
        <div class="module-card-meta">
          <span class="badge badge-primary">${article.questions.length} 题</span>
        </div>
      </div>
    `).join("");

    // 触发动画
    setTimeout(() => {
      document.querySelectorAll("#articlesGrid .anim-hidden").forEach(el => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    }, 100);
  },

  getCategoryIcon(category) {
    const icons = {
      "艺术": "🏛️",
      "社会": "👥",
      "习俗": "🎉",
      "地理": "🗺️",
      "经济": "💼",
      "教育": "📚"
    };
    return icons[category] || "📖";
  },

  readArticle(articleId) {
    this.currentArticle = this.articles.find(a => a.id === articleId);
    if (!this.currentArticle) return;

    this.currentQuestionIndex = 0;

    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container container-narrow">
        <button class="btn btn-link" style="margin-bottom:16px;padding:0" onclick="CultureModule.render(document.getElementById('mainContent'))">
          ← 返回列表
        </button>

        <div class="card anim-fade-in-up" style="margin-bottom:24px">
          <div class="card-body">
            <h2 style="margin-bottom:8px">${Utils.escapeHtml(this.currentArticle.title)}</h2>
            <span class="badge badge-primary">${this.currentArticle.category}</span>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="card-body" style="line-height:1.8;white-space:pre-line">
            ${Utils.escapeHtml(this.currentArticle.text)}
          </div>
        </div>

        <div id="readingQuiz"></div>
      </div>
    `;

    this.renderQuiz();
  },

  renderQuiz() {
    const quiz = document.getElementById("readingQuiz");
    const q = this.currentArticle.questions[this.currentQuestionIndex];

    quiz.innerHTML = `
      <div class="card anim-fade-in-up">
        <div class="card-body">
          <div style="font-size:14px;color:var(--text-muted);margin-bottom:12px">
            问题 ${this.currentQuestionIndex + 1} / ${this.currentArticle.questions.length}
          </div>
          <div style="font-size:18px;margin-bottom:16px">${Utils.escapeHtml(q.question)}</div>
          <div id="quizOptions"></div>
        </div>
      </div>

      <div id="quizResult" style="display:none;margin-top:20px"></div>
    `;

    // 渲染选项
    if (q.options) {
      const optionsArea = document.getElementById("quizOptions");
      optionsArea.innerHTML = q.options.map((opt, i) => `
        <button class="quiz-option" data-index="${i}" onclick="CultureModule.selectAnswer(${i})">
          <span class="option-letter">${String.fromCharCode(65+i)}</span>
          <span class="option-text">${Utils.escapeHtml(opt)}</span>
        </button>
      `).join("");
    } else if (q.type === "truefalse") {
      const optionsArea = document.getElementById("quizOptions");
      optionsArea.innerHTML = `
        <button class="quiz-option" data-index="0" onclick="CultureModule.selectAnswer(0)">
          <span class="option-letter">V</span>
          <span class="option-text">正确 (Vero)</span>
        </button>
        <button class="quiz-option" data-index="1" onclick="CultureModule.selectAnswer(1)">
          <span class="option-letter">F</span>
          <span class="option-text">错误 (Falso)</span>
        </button>
      `;
    }
  },

  selectAnswer(index) {
    const q = this.currentArticle.questions[this.currentQuestionIndex];
    const buttons = document.querySelectorAll(".quiz-option");
    
    buttons.forEach(btn => btn.disabled = true);

    let isCorrect;
    if (q.type === "truefalse") {
      isCorrect = (index === 0 && q.correct === true) || (index === 1 && q.correct === false);
    } else {
      isCorrect = index === q.correct;
    }

    buttons[index].classList.add(isCorrect ? "correct" : "wrong");
    if (!isCorrect && q.options) {
      buttons[q.correct].classList.add("correct");
    }

    // 显示解析
    const resultDiv = document.getElementById("quizResult");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      <div class="card" style="${isCorrect ? 'border-left:4px solid var(--color-success)' : 'border-left:4px solid var(--color-error)'}">
        <div class="card-body">
          <div style="font-weight:600;margin-bottom:8px">${isCorrect ? "✅ 正确！" : "❌ 错误"}</div>
          ${q.explanation ? `<div style="margin-bottom:8px">${Utils.escapeHtml(q.explanation)}</div>` : ""}
          ${q.tip ? `<div style="font-size:13px;color:var(--color-primary)">💡 ${q.tip}</div>` : ""}
          <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="CultureModule.nextQuestion()">
            ${this.currentQuestionIndex < this.currentArticle.questions.length - 1 ? "下一题" : "完成"}
          </button>
        </div>
      </div>
    `;
  },

  nextQuestion() {
    if (this.currentQuestionIndex < this.currentArticle.questions.length - 1) {
      this.currentQuestionIndex++;
      this.renderQuiz();
    } else {
      this.showCompletion();
    }
  },

  showCompletion() {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container container-narrow">
        <div class="card anim-fade-in-up" style="text-align:center;padding:40px 20px">
          <div style="font-size:64px;margin-bottom:20px">📖</div>
          <h2 style="margin-bottom:12px">阅读完成！</h2>
          <p class="text-muted" style="margin-bottom:24px">${this.currentArticle.title}</p>
          <div style="display:flex;gap:12px;justify-content:center">
            <button class="btn btn-secondary" onclick="CultureModule.render(document.getElementById('mainContent'))">返回列表</button>
            <button class="btn btn-primary" onclick="CultureModule.readArticle('${this.currentArticle.id}')">重读一遍</button>
          </div>
        </div>
      </div>
    `;
  },

  // 原来这里有个 renderDetail 占位方法，路由 culture-detail 从没有任何入口跳过去，
  // 已连同路由一起删掉；文化阅读的详情就是 readArticle()。
};

window.CultureModule = CultureModule;
