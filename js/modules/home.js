/* ============================================
 * B2 首页模块
 * ============================================ */

const HomeModule = {
  // 首页
  render(container) {
    container.innerHTML = `
      <div class="container">
        <!-- 欢迎语 -->
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <h2 style="font-size:var(--fs-xl);margin-bottom:4px;color:var(--color-primary-dark)">Benvenuto!</h2>
          <p class="text-muted">选择一个模块开始今天的学习</p>
        </div>

        <!-- 考试倒计时（设置里填了日期才显示） -->
        <div id="homeCountdown" class="anim-fade-in-up delay-1"></div>

        <!-- TOLC-I 入口大卡片 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div onclick="App.navigate('tolci-home')" style="cursor:pointer;background:linear-gradient(135deg,#3E4A5C 0%,#2D3540 100%);border-radius:20px;padding:28px;color:#FFF8F0;box-shadow:0 8px 28px rgba(62,74,92,0.3);transition:all 0.3s ease;position:relative;overflow:hidden" onmouseover="this.style.transform='translateY(-4px) scale(1.01)';this.style.boxShadow='0 12px 36px rgba(62,74,92,0.4)'" onmouseout="this.style.transform='';this.style.boxShadow='0 8px 28px rgba(62,74,92,0.3)'">
            <div style="display:flex;align-items:center;gap:20px">
              <div style="font-size:48px">📐</div>
              <div style="flex:1">
                <h3 style="color:#FFF8F0;margin-bottom:4px;font-size:22px">TOLC-I 备考</h3>
                <p style="opacity:0.85;font-size:14px">工程入学考试 · 数学/逻辑/物理/化学/阅读 · 全真模考</p>
              </div>
              <div style="font-size:24px;opacity:0.6">→</div>
            </div>
          </div>
        </div>

        <!-- B2 模块卡片网格 -->
        <div class="home-grid" id="b2Grid"></div>
      </div>
    `;

    this.renderCountdown(container);

    // 卡片角标直接从题库数据算，避免写死数字随着题库增长变成假话
    const G = window.GrammarData, R = window.ReadingData, L = window.ListeningData, V = window.VocabularyData;
    const countQs = (d) => (d && Array.isArray(d.passages)
      ? d.passages.reduce((n, p) => n + ((p.questions && p.questions.length) || 0), 0)
      : 0);
    const countGrammar = (g) => (g && g.questions
      ? Object.keys(g.questions).reduce((n, k) => n + (Array.isArray(g.questions[k]) ? g.questions[k].length : 0), 0)
      : 0);
    const countWords = (v) => (v && v.words
      ? Object.keys(v.words).reduce((n, k) => n + (Array.isArray(v.words[k]) ? v.words[k].length : 0), 0)
      : 0);
    const grammarMeta = G ? `${G.categories.length} 个分类 · ${countGrammar(G)} 题` : "语法练习";
    const readingMeta = R ? `${R.passages.length} 篇 · ${countQs(R)} 题` : "阅读训练";
    const listeningMeta = L ? `${L.passages.length} 段 · ${countQs(L)} 题` : "听力训练";
    const vocabMeta = V ? `${V.topics.length} 主题 · ${countWords(V)} 词` : "词汇闪卡";

    // 渲染 B2 模块卡片（交错动画）
    const cards = [
      { icon: "📖", title: "语法练习", desc: "虚拟式、远过去时、条件句等 B2 核心语法", route: "grammar", meta: grammarMeta },
      { icon: "📰", title: "阅读理解", desc: "社科、文化、新闻等多主题阅读训练", route: "reading", meta: readingMeta },
      { icon: "🎧", title: "听力理解", desc: "TTS 生成的高质量意大利语听力练习", route: "listening", meta: listeningMeta },
      { icon: "✍️", title: "写作练习", desc: "AI 逐句批改，书信/议论文/图表描述", route: "writing", meta: "AI 批改" },
      { icon: "🗣️", title: "口语模拟", desc: "AI 考官对话，实时评估流利度与准确性", route: "speaking", meta: "AI 对话" },
      { icon: "🃏", title: "词汇闪卡", desc: "艾宾浩斯遗忘曲线间隔重复", route: "flashcards", meta: vocabMeta },
      { icon: "📝", title: "听写练习", desc: "逐词对比，高亮错误和遗漏", route: "dictation", meta: "即时评分" },
      { icon: "🔄", title: "动词变位", desc: "随机抽取动词，填写各时态变位", route: "conjugation", meta: "变位表格" },
      { icon: "🔗", title: "介词搭配", desc: "介词和固定搭配专项填空练习", route: "prepositions", meta: "搭配规则" },
      { icon: "🏛️", title: "文化阅读", desc: "意大利历史、艺术、社会与习俗", route: "culture", meta: "附阅读理解题" },
      { icon: "💡", title: "考试攻略", desc: "CILS · CELI · PLIDA 题型与技巧", route: "examtips", meta: "三套考试" },
      { icon: "📋", title: "每日任务", desc: "今日学习计划，养成习惯", route: "dailytasks", meta: "每日打卡" },
    ];

    const grid = container.querySelector("#b2Grid");
    cards.forEach((card, i) => {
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
      `;
      el.addEventListener("click", () => App.navigate(card.route));
      grid.appendChild(el);

      // 触发动画
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  // 考试倒计时：只在设置里填了 examDate 时出现
  renderCountdown(container) {
    const box = container.querySelector("#homeCountdown");
    if (!box) return;
    const examDate = (window.Utils.setting("examDate", "") || "").trim();
    if (!examDate) return;

    // 用本地日期做差，别直接 (new Date(a) - new Date(b))/86400000：会被时区和夏令时坑掉一天
    const today = window.Utils.dateKey();
    const toNum = (str) => {
      const p = str.split("-").map(Number);
      return Date.UTC(p[0], p[1] - 1, p[2]);
    };
    const days = Math.round((toNum(examDate) - toNum(today)) / 86400000);

    let title, sub, accent;
    if (days > 0) {
      title = "距离考试还有 " + days + " 天";
      sub = examDate + " · 每天刷一套题，别停";
      accent = "var(--color-primary)";
    } else if (days === 0) {
      title = "今天就是考试日";
      sub = "In bocca al lupo!";
      accent = "var(--color-success)";
    } else {
      title = "考试已过去 " + (-days) + " 天";
      sub = "去设置里更新考试日期";
      accent = "var(--text-muted)";
    }

    const el = document.createElement("div");
    el.className = "card";
    el.style.marginBottom = "16px";
    el.style.borderLeft = "4px solid " + accent;
    el.style.cursor = "pointer";
    el.innerHTML = '<div class="card-body" style="padding:14px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px">'
      + '<div><div style="font-weight:600;font-size:15px">📅 ' + title + '</div>'
      + '<div style="font-size:12px;color:var(--text-muted);margin-top:2px">' + sub + '</div></div>'
      + '<div style="font-size:20px;opacity:0.4">›</div></div>';
    el.addEventListener("click", function () { App.navigate("settings"); });
    box.appendChild(el);
  },

  // 练习汇总页
  renderPractice(container) {
    container.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">专项练习</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">选择练习类型</p>
        <div class="home-grid" id="practiceGrid"></div>
      </div>
    `;

    const items = [
      { icon: "📖", title: "语法练习", desc: "B2 核心语法专项", route: "grammar" },
      { icon: "📰", title: "阅读理解", desc: "多主题阅读训练", route: "reading" },
      { icon: "🎧", title: "听力理解", desc: "TTS 听力练习", route: "listening" },
      { icon: "✍️", title: "写作练习", desc: "AI 批改", route: "writing" },
      { icon: "🗣️", title: "口语模拟", desc: "AI 对话", route: "speaking" },
      { icon: "🃏", title: "词汇闪卡", desc: "间隔重复", route: "flashcards" },
      { icon: "📝", title: "听写练习", desc: "逐词对比", route: "dictation" },
      { icon: "🔄", title: "动词变位", desc: "各时态变位", route: "conjugation" },
      { icon: "🔗", title: "介词搭配", desc: "填空练习", route: "prepositions" },
    ];

    const grid = container.querySelector("#practiceGrid");
    items.forEach((item, i) => {
      const el = document.createElement("div");
      el.className = "module-card anim-hidden";
      el.style.animationDelay = `${i * 60}ms`;
      el.innerHTML = `
        <div class="module-card-icon">${item.icon}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      `;
      el.addEventListener("click", () => App.navigate(item.route));
      grid.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  }
};

window.HomeModule = HomeModule;
