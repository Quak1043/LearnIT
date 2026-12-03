/* ============================================
 * 介词搭配练习模块
 * ============================================ */

const PrepositionsModule = {
  questions: [],
  currentIndex: 0,
  correctCount: 0,
  totalCount: 0,

  async render(container) {
    // 加载数据
    if (!window.PrepositionsData || !window.PrepositionsData.questions) {
      container.innerHTML = `<div class="empty-state"><p>介词数据未加载</p></div>`;
      return;
    }
    this.questions = window.PrepositionsData.questions;

    container.innerHTML = `
      <div class="container container-narrow">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">介词搭配</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">介词和固定搭配专项练习</p>

        <div class="card anim-fade-in-up delay-2" style="margin-bottom:16px">
          <div class="card-body">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-weight:600">选择分类</span>
              <select id="categorySelect" style="padding:8px;border-radius:6px;border:1px solid var(--border-color)" onchange="PrepositionsModule.filterByCategory()">
                <option value="">全部</option>
                <option value="simple">简单介词</option>
                <option value="articled">缩合介词</option>
                <option value="verbs">动词+介词</option>
                <option value="fixed">固定搭配</option>
              </select>
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:20px">
          <div class="card-body">
            <div style="font-size:14px;color:var(--text-muted);margin-bottom:8px">
              <span id="currentNum">1</span> / <span id="totalNum">${this.questions.length}</span>
            </div>
            <div style="font-size:18px;margin-bottom:16px;line-height:1.6" id="questionText"></div>
            <div id="optionsArea"></div>
          </div>
        </div>

        <div id="explanationArea" style="display:none;margin-bottom:20px"></div>

        <div class="grid-2 anim-fade-in-up delay-4">
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:24px;font-weight:700;color:var(--color-primary)" id="correctCount">0</div>
              <div style="font-size:13px;color:var(--text-muted)">正确</div>
            </div>
          </div>
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:24px;font-weight:700;color:var(--color-primary)" id="accuracyDisplay">0%</div>
              <div style="font-size:13px;color:var(--text-muted)">正确率</div>
            </div>
          </div>
        </div>
      </div>
    `;

    this.filteredQuestions = [...this.questions];
    this.renderQuestion();
  },

  filterByCategory() {
    const category = document.getElementById("categorySelect").value;
    if (category) {
      this.filteredQuestions = this.questions.filter(q => q.category === category);
    } else {
      this.filteredQuestions = [...this.questions];
    }
    this.currentIndex = 0;
    this.correctCount = 0;
    this.totalCount = 0;
    document.getElementById("totalNum").textContent = this.filteredQuestions.length;
    this.renderQuestion();
  },

  renderQuestion() {
    if (this.filteredQuestions.length === 0) {
      document.getElementById("questionText").textContent = "该分类暂无题目";
      document.getElementById("optionsArea").innerHTML = "";
      return;
    }

    const q = this.filteredQuestions[this.currentIndex];
    document.getElementById("currentNum").textContent = this.currentIndex + 1;
    document.getElementById("questionText").textContent = q.question;

    // 渲染选项
    const optionsArea = document.getElementById("optionsArea");
    optionsArea.innerHTML = q.options.map((opt, i) => `
      <button class="quiz-option" data-index="${i}" onclick="PrepositionsModule.selectOption(${i})">
        <span class="option-letter">${String.fromCharCode(65+i)}</span>
        <span class="option-text">${opt}</span>
      </button>
    `).join("");

    document.getElementById("explanationArea").style.display = "none";
  },

  selectOption(index) {
    const q = this.filteredQuestions[this.currentIndex];
    const buttons = document.querySelectorAll(".quiz-option");
    
    // 禁用所有按钮
    buttons.forEach(btn => btn.disabled = true);

    // 判断对错
    const isCorrect = index === q.correct;
    buttons[index].classList.add(isCorrect ? "correct" : "wrong");
    if (!isCorrect) {
      buttons[q.correct].classList.add("correct");
    }

    this.totalCount++;
    if (isCorrect) {
      this.correctCount++;
    } else {
      // 记录错题
      this.saveMistake(q, index);
    }

    // 显示解析
    const explanationArea = document.getElementById("explanationArea");
    explanationArea.style.display = "block";
    explanationArea.innerHTML = `
      <div class="card" style="${isCorrect ? 'border-left:4px solid var(--color-success)' : 'border-left:4px solid var(--color-error)'}">
        <div class="card-body">
          <div style="font-weight:600;margin-bottom:8px">${isCorrect ? "✅ 正确！" : "❌ 错误"}</div>
          <div style="margin-bottom:8px">${q.explanation}</div>
          ${q.tip ? `<div style="font-size:13px;color:var(--color-primary)">💡 ${q.tip}</div>` : ""}
          <button class="btn btn-primary btn-sm" style="margin-top:12px" onclick="PrepositionsModule.nextQuestion()">下一题</button>
        </div>
      </div>
    `;

    // 更新统计
    document.getElementById("correctCount").textContent = this.correctCount;
    const accuracy = Math.round((this.correctCount / this.totalCount) * 100);
    document.getElementById("accuracyDisplay").textContent = accuracy + "%";
  },

  nextQuestion() {
    if (this.currentIndex < this.filteredQuestions.length - 1) {
      this.currentIndex++;
      this.renderQuestion();
    } else {
      // 练习完成
      this.showCompletion();
    }
  },

  showCompletion() {
    const main = document.getElementById("mainContent");
    const accuracy = Math.round((this.correctCount / this.totalCount) * 100);
    
    main.innerHTML = `
      <div class="container container-narrow">
        <div class="card anim-fade-in-up" style="text-align:center;padding:40px 20px">
          <div style="font-size:64px;margin-bottom:20px">🎉</div>
          <h2 style="margin-bottom:12px">练习完成！</h2>
          <p class="text-muted" style="margin-bottom:24px">你已完成本轮介词搭配练习</p>
          <div style="font-size:48px;font-weight:700;color:var(--color-primary);margin-bottom:24px">${accuracy}%</div>
          <div style="display:flex;gap:12px;justify-content:center">
            <button class="btn btn-primary" onclick="PrepositionsModule.render(document.getElementById('mainContent'))">再练一次</button>
            <button class="btn btn-secondary" onclick="App.navigate('home')">返回首页</button>
          </div>
        </div>
      </div>
    `;
  },

  async saveMistake(question, userIndex) {
    await Utils.addMistake({
      module: "prepositions",
      topic: question.category || "",
      question: question.question,
      userAnswer: question.options[userIndex],
      correctAnswer: question.options[question.correct],
      explanation: question.explanation || "",
      // 原始题目信息：错题本「重做这道」靠它还原整道选择题
      questionId: question.id || null,
      options: question.options || null,
      correct: question.correct,
      type: question.type || "choice",
      passageId: question.passageId || null
    });
  }
};

window.PrepositionsModule = PrepositionsModule;
