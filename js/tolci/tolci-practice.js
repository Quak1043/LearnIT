/* ============================================
 * TOLC-I 专项练习核心模块
 * ============================================
 * 处理数学、逻辑、物理、化学、阅读五种专项练习
 * 功能：
 *   1. 知识点筛选 / 综合随机两种模式
 *   2. 单页一题，即时反馈（绿色闪烁/红色抖动）
 *   3. 解析面板（滑入动画）：正确答案、中文解析、知识点标签、意语关键词
 *   4. AI 讲解（DeepSeek API）
 *   5. AI 生成同类题
 *   6. 答题记录到 IndexedDB（tolciProgress）
 *   7. 错题记录到 IndexedDB（tolciMistakes）
 *   8. 右键意大利语单词 → 加入词汇本
 * ============================================ */

const TolciPracticeModule = {
  // 当前练习状态
  _state: {
    subject: null,
    topicId: null,
    questions: [],
    currentIndex: 0,
    correctCount: 0,
    answers: [],
    startTime: 0,
    questionStartTime: 0,
    passage: null  // 阅读理解当前文章
  },

  // 学科配置映射
  _subjectConfig: {
    math:      { name: "数学",      nameIt: "Matematica",              data: () => window.TolciMathData,      color: "#3E4A5C", icon: "📈" },
    logic:     { name: "逻辑",      nameIt: "Logica",                  data: () => window.TolciLogicData,     color: "#5B7B9C", icon: "🔍" },
    physics:   { name: "物理",      nameIt: "Fisica",                  data: () => window.TolciPhysicsData,   color: "#D49A3D", icon: "⚙️" },
    chemistry: { name: "化学",      nameIt: "Chimica",                 data: () => window.TolciChemistryData, color: "#5B8C5A", icon: "🧪" },
    reading:   { name: "阅读理解",  nameIt: "Comprensione del testo",  data: () => window.TolciReadingData,   color: "#A0522D", icon: "📖" }
  },

  /**
   * 渲染练习选择页
   * @param {HTMLElement} container - 主容器
   * @param {string} subject - 学科: math/logic/physics/chemistry/reading
   */
  async render(container, subject) {
    this._state.subject = subject;
    const config = this._subjectConfig[subject];
    if (!config) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>未知学科</h3><p>subject = ${Utils.escapeHtml(subject)}</p></div>`;
      return;
    }

    const data = config.data();
    if (!data) {
      container.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>数据未加载</h3><p>请确保数据文件已正确加载</p></div>`;
      return;
    }

    // 获取统计
    const stats = await this._getSubjectStats(subject);

    // 阅读理解有不同的结构（passages）
    const isReading = subject === "reading";

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 顶部标题 -->
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <div style="display:flex;align-items:center;gap:12px">
            <div style="width:44px;height:44px;border-radius:12px;background:${config.color};display:flex;align-items:center;justify-content:center;font-size:22px;color:#FFF8F0;flex-shrink:0">${config.icon}</div>
            <div>
              <h2 style="margin:0;font-size:var(--fs-lg);color:${config.color}">${config.name}专项</h2>
              <p style="margin:2px 0 0;font-size:13px;color:var(--text-muted);font-style:italic">${config.nameIt}</p>
            </div>
          </div>
        </div>

        <!-- 统计卡片 -->
        <div class="anim-fade-in-up delay-1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px">
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:${config.color};font-family:var(--font-serif)">${stats.total}</div>
            <div style="font-size:12px;color:var(--text-muted)">总题数</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:${config.color};font-family:var(--font-serif)">${stats.done}</div>
            <div style="font-size:12px;color:var(--text-muted)">已做题数</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:24px;font-weight:700;color:${stats.accuracy >= 70 ? "var(--color-success)" : stats.accuracy >= 50 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${stats.accuracy}%</div>
            <div style="font-size:12px;color:var(--text-muted)">正确率</div>
          </div>
        </div>

        <!-- 综合随机按钮 -->
        <div class="anim-fade-in-up delay-2" style="margin-bottom:24px">
          <div class="card card-hover" style="cursor:pointer;border:2px solid ${config.color};border-radius:16px" id="randomPracticeCard">
            <div class="card-body" style="padding:20px;display:flex;align-items:center;gap:16px">
              <div style="font-size:36px">🎲</div>
              <div style="flex:1">
                <h3 style="margin:0 0 4px;color:${config.color}">综合练习</h3>
                <p style="margin:0;font-size:14px;color:var(--text-muted)">按你的做题状态优先抽 ${isReading ? "文章" : "10 题"}（做错过的先出）</p>
              </div>
              <span style="font-size:20px;color:${config.color}">→</span>
            </div>
          </div>
        </div>

        <!-- 知识点筛选 -->
        <div class="anim-fade-in-up delay-3">
          <h3 style="margin-bottom:12px;color:var(--color-primary-dark);font-size:var(--fs-md)">按知识点筛选</h3>
          <div id="topicList"></div>
        </div>
      </div>
    `;

    // 综合随机练习
    container.querySelector("#randomPracticeCard").addEventListener("click", async () => {
      if (window.Adaptive) await window.Adaptive.init();
      if (isReading) {
        this._showPassageSelector(container, subject);
      } else {
        const allQuestions = data.questions || [];
        // 按错的题优先：Adaptive 没数据时等价于随机
        const pool = window.Adaptive
          ? window.Adaptive.order("tolci:" + subject, allQuestions)
          : Utils.shuffle(allQuestions);
        this.startPractice(container, subject, null, pool.slice(0, Math.min(10, pool.length)));
      }
    });

    // 渲染知识点列表
    const topicList = container.querySelector("#topicList");
    const topics = data.topics || [];

    if (isReading) {
      // 阅读理解按文章分类显示
      const passages = data.passages || [];
      // 按 topic 分组
      const grouped = {};
      passages.forEach(p => {
        if (!grouped[p.topic]) grouped[p.topic] = [];
        grouped[p.topic].push(p);
      });

      topics.forEach((topic, i) => {
        const topicPassages = grouped[topic.id] || [];
        const topicDone = stats.topicStats[topic.id]?.done || 0;
        const el = document.createElement("div");
        el.className = "card card-hover anim-hidden";
        el.style.animationDelay = `${(i + 4) * 50}ms`;
        el.style.marginBottom = "12px";
        el.style.cursor = "pointer";
        el.innerHTML = `
          <div class="card-body" style="padding:16px 20px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <div>
                <span style="font-weight:600;font-size:15px">${topic.name}</span>
                <span style="font-size:12px;color:var(--text-muted);font-style:italic;margin-left:8px">${topic.nameIt}</span>
              </div>
              <span class="badge badge-primary">${topicPassages.length} 篇</span>
            </div>
            <div style="font-size:12px;color:var(--text-muted)">已做 ${topicDone} 题</div>
          </div>
        `;
        el.addEventListener("click", () => {
          this._showPassageSelector(container, subject, topic.id);
        });
        topicList.appendChild(el);
        requestAnimationFrame(() => {
          el.classList.add("animate-in");
          el.classList.remove("anim-hidden");
        });
      });
    } else {
      // 其他学科按知识点显示
      topics.forEach((topic, i) => {
        const topicQuestions = (data.questions || []).filter(q => q.topic === topic.id);
        const topicStats = stats.topicStats[topic.id] || { done: 0, accuracy: 0 };
        const el = document.createElement("div");
        el.className = "card card-hover anim-hidden";
        el.style.animationDelay = `${(i + 4) * 50}ms`;
        el.style.marginBottom = "12px";
        el.style.cursor = "pointer";
        el.innerHTML = `
          <div class="card-body" style="padding:16px 20px">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px">
              <div>
                <span style="font-weight:600;font-size:15px">${topic.name}</span>
                <span style="font-size:12px;color:var(--text-muted);font-style:italic;margin-left:8px">${topic.nameIt}</span>
              </div>
              <span class="badge badge-primary">${topicQuestions.length} 题</span>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-muted)">
              <span>已做 ${topicStats.done} 题</span>
              ${topicStats.done > 0 ? `<span style="color:${topicStats.accuracy >= 70 ? "var(--color-success)" : topicStats.accuracy >= 50 ? "var(--color-warning)" : "var(--color-error)"}">正确率 ${topicStats.accuracy}%</span>` : ""}
            </div>
          </div>
        `;
        el.addEventListener("click", async () => {
          if (window.Adaptive) await window.Adaptive.init();
          const selected = window.Adaptive
            ? window.Adaptive.order("tolci:" + subject, topicQuestions)
            : Utils.shuffle(topicQuestions);
          this.startPractice(container, subject, topic.id, selected);
        });
        topicList.appendChild(el);
        requestAnimationFrame(() => {
          el.classList.add("animate-in");
          el.classList.remove("anim-hidden");
        });
      });
    }
  },

  /**
   * 显示文章选择器（阅读理解专用）
   * @param {string} topicId - 可选，限定文章类型
   */
  _showPassageSelector(container, subject, topicId = null) {
    const data = this._subjectConfig[subject].data();
    let passages = data.passages || [];
    if (topicId) {
      passages = passages.filter(p => p.topic === topicId);
    }

    const config = this._subjectConfig[subject];
    container.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <h2 style="margin:0 0 4px;font-size:var(--fs-lg);color:${config.color}">选择文章</h2>
          <p class="text-muted" style="margin:0;font-size:14px">${topicId ? "按知识点筛选" : "全部文章"} · ${passages.length} 篇可选</p>
        </div>
        <div id="passageList"></div>
        <div style="margin-top:16px">
          <button class="btn btn-secondary" onclick="TolciPracticeModule.render(TolciPracticeModule._container||document.getElementById('mainContent'),'${subject}')">← 返回</button>
        </div>
      </div>
    `;

    const list = container.querySelector("#passageList");
    passages.forEach((p, i) => {
      const topicName = (data.topics || []).find(t => t.id === p.topic)?.name || "";
      const el = document.createElement("div");
      el.className = "card card-hover anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.marginBottom = "12px";
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px">
            <span class="badge badge-primary" style="font-size:11px">${topicName}</span>
            <span class="badge badge-warning" style="font-size:11px">${p.questions?.length || 0} 题</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:15px;font-family:var(--font-serif)">${Utils.escapeHtml(p.title)}</h3>
          <p style="margin:0;font-size:13px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${Utils.escapeHtml(p.text.substring(0, 100))}...</p>
        </div>
      `;
      el.addEventListener("click", async () => {
        if (window.Adaptive) await window.Adaptive.init();
        const questions = p.questions || [];
        const ordered = window.Adaptive
          ? window.Adaptive.order("tolci:" + subject, questions)
          : Utils.shuffle(questions);
        this.startPractice(container, subject, p.topic, ordered, p);
      });
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  /**
   * 开始练习
   * @param {HTMLElement} container - 主容器
   * @param {string} subject - 学科
   * @param {string|null} topicId - 知识点 ID
   * @param {Array} questions - 题目数组
   */
  startPractice(container, subject, topicId, questions, passage) {
    // 记住真正的挂载容器：学习模式挂的是 #studyContent，不是 #mainContent
    this._container = container || document.getElementById("mainContent");
    this._state = {
      subject,
      topicId,
      questions,
      currentIndex: 0,
      correctCount: 0,
      answers: [],
      startTime: Date.now(),
      questionStartTime: Date.now(),
      // 显式传入，否则阅读文章会串到下一个学科
      passage: passage || null
    };

    // 初始化右键菜单（仅一次）
    if (window.TolciContextMenu) {
      window.TolciContextMenu.init();
    }

    this._renderQuestion(container);
  },

  /**
   * 渲染当前题目
   */
  _renderQuestion(container) {
    const state = this._state;
    const q = state.questions[state.currentIndex];
    const total = state.questions.length;
    const current = state.currentIndex + 1;
    const progress = (current / total) * 100;
    const config = this._subjectConfig[state.subject];

    // 阅读理解显示文章
    const passageHtml = state.passage ? `
      <div class="card anim-fade-in" style="margin-bottom:16px;max-height:300px;overflow-y:auto;border-left:4px solid ${config.color}">
        <div class="card-body" style="padding:16px 20px">
          <h4 style="margin:0 0 8px;font-size:14px;color:${config.color}">${Utils.escapeHtml(state.passage.title)}</h4>
          <div style="font-size:14px;line-height:1.8;white-space:pre-wrap" id="passageText">${Utils.escapeHtml(state.passage.text)}</div>
        </div>
      </div>
    ` : "";

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 进度条 -->
        <div class="quiz-progress-info anim-fade-in" style="display:flex;justify-content:space-between">
          <span>${config.icon} ${config.name} · 第 ${current} / ${total} 题</span>
          <span>正确：${state.correctCount}</span>
        </div>
        <div class="progress-bar" style="margin-bottom:20px">
          <div class="progress-fill" style="width:${progress}%;background:${config.color}"></div>
        </div>

        ${passageHtml}

        <!-- 题目卡片 -->
        <div class="quiz-card anim-fade-in-up" id="quizCard" data-tolci-practice="true">
          <div class="quiz-question" style="white-space:pre-wrap">${Utils.escapeHtml(q.question)}</div>
          ${this._renderOptions(q)}
        </div>

        <!-- 解析区域（答题后显示） -->
        <div id="explanationArea"></div>
      </div>
    `;

    // 绑定选项事件
    container.querySelectorAll(".quiz-option").forEach((opt, i) => {
      opt.addEventListener("click", () => this._handleChoice(q, i));
    });

    // 记录题目开始时间
    state.questionStartTime = Date.now();
  },

  /**
   * 渲染选项
   */
  _renderOptions(q) {
    const letters = ["A", "B", "C", "D", "E"];
    const options = q.options || [];
    return `
      <div class="quiz-options">
        ${options.map((opt, i) => `
          <button class="quiz-option" data-index="${i}">
            <span class="quiz-option-letter">${letters[i]}</span>
            <span>${Utils.escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;
  },

  /**
   * 处理选项点击
   */
  _handleChoice(q, selectedIndex) {
    const container = this._container || document.getElementById("mainContent");
    const options = container.querySelectorAll(".quiz-option");
    options.forEach(o => o.classList.add("disabled"));

    const correctIndex = q.correct !== undefined ? q.correct : q.answer;
    const isCorrect = selectedIndex === correctIndex;
    const timeSpent = Math.round((Date.now() - this._state.questionStartTime) / 1000);

    // 标记选项
    options[selectedIndex].classList.add(isCorrect ? "correct" : "incorrect");
    if (!isCorrect) {
      options[correctIndex]?.classList.add("correct");
    }

    // 动画反馈：正确→绿色闪烁+弹跳，错误→红色抖动
    const card = container.querySelector("#quizCard");
    card.classList.add(isCorrect ? "anim-correct" : "anim-error");

    // 记录答案
    this._state.answers.push({
      questionId: q.id,
      selected: selectedIndex,
      correct: correctIndex,
      isCorrect,
      timeSpent
    });

    if (isCorrect) {
      this._state.correctCount++;
    } else {
      // 错题记录到 IndexedDB
      this._recordMistake(q, selectedIndex, correctIndex);
    }

    // 自适应出题：只更新内存统计。逐次作答由 _recordProgress 落进 tolciProgress，
    // 这里再写一份会让下次启动聚合成两倍次数、正确率算错
    if (window.Adaptive) window.Adaptive.record("tolci:" + this._state.subject, q.id, isCorrect);

    // 进度记录到 IndexedDB
    this._recordProgress(q, isCorrect, timeSpent);

    // 学习模式里的"完成题数"
    window.TolciTasksModule?.noteAnswered?.();

    // TOLC-I 的做题量不要混进 B2 的 reading 统计，否则 B2 阅读成绩虚高
    Utils.recordStudyLog("tolci", 1, timeSpent, isCorrect ? 1 : 0);

    // 延迟显示解析面板（滑入动画）
    setTimeout(() => {
      this._showExplanation(q, isCorrect, correctIndex, selectedIndex, timeSpent);
    }, 600);
  },

  /**
   * 显示解析面板
   */
  _showExplanation(q, isCorrect, correctIndex, selectedIndex, timeSpent) {
    const area = document.getElementById("explanationArea");
    if (!area) return;

    const config = this._subjectConfig[this._state.subject];
    const letters = ["A", "B", "C", "D", "E"];
    const isLast = this._state.currentIndex >= this._state.questions.length - 1;
    const suggestedTime = q.suggestedTime || 120;
    const timeStatus = timeSpent <= suggestedTime ? "good" : "slow";

    let html = `
      <!-- 解析面板（滑入动画） -->
      <div class="explanation-card ${isCorrect ? "" : "error-explanation"} anim-slide-right" style="animation:slideInRight 0.4s ease forwards">
        <h4>${isCorrect ? "✓ 回答正确" : "✗ 回答错误"}</h4>
        <p style="margin-bottom:12px">${Utils.escapeHtml(q.explanation || "暂无解析")}</p>
    `;

    // 正确答案
    if (!isCorrect) {
      html += `
        <div style="background:var(--color-success-bg);padding:10px 14px;border-radius:8px;margin-bottom:10px;font-size:14px">
          <strong style="color:var(--color-success)">正确答案：</strong>${letters[correctIndex]}. ${Utils.escapeHtml(q.options[correctIndex])}
        </div>
        <div style="background:var(--color-error-bg);padding:10px 14px;border-radius:8px;margin-bottom:10px;font-size:14px">
          <strong style="color:var(--color-error)">你的答案：</strong>${letters[selectedIndex]}. ${Utils.escapeHtml(q.options[selectedIndex])}
        </div>
      `;
    }

    // 耗时分析
    html += `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">
        <span class="badge badge-${timeStatus === "good" ? "success" : "warning"}" style="font-size:11px">⏱ 用时 ${timeSpent}s</span>
        <span class="badge badge-primary" style="font-size:11px">建议 ${suggestedTime}s</span>
      </div>
    `;

    // 知识点标签
    if (q.topic) {
      const topic = (config.data().topics || []).find(t => t.id === q.topic);
      if (topic) {
        html += `<div style="margin-bottom:8px"><span class="badge badge-primary" style="font-size:11px">📌 ${topic.name} · ${topic.nameIt}</span></div>`;
      }
    }

    // 意大利语关键词释义
    if (q.keywords && q.keywords.length > 0) {
      html += `<div style="margin-top:12px;padding:10px 14px;background:var(--bg-input);border-radius:8px">`;
      html += `<div style="font-size:12px;color:var(--text-muted);margin-bottom:6px">🇮🇹 意大利语关键词</div>`;
      q.keywords.forEach(kw => {
        const dict = window.TolciVocabData?.dictionary;
        const translation = dict ? (dict[kw] || dict[kw.toLowerCase()] || "") : "";
        html += `<div style="font-size:13px;margin-bottom:3px"><strong style="color:${config.color}">${Utils.escapeHtml(kw)}</strong>${translation ? ` — ${Utils.escapeHtml(translation)}` : ""}</div>`;
      });
      html += `</div>`;
    }

    html += `</div>`;

    // AI 讲解和下一题按钮
    html += `
      <div style="display:flex;gap:12px;justify-content:center;margin-top:20px;flex-wrap:wrap" class="anim-fade-in-up">
        <button class="btn btn-ghost" onclick="TolciPracticeModule._aiExplain('${q.id}')">🤖 AI 讲解</button>
        ${isLast
          ? `<button class="btn btn-accent btn-lg" onclick="TolciPracticeModule._complete()">查看结果</button>`
          : `<button class="btn btn-primary btn-lg" onclick="TolciPracticeModule._nextQuestion()">下一题 →</button>`
        }
      </div>
    `;

    area.innerHTML = html;
    area.scrollIntoView({ behavior: "smooth", block: "nearest" });
  },

  /**
   * 下一题
   */
  _nextQuestion() {
    this._state.currentIndex++;
    this._renderQuestion(this._container || document.getElementById("mainContent"));
  },

  /**
   * 完成练习
   */
  _complete() {
    const state = this._state;
    const total = state.questions.length;
    const correct = state.correctCount;
    const accuracy = Math.round((correct / total) * 100);
    const timeSpent = Math.round((Date.now() - state.startTime) / 1000);
    const config = this._subjectConfig[state.subject];

    const container = this._container || document.getElementById("mainContent");
    container.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:48px 24px">
          <div style="font-size:64px;margin-bottom:16px">${accuracy >= 80 ? "🎉" : accuracy >= 60 ? "👏" : "💪"}</div>
          <h2 style="margin-bottom:8px">${config.name}练习完成！</h2>
          <p class="text-muted" style="margin-bottom:32px">你完成了 ${total} 道题</p>

          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-bottom:32px">
            <div>
              <div style="font-size:36px;font-weight:700;color:${config.color};font-family:var(--font-serif)">${correct}/${total}</div>
              <div style="font-size:13px;color:var(--text-muted)">正确/总数</div>
            </div>
            <div>
              <div style="font-size:36px;font-weight:700;color:${accuracy >= 80 ? "var(--color-success)" : accuracy >= 60 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${accuracy}%</div>
              <div style="font-size:13px;color:var(--text-muted)">正确率</div>
            </div>
            <div>
              <div style="font-size:36px;font-weight:700;color:${config.color};font-family:var(--font-serif)">${Utils.formatTime(timeSpent)}</div>
              <div style="font-size:13px;color:var(--text-muted)">用时</div>
            </div>
          </div>

          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-secondary" onclick="App.navigate('tolci-home')">返回 TOLC-I 首页</button>
            <button class="btn btn-primary" onclick="TolciPracticeModule.render(TolciPracticeModule._container||document.getElementById('mainContent'),'${state.subject}')">继续练习</button>
          </div>
        </div>
      </div>
    `;
  },

  /**
   * AI 讲解
   */
  async _aiExplain(questionId) {
    const q = this._state.questions.find(x => x.id === questionId);
    if (!q) return;

    // 优先使用 FirebaseConfig 中配置的默认 API Key，其次使用用户自定义的
    const apiKey = Utils.lsGet("deepseek_api_key", "");

    // 弹出讲解模态框
    const modal = Utils.showModal("🤖 AI 讲解", `
      <div id="aiExplainContent">
        <div style="text-align:center;padding:24px">
          <div class="spinner" style="margin:0 auto 12px"></div>
          <p class="text-muted">AI 正在分析题目...</p>
        </div>
      </div>
      <div id="aiActions" style="display:none;margin-top:16px;text-align:center">
        <button class="btn btn-ghost btn-sm" onclick="TolciPracticeModule._generateSimilar('${questionId}')">📝 生成同类题</button>
      </div>
    `);

    const contentEl = modal.querySelector("#aiExplainContent");
    const actionsEl = modal.querySelector("#aiActions");

    try {
      const lastAnswer = this._state.answers[this._state.answers.length - 1];
      const letters = ["A", "B", "C", "D", "E"];
      const userAnswerText = lastAnswer ? letters[lastAnswer.selected] : "未作答";
      const correctAnswerText = letters[q.correct];

      const prompt = `你是一位意大利工程入学考试(TOLC-I)辅导老师。请用中文讲解以下题目。

题目（意大利语）：
${q.question}

选项：
${(q.options || []).map((o, i) => `${letters[i]}. ${o}`).join("\n")}

正确答案：${correctAnswerText}
学生选择的答案：${userAnswerText}

请按以下格式回答：
1. 考点分析：这道题考查什么知识点
2. 解题思路：详细的解题步骤
3. 错因分析：学生为什么会选错（如果已答对则跳过）
4. 意大利语关键词总结：列出题中的意大利语学术术语并给出中文释义
5. 解题技巧：做这类题的通用技巧`;

      const response = await Utils.callDeepSeek(
        [{ role: "user", content: prompt }],
        apiKey,
        { temperature: 0.3, maxTokens: 1500 }
      );

      contentEl.innerHTML = `
        <div style="line-height:1.8;font-size:14px;white-space:pre-wrap">${Utils.escapeHtml(response)}</div>
      `;
      actionsEl.style.display = "block";
    } catch (e) {
      contentEl.innerHTML = `<div style="color:var(--color-error);padding:16px">❌ AI 讲解失败：${Utils.escapeHtml(e.message)}</div>`;
    }
  },

  /**
   * AI 生成同类题
   */
  async _generateSimilar(questionId) {
    const q = this._state.questions.find(x => x.id === questionId);
    if (!q) return;

    // 优先使用 FirebaseConfig 中配置的默认 API Key，其次使用用户自定义的
    const apiKey = Utils.lsGet("deepseek_api_key", "");

    Utils.toast("正在生成同类题...", "info");

    try {
      const config = this._subjectConfig[this._state.subject];
      const prompt = `请基于以下 TOLC-I ${config.name}题目，生成一道同知识点、同难度的全新题目。

原题：
${q.question}
选项：${(q.options || []).join(" | ")}
正确答案序号：${q.correct}
知识点：${q.topic}

请严格按以下 JSON 格式返回（不要包含其他文字）：
{
  "id": "ai_${Date.now()}",
  "topic": "${q.topic}",
  "question": "意大利语题目文本",
  "options": ["选项A", "选项B", "选项C", "选项D", "选项E"],
  "correct": 0,
  "explanation": "中文解析",
  "keywords": ["意大利语关键词1", "关键词2"],
  "suggestedTime": ${q.suggestedTime || 120}
}`;

      const response = await Utils.callDeepSeek(
        [{ role: "user", content: prompt }],
        apiKey,
        { temperature: 0.7, maxTokens: 1000 }
      );

      // 尝试解析 JSON
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        Utils.toast("生成失败：返回格式异常", "error");
        return;
      }

      const newQuestion = JSON.parse(jsonMatch[0]);
      // 插入到当前题目之后
      this._state.questions.splice(this._state.currentIndex + 1, 0, newQuestion);
      Utils.toast("已生成同类题，将在下一题出现", "success");
    } catch (e) {
      Utils.toast(`生成失败：${e.message}`, "error");
    }
  },

  /**
   * 记录答题进度到 IndexedDB
   */
  async _recordProgress(q, isCorrect, timeSpent) {
    const record = {
      id: `tolci_p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      subject: this._state.subject,
      topicId: q.topic || this._state.topicId,
      questionId: q.id,
      isCorrect,
      timeSpent,
      date: Date.now(),
      dateStr: Utils.dateKey()
    };
    await window.IDB.set("tolciProgress", record.id, record);
  },

  /**
   * 记录错题到 IndexedDB
   */
  async _recordMistake(q, selectedIndex, correctIndex) {
    const letters = ["A", "B", "C", "D", "E"];
    const mistake = {
      id: `tolci_m_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      subject: this._state.subject,
      topicId: q.topic || this._state.topicId,
      questionId: q.id,
      question: q.question,
      options: q.options,
      userAnswer: selectedIndex,
      userAnswerText: letters[selectedIndex],
      correctAnswer: correctIndex,
      correctAnswerText: letters[correctIndex],
      explanation: q.explanation || "",
      keywords: q.keywords || [],
      date: Date.now(),
      resolved: false,
      source: "tolci-practice"
    };
    await window.IDB.set("tolciMistakes", mistake.id, mistake);
  },

  /**
   * 获取学科统计
   */
  async _getSubjectStats(subject) {
    try {
      const allProgress = await window.IDB.getAll("tolciProgress");
      const subjectRecords = allProgress.filter(r => r.subject === subject);
      const done = subjectRecords.length;
      const correct = subjectRecords.filter(r => r.isCorrect).length;
      const accuracy = done > 0 ? Math.round((correct / done) * 100) : 0;

      // 总题数
      const data = this._subjectConfig[subject].data();
      let total = 0;
      if (subject === "reading") {
        total = (data.passages || []).reduce((sum, p) => sum + (p.questions?.length || 0), 0);
      } else {
        total = (data.questions || []).length;
      }

      // 按知识点统计
      const topicStats = {};
      subjectRecords.forEach(r => {
        if (!topicStats[r.topicId]) topicStats[r.topicId] = { done: 0, correct: 0 };
        topicStats[r.topicId].done++;
        if (r.isCorrect) topicStats[r.topicId].correct++;
      });
      Object.keys(topicStats).forEach(k => {
        topicStats[k].accuracy = topicStats[k].done > 0 ? Math.round((topicStats[k].correct / topicStats[k].done) * 100) : 0;
      });

      return { total, done, correct, accuracy, topicStats };
    } catch (e) {
      console.error("[TolciPractice] 获取统计失败:", e);
      return { total: 0, done: 0, correct: 0, accuracy: 0, topicStats: {} };
    }
  }
};

window.TolciPracticeModule = TolciPracticeModule;
