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
    // 每道题是否已作答：键盘 ←→ 回到旧题时不允许重复作答，否则正确数会虚高
    this._answeredIndexes = [];
    this._answeredInfo = {};
    this._options = options;
    this._startTime = Date.now();
    this._questionStartTime = Date.now();
    // 清掉上一组遗留的解释定时器：答题后 600ms 内切页，旧定时器会在新页面上乱写 DOM
    if (this._explainTimer) { clearTimeout(this._explainTimer); this._explainTimer = null; }

    this.renderQuestion();

    // 键盘快捷键：每次重新开始都先解绑旧的，避免叠一堆监听
    this._bindKeys();
  },

  // ===== 键盘快捷键（只在刷题页生效） =====
  _keyHandler: null,

  _bindKeys() {
    this._unbindKeys();
    this._keyHandler = (e) => this._onKeyDown(e);
    document.addEventListener("keydown", this._keyHandler);
  },

  _unbindKeys() {
    if (this._keyHandler) {
      document.removeEventListener("keydown", this._keyHandler);
      this._keyHandler = null;
    }
  },

  _onKeyDown(e) {
    const container = this._container;
    // 容器没了 / 已经切页 / 已经答完退出 → 顺手解绑，别污染别的页面
    const main = typeof document !== "undefined" ? document.getElementById("mainContent") : null;
    if (!container || !container.isConnected || !container.querySelector("#quizCard") ||
        !main || !main.contains(container)) {
      this._unbindKeys();
      return;
    }

    const q = this._questions ? this._questions[this._currentIndex] : null;
    if (!q) return;

    const target = e.target;
    const tag = target && target.tagName ? String(target.tagName).toUpperCase() : "";
    // 输入框里打字时不劫持按键。Enter 由 #fillInput 上原有的 keypress 监听处理，
    // 这里再拦一次会一次提交算两遍。
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const answered = !!(this._answeredIndexes && this._answeredIndexes[this._currentIndex]);

    // Enter：提交填空/简答/匹配
    if (e.key === "Enter") {
      const btn = container.querySelector("#submitFillBtn");
      if (btn && !btn.disabled) {
        e.preventDefault();
        btn.click();
      }
      return;
    }

    // ← →：上一题 / 下一题（只有解释和"下一题"已出现时才生效）
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (!answered) return;
      e.preventDefault();
      if (e.key === "ArrowLeft") {
        if (this._currentIndex > 0) {
          this._currentIndex--;
          this.renderQuestion();
        }
      } else if (this._currentIndex < this._questions.length - 1) {
        this.nextQuestion();
      }
      return;
    }

    // 数字键 1-5：选选项（按实际选项数截断，truefalse 只有 1/2）
    if (/^[1-5]$/.test(e.key)) {
      if (answered) return;
      if (q.type === "fill" || q.type === "short" || q.type === "match") return;
      const total = q.type === "truefalse" ? 2 : (Array.isArray(q.options) ? q.options.length : 0);
      const idx = parseInt(e.key, 10) - 1;
      if (idx < 0 || idx >= total) return;
      e.preventDefault();
      this.handleChoice(q, idx);
    }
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
            <!-- 键盘快捷键提示 -->
            <div style="margin-top:16px;font-size:12px;color:var(--text-muted);text-align:center">
              快捷键：1-5 选项 · Enter 提交 · ←→ 切题
            </div>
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

    // 键盘 ← 回到做过的题：选项状态、解释区和"下一题"按钮要一起补回来，否则用户会卡住
    if (this._answeredIndexes && this._answeredIndexes[this._currentIndex] && this._answeredInfo) {
      const info = this._answeredInfo[this._currentIndex];
      if (info) {
        if (q.type !== "fill" && q.type !== "short" && q.type !== "match") {
          const opts = this._container.querySelectorAll(".quiz-option");
          opts.forEach(o => o.classList.add("disabled"));
          if (opts[info.selectedIndex]) opts[info.selectedIndex].classList.add(info.isCorrect ? "correct" : "incorrect");
          if (!info.isCorrect && opts[info.correctIndex]) opts[info.correctIndex].classList.add("correct");
          const c = this._container.querySelector("#quizCard");
          if (c) c.classList.add(info.isCorrect ? "anim-correct" : "anim-error");
        } else {
          const inp = this._container.querySelector("#fillInput");
          if (inp) inp.disabled = true;
          const sb = this._container.querySelector("#submitFillBtn");
          if (sb) sb.disabled = true;
        }
        this.showExplanation(q, info.isCorrect, info.correctIndex, info.selectedIndex);
      }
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
    // 同一道题只能作答一次（键盘 ←→ 回到旧题、或者手滑连点两次，都不能重复计分）
    if (this._answeredIndexes && this._answeredIndexes[this._currentIndex]) return;
    if (this._answeredIndexes) this._answeredIndexes[this._currentIndex] = true;

    const options = this._container.querySelectorAll(".quiz-option");
    options.forEach(o => o.classList.add("disabled"));

    let correctIndex = q.correct !== undefined ? q.correct : q.answer;
    if (q.type === "truefalse") {
      // truefalse questions store the answer as a boolean; map to option index 0 (Vero) / 1 (Falso)
      correctIndex = (typeof correctIndex === "boolean") ? (correctIndex ? 0 : 1) : correctIndex;
    }
    const isCorrect = selectedIndex === correctIndex;

    // 记下作答结果：键盘 ← 回到这道题时要能还原选项状态和解释
    if (this._answeredInfo) this._answeredInfo[this._currentIndex] = {
      isCorrect: isCorrect,
      correctIndex: correctIndex,
      selectedIndex: selectedIndex
    };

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
        explanation: q.explanation || "",
        // 原始题目信息：错题本「重做这道」靠它还原成 quiz-engine 能吃的题目对象
        questionId: q.id,
        options: q.options || null,
        correct: correctIndex,
        type: q.type,
        passageId: q.passageId || this._options.passageId || null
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
    if (this._answeredIndexes && this._answeredIndexes[this._currentIndex]) return;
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

    // 记下"已作答"：键盘连按 Enter / 重复点提交都不能算两遍；键盘 ← 回看也要靠它还原解释区
    if (this._answeredIndexes) this._answeredIndexes[this._currentIndex] = true;
    if (this._answeredInfo) this._answeredInfo[this._currentIndex] = {
      isCorrect: isCorrect,
      correctIndex: expectedAnswer,
      selectedIndex: userAnswer,
      isText: true
    };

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
        explanation: q.explanation || "",
        // 同上：填空/简答/匹配题也把原始题目信息存下来
        questionId: q.id,
        options: q.options || null,
        correct: q.correct !== undefined ? q.correct : (q.answer !== undefined ? q.answer : expectedAnswer),
        type: q.type,
        passageId: q.passageId || this._options.passageId || null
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
    // 结算页没有题目控件了，键盘监听必须立刻摘掉，否则残留在别的页面上
    this._unbindKeys();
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
              <div id="quizScore" style="font-size:36px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)">${correct}/${total}</div>
              <div style="font-size:13px;color:var(--text-muted)">正确/总数</div>
            </div>
            <div>
              <div id="quizAccuracy" style="font-size:36px;font-weight:700;color:${accuracy >= 80 ? "var(--color-success)" : accuracy >= 60 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${accuracy}%</div>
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

    // 分数从 0 跳上来：正确/总数 与 正确率 两条一起滚，比静态数字更像"结算"
    Utils.countUp(this._container.querySelector("#quizScore"), correct, (v) => Math.round(v) + "/" + total);
    Utils.countUp(this._container.querySelector("#quizAccuracy"), accuracy, (v) => Math.round(v) + "%");

    if (this._options.onComplete) {
      this._options.onComplete({ total, correct, accuracy, timeSpent });
    }
  }
};

window.QuizEngine = QuizEngine;
