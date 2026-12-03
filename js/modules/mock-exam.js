/* ============================================
 * B2 模拟考试模块（CILS / CELI / PLIDA）
 * ============================================ */

const MockExamModule = {
  _exams: [
    { id: "cils_b2", name: "CILS B2", desc: "锡耶纳外国人大学认证 B2 级", duration: 180, sections: ["听力", "阅读", "语法", "写作", "口语"] },
    { id: "celi_b2", name: "CELI 3 (B2)", desc: "佩鲁贾外国人大学认证 B2 级", duration: 165, sections: ["阅读", "写作", "听力", "口语"] },
    { id: "plida_b2", name: "PLIDA B2", desc: "但丁协会认证 B2 级", duration: 170, sections: ["听力", "阅读", "写作", "口语"] }
  ],

  renderList(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">模拟考试</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">全仿真限时模拟，自动算分与解析</p>
        <div id="examList"></div>
        <div id="examHistory"></div>
      </div>
    `;

    const list = container.querySelector("#examList");
    this._exams.forEach((exam, i) => {
      const el = document.createElement("div");
      el.className = "card card-hover anim-hidden";
      el.style.animationDelay = `${i * 60}ms`;
      el.style.marginBottom = "16px";
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="card-body" style="padding:20px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <div>
              <h3 style="font-family:var(--font-serif);margin-bottom:4px">${exam.name}</h3>
              <p style="font-size:14px;color:var(--text-muted);margin-bottom:8px">${exam.desc}</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${exam.sections.map(s => `<span class="badge badge-primary" style="font-size:11px">${s}</span>`).join("")}
                <span class="badge badge-warning" style="font-size:11px">⏱ ${exam.duration} 分钟</span>
              </div>
            </div>
            <button class="btn btn-primary">开始考试</button>
          </div>
        </div>
      `;
      el.addEventListener("click", () => this.startExam(exam));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });

    this.renderHistory(container);
  },

  // 历次模考成绩（交卷时写进 progress store 的 mockresult_* 记录）
  async renderHistory(container) {
    const box = container.querySelector("#examHistory");
    if (!box) return;

    // 重渲染前先销毁上一张图，否则每次进页面都留一个 Chart 实例在内存里（interact.mjs 会查这个）
    if (this._trendChart) {
      try { this._trendChart.destroy(); } catch (e) { /* 实例已失效，忽略 */ }
      this._trendChart = null;
    }

    let all = [];
    try {
      all = await window.IDB.getAll(window.IDB.STORES.progress);
    } catch { return; }

    const results = all
      .filter(r => r && r.accuracy !== undefined && r.total !== undefined)
      .sort((a, b) => (b.date || 0) - (a.date || 0))
      .slice(0, 10);

    if (!box.isConnected) return;

    // 列表按时间倒序（最近的在上）；趋势图按时间升序（左老右新），所以这里反一下
    const trend = results.slice().reverse();
    const labels = trend.map(r => this._mmdd(r.date));
    const values = trend.map(r => Math.round(Number(r.accuracy) || 0));

    let trendHtml = "";
    if (trend.length < 2) {
      // 一个点连不成线，画图没意义
      trendHtml = `<div style="padding:16px 20px;font-size:13px;color:var(--text-muted)">至少完成 2 次模考后显示趋势</div>`;
    } else if (typeof window.Chart !== "function") {
      // 离线或 CDN 没加载成功：没有 Chart.js，直接上纯文本表格，不留一块空白 canvas
      trendHtml = this._trendTableHtml(labels, values);
    } else {
      trendHtml = `<div style="height:240px;position:relative"><canvas id="b2MockTrend" height="200"></canvas></div>`;
    }

    // 没有任何记录时只留趋势卡（里面是「至少完成 2 次」提示），不出现空的「历次成绩」标题
    const listHtml = results.length === 0 ? "" : `
      <h3 style="margin:24px 0 16px" class="anim-fade-in-up">历次成绩</h3>
      ${results.map(r => `
        <div class="card" style="margin-bottom:12px">
          <div class="card-body" style="padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div>
              <div style="font-weight:600;margin-bottom:2px">${Utils.escapeHtml(r.exam || "模考")}</div>
              <div style="font-size:12px;color:var(--text-muted)">
                ${r.date ? Utils.dateKey(new Date(r.date)) : ""} · ${r.correct}/${r.total} · 用时 ${Utils.formatTime(r.timeSpent || 0)}
              </div>
            </div>
            <div style="font-size:22px;font-weight:700;font-family:var(--font-serif);color:${r.accuracy >= 80 ? "var(--color-success)" : r.accuracy >= 60 ? "var(--color-warning)" : "var(--color-error)"}">${r.accuracy}%</div>
          </div>
        </div>
      `).join("")}`;

    box.innerHTML = `
      <div class="card anim-fade-in-up" style="margin:32px 0 16px">
        <div class="card-body" style="padding:16px 20px">
          <h3 style="margin:0 0 12px;font-size:16px">成绩趋势（最近 10 次）</h3>
          ${trendHtml}
        </div>
      </div>
      ${listHtml}
    `;

    // 数据够了才真正画图；Chart 构造失败一律静默降级，不能连累上面的成绩列表
    if (trend.length >= 2 && typeof window.Chart === "function") {
      this._renderTrendChart(box, labels, values);
    }
  },

  // 趋势图 x 轴只显示 MM-DD：年份挤在一起看不清，横轴本来就只放最近 10 次
  _mmdd(ts) {
    if (!ts) return "";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "";
    return String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  },

  // 没有 Chart.js（离线 / CDN 挂了）时的退化渲染：一张纯文本表格，至少还能看出涨跌
  _trendTableHtml(labels, values) {
    const rows = labels.map((lb, i) =>
      '<tr><td style="padding:4px 16px 4px 0;color:var(--text-muted);font-size:13px">' +
      Utils.escapeHtml(String(lb)) +
      '</td><td style="padding:4px 0;font-size:13px;font-weight:600">' +
      values[i] + "%</td></tr>"
    ).join("");
    return '<table style="width:100%;border-collapse:collapse"><tbody>' + rows + "</tbody></table>";
  },

  // 画折线：x 轴日期、y 轴正确率百分比。实例存进 this._trendChart，重渲染前 destroy()
  _renderTrendChart(box, labels, values) {
    const canvas = box.querySelector("#b2MockTrend");
    if (!canvas) return;
    try {
      this._trendChart = new window.Chart(canvas, {
        type: "line",
        data: {
          labels: labels,
          datasets: [{
            label: "正确率",
            data: values,
            borderColor: "#2f6f4f",
            backgroundColor: "rgba(47, 111, 79, 0.15)",
            fill: true,
            tension: 0.3,
            pointRadius: 4,
            pointBackgroundColor: "#2f6f4f"
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: { y: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + "%" } } }
        }
      });
    } catch (e) {
      // 画不出来就退回表格，绝不让异常冒到 renderList
      this._trendChart = null;
      try {
        const wrap = canvas.parentNode;
        if (wrap) wrap.innerHTML = this._trendTableHtml(labels, values);
      } catch (e2) { /* 忽略 */ }
    }
  },

  // 模考只出选择题，填空/简答/匹配没有选项，渲染出来无法作答
  isAnswerable(q) {
    return q.type === "choice" || q.type === "truefalse";
  },

  startExam(exam) {
    // 从各数据源抽题组卷
    const pick = (list, n) => Utils.shuffle(list.filter(q => this.isAnswerable(q))).slice(0, n);
    const grammarQs = pick(window.GrammarData?.questions ? Object.values(window.GrammarData.questions).flat() : [], 10);
    const readingQs = pick((window.ReadingData?.passages || []).flatMap(p => p.questions), 10);
    const listeningQs = pick((window.ListeningData?.passages || []).flatMap(p => p.questions), 10);

    const allQuestions = Utils.shuffle([...grammarQs, ...readingQs, ...listeningQs]).slice(0, 30);

    if (allQuestions.length < 10) {
      Utils.toast("题目数据不足，无法组卷", "error");
      return;
    }

    const duration = exam.duration * 60 * 1000;
    this._currentExam = {
      ...exam,
      questions: allQuestions,
      startTime: Date.now(),
      endTime: Date.now() + duration,
      duration
    };
    this._currentQIndex = 0;
    this._answers = [];
    this._lastResult = null;

    App.navigate("mockexam-take");
  },

  // 考试进度落 sessionStorage，刷新/切走回来能接着考
  saveExam() {
    try {
      sessionStorage.setItem("mockExamState", JSON.stringify({
        exam: this._currentExam,
        index: this._currentQIndex,
        answers: this._answers
      }));
    } catch { /* 存不下就算了，不影响考试 */ }
  },

  restoreExam() {
    try {
      const raw = sessionStorage.getItem("mockExamState");
      if (!raw) return false;
      const s = JSON.parse(raw);
      if (!s.exam || !s.exam.questions) return false;
      this._currentExam = s.exam;
      this._currentQIndex = s.index || 0;
      this._answers = s.answers || [];
      return true;
    } catch {
      return false;
    }
  },

  clearExamState() {
    try { sessionStorage.removeItem("mockExamState"); } catch { /* noop */ }
  },

  async renderExam(container) {
    if (!this._currentExam && !this.restoreExam()) {
      App.navigate("mockexam");
      return;
    }

    const exam = this._currentExam;
    this._examStartTime = exam.startTime || Date.now();
    if (this._currentQIndex >= exam.questions.length) this._currentQIndex = 0;
    if (!Array.isArray(this._answers)) this._answers = [];

    this.renderExamQuestion(container);
    this.startTimer(Math.max(0, exam.endTime - Date.now()));
  },

  renderExamQuestion(container) {
    const exam = this._currentExam;
    const q = exam.questions[this._currentQIndex];
    const total = exam.questions.length;
    const current = this._currentQIndex + 1;

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 考试信息栏 -->
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px" class="anim-fade-in">
          <span style="font-weight:600">${exam.name}</span>
          <span id="examTimer" style="font-family:monospace;font-size:20px;font-weight:700;color:var(--color-primary)">⏱ --:--</span>
        </div>

        <div class="progress-bar" style="margin-bottom:24px">
          <div class="progress-fill" style="width:${(current / total) * 100}%"></div>
        </div>

        <div class="quiz-progress-info" style="margin-bottom:16px">
          <span>第 ${current} / ${total} 题</span>
        </div>

        <div class="quiz-card anim-fade-in-up" id="examCard">
          <div class="quiz-question">${Utils.escapeHtml(q.question).replace(/\n/g, "<br>")}</div>
          <div class="quiz-options" id="examOptions">
            ${q.type === "truefalse"
              ? [["T", "Vero（正确）"], ["F", "Falso（错误）"]].map(([letter, label], i) => `
                  <button class="quiz-option" data-index="${i}">
                    <span class="quiz-option-letter">${letter}</span>
                    <span>${label}</span>
                  </button>
                `).join("")
              : (q.options || []).map((opt, i) => `
                  <button class="quiz-option" data-index="${i}">
                    <span class="quiz-option-letter">${"ABCDE"[i]}</span>
                    <span>${Utils.escapeHtml(opt)}</span>
                  </button>
                `).join("")}
          </div>
        </div>

        <div id="examFeedback" style="margin-top:24px"></div>
      </div>
    `;

    container.querySelectorAll(".quiz-option").forEach((opt, i) => {
      opt.addEventListener("click", () => this.answerExamQuestion(q, i));
    });
  },

  answerExamQuestion(q, selectedIndex) {
    let correctIndex = q.correct !== undefined ? q.correct : q.answer;
    if (q.type === "truefalse") {
      correctIndex = (typeof correctIndex === "boolean") ? (correctIndex ? 0 : 1) : correctIndex;
    }
    const isCorrect = selectedIndex === correctIndex;

    // truefalse 没有 options 数组，用和按钮一致的文字，错题本里才看得出选的是 Vero 还是 Falso
    const optionTexts = q.type === "truefalse" ? ["Vero（正确）", "Falso（错误）"] : (q.options || []);
    const options = document.querySelectorAll("#examOptions .quiz-option");
    options.forEach(o => o.classList.add("disabled"));
    options[selectedIndex]?.classList.add(isCorrect ? "correct" : "incorrect");
    if (!isCorrect) options[correctIndex]?.classList.add("correct");

    document.getElementById("examCard").classList.add(isCorrect ? "anim-correct" : "anim-error");

    this._answers.push({
      questionId: q.id,
      selected: selectedIndex,
      correct: correctIndex,
      isCorrect,
      question: q.question,
      explanation: q.explanation,
      selectedText: optionTexts[selectedIndex] || "",
      correctText: optionTexts[correctIndex] || "",
      options: optionTexts
    });

    if (!isCorrect) {
      Utils.addMistake({
        module: "mockexam",
        topic: q.topic || "",
        question: q.question,
        userAnswer: optionTexts[selectedIndex] || "",
        correctAnswer: optionTexts[correctIndex] || "",
        explanation: q.explanation || "",
        // 原始题目信息：错题本「重做这道」靠它还原整道题
        questionId: q.id || null,
        // truefalse 的 optionTexts 是我们拼的展示文本，原始题没有 options，存 null 让重做走 truefalse 分支
        options: q.type === "truefalse" ? null : (q.options || null),
        correct: correctIndex,
        type: q.type,
        passageId: q.passageId || null
      });
    }

    const isLast = this._currentQIndex >= this._currentExam.questions.length - 1;
    const feedback = document.getElementById("examFeedback");

    if (isLast) {
      feedback.innerHTML = `
        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
          <button class="btn btn-accent btn-lg" onclick="MockExamModule.finishExam()">提交试卷</button>
        </div>
      `;
    } else {
      feedback.innerHTML = `
        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
          <button class="btn btn-primary btn-lg" onclick="MockExamModule.nextExamQuestion()">下一题 →</button>
        </div>
      `;
    }

    this.saveExam();
    feedback.scrollIntoView({ behavior: "smooth" });
  },

  nextExamQuestion() {
    this._currentQIndex++;
    this.saveExam();
    this.renderExamQuestion(document.getElementById("mainContent"));
  },

  startTimer(durationMs) {
    // 旧定时器不先清掉，来回切页面会叠出多个 interval，到点会重复交卷
    if (this._timerInterval) clearInterval(this._timerInterval);
    const endTime = Date.now() + durationMs;
    this._timerInterval = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now());
      const min = Math.floor(remaining / 60000);
      const sec = Math.floor((remaining % 60000) / 1000);
      const el = document.getElementById("examTimer");
      if (!el) {
        // 已经切到别的页面了：停表即可，endTime 是绝对时间，回来重新 startTimer 就接着倒数
        clearInterval(this._timerInterval);
        this._timerInterval = null;
        return;
      }
      if (el) {
        el.textContent = `⏱ ${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
        if (remaining < 300000) {
          el.style.color = "var(--color-error)";
          if (remaining < 60000) el.style.animation = "pulse 1s infinite";
        }
      }
      if (remaining <= 0) {
        clearInterval(this._timerInterval);
        Utils.toast("时间到！自动提交试卷", "warning");
        this.finishExam();
      }
    }, 1000);
  },

  finishExam() {
    if (this._timerInterval) {
      clearInterval(this._timerInterval);
      this._timerInterval = null;
    }

    const exam = this._currentExam;
    if (!exam) return;
    // 分母用整卷题数，没答的也算错，否则答 5 题交卷能显示 100%
    const total = exam.questions.length;
    const correct = this._answers.filter(a => a.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    const timeSpent = Math.round((Date.now() - this._examStartTime) / 1000);

    // 保存成绩
    const resultId = `mockresult_${Date.now()}`;
    window.Storage.set(window.IDB.STORES.progress, resultId, {
      exam: exam.name,
      total, correct, accuracy, timeSpent,
      date: Date.now()
    });

    Utils.recordStudyLog("mockExam", this._answers.length, timeSpent, correct);

    this._lastResult = { exam: exam.name, total, correct, accuracy, timeSpent, answers: this._answers };
    try {
      sessionStorage.setItem("mockExamResult", JSON.stringify(this._lastResult));
    } catch { /* 存不下就只靠内存 */ }
    this._currentExam = null;
    this.clearExamState();
    App.navigate("mockexam-result");
  },

  renderResult(container) {
    let r = this._lastResult;
    if (!r) {
      try {
        const raw = sessionStorage.getItem("mockExamResult");
        if (raw) r = JSON.parse(raw);
      } catch { /* 忽略损坏数据 */ }
    }
    if (!r) {
      App.navigate("mockexam");
      return;
    }

    container.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:40px 24px;margin-bottom:24px">
          <div style="font-size:48px;margin-bottom:12px">${r.accuracy >= 80 ? "🏆" : r.accuracy >= 60 ? "👍" : "💪"}</div>
          <h2 style="margin-bottom:8px">${r.exam} 模考完成</h2>
          <div style="font-size:56px;font-weight:700;color:${r.accuracy >= 80 ? "var(--color-success)" : r.accuracy >= 60 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif);margin:16px 0">${r.accuracy}%</div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:16px">
            <div><div style="font-size:24px;font-weight:700">${r.correct}/${r.total}</div><div style="font-size:12px;color:var(--text-muted)">正确/总数</div></div>
            <div><div style="font-size:24px;font-weight:700">${Utils.formatTime(r.timeSpent)}</div><div style="font-size:12px;color:var(--text-muted)">用时</div></div>
            <div><div style="font-size:24px;font-weight:700">${r.answers.filter(a => !a.isCorrect).length}</div><div style="font-size:12px;color:var(--text-muted)">错题数</div></div>
          </div>
        </div>

        <!-- 错题解析 -->
        <h3 style="margin-bottom:16px" class="anim-fade-in-up">错题解析</h3>
        <div id="wrongAnswers"></div>

        <div style="text-align:center;margin-top:24px" class="anim-fade-in-up">
          <button class="btn btn-secondary" onclick="App.navigate('mockexam')">返回模考列表</button>
          <button class="btn btn-primary" onclick="App.navigate('home')">返回首页</button>
        </div>
      </div>
    `;

    const wrongList = container.querySelector("#wrongAnswers");
    r.answers.filter(a => !a.isCorrect).forEach((a, i) => {
      const el = document.createElement("div");
      el.className = `card anim-fade-in-up`;
      el.style.marginBottom = "12px";
      el.style.borderLeft = "4px solid var(--color-error)";
      el.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <div style="font-size:12px;color:var(--text-muted);margin-bottom:4px">第 ${i + 1} 道错题</div>
          <p style="font-weight:600;margin-bottom:8px">${Utils.escapeHtml(a.question)}</p>
          <p style="color:var(--color-error);font-size:14px;margin-bottom:4px">你的答案：${a.selectedText ? Utils.escapeHtml(a.selectedText) : "未答"}</p>
          <p style="color:var(--color-success);font-size:14px;margin-bottom:8px">正确答案：${Utils.escapeHtml(a.correctText || "")}</p>
          ${a.explanation ? `<div class="explanation-card error-explanation" style="margin-top:8px"><p>${Utils.escapeHtml(a.explanation)}</p></div>` : ""}
        </div>
      `;
      wrongList.appendChild(el);
    });
  }
};

window.MockExamModule = MockExamModule;
