/* ============================================
 * 共享练习引擎 - 所有练习模块的通用答题逻辑
 * ============================================ */

const QuizEngine = {
  /**
   * 启动一组练习题
   * @param {HTMLElement} container - 渲染容器
   * @param {Array} questions - 题目数组
   * @param {Object} options - 配置
   *   module: 模块名(用于记录日志) 
   *   showTip: 是否显示答题技巧
   *   onComplete: 完成回调
   *   allowReview: 是否允许查看回顾
   */
  async start(container, questions, options = {}) {
    this._container = container;
    this._originalQuestions = questions;
    // 自适应出题：做错过的、正确率低的题优先出现；没有历史时等价于随机
    const token = (this._startToken = (this._startToken || 0) + 1);
    if (window.Adaptive) await window.Adaptive.init();
    // await 期间用户可能已经切页：容器被 App.navigate 换成别的页面了，就别再往上写
    if (token !== this._startToken || !container.isConnected) return;
    this._questions = window.Adaptive
      ? window.Adaptive.order(options.module || "unknown", questions)
      : Utils.shuffle(questions);
    this._currentIndex = 0;
    this._correctCount = 0;
    this._answers = [];
    this._options = options;
    this._startTime = Date.now();
    this._questionStartTime = Date.now();
    // 清掉上一组遗留的解释定时器：答题后 600ms 内切页，旧定时器会在新页面上乱写 DOM
    if (this._explainTimer) { clearTimeout(this._explainTimer); this._explainTimer = null; }

    this.renderQuestion();
  },

  renderQuestion() {
    if (this._explainTimer) { clearTimeout(this._explainTimer); this._explainTimer = null; }
    const q = this._questions[this._currentIndex];
    const total = this._questions.length;
    const current = this._currentIndex + 1;
    const progress = (current / total) * 100;

    this._container.innerHTML = `
      <div class="container-narrow">
        <div class="quiz-container">
          <!-- 进度信息 -->
          <div class="quiz-progress-info anim-fade-in">
            <span>第 ${current} / ${total} 题</span>
            <span>正确：${this._correctCount}</span>
          </div>
          <div class="progress-bar" style="margin-bottom:24px">
            <div class="progress-fill" style="width:${progress}%"></div>
          </div>

          <!-- 题目卡片 -->
          <div class="quiz-card anim-fade-in-up" id="quizCard">
            <div class="quiz-question">
              ${Utils.escapeHtml(q.question).replace(/\n/g, '<br>')}
            </div>
            ${this.renderOptions(q)}
          </div>

          <!-- 解释区域（答题后显示） -->
          <div id="explanationArea"></div>
        </div>
      </div>
    `;

    // 绑定选项事件（fill / short / match 都是输入型，走 handleAnswer）
    if (q.type === "fill" || q.type === "short" || q.type === "match") {
      const input = this._container.querySelector("#fillInput");
      if (input) {
        input.addEventListener("keypress", (e) => {
          if (e.key === "Enter") this.handleAnswer(q);
        });
      }
      const submitBtn = this._container.querySelector("#submitFillBtn");
      if (submitBtn) submitBtn.addEventListener("click", () => this.handleAnswer(q));
    } else {
      this._container.querySelectorAll(".quiz-option").forEach((opt, i) => {
        opt.addEventListener("click", () => this.handleChoice(q, i));
      });
    }

    this._questionStartTime = Date.now();
  },

  renderOptions(q) {
    if (q.type === "fill") {
      return `
        <div style="text-align:center;margin-top:24px">
          <input type="text" id="fillInput" class="fill-blank-input" style="min-width:200px" placeholder="输入答案...">
          <button class="btn btn-primary" id="submitFillBtn" style="margin-left:12px">提交</button>
        </div>
      `;
    }

    if (q.type === "short") {
      return `
        <div style="margin-top:16px">
          <textarea id="fillInput" class="input-field" rows="4" placeholder="输入你的回答..."></textarea>
          <button class="btn btn-primary" id="submitFillBtn" style="margin-top:12px">提交</button>
        </div>
      `;
    }

    if (q.type === "truefalse") {
      return `
        <div class="quiz-options">
          <button class="quiz-option" data-index="0">
            <span class="quiz-option-letter">T</span>
            <span>Vero（正确）</span>
          </button>
          <button class="quiz-option" data-index="1">
            <span class="quiz-option-letter">F</span>
            <span>Falso（错误）</span>
          </button>
        </div>
      `;
    }

    if (q.type === "match") {
      return this.renderMatchQuestion(q);
    }

    // 默认选择题
    const letters = ["A", "B", "C", "D", "E"];
    const opts = Array.isArray(q.options) ? q.options : [];
    return `
      <div class="quiz-options">
        ${opts.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">
            <span class="quiz-option-letter">${letters[i]}</span>
            <span>${Utils.escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;
  },

  renderMatchQuestion(q) {
    const shuffled = Utils.shuffle(q.matches.map((m, i) => ({ text: m, originalIndex: i })));
    return `
      <div class="quiz-options" id="matchContainer">
        ${q.items.map((item, i) => `
          <div style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--bg-input);border-radius:12px;margin-bottom:8px">
            <span style="font-weight:600;min-width:120px">${Utils.escapeHtml(item)}</span>
            <select class="input-field match-select" data-item="${i}" style="flex:1;min-height:40px">
              <option value="-1">— 选择匹配 —</option>
              ${shuffled.map((s, j) => `<option value="${s.originalIndex}">${Utils.escapeHtml(s.text)}</option>`).join("")}
            </select>
          </div>
        `).join("")}
        <button class="btn btn-primary" id="submitFillBtn" style="margin-top:12px">提交匹配</button>
      </div>
    `;
  },

  handleChoice(q, selectedIndex) {
    const options = this._container.querySelectorAll(".quiz-option");
    options.forEach(o => o.classList.add("disabled"));

    let correctIndex = q.correct !== undefined ? q.correct : q.answer;
    if (q.type === "truefalse") {
      // truefalse questions store the answer as a boolean; map to option index 0 (Vero) / 1 (Falso)
      correctIndex = (typeof correctIndex === "boolean") ? (correctIndex ? 0 : 1) : correctIndex;
    }
    const isCorrect = selectedIndex === correctIndex;

    options[selectedIndex].classList.add(isCorrect ? "correct" : "incorrect");
    if (!isCorrect) {
      options[correctIndex].classList.add("correct");
    }

    // 动画反馈
    const card = this._container.querySelector("#quizCard");
    card.classList.add(isCorrect ? "anim-correct" : "anim-error");

    // 记录答案
    this._answers.push({
      questionId: q.id,
      selected: selectedIndex,
      correct: correctIndex,
      isCorrect,
      timeSpent: Math.round((Date.now() - this._questionStartTime) / 1000)
    });

    // 记到自适应出题的题粒度统计里，下次抽题会照着它加权
    if (window.Adaptive) window.Adaptive.record(this._options.module || "unknown", q.id, isCorrect);

    // 音效反馈（设置里"音效反馈"打开时才响）
    Utils.playFeedback(isCorrect);

    if (isCorrect) {
      this._correctCount++;
    } else {
      // truefalse 没有 options 数组，错题本里要写 Vero/Falso 而不是 0/1
      const label = i => q.type === "truefalse"
        ? (i === 0 ? "Vero（正确）" : "Falso（错误）")
        : (q.options ? q.options[i] : String(i));
      // 添加到错题本
      Utils.addMistake({
        module: this._options.module || "unknown",
        topic: q.topic || q.grammarPoint || "",
        question: q.question,
        userAnswer: label(selectedIndex),
        correctAnswer: label(correctIndex),
        explanation: q.explanation || ""
      });
    }

    // 记录学习日志
    Utils.recordStudyLog(this._options.module, 1, this._answers[this._answers.length - 1].timeSpent, isCorrect ? 1 : 0);

    // 显示解释
    this._explainTimer = setTimeout(() => {
      this._explainTimer = null;
      this.showExplanation(q, isCorrect, correctIndex, selectedIndex);
    }, 600);
  },

  handleAnswer(q) {
    const input = this._container.querySelector("#fillInput");
    const userAnswer = input ? input.value.trim() : "";
    let isCorrect = false;
    let expectedAnswer = "";

    if (q.type === "fill") {
      // 数据层字段不统一：语法用 correct，听力用 answer
      const expected = q.correct !== undefined ? q.correct : q.answer;
      expectedAnswer = String(expected === undefined ? "" : expected);
      isCorrect = userAnswer.toLowerCase() === expectedAnswer.toLowerCase();
    } else if (q.type === "short") {
      // 简答题优先比对参考答案（字段名不统一：多数是 sampleAnswer，个别题只有 answer），
      // 都没有时才退回关键词。原来只认 keywords，而阅读的 18 道简答全都没有 keywords，
      // 等于写什么都判错。
      const sample = q.sampleAnswer || q.answer;
      const keywords = q.keywords || [];
      if (sample) {
        expectedAnswer = sample;
        isCorrect = Utils.compareTexts(sample, userAnswer).score >= 60;
      } else if (keywords.length) {
        expectedAnswer = keywords.join(" / ");
        isCorrect = keywords.some(k => userAnswer.toLowerCase().includes(k.toLowerCase()));
      } else {
        // 连参考答案都没有：有内容就算过，别把对的判成错的
        expectedAnswer = "（参考答案缺失）";
        isCorrect = userAnswer.length > 0;
      }
    } else if (q.type === "match") {
      const selects = this._container.querySelectorAll(".match-select");
      expectedAnswer = (q.correct || []).join(",");
      isCorrect = selects.length > 0;
      selects.forEach((sel, i) => {
        if (parseInt(sel.value) !== q.correct[i]) isCorrect = false;
      });
    } else if (q.type === "truefalse") {
      return; // handled by handleChoice
    }

    if (input) {
      input.disabled = true;
      input.classList.add(isCorrect ? "correct" : "incorrect");
    }
    const submitBtn = this._container.querySelector("#submitFillBtn");
    if (submitBtn) submitBtn.disabled = true;

    const card = this._container.querySelector("#quizCard");
    if (card) card.classList.add(isCorrect ? "anim-correct" : "anim-error");

    // 记录答案，否则本轮明细里没有这道题
    this._answers.push({
      questionId: q.id,
      selected: userAnswer,
      correct: expectedAnswer,
      isCorrect,
      timeSpent: Math.round((Date.now() - this._questionStartTime) / 1000)
    });

    if (window.Adaptive) window.Adaptive.record(this._options.module || "unknown", q.id, isCorrect);

    Utils.playFeedback(isCorrect);

    if (!isCorrect) {
      Utils.addMistake({
        module: this._options.module,
        topic: q.topic || "",
        question: q.question,
        userAnswer: userAnswer,
        correctAnswer: expectedAnswer,
        explanation: q.explanation || ""
      });
    } else {
      this._correctCount++;
    }

    Utils.recordStudyLog(this._options.module, 1, Math.round((Date.now() - this._questionStartTime) / 1000), isCorrect ? 1 : 0);

    this._explainTimer = setTimeout(() => {
      this._explainTimer = null;
      this.showExplanation(q, isCorrect);
    }, 600);
  },

  showExplanation(q, isCorrect, correctIndex, selectedIndex) {
    const area = this._container && this._container.querySelector("#explanationArea");
    // 答题后 600ms 内切页时容器已被别的模块重渲染，#explanationArea 已不存在
    if (!area) return;
    let html = "";

    if (q.explanation) {
      html += `
        <div class="explanation-card ${isCorrect ? "" : "error-explanation"} anim-pop-in">
          <h4>${isCorrect ? "✓ 回答正确" : "✗ 回答错误"}</h4>
          <p>${Utils.escapeHtml(q.explanation)}</p>
      `;
      if (q.grammarPoint && window.GrammarData?.explanations?.[q.grammarPoint]) {
        html += `<a class="explanation-link" onclick="App.navigate('grammar-detail'); setTimeout(()=>GrammarModule.showDetail('${q.grammarPoint}'),100)">📖 查看语法详解 →</a>`;
      }
      html += `</div>`;
    }

    if (this._options.showTip && q.tip) {
      html += `
        <div class="tip-banner anim-fade-in-up">
          <span class="tip-icon">💡</span>
          <div class="tip-content">
            <div class="tip-label">答题技巧</div>
            <p>${Utils.escapeHtml(q.tip)}</p>
          </div>
        </div>
      `;
    }

    // 下一题按钮
    const isLast = this._currentIndex >= this._questions.length - 1;
    html += `
      <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
        ${isLast ? "" : '<button class="btn btn-primary btn-lg" onclick="QuizEngine.nextQuestion()">下一题 →</button>'}
        ${isLast ? `<button class="btn btn-accent btn-lg" onclick="QuizEngine.complete()">查看结果</button>` : ""}
      </div>
    `;

    area.innerHTML = html;
    if (area.scrollIntoView) area.scrollIntoView({ behavior: "smooth", block: "nearest" });
  },

  nextQuestion() {
    this._currentIndex++;
    this.renderQuestion();
  },

  complete() {
    const total = this._questions.length;
    const correct = this._correctCount;
    const accuracy = Math.round((correct / total) * 100);
    const timeSpent = Math.round((Date.now() - this._startTime) / 1000);

    this._container.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:48px 24px">
          <div style="font-size:64px;margin-bottom:16px">${accuracy >= 80 ? "🎉" : accuracy >= 60 ? "👏" : "💪"}</div>
          <h2 style="margin-bottom:8px">练习完成！</h2>
          <p class="text-muted" style="margin-bottom:32px">你完成了 ${total} 道题</p>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:32px">
            <div>
              <div style="font-size:36px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)">${correct}/${total}</div>
              <div style="font-size:13px;color:var(--text-muted)">正确/总数</div>
            </div>
            <div>
              <div style="font-size:36px;font-weight:700;color:${accuracy >= 80 ? "var(--color-success)" : accuracy >= 60 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${accuracy}%</div>
              <div style="font-size:13px;color:var(--text-muted)">正确率</div>
            </div>
            <div>
              <div style="font-size:36px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)">${Utils.formatTime(timeSpent)}</div>
              <div style="font-size:13px;color:var(--text-muted)">用时</div>
            </div>
          </div>

          <div style="display:flex;gap:12px;justify-content:center">
            <button class="btn btn-primary" onclick="App.goBack()">返回</button>
            <button class="btn btn-secondary" onclick="QuizEngine.start(QuizEngine._container, QuizEngine._originalQuestions, QuizEngine._options)">再来一组</button>
          </div>
        </div>
      </div>
    `;

    if (this._options.onComplete) {
      this._options.onComplete({ total, correct, accuracy, timeSpent });
    }
  }
};

window.QuizEngine = QuizEngine;
