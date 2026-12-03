/* ============================================
 * 主应用逻辑 - 路由、导航、页面管理
 * ============================================ */

const App = {
  _currentRoute: "home",
  _routeHistory: [],
  _pageModules: {},
  _pageTitle: "LearnIT",
  _initialized: false,
  _folders: ["b2", "tolci"],

  // 路由标题表。放到对象上是为了首页「继续上次」能读到，不用再维护第二份。
  _titles: {
    home: "LearnIT",
    "b2-home": "B2 备考",
    practice: "专项练习",
    grammar: "语法练习",
    "grammar-detail": "语法详解",
    reading: "阅读理解",
    listening: "听力理解",
    writing: "写作练习",
    speaking: "口语模拟",
    flashcards: "词汇闪卡",
    mockexam: "模拟考试",
    "mockexam-take": "模拟考试",
    "mockexam-result": "考试结果",
    mistakes: "错题本",
    progress: "学习进度",
    dailytasks: "每日任务",
    dictation: "听写练习",
    conjugation: "动词变位",
    prepositions: "介词搭配",
    culture: "文化阅读",
    examtips: "考试攻略",
    profile: "我的",
    settings: "设置",
    "tolci-home": "TOLC-I",
    "tolci-practice-math": "TOLC-I 数学",
    "tolci-practice-logic": "TOLC-I 逻辑",
    "tolci-practice-physics": "TOLC-I 物理",
    "tolci-practice-chemistry": "TOLC-I 化学",
    "tolci-practice-reading": "TOLC-I 阅读",
    "tolci-mockexam": "TOLC-I 模考",
    "tolci-mockexam-take": "TOLC-I 模考",
    "tolci-vocab": "学术词汇本",
    "tolci-progress": "TOLC-I 进度",
    "tolci-mistakes": "TOLC-I 错题本",
    "tolci-tasks": "每日任务"
  },

  async init() {
    if (this._initialized) return;
    this._initialized = true;

    // 必须先初始化 Firebase，再检查登录状态：
    // FirebaseConfig.getAuth() 在 init() 之前返回 null，
    // checkAuth() 里 auth.onAuthStateChanged 会直接 TypeError（整页白屏）
    try {
      await window.FirebaseConfig.init();
    } catch (e) {
      console.warn("[App] Firebase 初始化失败:", e.message);
      window.FirebaseConfig.setFailed(true);
    }

    // 检查登录状态
    await this.checkAuth();

    // 初始化存储
    window.Storage.initOnlineListener();

    // 注册 Service Worker (PWA)
    this.registerSW();

    // 初始化 TOLC-I 悬浮翻译和右键菜单
    if (window.TolciContextMenu) {
      // 设置里的"悬浮翻译"默认关闭；开关值要在初始化前落好，否则首次渲染读到的是旧值
      Utils.lsSet("tolci_tooltip_enabled", !!Utils.setting("hoverTranslate", false));
      window.TolciContextMenu.init();
      window.TolciContextMenu.initTooltip();
    }

    // 每日提醒 / 闪卡提醒（需要用户授权通知权限）
    Utils.checkReminders();

    // 侧边栏目录：先按上次的展开状态铺好，navigate 里再按当前页面补展开
    this._applyFolders(this._folderState());

    // 解析 URL hash
    const hash = window.location.hash.slice(1) || "home";
    this.navigate(hash);

    // 监听 hash 变化
    window.addEventListener("hashchange", () => {
      const route = window.location.hash.slice(1) || "home";
      if (route !== this._currentRoute) {
        this.navigate(route, false, false);
      }
    });
  },

  // 检查登录状态
  async checkAuth() {
    // 检查 Firebase 是否配置且未失败
    const useFirebase = window.FirebaseConfig.isConfigured() && !window.FirebaseConfig.isFailed();

    if (useFirebase) {
      const auth = window.FirebaseConfig.getAuth();

      return new Promise((resolve) => {
        let settled = false;
        // 3秒超时：若 Firebase 认证始终未返回（网络超时/被墙），回退到本地用户
        // 或跳转登录页，避免页面一直停留在"加载中"。
        // 注意：onAuthStateChanged 先回来时必须清掉这个定时器，
        // 否则登录成功后 3 秒又会被判成未登录、踢回登录页。
        const timer = setTimeout(() => {
          if (settled) return;
          settled = true;
          const localUser = Utils.lsGet("currentUser");
          if (localUser) {
            window.Storage.setUid(localUser.uid);
          } else {
            window.location.href = "index.html";
          }
          resolve();
        }, 3000);

        auth.onAuthStateChanged((user) => {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (user) {
            window.Storage.setUid(user.uid);
            // 同步待同步数据
            window.Storage.syncPending();
          } else {
            // 未登录，跳转到登录页
            window.location.href = "index.html";
          }
          resolve();
        });
      });
    } else {
      // 本地模式
      const localUser = Utils.lsGet("currentUser");
      if (!localUser) {
        window.location.href = "index.html";
        return;
      }
      window.Storage.setUid(localUser.uid);
    }
  },

  // 导航到路由
  // record=false 用于"从历史/URL 同步过来"的导航，否则每次都会再往栈里压一条，
  // 导致反复点返回在两页之间来回跳。
  navigate(route, updateHash = true, record = true) {
    // 移动端：切换页面后收起抽屉侧边栏
    document.body.classList.remove("sidebar-open");

    if (record && route !== this._currentRoute) {
      this._routeHistory.push(this._currentRoute);
      if (this._routeHistory.length > 50) this._routeHistory.shift();
    }
    this._currentRoute = route;

    if (updateHash) {
      window.location.hash = route;
    }

    // 更新底部导航高亮
    const B2_PRACTICE = ["grammar","reading","listening","writing","speaking","flashcards","dictation","conjugation","prepositions","culture"];
    const TOLCI_PRACTICE = ["tolci-practice-math","tolci-practice-logic","tolci-practice-physics","tolci-practice-chemistry","tolci-practice-reading"];
    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.remove("active");
      const itemRoute = item.dataset.route;
      // 模糊匹配：如 "grammar" 属于 "practice" 分类
      if (itemRoute === route ||
          (itemRoute === "practice" && B2_PRACTICE.includes(route)) ||
          (itemRoute === "mockexam" && route.startsWith("mockexam")) ||
          (itemRoute === "tolci-home" && TOLCI_PRACTICE.includes(route)) ||
          (itemRoute === "tolci-mockexam" && (route === "tolci-mockexam-take" || route.startsWith("tolci-mockexam-result-"))) ||
          (itemRoute === "progress" && route === "dailytasks")) {
        item.classList.add("active");
      }
    });

    // 处理返回按钮显示：顶层页面不给返回箭头
    const TOP_LEVEL = ["home","b2-home","practice","mockexam","mistakes","progress","profile","settings",
      "tolci-home","tolci-tasks","tolci-mockexam","tolci-mistakes","tolci-progress","tolci-vocab"];
    const showBack = !TOP_LEVEL.includes(route);
    document.getElementById("headerBack").style.display = showBack ? "flex" : "none";

    // 记住最后停留的页面，供首页「继续上次」使用。
    // 入口页不记，否则「继续上次」等于原地踏步；任务清单页不记，
    // 因为「继续上次：每日任务」等于没告诉用户该练什么；
    // 考试页和成绩页也不记 —— 回到半截的卷子或一张旧成绩单没有意义。
    const transient = route.startsWith("mockexam-") || route.startsWith("tolci-mockexam-");
    const noResume = route === "dailytasks";
    if (!TOP_LEVEL.includes(route) && !transient && !noResume) {
      Utils.lsSet("lastRoute", { route, title: this._titles[route] || route, at: Date.now() });
    }

    // 当前页面属于哪个目录就展开哪个，否则进了页面看不见自己在哪个分组里
    const folder = this._folderOf(route);
    if (folder && !this._folderState()[folder]) {
      const state = this._folderState();
      state[folder] = true;
      Utils.lsSet("sidebarFolders", state);
    }
    if (folder) this._applyFolders(this._folderState());

    // 渲染页面
    this.renderPage(route);
  },

  // 返回
  goBack() {
    if (this._routeHistory.length > 0) {
      const prev = this._routeHistory.pop();
      // record=false：这条记录刚从栈里弹出来，不能再压回去
      this.navigate(prev, true, false);
    } else {
      this.navigate("home", true, false);
    }
  },

  // 渲染页面
  async renderPage(route) {
    const main = document.getElementById("mainContent");
    main.innerHTML = '<div class="loading-container"><div class="spinner"></div><p>加载中...</p></div>';

    // 滚动到顶部
    window.scrollTo(0, 0);

    // 路由映射到模块
    const routeMap = {
      home: () => HomeModule.render(main),
      "b2-home": () => HomeModule.renderB2(main),
      practice: () => HomeModule.renderPractice(main),
      grammar: () => GrammarModule.render(main),
      "grammar-detail": () => GrammarModule.renderDetail(main),
      reading: () => ReadingModule.render(main),
      listening: () => ListeningModule.render(main),
      writing: () => WritingModule.render(main),
      speaking: () => SpeakingModule.render(main),
      flashcards: () => FlashcardsModule.render(main),
      mockexam: () => MockExamModule.renderList(main),
      "mockexam-take": () => MockExamModule.renderExam(main),
      "mockexam-result": () => MockExamModule.renderResult(main),
      mistakes: () => MistakesModule.render(main),
      progress: () => ProgressModule.render(main),
      dailytasks: () => DailyTasksModule.render(main),
      dictation: () => DictationModule.render(main),
      conjugation: () => ConjugationModule.render(main),
      prepositions: () => PrepositionsModule.render(main),
      culture: () => CultureModule.render(main),

      examtips: () => ExamTipsModule.render(main),

      profile: () => this.renderProfile(main),
      settings: () => SettingsModule.render(main),
      // TOLC-I 路由
      "tolci-home": () => TolciHomeModule.render(main),
      "tolci-practice-math": () => TolciPracticeModule.render(main, "math"),
      "tolci-practice-logic": () => TolciPracticeModule.render(main, "logic"),
      "tolci-practice-physics": () => TolciPracticeModule.render(main, "physics"),
      "tolci-practice-chemistry": () => TolciPracticeModule.render(main, "chemistry"),
      "tolci-practice-reading": () => TolciPracticeModule.render(main, "reading"),
      "tolci-mockexam": () => TolciMockExamModule.renderList(main),
      "tolci-mockexam-take": () => TolciMockExamModule.renderExam(main),
      "tolci-vocab": () => TolciVocabModule.render(main),
      "tolci-progress": () => TolciProgressModule.render(main),
      "tolci-mistakes": () => TolciMistakesModule.render(main),
      "tolci-tasks": () => TolciTasksModule.render(main)
    };

    const renderer = routeMap[route];
    if (renderer) {
      try {
        await renderer();
      } catch (e) {
        console.error(`[App] 渲染页面 ${route} 失败:`, e);
        main.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>页面加载失败</h3><p>${e.message}</p><button class="btn btn-primary" style="margin-top:16px" onclick="App.navigate('home')">返回首页</button></div>`;
      }
    } else if (route.startsWith("tolci-mockexam-result-")) {
      // TOLC-I 模考结果动态路由
      const resultId = route.replace("tolci-mockexam-result-", "");
      try {
        await TolciMockExamModule.renderResult(main, resultId);
      } catch (e) {
        console.error(`[App] 渲染模考结果失败:`, e);
        main.innerHTML = `<div class="empty-state"><div class="empty-icon">⚠️</div><h3>结果加载失败</h3><p>${e.message}</p></div>`;
      }
    } else {
      // 默认回首页
      HomeModule.render(main);
    }

    // 更新页面标题
    this.updatePageTitle(route);
  },

  // 更新页面标题
  updatePageTitle(route) {
    document.getElementById("pageTitle").textContent = this._titles[route] || "LearnIT";
  },

  // 渲染"我的"页面
  async renderProfile(container) {
    let userName = "学习者";
    let userEmail = "";

    if (window.FirebaseConfig.isConfigured()) {
      const auth = window.FirebaseConfig.getAuth();
      if (auth?.currentUser) {
        userEmail = auth.currentUser.email || "";
        userName = userEmail.split("@")[0];
      }
    } else {
      const localUser = Utils.lsGet("currentUser");
      if (localUser) {
        userEmail = localUser.email || "";
        userName = userEmail.split("@")[0];
      }
    }

    // 获取学习统计
    const allLogs = await window.IDB.getAll(window.IDB.STORES.studyLog);
    // 与 progress.js 的 _b2Count 保持同一口径（含模考），否则两页数字对不上
    const totalQuestions = allLogs.reduce((sum, log) => sum + (log.grammar||0) + (log.reading||0) + (log.listening||0) + (log.conjugation||0) + (log.prepositions||0) + (log.dictation||0) + (log.mockExam||0) + (log.tolci||0), 0);
    const totalFlashcards = allLogs.reduce((sum, log) => sum + (log.flashcards||0), 0);
    const totalTime = allLogs.reduce((sum, log) => sum + (log.totalTime||0), 0);
    // 原来用 allLogs.length 冒充"连续学习天数"，其实同一段连续学习会按天分多条，
    // 这里退一步先算"有记录的天数"，并且不再叫"连续"
    const studyDays = new Set(allLogs.map(log => log.date)).size;
    const totalHours = (totalTime / 3600).toFixed(totalTime >= 36000 ? 0 : 1);

    // 获取错题数
    const allMistakes = await window.IDB.getAll(window.IDB.STORES.mistakes);
    const unresolvedMistakes = allMistakes.filter(m => !m.resolved).length;

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 用户信息卡片 -->
        <div class="card anim-fade-in-up" style="margin-bottom:24px">
          <div class="card-body" style="text-align:center;padding:32px">
            <div style="width:80px;height:80px;border-radius:50%;background:var(--gradient-warm);margin:0 auto 16px;display:flex;align-items:center;justify-content:center;font-size:36px;color:white;font-family:var(--font-serif);font-weight:700">
              ${userName.charAt(0).toUpperCase()}
            </div>
            <h2 style="margin-bottom:4px">${Utils.escapeHtml(userName)}</h2>
            <p class="text-muted" style="font-size:14px">${Utils.escapeHtml(userEmail)}</p>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:12px">
              <span class="badge badge-primary">B2 备考中</span>
              <span class="badge badge-success">累计学习 <span id="pfStudyDays">${studyDays}</span> 天</span>
            </div>
          </div>
        </div>

        <!-- 学习统计 -->
        <div class="anim-fade-in-up delay-1" style="margin-bottom:24px">
          <h3 style="margin-bottom:16px;color:var(--color-primary-dark)">学习概览</h3>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px">
            <div class="card card-body" style="text-align:center;padding:20px">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="pfQuestions">${totalQuestions}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:4px">总答题数</div>
            </div>
            <div class="card card-body" style="text-align:center;padding:20px">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="pfFlashcards">${totalFlashcards}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:4px">闪卡复习次数</div>
            </div>
            <div class="card card-body" style="text-align:center;padding:20px">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="pfDays">${studyDays}</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:4px">学习天数</div>
            </div>
            <div class="card card-body" style="text-align:center;padding:20px">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="pfHours">${totalHours}h</div>
              <div style="font-size:13px;color:var(--text-muted);margin-top:4px">总学习时长</div>
            </div>
          </div>
        </div>

        <!-- 功能入口 -->
        <div class="anim-fade-in-up delay-2">
          <div class="list-item" onclick="App.navigate('settings')" style="cursor:pointer">
            <div class="list-item-icon">⚙️</div>
            <div class="list-item-content">
              <div class="list-item-title">设置</div>
              <div class="list-item-subtitle">API Key、通知、数据管理</div>
            </div>
            <span style="color:var(--text-muted)">›</span>
          </div>
          <div class="list-item" onclick="App.navigate('progress')" style="cursor:pointer">
            <div class="list-item-icon">📊</div>
            <div class="list-item-content">
              <div class="list-item-title">学习进度详情</div>
              <div class="list-item-subtitle">查看图表和统计</div>
            </div>
            <span style="color:var(--text-muted)">›</span>
          </div>
          <div class="list-item" onclick="App.navigate('mistakes')" style="cursor:pointer">
            <div class="list-item-icon">📝</div>
            <div class="list-item-content">
              <div class="list-item-title">错题本</div>
              <div class="list-item-subtitle">${unresolvedMistakes} 道未解决错题</div>
            </div>
            <span style="color:var(--text-muted)">›</span>
          </div>
          <div class="list-item" onclick="App.navigate('examtips')" style="cursor:pointer">
            <div class="list-item-icon">💡</div>
            <div class="list-item-content">
              <div class="list-item-title">考试攻略</div>
              <div class="list-item-subtitle">CILS · CELI · PLIDA 备考技巧</div>
            </div>
            <span style="color:var(--text-muted)">›</span>
          </div>
        </div>

        <!-- 退出登录 -->
        <div class="anim-fade-in-up delay-3" style="margin-top:24px">
          <button class="btn btn-secondary" style="width:100%" onclick="App.logout()">退出登录</button>
        </div>

        <div style="text-align:center;padding:24px 0;color:var(--text-muted);font-size:12px">
          <p>LearnIT v1.0 · 意大利语 B2 备考平台</p>
        </div>
      </div>
    `;

    // 数字滚动：先把终值写进 DOM（模板里已有），再从这里从 0 滚上来
    Utils.countUp(container.querySelector("#pfStudyDays"), studyDays);
    Utils.countUp(container.querySelector("#pfQuestions"), totalQuestions);
    Utils.countUp(container.querySelector("#pfFlashcards"), totalFlashcards);
    Utils.countUp(container.querySelector("#pfDays"), studyDays);
    Utils.countUp(container.querySelector("#pfHours"), parseFloat(totalHours), (v) => (totalTime >= 36000 ? Math.round(v) : v.toFixed(1)) + "h");
  },

  // 退出登录
  async logout() {
    if (window.FirebaseConfig.isConfigured()) {
      const auth = window.FirebaseConfig.getAuth();
      await auth.signOut();
    }
    Utils.lsSet("currentUser", null);
    window.location.href = "index.html";
  },

  // ===== 侧边栏折叠目录 =====
  // B2 意大利语 / TOLC-I 工程入学是两个并列的备考线目录，默认收起，
  // 点标题展开；展开状态存 localStorage，下次打开保持一致。
  _folderOf(route) {
    if (!route) return null;
    if (route.startsWith("tolci")) return "tolci";
    if (["home", "profile", "settings"].includes(route)) return null;
    return "b2";
  },

  _folderState() {
    const saved = Utils.lsGet("sidebarFolders") || {};
    const state = {};
    this._folders.forEach(name => { state[name] = !!saved[name]; });
    return state;
  },

  _applyFolders(state) {
    this._folders.forEach(name => {
      const box = document.querySelector(".sidebar-folder-" + name);
      if (!box) return;
      const open = !!state[name];
      box.classList.toggle("is-open", open);
      const head = box.querySelector(".sidebar-folder-head");
      if (head) head.setAttribute("aria-expanded", open ? "true" : "false");
    });
  },

  toggleFolder(name) {
    const state = this._folderState();
    state[name] = !state[name];
    Utils.lsSet("sidebarFolders", state);
    this._applyFolders(state);
  },

  // 切换侧边栏（移动端抽屉）
  toggleSidebar(open) {
    const isOpen = open !== undefined ? open : !document.body.classList.contains("sidebar-open");
    document.body.classList.toggle("sidebar-open", isOpen);
  },

  // 注册 Service Worker
  registerSW() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("service-worker.js")
        .then(reg => console.log("[SW] 注册成功"))
        .catch(err => console.log("[SW] 注册失败:", err));
    }
  }
};

// 页面加载时初始化
document.addEventListener("DOMContentLoaded", () => App.init());

window.App = App;
