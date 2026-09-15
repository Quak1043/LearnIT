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
  },

  startExam(exam) {
    // 从各数据源抽题组卷
    const grammarQs = (window.GrammarData?.questions ? Object.values(window.GrammarData.questions).flat() : []).slice(0, 10);
    const readingQs = (window.ReadingData?.passages || []).flatMap(p => p.questions).slice(0, 10);
    const listeningQs = (window.ListeningData?.passages || []).flatMap(p => p.questions).slice(0, 10);

    const allQuestions = Utils.shuffle([...grammarQs, ...readingQs, ...listeningQs]).slice(0, 30);

    if (allQuestions.length < 10) {
      Utils.toast("题目数据不足，无法组卷", "error");
      return;
    }

    this._currentExam = {
      ...exam,
      questions: allQuestions,
      startTime: Date.now(),
      duration: exam.duration * 60 * 1000
    };

    App.navigate("mockexam-take");
  },

  async renderExam(container) {
    const exam = this._currentExam;
    if (!exam) {
      App.navigate("mockexam");
      return;
    }

    this._currentQIndex = 0;
    this._answers = [];
    this._examStartTime = Date.now();

    this.renderExamQuestion(container);
    this.startTimer(exam.duration);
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
          <div class="quiz-question">${q.question.replace(/\n/g, "<br>")}</div>
          <div class="quiz-options" id="examOptions">
            ${(q.options || []).map((opt, i) => `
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

    const options = document.querySelectorAll("#examOptions .quiz-option");
    options.forEach(o => o.classList.add("disabled"));
    options[selectedIndex].classList.add(isCorrect ? "correct" : "incorrect");
    if (!isCorrect) options[correctIndex]?.classList.add("correct");

    document.getElementById("examCard").classList.add(isCorrect ? "anim-correct" : "anim-error");

    this._answers.push({
      questionId: q.id,
      selected: selectedIndex,
      correct: correctIndex,
      isCorrect,
      question: q.question,
      explanation: q.explanation
    });

    if (!isCorrect) {
      Utils.addMistake({
        module: "mockexam",
        topic: q.topic || "",
        question: q.question,
        userAnswer: q.options ? q.options[selectedIndex] : "",
        correctAnswer: q.options ? q.options[correctIndex] : "",
        explanation: q.explanation || ""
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

    feedback.scrollIntoView({ behavior: "smooth" });
  },

  nextExamQuestion() {
    this._currentQIndex++;
    this.renderExamQuestion(document.getElementById("mainContent"));
  },

  startTimer(durationMs) {
    const endTime = Date.now() + durationMs;
    this._timerInterval = setInterval(() => {
      const remaining = Math.max(0, endTime - Date.now());
      const min = Math.floor(remaining / 60000);
      const sec = Math.floor((remaining % 60000) / 1000);
      const el = document.getElementById("examTimer");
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
    if (this._timerInterval) clearInterval(this._timerInterval);

    const exam = this._currentExam;
    const total = this._answers.length;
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

    Utils.recordStudyLog("mockExam", total, timeSpent, correct);

    this._lastResult = { exam: exam.name, total, correct, accuracy, timeSpent, answers: this._answers, questions: exam.questions };
    App.navigate("mockexam-result");
  },

  renderResult(container) {
    const r = this._lastResult;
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
          <p style="color:var(--color-error);font-size:14px;margin-bottom:4px">你的答案：${a.selected !== undefined ? String.fromCharCode(65 + a.selected) : "未答"}</p>
          <p style="color:var(--color-success);font-size:14px;margin-bottom:8px">正确答案：${String.fromCharCode(65 + a.correct)}</p>
          ${a.explanation ? `<div class="explanation-card error-explanation" style="margin-top:8px"><p>${Utils.escapeHtml(a.explanation)}</p></div>` : ""}
        </div>
      `;
      wrongList.appendChild(el);
    });
  }
};

window.MockExamModule = MockExamModule;
