/* ============================================
 * 动词变位练习模块
 * ============================================ */

const ConjugationModule = {
  verbs: [],
  currentVerb: null,
  currentTense: null,
  questionCount: 0,
  correctCount: 0,

  async render(container) {
    // 加载动词数据
    if (!window.ConjugationData || !window.ConjugationData.verbs) {
      container.innerHTML = `<div class="empty-state"><p>动词数据未加载</p></div>`;
      return;
    }
    this.verbs = window.ConjugationData.verbs;

    container.innerHTML = `
      <div class="container container-narrow">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">动词变位</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">随机抽取动词进行变位练习</p>

        <div class="card anim-fade-in-up delay-2" style="margin-bottom:20px">
          <div class="card-body" style="text-align:center">
            <div id="verbDisplay" style="font-size:24px;font-family:var(--font-serif);margin-bottom:8px;color:var(--color-primary-dark)">点击开始</div>
            <div id="tenseDisplay" style="font-size:16px;color:var(--text-muted)"></div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:20px">
          <div class="card-body">
            <div id="questionForm" style="display:none">
              <div style="margin-bottom:16px">
                <label style="display:block;margin-bottom:8px;font-weight:600" id="pronounLabel"></label>
                <input type="text" id="answerInput" placeholder="输入变位形式..." 
                  style="width:100%;padding:12px;border:1px solid var(--border-color);border-radius:8px;font-size:16px">
              </div>
              <button class="btn btn-primary" style="width:100%" onclick="ConjugationModule.checkAnswer()">提交</button>
            </div>
            <button class="btn btn-primary" id="startBtn" style="width:100%;height:50px;font-size:16px" onclick="ConjugationModule.startPractice()">
              开始练习
            </button>
          </div>
        </div>

        <div id="resultArea" style="display:none;margin-bottom:20px"></div>

        <div class="grid-2 anim-fade-in-up delay-4">
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:24px;font-weight:700;color:var(--color-primary)" id="questionCount">0</div>
              <div style="font-size:13px;color:var(--text-muted)">已答题</div>
            </div>
          </div>
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:24px;font-weight:700;color:var(--color-success)" id="correctCount">0</div>
              <div style="font-size:13px;color:var(--text-muted)">正确数</div>
            </div>
          </div>
        </div>
      </div>
    `;
  },

  startPractice() {
    // 随机选择动词和时态
    const randomVerb = this.verbs[Math.floor(Math.random() * this.verbs.length)];
    const tenses = Object.keys(randomVerb.tenses);
    const randomTense = tenses[Math.floor(Math.random() * tenses.length)];
    const pronounKeys = Object.keys(randomVerb.tenses[randomTense]);
    const randomPronoun = pronounKeys[Math.floor(Math.random() * pronounKeys.length)];

    this.currentVerb = randomVerb;
    this.currentTense = randomTense;
    this.currentPronoun = randomPronoun;

    document.getElementById("startBtn").style.display = "none";
    document.getElementById("verbDisplay").textContent = randomVerb.infinitive + " (" + randomVerb.meaning + ")";
    document.getElementById("tenseDisplay").textContent = randomTense.replace(/_/g, " ");
    document.getElementById("pronounLabel").textContent = "请输入 " + randomPronoun + " 的变位形式：";
    document.getElementById("questionForm").style.display = "block";
    document.getElementById("answerInput").value = "";
    document.getElementById("answerInput").focus();
  },

  checkAnswer() {
    const input = document.getElementById("answerInput").value.trim().toLowerCase();
    const correctAnswer = this.currentVerb.tenses[this.currentTense][this.currentPronoun].toLowerCase();

    this.questionCount++;

    const isCorrect = input === correctAnswer;
    if (isCorrect) {
      this.correctCount++;
    } else {
      // 记录错题
      this.saveMistake(input);
    }

    // 显示结果
    const resultArea = document.getElementById("resultArea");
    resultArea.style.display = "block";
    resultArea.innerHTML = `
      <div class="card" style="${isCorrect ? 'border-left:4px solid var(--color-success)' : 'border-left:4px solid var(--color-error)'}">
        <div class="card-body">
          <div style="font-size:18px;font-weight:600;margin-bottom:12px">
            ${isCorrect ? "✅ 正确！" : "❌ 错误"}
          </div>
          <div style="margin-bottom:8px">
            <span class="text-muted">正确变位：</span>
            <span style="font-weight:600;color:var(--color-primary)">${correctAnswer}</span>
          </div>
          ${!isCorrect ? `<div><span class="text-muted">你的答案：</span><span style="color:var(--color-error)">${input || "（未填写）"}</span></div>` : ""}
          <div style="margin-top:12px">
            <button class="btn btn-primary btn-sm" onclick="ConjugationModule.nextQuestion()">下一题</button>
          </div>
        </div>
      </div>
    `;

    // 更新计数
    document.getElementById("questionCount").textContent = this.questionCount;
    document.getElementById("correctCount").textContent = this.correctCount;
  },

  nextQuestion() {
    document.getElementById("resultArea").style.display = "none";
    this.startPractice();
  },

  async saveMistake(userAnswer) {
    await Utils.addMistake({
      module: "conjugation",
      topic: `${this.currentVerb.infinitive} · ${this.currentTense.replace(/_/g, " ")} · ${this.currentPronoun}`,
      question: `写出动词 ${this.currentVerb.infinitive} 在 ${this.currentPronoun} 的变位（${this.currentTense.replace(/_/g, " ")}）`,
      userAnswer: userAnswer,
      correctAnswer: this.currentVerb.tenses[this.currentTense][this.currentPronoun],
      explanation: "",
      // 原始题目信息：变位题没有题库 id，用「动词+时态+人称」拼一个稳定的 id，
      // 这样错题本的「重做这道」能把同一道变位题还原出来
      questionId: "conj_" + this.currentVerb.infinitive + "_" + this.currentTense + "_" + this.currentPronoun,
      options: null,
      correct: this.currentVerb.tenses[this.currentTense][this.currentPronoun],
      type: "fill",
      passageId: null
    });
  }
};

window.ConjugationModule = ConjugationModule;
