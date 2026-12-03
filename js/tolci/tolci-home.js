/* ============================================
 * TOLC-I 子首页模块
 * TOLC-I (Test Online CISI - Ingegneria) 工程入学考试
 * ============================================
 * 渲染 TOLC-I 专属首页，包含 9 张功能卡片和统计摘要
 * 深蓝灰辅助色 #3E4A5C
 * ============================================ */

const TolciHomeModule = {
  // TOLC-I 辅助色
  // 深色主题下 #3E4A5C 这个深蓝灰会糊进背景里，标题和统计数字基本看不见。
  // 做成 getter 而不是写死常量：内联 style 和 Chart.js 的 color 都直接读它。
  get TOLCI_COLOR() {
    return (window.Theme && window.Theme.resolved() === "dark") ? "#8FA3BA" : "#3E4A5C";
  },
  TOLCI_COLOR_DARK: "#2D3540",
  TOLCI_COLOR_LIGHT: "#5A6878",

  // 9 张功能卡片配置（角标按题库数据实时生成，避免写死数字与真实题量脱节）
  get _cards() {
    const n = (d) => (d && Array.isArray(d.questions) ? d.questions.length : 0);
    const t = (d) => (d && Array.isArray(d.topics) ? d.topics.length : 0);
    const M = window.TolciMathData, L = window.TolciLogicData, P = window.TolciPhysicsData,
          C = window.TolciChemistryData, R = window.TolciReadingData, V = window.TolciVocabData;
    const readingQs = R && Array.isArray(R.passages) ? R.passages.reduce((s, p) => s + ((p.questions || []).length), 0) : 0;
    const vocabN = V && V.dictionary ? Object.keys(V.dictionary).length : 0;
    return [
      { icon: "📈", title: "数学专项", desc: "方程、函数、概率、几何、解析几何", route: "tolci-practice-math", subject: "math", meta: `${t(M)} 个知识点 · ${n(M)} 题` },
      { icon: "🔍", title: "逻辑专项", desc: "必要充分条件、三段论、集合、序列推理", route: "tolci-practice-logic", subject: "logic", meta: `${t(L)} 个知识点 · ${n(L)} 题` },
      { icon: "⚙️", title: "物理专项", desc: "运动学、动力学、功与能、热力学、电学", route: "tolci-practice-physics", subject: "physics", meta: `${t(P)} 个知识点 · ${n(P)} 题` },
      { icon: "🧪", title: "化学专项", desc: "原子结构、化学计量、化学键、酸碱、氧化还原", route: "tolci-practice-chemistry", subject: "chemistry", meta: `${t(C)} 个知识点 · ${n(C)} 题` },
      { icon: "📖", title: "阅读理解专项", desc: "文学、科技、社会、史学多主题阅读训练", route: "tolci-practice-reading", subject: "reading", meta: `${R && R.passages ? R.passages.length : 0} 篇 · ${readingQs} 题` },
      { icon: "⏱️", title: "全真模拟考", desc: "50 题 · 115 分钟 · 与真实考试同构", route: "tolci-mockexam", subject: null, meta: "全真模考" },
      { icon: "📚", title: "学术词汇本", desc: "TOLC-I 学术术语，意中对照，闪卡同步", route: "tolci-vocab", subject: null, meta: `${vocabN} 个词条` },
      { icon: "📋", title: "每日任务", desc: "每日学习计划，番茄钟计时，习惯养成", route: "tolci-tasks", subject: null, meta: "每日打卡" },
      // 错题本：读取的是 tolciMistakes store（专项练习 + 全真模考的错题都在里面），
      // 这个 store 一直在写但此前没有任何读取入口，所以这张卡是唯一的查看通道
      { icon: "❌", title: "错题本", desc: "查看并重做 TOLC 错题", route: "tolci-mistakes", subject: null, meta: "错题回顾" }
    ];
  },

  /**
   * 渲染 TOLC-I 首页
   * @param {HTMLElement} container - 主内容容器
   */
  async render(container) {
    container.innerHTML = `
      <div class="container">
        <!-- 顶部标题区域 -->
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <div style="display:flex;align-items:center;gap:16px;margin-bottom:8px">
            <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,${this.TOLCI_COLOR} 0%,${this.TOLCI_COLOR_DARK} 100%);display:flex;align-items:center;justify-content:center;font-size:24px;color:#FFF8F0;flex-shrink:0">📐</div>
            <div>
              <h2 style="font-size:var(--fs-xl);margin:0;color:${this.TOLCI_COLOR}">TOLC-I 备考</h2>
              <p class="text-muted" style="margin:2px 0 0;font-size:14px">Test Online CISI · Ingegneria · 工程入学考试</p>
            </div>
          </div>
        </div>

        <!-- 总览统计条 -->
        <div class="anim-fade-in-up delay-1" id="tolciOverview" style="margin-bottom:24px"></div>

        <!-- 功能卡片网格 -->
        <div class="home-grid" id="tolciGrid"></div>

        <!-- 底部说明 -->
        <div class="anim-fade-in-up delay-5" style="text-align:center;padding:32px 0 16px;color:var(--text-muted);font-size:12px">
          <p>TOLC-I 模块 · 数学/逻辑/物理/化学/阅读 · 全真模考</p>
        </div>
      </div>
    `;

    // 渲染总览统计
    this.renderOverview(container.querySelector("#tolciOverview"));

    // 渲染功能卡片（交错淡入动画）
    const grid = container.querySelector("#tolciGrid");
    this._cards.forEach((card, i) => {
      const el = document.createElement("div");
      el.className = "module-card anim-hidden";
      el.style.animationDelay = `${(i + 2) * 60}ms`;
      el.innerHTML = `
        <div class="module-card-icon">${card.icon}</div>
        <h3>${card.title}</h3>
        <p>${card.desc}</p>
        <div class="module-card-meta">
          <span class="badge badge-primary">${card.meta}</span>
        </div>
        <!-- 统计摘要容器 -->
        <div class="tolci-card-stats" id="stats_${card.subject || card.route}" style="margin-top:12px;border-top:1px solid var(--border-light);padding-top:12px"></div>
      `;
      el.addEventListener("click", () => App.navigate(card.route));
      grid.appendChild(el);

      // 触发交错动画
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });

    // 异步加载各卡片统计
    this._cards.forEach(card => {
      if (card.subject) {
        this.renderCardStats(card.subject);
      }
    });
  },

  /**
   * 渲染总览统计条
   */
  async renderOverview(container) {
    const stats = await this.getOverallStats();
    container.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px">
        <div class="card card-body" style="text-align:center;padding:16px">
          <div id="tolciStatQ" style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${stats.totalQuestions}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">总刷题数</div>
        </div>
        <div class="card card-body" style="text-align:center;padding:16px">
          <div id="tolciStatAcc" style="font-size:28px;font-weight:700;color:${stats.avgAccuracy >= 70 ? "var(--color-success)" : stats.avgAccuracy >= 50 ? "var(--color-warning)" : "var(--color-error)"};font-family:var(--font-serif)">${stats.avgAccuracy}%</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">平均正确率</div>
        </div>
        <div class="card card-body" style="text-align:center;padding:16px">
          <div id="tolciStatMock" style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${stats.mockCount}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">模考次数</div>
        </div>
        <div class="card card-body" style="text-align:center;padding:16px">
          <div id="tolciStatVocab" style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${stats.vocabCount}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">词汇量</div>
        </div>
      </div>
    `;

    // 四格数字从 0 滚上来
    window.Utils.countUp(container.querySelector("#tolciStatQ"), stats.totalQuestions);
    window.Utils.countUp(container.querySelector("#tolciStatAcc"), stats.avgAccuracy, (v) => Math.round(v) + "%");
    window.Utils.countUp(container.querySelector("#tolciStatMock"), stats.mockCount);
    window.Utils.countUp(container.querySelector("#tolciStatVocab"), stats.vocabCount);
  },

  /**
   * 渲染单张卡片的统计摘要
   * @param {string} subject - 学科标识
   */
  async renderCardStats(subject) {
    const container = document.getElementById(`stats_${subject}`);
    if (!container) return;

    const stats = await this.getSubjectStats(subject);
    if (stats.total === 0) {
      container.innerHTML = `<div style="font-size:12px;color:var(--text-muted)">暂无练习记录</div>`;
      return;
    }

    const accuracyColor = stats.accuracy >= 70 ? "var(--color-success)" : stats.accuracy >= 50 ? "var(--color-warning)" : "var(--color-error)";
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:12px">
        <span style="color:var(--text-muted)">已刷 ${stats.done} 题</span>
        <span style="color:${accuracyColor};font-weight:600">${stats.accuracy}%</span>
        <span style="color:var(--text-muted)">均 ${stats.avgTime}s</span>
      </div>
    `;
  },

  /**
   * 获取某学科的统计
   * @param {string} subject - math/logic/physics/chemistry/reading
   */
  async getSubjectStats(subject) {
    try {
      const allProgress = await window.IDB.getAll("tolciProgress");
      const subjectRecords = allProgress.filter(r => r.subject === subject);
      const done = subjectRecords.length;
      const correct = subjectRecords.filter(r => r.isCorrect).length;
      const accuracy = done > 0 ? Math.round((correct / done) * 100) : 0;
      const totalTime = subjectRecords.reduce((sum, r) => sum + (r.timeSpent || 0), 0);
      const avgTime = done > 0 ? Math.round(totalTime / done) : 0;

      // 获取该学科总题数
      const dataMap = {
        math: window.TolciMathData,
        logic: window.TolciLogicData,
        physics: window.TolciPhysicsData,
        chemistry: window.TolciChemistryData,
        reading: window.TolciReadingData
      };
      const data = dataMap[subject];
      let total = 0;
      if (data) {
        if (subject === "reading") {
          total = (data.passages || []).reduce((sum, p) => sum + (p.questions?.length || 0), 0);
        } else {
          total = (data.questions || []).length;
        }
      }

      return { total, done, correct, accuracy, avgTime };
    } catch (e) {
      console.error("[TolciHome] 获取学科统计失败:", e);
      return { total: 0, done: 0, correct: 0, accuracy: 0, avgTime: 0 };
    }
  },

  /**
   * 获取总览统计
   */
  async getOverallStats() {
    try {
      const allProgress = await window.IDB.getAll("tolciProgress");
      const totalQuestions = allProgress.length;
      const correctCount = allProgress.filter(r => r.isCorrect).length;
      const avgAccuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

      const mockResults = await window.IDB.getAll("tolciMockResults");
      const mockCount = mockResults.length;

      const vocab = await window.IDB.getAll("tolciVocab");
      const vocabCount = vocab.length;

      return { totalQuestions, avgAccuracy, mockCount, vocabCount };
    } catch (e) {
      console.error("[TolciHome] 获取总览统计失败:", e);
      return { totalQuestions: 0, avgAccuracy: 0, mockCount: 0, vocabCount: 0 };
    }
  }
};

window.TolciHomeModule = TolciHomeModule;
