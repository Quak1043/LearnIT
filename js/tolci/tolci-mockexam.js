/* ============================================
 * TOLC-I 全真模拟考试模块
 * ============================================
 * 功能：
 *   1. 模考列表页（开始新模考 + 历史记录）
 *   2. 全真考试：数学20+逻辑10+物理5+化学5+阅读10 = 50题
 *   3. 严格计时 115 分钟，Web Worker 实现可靠倒计时
 *   4. 单页一题，不可回看，提交前确认
 *   5. Page Visibility API 检测切出标签页
 *   6. 记录每题耗时
 *   7. 模考报告：总分/50、雷达图、耗时分析、热力图、错题拆解
 * ============================================ */

const TolciMockExamModule = {
  // 模考配置
  EXAM_DURATION: 115 * 60 * 1000,  // 115 分钟
  RECOMMENDED_TIME_PER_Q: 138,      // 每题建议 138 秒 (≈2.3分钟)
  // 深色主题下 #3E4A5C 这个深蓝灰会糊进背景里，标题和统计数字基本看不见。
  // 做成 getter 而不是写死常量：内联 style 和 Chart.js 的 color 都直接读它。
  get TOLCI_COLOR() {
    return (window.Theme && window.Theme.resolved() === "dark") ? "#8FA3BA" : "#3E4A5C";
  },

  // 抽题配置
  _questionPlan: {
    math:      { count: 20, data: () => window.TolciMathData },
    logic:     { count: 10, data: () => window.TolciLogicData },
    physics:   { count: 5,  data: () => window.TolciPhysicsData },
    chemistry: { count: 5,  data: () => window.TolciChemistryData },
    reading:   { count: 10, data: () => window.TolciReadingData }
  },

  // 考试状态
  _state: {
    questions: [],
    currentIndex: 0,
    answers: [],
    startTime: 0,
    questionStartTime: 0,
    worker: null,
    visibilityTriggered: false,
    examId: null
  },

  /**
   * 渲染模考列表页
   */
  async renderList(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <h2 style="margin:0 0 4px;font-size:var(--fs-xl);color:${this.TOLCI_COLOR}">TOLC-I 全真模拟考</h2>
          <p class="text-muted" style="margin:0;font-size:14px">50 题 · 115 分钟 · 与真实考试同构</p>
        </div>

        <!-- 开始新模考 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="card card-hover" style="cursor:pointer;border:2px solid ${this.TOLCI_COLOR};border-radius:16px" id="startMockBtn">
            <div class="card-body" style="padding:24px;display:flex;align-items:center;gap:20px">
              <div style="font-size:48px">⏱️</div>
              <div style="flex:1">
                <h3 style="margin:0 0 6px;color:${this.TOLCI_COLOR}">开始新模考</h3>
                <p style="margin:0;font-size:14px;color:var(--text-muted)">数学20题 + 逻辑10题 + 物理5题 + 化学5题 + 阅读10题 = 50题</p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
                  <span class="badge badge-primary" style="font-size:11px">⏱ 115 分钟</span>
                  <span class="badge badge-warning" style="font-size:11px">不可回看</span>
                  <span class="badge badge-accent" style="font-size:11px">自动评分</span>
                </div>
              </div>
              <span style="font-size:24px;color:${this.TOLCI_COLOR}">→</span>
            </div>
          </div>
        </div>

        <!-- 历史模考记录 -->
        <div class="anim-fade-in-up delay-2">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark);font-size:var(--fs-md)">历史模考记录</h3>
          <div id="historyList"></div>
        </div>
      </div>
    `;

    // 开始新模考
    container.querySelector("#startMockBtn").addEventListener("click", () => {
      this._startNewExam(container);
    });

    // 加载历史记录
    await this._renderHistory(container.querySelector("#historyList"));
  },

  /**
   * 渲染历史模考记录
   */
  async _renderHistory(container) {
    try {
      const results = await window.IDB.getAll("tolciMockResults");
      results.sort((a, b) => (b.date || 0) - (a.date || 0));

      if (results.length === 0) {
        container.innerHTML = `
          <div class="empty-state" style="padding:32px">
            <div class="empty-icon">📋</div>
            <h3>暂无模考记录</h3>
            <p>完成第一次模考后，成绩将显示在这里</p>
          </div>
        `;
        return;
      }

      results.forEach((r, i) => {
        const el = document.createElement("div");
        el.className = "card card-hover anim-hidden";
        el.style.animationDelay = `${i * 50}ms`;
        el.style.marginBottom = "12px";
        el.style.cursor = "pointer";
        const scoreColor = r.total > 0 ? (r.correct / r.total >= 0.7 ? "var(--color-success)" : r.correct / r.total >= 0.5 ? "var(--color-warning)" : "var(--color-error)") : "var(--text-muted)";
        el.innerHTML = `
          <div class="card-body" style="padding:16px 20px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <span style="font-weight:600">第 ${results.length - i} 次模考</span>
              <span style="font-size:12px;color:var(--text-muted)">${Utils.formatDate(r.date)}</span>
            </div>
            <div style="display:flex;align-items:center;gap:16px">
              <div style="text-align:center">
                <div style="font-size:28px;font-weight:700;color:${scoreColor};font-family:var(--font-serif)">${r.correct}/${r.total}</div>
                <div style="font-size:11px;color:var(--text-muted)">总分</div>
              </div>
              <div style="flex:1;display:grid;grid-template-columns:repeat(5,1fr);gap:8px">
                ${["math","logic","physics","chemistry","reading"].map(subj => {
                  const sub = r.subjectScores?.[subj] || { correct: 0, total: 0 };
                  const name = { math:"数", logic:"逻", physics:"物", chemistry:"化", reading:"阅" }[subj];
                  return `<div style="text-align:center"><div style="font-size:14px;font-weight:600">${sub.correct}/${sub.total}</div><div style="font-size:11px;color:var(--text-muted)">${name}</div></div>`;
                }).join("")}
              </div>
            </div>
          </div>
        `;
        el.addEventListener("click", () => {
          App.navigate(`tolci-mockexam-result-${r.id}`);
        });
        container.appendChild(el);
        requestAnimationFrame(() => {
          el.classList.add("animate-in");
          el.classList.remove("anim-hidden");
        });
      });
    } catch (e) {
      console.error("[TolciMockExam] 加载历史记录失败:", e);
      container.innerHTML = `<p class="text-muted">加载历史记录失败</p>`;
    }
  },

  /**
   * 开始新模考 - 抽题组卷
   */
  _startNewExam(container) {
    const questions = [];

    // 按计划抽题
    for (const [subject, plan] of Object.entries(this._questionPlan)) {
      const data = plan.data();
      if (!data) {
        Utils.toast(`${subject} 数据未加载`, "error");
        return;
      }

      let pool = [];
      if (subject === "reading") {
        // 阅读理解：从所有文章的题目中抽取
        pool = (data.passages || []).flatMap(p => (p.questions || []).map(q => ({ ...q, _passage: p, _subject: subject })));
      } else {
        pool = (data.questions || []).map(q => ({ ...q, _subject: subject }));
      }

      const shuffled = Utils.shuffle(pool);
      const selected = shuffled.slice(0, Math.min(plan.count, shuffled.length));
      questions.push(...selected);
    }

    if (questions.length < 50) {
      Utils.toast(`题目不足，仅抽取到 ${questions.length} 题`, "warning");
    }

    const now = Date.now();
    this._state = {
      questions,
      currentIndex: 0,
      answers: [],
      startTime: now,
      endTime: now + this.EXAM_DURATION,
      questionStartTime: now,
      worker: null,
      visibilityTriggered: false,
      examId: `tolci_mock_${now}`,
      answered: false
    };

    this._saveState();
    this.renderExam(container);
  },

  /**
   * 把考试进度写进 sessionStorage，刷新/误触返回都能接着考
   */
  _saveState() {
    try {
      const s = this._state;
      sessionStorage.setItem("tolciMockExamState", JSON.stringify({
        questions: s.questions,
        currentIndex: s.currentIndex,
        answers: s.answers,
        startTime: s.startTime,
        endTime: s.endTime,
        examId: s.examId,
        visibilityTriggered: s.visibilityTriggered
      }));
    } catch { /* 磁盘满/隐私模式就放弃持久化，不影响考试 */ }
  },

  /**
   * 恢复上次中断的考试，返回是否成功
   */
  _restoreState() {
    try {
      const raw = sessionStorage.getItem("tolciMockExamState");
      if (!raw) return false;
      const s = JSON.parse(raw);
      if (!Array.isArray(s.questions) || !s.questions.length) return false;
      this._state = {
        questions: s.questions,
        currentIndex: s.currentIndex || 0,
        answers: s.answers || [],
        startTime: s.startTime || Date.now(),
        endTime: s.endTime || Date.now() + this.EXAM_DURATION,
        questionStartTime: Date.now(),
        worker: null,
        visibilityTriggered: !!s.visibilityTriggered,
        examId: s.examId || `tolci_mock_${Date.now()}`,
        answered: false
      };
      return true;
    } catch {
      return false;
    }
  },

  /**
   * 渲染考试页面
   */
  renderExam(container) {
    // 内存里没有进行中的考试，先看有没有上次中断的
    if (!this._state.questions.length && !this._restoreState()) {
      App.navigate("tolci-mockexam");
      return;
    }

    if (this._state.currentIndex >= this._state.questions.length) this._state.currentIndex = 0;
    if (!Array.isArray(this._state.answers)) this._state.answers = [];

    this._renderExamQuestion(container);
    this._startTimerWorker(Math.max(0, this._state.endTime - Date.now()));
    this._setupVisibilityDetection();
  },

  /**
   * 渲染考试题目
   */
  _renderExamQuestion(container) {
    const state = this._state;
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const current = state.currentIndex + 1;
    const progress = (current / total) * 100;

    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", reading: "阅读" };
    const subjectIcons = { math: "📈", logic: "🔍", physics: "⚙️", chemistry: "🧪", reading: "📖" };
    const subjName = subjectNames[q._subject] || "";
    const subjIcon = subjectIcons[q._subject] || "";

    // 阅读理解显示文章
    const passageHtml = q._passage ? `
      <div class="card anim-fade-in" style="margin-bottom:16px;max-height:250px;overflow-y:auto;border-left:4px solid ${this.TOLCI_COLOR}">
        <div class="card-body" style="padding:14px 18px">
          <h4 style="margin:0 0 6px;font-size:13px;color:${this.TOLCI_COLOR}">${Utils.escapeHtml(q._passage.title)}</h4>
          <div style="font-size:13px;line-height:1.7;white-space:pre-wrap">${Utils.escapeHtml(q._passage.text)}</div>
        </div>
      </div>
    ` : "";

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 考试信息栏 -->
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px" class="anim-fade-in">
          <span style="font-weight:600;color:${this.TOLCI_COLOR}">TOLC-I 模考 · ${subjIcon} ${subjName}</span>
          <span id="examTimer" style="font-family:monospace;font-size:22px;font-weight:700;color:${this.TOLCI_COLOR}">⏱ --:--</span>
        </div>

        <!-- 进度条 -->
        <div class="progress-bar" style="margin-bottom:8px">
          <div class="progress-fill" style="width:${progress}%;background:${this.TOLCI_COLOR}"></div>
        </div>
        <div class="quiz-progress-info" style="margin-bottom:20px">
          <span>第 ${current} / ${total} 题</span>
          <span style="color:var(--text-muted)">不可回看</span>
        </div>

        ${passageHtml}

        <!-- 题目卡片 -->
        <div class="quiz-card anim-fade-in-up" id="examCard" data-tolci-practice="true">
          <div class="quiz-question" style="white-space:pre-wrap">${Utils.escapeHtml(q.question)}</div>
          <div class="quiz-options" id="examOptions">
            ${(q.options || []).map((opt, i) => `
              <button class="quiz-option" data-index="${i}">
                <span class="quiz-option-letter">${"ABCDE"[i]}</span>
                <span>${Utils.escapeHtml(opt)}</span>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- 反馈区域 -->
        <div id="examFeedback" style="margin-top:24px"></div>
      </div>
    `;

    // 绑定选项
    container.querySelectorAll("#examOptions .quiz-option").forEach((opt, i) => {
      opt.addEventListener("click", () => this._answerQuestion(q, i));
    });

    state.questionStartTime = Date.now();
  },

  /**
   * 答题处理
   */
  _answerQuestion(q, selectedIndex) {
    const state = this._state;
    // 已经答过这题就忽略重复点击，否则同题连点会重复计分
    if (state.answered) return;
    state.answered = true;
    const correctIndex = q.correct !== undefined ? q.correct : q.answer;
    const isCorrect = selectedIndex === correctIndex;
    const timeSpent = Math.round((Date.now() - state.questionStartTime) / 1000);

    // 标记选项
    const options = document.querySelectorAll("#examOptions .quiz-option");
    options.forEach(o => { o.classList.add("disabled"); o.style.pointerEvents = "none"; });
    options[selectedIndex]?.classList.add(isCorrect ? "correct" : "incorrect");
    if (!isCorrect) options[correctIndex]?.classList.add("correct");

    // 动画反馈
    const card = document.getElementById("examCard");
    card.classList.add(isCorrect ? "anim-correct" : "anim-error");

    // 记录答案
    state.answers.push({
      questionId: q.id,
      subject: q._subject,
      topic: q.topic,
      question: q.question,
      options: q.options,
      selected: selectedIndex,
      correct: correctIndex,
      isCorrect,
      timeSpent,
      explanation: q.explanation || "",
      keywords: q.keywords || [],
      suggestedTime: q.suggestedTime || this.RECOMMENDED_TIME_PER_Q
    });

    // 显示下一步按钮
    const isLast = state.currentIndex >= state.questions.length - 1;
    const feedback = document.getElementById("examFeedback");

    if (isLast) {
      feedback.innerHTML = `
        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
          <p style="color:var(--text-muted);margin-bottom:16px">这是最后一题，确认提交试卷？</p>
          <button class="btn btn-accent btn-lg" onclick="TolciMockExamModule._confirmFinish()">📋 提交试卷</button>
        </div>
      `;
    } else {
      feedback.innerHTML = `
        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
          <button class="btn btn-primary btn-lg" onclick="TolciMockExamModule._nextQuestion()">下一题 →</button>
        </div>
      `;
    }

    this._saveState();
    feedback.scrollIntoView({ behavior: "smooth" });
  },

  /**
   * 下一题
   */
  _nextQuestion() {
    this._state.currentIndex++;
    this._state.answered = false;
    this._saveState();
    const container = document.getElementById("mainContent");
    this._renderExamQuestion(container);
  },

  /**
   * 确认提交试卷
   */
  _confirmFinish() {
    const confirmed = window.confirm("确定要提交试卷吗？提交后不可修改。");
    if (confirmed) {
      this._finishExam();
    }
  },

  /**
   * 完成考试
   */
  async _finishExam() {
    // 停止计时器
    this._stopTimerWorker();

    const state = this._state;
    if (!state || !state.questions.length) return;
    // 分母用整卷题数：没答的题也算错，否则跳过一半题目还能显示满分
    const total = state.questions.length;
    const correct = state.answers.filter(a => a.isCorrect).length;
    const timeSpent = Math.round((Date.now() - state.startTime) / 1000);

    // 分学科统计：分母用该学科抽到的题数，不是已答题数
    const subjectScores = {};
    ["math","logic","physics","chemistry","reading"].forEach(subj => {
      const subjAnswers = state.answers.filter(a => a.subject === subj);
      subjectScores[subj] = {
        correct: subjAnswers.filter(a => a.isCorrect).length,
        total: state.questions.filter(q => q._subject === subj).length,
        timeSpent: subjAnswers.reduce((sum, a) => sum + (a.timeSpent || 0), 0)
      };
    });

    // 保存结果
    const result = {
      id: state.examId,
      total,
      correct,
      timeSpent,
      date: Date.now(),
      dateStr: new Date().toLocaleDateString("sv-SE"),
      subjectScores,
      answers: state.answers,
      visibilityTriggered: state.visibilityTriggered
    };

    await window.IDB.set("tolciMockResults", result.id, result);

    // 错题自动加入错题本
    const wrongAnswers = state.answers.filter(a => !a.isCorrect);
    for (const a of wrongAnswers) {
      const letters = ["A","B","C","D","E"];
      const mistake = {
        id: `tolci_m_${Date.now()}_${Math.random().toString(36).slice(2,8)}`,
        subject: a.subject,
        topicId: a.topic,
        questionId: a.questionId,
        question: a.question,
        options: a.options,
        userAnswer: a.selected,
        userAnswerText: letters[a.selected],
        correctAnswer: a.correct,
        correctAnswerText: letters[a.correct],
        explanation: a.explanation,
        keywords: a.keywords,
        date: Date.now(),
        resolved: false,
        source: "tolci-mockexam"
      };
      await window.IDB.set("tolciMistakes", mistake.id, mistake);
    }

    // 记录学习日志（只统计已答题数，别把整卷 50 题算成 50 次答题）
    Utils.recordStudyLog("mockExam", state.answers.length, timeSpent, correct);

    // 考试结束：清状态和计时器，跳到结果路由
    this._teardownExam();

    App.navigate(`tolci-mockexam-result-${result.id}`);
  },

  /**
   * 结束考试后清理计时器与监听
   */
  _teardownExam() {
    this._stopTimerWorker();
    if (this._visibilityHandler) {
      document.removeEventListener("visibilitychange", this._visibilityHandler);
      this._visibilityHandler = null;
    }
    this._state = {
      questions: [], currentIndex: 0, answers: [], startTime: 0, questionStartTime: 0,
      worker: null, visibilityTriggered: false, examId: null, endTime: 0, answered: false
    };
    try { sessionStorage.removeItem("tolciMockExamState"); } catch { /* noop */ }
  },

  /**
   * 渲染模考报告
   * @param {HTMLElement} container
   * @param {string} resultId - 结果 ID
   */
  async renderResult(container, resultId) {
    // 如果没有 resultId，尝试从 URL 路由解析
    if (!resultId) {
      // 从当前路由提取
      const route = App._currentRoute || "";
      const match = route.match(/tolci-mockexam-result-(.+)/);
      if (match) resultId = match[1];
    }

    let result;
    if (resultId) {
      result = await window.IDB.get("tolciMockResults", resultId);
    }
    if (!result) {
      // 尝试获取最新结果
      const all = await window.IDB.getAll("tolciMockResults");
      all.sort((a,b) => (b.date||0) - (a.date||0));
      result = all[0];
    }
    if (!result) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">📋</div><h3>未找到模考记录</h3><button class="btn btn-primary" onclick="App.navigate('tolci-mockexam')">返回模考列表</button></div>`;
      return;
    }

    const accuracy = result.total > 0 ? Math.round((result.correct / result.total) * 100) : 0;
    const scoreColor = accuracy >= 70 ? "var(--color-success)" : accuracy >= 50 ? "var(--color-warning)" : "var(--color-error)";
    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", reading: "阅读" };

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 总分卡片 -->
        <div class="card anim-pop-in" style="text-align:center;padding:40px 24px;margin-bottom:24px">
          <div style="font-size:48px;margin-bottom:8px">${accuracy >= 70 ? "🏆" : accuracy >= 50 ? "👍" : "💪"}</div>
          <h2 style="margin-bottom:8px">TOLC-I 模考报告</h2>
          <p class="text-muted" style="margin-bottom:16px">${Utils.formatDate(result.date)} · 用时 ${Utils.formatTime(result.timeSpent)}</p>
          <div style="font-size:64px;font-weight:700;color:${scoreColor};font-family:var(--font-serif);margin:16px 0">${result.correct}<span style="font-size:32px;color:var(--text-muted)">/${result.total}</span></div>
          <div style="font-size:20px;color:${scoreColor};font-weight:600;margin-bottom:20px">${accuracy}% 正确率</div>
          ${result.visibilityTriggered ? '<div style="background:var(--color-warning-bg);color:var(--color-warning);padding:8px 16px;border-radius:8px;font-size:13px;margin-bottom:12px">⚠ 检测到考试期间切换了标签页</div>' : ''}
        </div>

        <!-- 分模块得分 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:24px">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark)">分模块得分</h3>
          <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">
            ${Object.entries(subjectNames).map(([subj, name]) => {
              const s = result.subjectScores?.[subj] || { correct: 0, total: 0 };
              const pct = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
              const c = pct >= 70 ? "var(--color-success)" : pct >= 50 ? "var(--color-warning)" : "var(--color-error)";
              return `<div class="card card-body" style="text-align:center;padding:14px 8px">
                <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">${name}</div>
                <div style="font-size:22px;font-weight:700;color:${c};font-family:var(--font-serif)">${s.correct}/${s.total}</div>
                <div style="font-size:11px;color:${c}">${pct}%</div>
              </div>`;
            }).join("")}
          </div>
        </div>

        <!-- 雷达图 -->
        <div class="anim-fade-in-up delay-2" style="margin-bottom:24px">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark)">知识点雷达图</h3>
          <div class="card card-body" style="padding:20px">
            <canvas id="radarChart" height="300"></canvas>
          </div>
        </div>

        <!-- 耗时分析条 -->
        <div class="anim-fade-in-up delay-3" style="margin-bottom:24px">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark)">每题耗时分析（建议 ${Utils.formatTime(this.RECOMMENDED_TIME_PER_Q)}/题）</h3>
          <div class="card card-body" style="padding:16px;max-height:400px;overflow-y:auto" id="timeAnalysis"></div>
        </div>

        <!-- 知识点耗时热力图 -->
        <div class="anim-fade-in-up delay-4" style="margin-bottom:24px">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark)">知识点耗时热力图</h3>
          <div class="card card-body" style="padding:20px" id="topicHeatmap"></div>
        </div>

        <!-- 错题拆解 -->
        <div class="anim-fade-in-up delay-5" style="margin-bottom:24px">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark)">错题逐题拆解</h3>
          <div id="wrongAnswers"></div>
        </div>

        <!-- 操作按钮 -->
        <div style="text-align:center;margin-top:24px;margin-bottom:32px" class="anim-fade-in-up">
          <button class="btn btn-secondary" onclick="App.navigate('tolci-mockexam')">返回模考列表</button>
          <button class="btn btn-primary" onclick="App.navigate('tolci-home')">返回首页</button>
        </div>
      </div>
    `;

    // 渲染雷达图
    this._renderRadarChart(container, result);

    // 渲染耗时分析
    this._renderTimeAnalysis(container, result);

    // 渲染热力图
    this._renderTopicHeatmap(container, result);

    // 渲染错题拆解
    this._renderWrongAnswers(container, result);
  },

  /**
   * 渲染雷达图
   */
  _renderRadarChart(container, result) {
    const canvas = container.querySelector("#radarChart");
    if (!canvas || !window.Chart) return;

    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", reading: "阅读" };
    const labels = [];
    const data = [];

    Object.entries(subjectNames).forEach(([subj, name]) => {
      const s = result.subjectScores?.[subj] || { correct: 0, total: 0 };
      labels.push(name);
      data.push(s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0);
    });

    new Chart(canvas, {
      type: "radar",
      data: {
        labels,
        datasets: [{
          label: "正确率 (%)",
          data,
          backgroundColor: "rgba(62, 74, 92, 0.2)",
          borderColor: this.TOLCI_COLOR,
          borderWidth: 2,
          pointBackgroundColor: this.TOLCI_COLOR,
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: { stepSize: 20, font: { size: 10 } },
            pointLabels: { font: { size: 13 } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  },

  /**
   * 渲染耗时分析
   */
  _renderTimeAnalysis(container, result) {
    const el = container.querySelector("#timeAnalysis");
    if (!el) return;

    const html = result.answers.map((a, i) => {
      const pct = Math.min(100, (a.timeSpent / (a.suggestedTime || this.RECOMMENDED_TIME_PER_Q)) * 100);
      const isOver = a.timeSpent > (a.suggestedTime || this.RECOMMENDED_TIME_PER_Q);
      const barColor = isOver ? "var(--color-error)" : a.isCorrect ? "var(--color-success)" : "var(--color-warning)";
      return `
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;font-size:12px">
          <span style="min-width:30px;color:var(--text-muted)">${i+1}</span>
          <span style="min-width:30px">${({math:"📈",logic:"🔍",physics:"⚙️",chemistry:"🧪",reading:"📖"})[a.subject] || ""}</span>
          <div style="flex:1;background:var(--bg-input);border-radius:6px;height:20px;overflow:hidden;position:relative">
            <div style="width:${pct}%;height:100%;background:${barColor};transition:width 0.5s"></div>
          </div>
          <span style="min-width:50px;text-align:right;color:${isOver ? "var(--color-error)" : "var(--text-muted)"}">${a.timeSpent}s</span>
          <span style="min-width:24px;text-align:center">${a.isCorrect ? "✓" : "✗"}</span>
        </div>
      `;
    }).join("");

    el.innerHTML = html || '<p class="text-muted">无数据</p>';
  },

  /**
   * 渲染知识点耗时热力图
   */
  _renderTopicHeatmap(container, result) {
    const el = container.querySelector("#topicHeatmap");
    if (!el) return;

    // 按知识点分组统计耗时
    const topicMap = {};
    result.answers.forEach(a => {
      const key = `${a.subject}_${a.topic || "unknown"}`;
      if (!topicMap[key]) topicMap[key] = { subject: a.subject, topic: a.topic, totalTime: 0, count: 0, correct: 0 };
      topicMap[key].totalTime += a.timeSpent || 0;
      topicMap[key].count++;
      if (a.isCorrect) topicMap[key].correct++;
    });

    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", reading: "阅读" };
    const dataMap = {
      math: () => window.TolciMathData,
      logic: () => window.TolciLogicData,
      physics: () => window.TolciPhysicsData,
      chemistry: () => window.TolciChemistryData,
      reading: () => window.TolciReadingData
    };

    // 计算最大耗时用于颜色映射
    const maxTime = Math.max(...Object.values(topicMap).map(t => t.totalTime), 1);

    const cells = Object.entries(topicMap).map(([key, t]) => {
      const data = dataMap[t.subject]?.();
      const topicInfo = data?.topics?.find(tp => tp.id === t.topic);
      const topicName = topicInfo?.name || t.topic || "未知";
      const avgTime = Math.round(t.totalTime / t.count);
      const intensity = t.totalTime / maxTime;
      // 颜色从浅到深
      const opacity = 0.15 + intensity * 0.85;
      return `
        <div style="display:inline-block;margin:4px;padding:10px 14px;border-radius:8px;background:rgba(62,74,92,${opacity});color:${intensity > 0.5 ? "#FFF8F0" : "var(--text-primary)"};font-size:12px;text-align:center;cursor:default" title="${subjectNames[t.subject]} - ${topicName}: 平均${avgTime}s, 正确率${Math.round(t.correct/t.count*100)}%">
          <div style="font-weight:600">${subjectNames[t.subject]} · ${topicName}</div>
          <div style="font-size:11px;margin-top:2px">均 ${avgTime}s · ${t.correct}/${t.count}</div>
        </div>
      `;
    }).join("");

    el.innerHTML = cells || '<p class="text-muted">无数据</p>';
  },

  /**
   * 渲染错题拆解
   */
  _renderWrongAnswers(container, result) {
    const el = container.querySelector("#wrongAnswers");
    if (!el) return;

    const wrong = result.answers.filter(a => !a.isCorrect);
    if (wrong.length === 0) {
      el.innerHTML = `<div class="empty-state" style="padding:24px"><div class="empty-icon">🎉</div><h3>没有错题！</h3><p>完美表现</p></div>`;
      return;
    }

    const letters = ["A","B","C","D","E"];
    const subjectNames = { math: "数学", logic: "逻辑", physics: "物理", chemistry: "化学", reading: "阅读" };

    wrong.forEach((a, i) => {
      const card = document.createElement("div");
      card.className = "card anim-fade-in-up";
      card.style.marginBottom = "12px";
      card.style.borderLeft = "4px solid var(--color-error)";
      card.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span style="font-size:12px;color:var(--text-muted)">错题 ${i+1} · ${subjectNames[a.subject] || ""} · ${Utils.formatTime(a.timeSpent)}</span>
            <button class="btn btn-ghost btn-sm" onclick="TolciMockExamModule._aiExplainWrong('${result.id}',${i})">🤖 AI 讲解</button>
          </div>
          <p style="font-weight:600;margin-bottom:10px;white-space:pre-wrap">${Utils.escapeHtml(a.question)}</p>
          <div style="font-size:13px;margin-bottom:4px">
            <span style="color:var(--color-error)">你的答案：${letters[a.selected]}. ${Utils.escapeHtml(a.options?.[a.selected] || "")}</span>
          </div>
          <div style="font-size:13px;margin-bottom:8px">
            <span style="color:var(--color-success)">正确答案：${letters[a.correct]}. ${Utils.escapeHtml(a.options?.[a.correct] || "")}</span>
          </div>
          ${a.explanation ? `<div class="explanation-card error-explanation" style="margin-top:8px"><p>${Utils.escapeHtml(a.explanation)}</p></div>` : ""}
        </div>
      `;
      el.appendChild(card);
    });
  },

  /**
   * AI 讲解错题
   */
  async _aiExplainWrong(resultId, wrongIndex) {
    const result = await window.IDB.get("tolciMockResults", resultId);
    if (!result) return;

    const wrong = result.answers.filter(a => !a.isCorrect);
    const a = wrong[wrongIndex];
    if (!a) return;

    // 优先使用 FirebaseConfig 中配置的默认 API Key，其次使用用户自定义的
    const apiKey = Utils.lsGet("deepseek_api_key", "");

    const letters = ["A","B","C","D","E"];
    const modal = Utils.showModal("🤖 AI 讲解", `
      <div id="aiContent" style="text-align:center;padding:24px">
        <div class="spinner" style="margin:0 auto 12px"></div>
        <p class="text-muted">AI 正在分析...</p>
      </div>
    `);

    try {
      const prompt = `你是一位 TOLC-I 辅导老师。请用中文讲解以下错题。

题目：${a.question}
选项：${(a.options||[]).map((o,i)=>`${letters[i]}. ${o}`).join("\n")}
正确答案：${letters[a.correct]}
学生选择的答案：${letters[a.selected]}

请分析：1.考点 2.解题思路 3.错因 4.意大利语关键词 5.解题技巧`;

      const response = await Utils.callDeepSeek(
        [{ role: "user", content: prompt }],
        apiKey,
        { temperature: 0.3, maxTokens: 1200 }
      );

      modal.querySelector("#aiContent").innerHTML = `
        <div style="line-height:1.8;font-size:14px;white-space:pre-wrap">${Utils.escapeHtml(response)}</div>
      `;
    } catch (e) {
      modal.querySelector("#aiContent").innerHTML = `<div style="color:var(--color-error)">❌ ${Utils.escapeHtml(e.message)}</div>`;
    }
  },

  /**
   * 启动 Web Worker 倒计时
   */
  _startTimerWorker(remainingMs) {
    // 内联 Worker 代码
    const workerCode = `
      let timer = null;
      let endTime = 0;
      self.onmessage = function(e) {
        if (e.data.type === 'start') {
          endTime = Date.now() + e.data.duration;
          timer = setInterval(() => {
            const remaining = Math.max(0, endTime - Date.now());
            self.postMessage({
              remaining: remaining,
              isUrgent: remaining < 300000,
              isCritical: remaining < 60000,
              ended: remaining <= 0
            });
            if (remaining <= 0) {
              clearInterval(timer);
              timer = null;
            }
          }, 500);
        } else if (e.data.type === 'stop') {
          if (timer) { clearInterval(timer); timer = null; }
        }
      };
    `;

    const blob = new Blob([workerCode], { type: "application/javascript" });
    this._state.worker = new Worker(URL.createObjectURL(blob));

    this._state.worker.onmessage = (e) => {
      const { remaining, isUrgent, isCritical, ended } = e.data;
      const el = document.getElementById("examTimer");
      if (!el) return;

      const min = Math.floor(remaining / 60000);
      const sec = Math.floor((remaining % 60000) / 1000);
      el.textContent = `⏱ ${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

      if (isUrgent) {
        el.style.color = "var(--color-error)";
      }
      if (isCritical) {
        el.style.animation = "pulse 1s infinite";
      }

      if (ended) {
        Utils.toast("时间到！自动提交试卷", "warning", 5000);
        this._finishExam();
      }
    };

    this._state.worker.postMessage({
      type: "start",
      duration: typeof remainingMs === "number" ? remainingMs : this.EXAM_DURATION
    });
  },

  /**
   * 停止计时器
   */
  _stopTimerWorker() {
    if (this._state.worker) {
      this._state.worker.postMessage({ type: "stop" });
      this._state.worker.terminate();
      this._state.worker = null;
    }
  },

  /**
   * Page Visibility API 检测切出标签页
   */
  _setupVisibilityDetection() {
    // 每次都重新绑会叠加监听，先摘掉旧的
    if (this._visibilityHandler) {
      document.removeEventListener("visibilitychange", this._visibilityHandler);
    }
    this._visibilityHandler = () => {
      if (document.hidden) {
        this._state.visibilityTriggered = true;
        Utils.toast("检测到切换标签页，此行为已记录", "warning", 4000);
      }
    };
    document.addEventListener("visibilitychange", this._visibilityHandler);
  }
};

window.TolciMockExamModule = TolciMockExamModule;
