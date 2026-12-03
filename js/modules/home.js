/* ============================================
 * 首页模块
 * ============================================
 * 首页只负责两件事：告诉你「今天该干什么」，再让你选「考哪一个」。
 * 原来 B2 是主页、TOLC-I 只是其中一张宣传卡，视觉上 TOLC-I 像附庸；
 * 现在 B2 和 TOLC-I 是两张对等的入口卡，各自有自己的首页：
 *   B2      -> renderB2()      （本文件的 renderB2）
 *   TOLC-I  -> tolci-home.js   （TolciHomeModule.render）
 * ============================================ */

const HomeModule = {
  // 连续学习天数：从今天（今天还没有记录就从昨天）往前数，连续有学习记录的天数。
  // 用 setDate 逐天退，不用「减 86400000」——夏令时切换那天会退到前一天 23 点。
  _streak(dates) {
    const set = new Set(dates || []);
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    const key = (d) => d.toLocaleDateString("sv-SE");
    if (!set.has(key(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
      if (!set.has(key(cursor))) return 0;
    }
    let n = 0;
    while (set.has(key(cursor))) {
      n++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return n;
  },

  // 首页：今天干什么 + 备考方向入口
  async render(container) {
    const today = window.Utils.dateKey();

    // 今日任务进度（复用每日任务的统计口径，避免首页和任务页两个数字打架）
    let taskData = { tasks: [], completed: 0, progress: 0 };
    try {
      if (window.DailyTasksModule && window.DailyTasksModule.getTasksData) {
        taskData = await window.DailyTasksModule.getTasksData(today);
      }
    } catch (e) { /* 任务模块异常不该让首页崩掉 */ }
    const taskTotal = (taskData.tasks || []).length;
    const taskDone = taskData.completed || 0;

    // TOLC-I 那边有自己的一套每日任务，两条学习线各自计数，不合并成一个进度条
    let tolciTotal = 0, tolciDone = 0;
    try {
      if (window.TolciTasksModule && window.TolciTasksModule._loadTodayProgress) {
        const tp = await window.TolciTasksModule._loadTodayProgress(today);
        const tmpl = await window.TolciTasksModule._loadTaskTemplate();
        tolciTotal = (tmpl || []).length;
        tolciDone = tp.completedCount || 0;
      }
    } catch (e) { /* 没有 TOLC 任务数据就是 0 */ }

    const taskPct = taskTotal ? Math.round((taskDone / taskTotal) * 100) : 0;

    // 学习天数 + 连续打卡天数
    let studyDays = 0, streak = 0;
    try {
      const logs = await window.IDB.getAll(window.IDB.STORES.studyLog);
      const dates = logs.map(l => l.date).filter(Boolean);
      studyDays = new Set(dates).size;
      streak = this._streak(dates);
    } catch (e) { /* 没有日志就是 0 天 */ }

    // 继续上次学习：导航时由 App 写进 lastRoute 的最后一次内容页
    const last = window.Utils.lsGet("lastRoute");
    const lastRoute = last && last.route;
    const lastTitle = lastRoute ? ((window.App && window.App._titles && window.App._titles[lastRoute]) || "上次的页面") : "";

    container.innerHTML = `
      <div class="container">
        <div class="anim-fade-in-up" style="margin-bottom:20px">
          <h2 style="font-size:var(--fs-xl);margin-bottom:4px;color:var(--color-primary-dark)"><span class="highlight-sweep">Benvenuto!</span></h2>
          <p class="text-muted">今天想练哪一块？</p>
        </div>

        <!-- 今天该干什么 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:20px">
          <div class="card" id="homeTodayCard" style="cursor:pointer">
            <div class="card-body" style="padding:18px">
              <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap">
                <div>
                  <div style="font-weight:600;font-size:16px">🔥 连续打卡 <span id="homeStreakN">${streak}</span> 天</div>
                  <div style="font-size:12.5px;color:var(--text-muted);margin-top:3px">累计学习 <span id="homeStudyDays">${studyDays}</span> 天 · 今日 B2 ${taskDone}/${taskTotal}${tolciTotal ? " · TOLC-I " + tolciDone + "/" + tolciTotal : ""}</div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  ${lastRoute ? `<button class="btn btn-primary btn-sm" id="homeContinue">继续上次：${window.Utils.escapeHtml(lastTitle)}</button>` : ""}
                  <button class="btn btn-secondary btn-sm" id="homeGoTasks">B2 今日任务</button>
                  ${tolciTotal ? '<button class="btn btn-secondary btn-sm" id="homeGoTolciTasks">TOLC 今日任务</button>' : ""}
                </div>
              </div>
              <div style="display:flex;gap:6px;margin-top:14px">
                <div style="flex:1;background:var(--bg-secondary);height:6px;border-radius:3px;overflow:hidden">
                  <div class="home-bar" data-w="${taskPct}" style="width:0;background:linear-gradient(90deg,#C47844,#A0522D);height:100%;transition:width 0.6s cubic-bezier(0.22,1,0.36,1)"></div>
                </div>
                ${tolciTotal ? `<div style="flex:1;background:var(--bg-secondary);height:6px;border-radius:3px;overflow:hidden">
                  <div class="home-bar" data-w="${Math.round((tolciDone / tolciTotal) * 100)}" style="width:0;background:linear-gradient(90deg,#5C6B80,#3E4A5C);height:100%;transition:width 0.6s cubic-bezier(0.22,1,0.36,1)"></div>
                </div>` : ""}
              </div>
            </div>
          </div>
        </div>

        <!-- 考试倒计时（设置里填了日期才显示） -->
        <div id="homeCountdown" class="anim-fade-in-up delay-1"></div>

        <h3 class="home-section-title anim-fade-in-up delay-2">选择备考方向</h3>
        <div class="home-tracks anim-fade-in-up delay-2" id="homeTracks"></div>
      </div>
    `;

    this.renderCountdown(container);
    this.renderTracks(container);

    // 数字从 0 滚上来、进度条从 0 填上去（放到 rAF 里，否则浏览器会把初始值直接铺开、看不到动画）
    window.Utils.countUp(container.querySelector("#homeStreakN"), streak);
    window.Utils.countUp(container.querySelector("#homeStudyDays"), studyDays);
    requestAnimationFrame(() => {
      container.querySelectorAll(".home-bar").forEach((bar) => {
        bar.style.width = (bar.dataset.w || 0) + "%";
      });
    });

    // 今日卡片：点空白去每日任务，点「继续上次」回到上次的内容页
    const todayCard = container.querySelector("#homeTodayCard");
    todayCard.addEventListener("click", () => App.navigate("dailytasks"));
    const goTasks = container.querySelector("#homeGoTasks");
    goTasks.addEventListener("click", (e) => { e.stopPropagation(); App.navigate("dailytasks"); });
    const tolciBtn = container.querySelector("#homeGoTolciTasks");
    if (tolciBtn) {
      tolciBtn.addEventListener("click", (e) => { e.stopPropagation(); App.navigate("tolci-tasks"); });
    }
    const cont = container.querySelector("#homeContinue");
    if (cont) {
      cont.addEventListener("click", (e) => {
        e.stopPropagation();
        App.navigate(lastRoute);
      });
    }
  },

  // 两张对等的入口卡：B2 和 TOLC-I。颜色、尺寸、信息量都对齐，谁也不是谁的配角。
  renderTracks(container) {
    const box = container.querySelector("#homeTracks");
    if (!box) return;
    const b2Count = (() => {
      const G = window.GrammarData, R = window.ReadingData, L = window.ListeningData;
      const q = (d) => (d && Array.isArray(d.passages) ? d.passages.reduce((n, p) => n + ((p.questions || []).length), 0) : 0);
      const g = (G && G.questions) ? Object.keys(G.questions).reduce((n, k) => n + (G.questions[k] || []).length, 0) : 0;
      return g + q(R) + q(L);
    })();
    const t = (d) => (d && Array.isArray(d.questions) ? d.questions.length : 0);
    const tolciCount = t(window.TolciMathData) + t(window.TolciLogicData) + t(window.TolciPhysicsData)
      + t(window.TolciChemistryData)
      + (window.TolciReadingData && Array.isArray(window.TolciReadingData.passages)
        ? window.TolciReadingData.passages.reduce((n, p) => n + ((p.questions || []).length), 0) : 0);

    const tracks = [
      {
        route: "b2-home", icon: "📘", title: "B2 意大利语",
        desc: "CILS · CELI · PLIDA B2 备考",
        meta: `12 个模块 · ${b2Count} 道题`,
        bg: "linear-gradient(135deg,#B2643A 0%,#A0522D 55%,#8B4513 100%)",
        shadow: "0 10px 30px -12px rgba(160,82,45,0.45)"
      },
      {
        route: "tolci-home", icon: "📐", title: "TOLC-I 工程入学",
        desc: "数学 · 逻辑 · 物理 · 化学 · 阅读",
        meta: `5 个学科 · ${tolciCount} 道题 · 全真模考`,
        bg: "linear-gradient(135deg,#3E4A5C 0%,#2D3540 100%)",
        shadow: "0 10px 30px -12px rgba(62,74,92,0.45)"
      }
    ];

    tracks.forEach((tk, i) => {
      const el = document.createElement("div");
      el.className = "home-track";
      el.style.background = tk.bg;
      el.style.boxShadow = tk.shadow;
      el.style.animationDelay = 120 + i * 90 + "ms";
      el.innerHTML = `
        <div class="home-track-icon">${tk.icon}</div>
        <h3>${tk.title}</h3>
        <p>${tk.desc}</p>
        <span class="home-track-meta">${tk.meta}</span>
      `;
      el.addEventListener("click", () => App.navigate(tk.route));
      box.appendChild(el);
    });
  },

  // B2 首页：B2 自己的模块网格（原来是主页内容，现在收进 B2 入口里）
  renderB2(container) {
    container.innerHTML = `
      <div class="container">
        <div class="anim-fade-in-up" style="margin-bottom:20px">
          <div style="display:flex;align-items:center;gap:16px">
            <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#B2643A,#8B4513);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">📘</div>
            <div>
              <h2 style="font-size:var(--fs-xl);margin:0;color:var(--color-primary-dark)">B2 备考</h2>
              <p class="text-muted" style="margin:2px 0 0;font-size:14px">CILS · CELI · PLIDA · 意大利语中级</p>
            </div>
          </div>
        </div>
        <div class="home-grid" id="b2Grid"></div>
      </div>
    `;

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
      el.style.animationDelay = window.Utils.waveDelay(i, cards.length) + "ms";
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
      el.style.animationDelay = window.Utils.waveDelay(i, items.length) + "ms";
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
