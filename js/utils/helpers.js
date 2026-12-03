/* ============================================
 * 通用辅助函数
 * ============================================ */

const Utils = {
  // ===== DOM 操作 =====
  $(selector, parent = document) {
    return parent.querySelector(selector);
  },

  $$(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
  },

  // 创建元素
  el(tag, attrs = {}, children = []) {
    const element = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === "class") element.className = value;
      else if (key === "html") element.innerHTML = value;
      else if (key === "text") element.textContent = value;
      else if (key.startsWith("on") && typeof value === "function") {
        element.addEventListener(key.slice(2).toLowerCase(), value);
      } else if (key === "style" && typeof value === "object") {
        Object.assign(element.style, value);
      } else if (value !== null && value !== undefined) {
        element.setAttribute(key, value);
      }
    });
    children.forEach(child => {
      if (typeof child === "string") element.appendChild(document.createTextNode(child));
      else if (child instanceof Node) element.appendChild(child);
    });
    return element;
  },

  // ===== 随机/洗牌 =====
  shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  randomChoice(array) {
    return array[Math.floor(Math.random() * array.length)];
  },

  randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // ===== 格式化 =====
  formatDate(timestamp) {
    const d = new Date(timestamp);
    return d.toLocaleDateString("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" });
  },

  formatTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  },

  // 本地日期键 YYYY-MM-DD。toISOString() 是 UTC，东八区晚上 8 点后会被记成"昨天"
  dateKey(d = new Date()) {
    return d.toLocaleDateString("sv-SE");
  },

  formatDuration(seconds) {
    if (seconds < 60) return `${seconds}秒`;
    const m = Math.floor(seconds / 60);
    if (m < 60) return `${m}分钟`;
    const h = Math.floor(m / 60);
    return `${h}小时${m % 60}分钟`;
  },

  // ===== 动效辅助 =====
  // 系统开了"减少动态效果"就一律走静态分支，别让动效变成晕眩源
  reducedMotion() {
    try {
      return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    } catch (e) {
      return false;
    }
  },

  // 数字滚动：0 缓动到 to（kittenjam #84）。先把终值写进去，
  // 这样动画被禁用、标签在后台、或者中途切页时，数字也不会停在 0。
  countUp(el, to, format) {
    if (!el) return;
    const fmt = typeof format === "function" ? format : (v) => String(Math.round(v));
    const target = Number(to) || 0;
    el.textContent = fmt(target);
    el.classList.add("count-up");
    if (!target || this.reducedMotion()) return;

    const dur = 700;
    const start = Date.now();
    const step = () => {
      const t = Math.min(1, (Date.now() - start) / dur);
      if (t >= 1) { el.textContent = fmt(target); return; }
      const eased = 1 - Math.pow(1 - t, 3);   // power3.out：越快越慢，停在终值上
      el.textContent = fmt(target * eased);
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  },

  // 交错入场延迟：从中间往两边扩散（kittenjam #82 的节奏），
  // 以前是按 index 顺序 60ms 递增，现在让视线先落在网格中心那张卡上。
  waveDelay(i, n, base = 80, step = 70) {
    const d = Math.abs(i - (n - 1) / 2);
    return Math.round((base + d * step) / 5) * 5;
  },

  // ===== 用户设置读取 =====
  // settings.js 把开关都存在 app_settings 里，其它模块统一从这里读，避免各写各的默认值
  setting(key, fallback) {
    const s = Utils.lsGet("app_settings") || {};
    return s[key] === undefined ? fallback : s[key];
  },

  // 答题音效：soundEffects 开关打开时给一声短提示音（不依赖音频文件，直接 WebAudio 合成）
  playFeedback(ok = true) {
    if (!Utils.setting("soundEffects", false)) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      this._audioCtx = this._audioCtx || new Ctx();
      const ctx = this._audioCtx;
      if (ctx.state === "suspended") ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = ok ? 880 : 220;
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch (e) {
      // 音效失败不该影响答题
    }
  },

  // 每日提醒 / 闪卡提醒：开关打开且浏览器允许通知时，打开应用提示一次（每天一次）
  async checkReminders() {
    if (!("Notification" in window) || Notification.permission !== "granted") return;

    const today = Utils.dateKey();
    const seen = Utils.lsGet("reminderShown") || {};

    if (Utils.setting("dailyReminder", false) && seen.daily !== today) {
      const key = "dailyTasks_" + today;
      const saved = Utils.lsGet(key) || {};
      const allDone = ["grammar","reading","listening","flashcards","writing","speaking"]
        .every(id => saved[id]?.completed);
      if (!allDone) {
        new Notification("LearnIT", { body: "今天的每日任务还没完成，来刷几题吧", icon: "/favicon.svg" });
        seen.daily = today;
        Utils.lsSet("reminderShown", seen);
      }
    }

    if (Utils.setting("flashcardReminder", false) && seen.flash !== today) {
      try {
        const cards = await window.IDB.getAll(window.IDB.STORES.flashcards);
        const due = cards.filter(c => c.lastReview && c.dueDate <= Date.now()).length;
        if (due > 0) {
          new Notification("LearnIT", { body: `有 ${due} 张闪卡到期待复习`, icon: "/favicon.svg" });
          seen.flash = today;
          Utils.lsSet("reminderShown", seen);
        }
      } catch (e) {
        // 读不到闪卡就算了
      }
    }
  },

  // ===== Toast =====
  toast(message, type = "info", duration = 3000) {
    let container = Utils.$(".toast-container");
    if (!container) {
      container = Utils.el("div", { class: "toast-container" });
      document.body.appendChild(container);
    }

    const icons = { success: "✓", error: "✗", warning: "⚠", info: "ℹ" };
    const toast = Utils.el("div", { class: `toast ${type}` }, [
      Utils.el("span", { text: icons[type] || icons.info }),
      Utils.el("span", { text: message })
    ]);

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(40px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ===== 模态框 =====
  showModal(title, contentHtml, options = {}) {
    const overlay = Utils.el("div", { class: "modal-overlay" });
    const modal = Utils.el("div", { class: "modal" });

    const header = Utils.el("div", { class: "modal-header" }, [
      Utils.el("h3", { text: title }),
      Utils.el("button", {
        class: "modal-close",
        html: "&times;",
        onclick: () => Utils.closeModal(overlay)
      })
    ]);

    const body = Utils.el("div", { class: "modal-body", html: contentHtml });

    modal.appendChild(header);
    modal.appendChild(body);

    if (options.footer) {
      const footer = Utils.el("div", { class: "modal-footer", html: options.footer });
      modal.appendChild(footer);
    }

    overlay.appendChild(modal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) Utils.closeModal(overlay);
    });

    document.body.appendChild(overlay);
    requestAnimationFrame(() => overlay.classList.add("active"));

    return overlay;
  },

  closeModal(overlay) {
    overlay.classList.remove("active");
    setTimeout(() => overlay.remove(), 300);
  },

  // ===== 延迟 =====
  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  },

  // ===== 防抖 =====
  debounce(fn, delay = 300) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  },

  // ===== DeepSeek API 调用 =====
  async callDeepSeek(messages, apiKey, options = {}) {
    const payload = {
      model: options.model || window.FirebaseConfig.deepseekModel,
      messages: messages,
      temperature: options.temperature ?? 0.7,
      max_tokens: options.maxTokens ?? 2000,
      stream: false
    };

    // 优先走后端代理 /api/ai（key 不暴露在前端）
    let proxyError = null;
    try {
      // 服务端设了 API_PROXY_TOKEN 时要带上同一个口令，否则会被 401 挡掉
      const proxyToken = Utils.lsGet("api_proxy_token", "");
      const headers = { "Content-Type": "application/json" };
      if (proxyToken) headers["x-proxy-token"] = proxyToken;
      const resp = await fetch("/api/ai", {
        method: "POST",
        headers,
        body: JSON.stringify(payload)
      });
      if (resp.ok) {
        const data = await resp.json();
        return data.choices[0].message.content;
      }
      proxyError = new Error(`DeepSeek API 错误 (${resp.status}): ${await resp.text()}`);
    } catch (e) {
      proxyError = e;
    }

    // 本地/无代理：若用户填写了自己的 key，则直连 DeepSeek 兜底
    if (!apiKey) throw proxyError;

    const response = await fetch(window.FirebaseConfig.deepseekUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`DeepSeek API 错误 (${response.status}): ${error}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  },

  // ===== 音频合成（TTS fallback） =====
  speak(text, lang = "it-IT") {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      // 语速跟随设置里的"TTS 语音速度"，没设置过用 0.9
      utterance.rate = Number(Utils.setting("ttsSpeed", 0.9)) || 0.9;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
      return true;
    }
    return false;
  },

  // ===== 语音识别 =====
  startSpeechRecognition(lang = "it-IT", onResult, onEnd) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      Utils.toast("浏览器不支持语音识别", "error");
      return null;
    }

    const recognition = new SR();
    recognition.lang = lang;
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };

    recognition.onend = () => {
      if (onEnd) onEnd();
    };

    recognition.onerror = (event) => {
      Utils.toast(`语音识别错误: ${event.error}`, "error");
      if (onEnd) onEnd();
    };

    recognition.start();
    return recognition;
  },

  // ===== 字符串比较（听写对比） =====
  // 按词做 LCS 对齐，不按位置逐词比：少打/多打一个词就用位置硬比会把后面全判错
  compareTexts(expected, actual) {
    const norm = t => String(t || "").toLowerCase().trim().split(/\s+/).filter(Boolean);
    const expectedWords = norm(expected);
    const actualWords = norm(actual);

    // dp[i][j] = expectedWords[i..] 与 actualWords[j..] 的 LCS 长度
    const n = expectedWords.length, m = actualWords.length;
    const dp = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        dp[i][j] = expectedWords[i] === actualWords[j]
          ? dp[i + 1][j + 1] + 1
          : Math.max(dp[i + 1][j], dp[i][j + 1]);
      }
    }

    const results = [];
    let i = 0, j = 0, correctCount = 0;
    while (i < n && j < m) {
      if (expectedWords[i] === actualWords[j]) {
        results.push({ expected: expectedWords[i], actual: actualWords[j], correct: true });
        correctCount++;
        i++; j++;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        // 用户漏掉这个词
        results.push({ expected: expectedWords[i], actual: "", correct: false, missing: true });
        i++;
      } else {
        // 用户多打了这个词
        results.push({ expected: "", actual: actualWords[j], correct: false, extra: true });
        j++;
      }
    }
    while (i < n) { results.push({ expected: expectedWords[i++], actual: "", correct: false, missing: true }); }
    while (j < m) { results.push({ expected: "", actual: actualWords[j++], correct: false, extra: true }); }

    // 分母取两个词数的较大值：多打的词也要扣分，否则多写一堆废话仍是 100 分
    const denom = Math.max(1, n, m);
    const score = Math.round((correctCount / denom) * 100);

    return { results, score, correctCount, total: n };
  },

  // ===== 本地存储快捷 =====
  lsGet(key, defaultValue = null) {
    try {
      const val = localStorage.getItem(key);
      return val ? JSON.parse(val) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  lsSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },

  // ===== HTML 转义 =====
  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  },

  // ===== 进度记录 =====
  async recordStudyLog(type, count = 1, durationSec = 0, correctCount = 0) {
    const today = Utils.dateKey();
    const logKey = `studylog_${today}`;
    let log = await window.Storage.get(window.IDB.STORES.studyLog, logKey) || {
      date: today,
      grammar: 0,
      reading: 0,
      listening: 0,
      writing: 0,
      speaking: 0,
      flashcards: 0,
      mockExam: 0,
      tolci: 0,
      dictation: 0,
      conjugation: 0,
      prepositions: 0,
      culture: 0,
      totalTime: 0,
      timeSpent: 0,
      correct: 0,
      answered: 0
    };

    // 老日志里可能没有这个字段（比如新加的 tolci），先兜底建上
    if (log[type] === undefined) log[type] = 0;
    log[type] += count;
    // 只有判分模块才计入正确率分母（写作/口语/闪卡等不计 right/wrong）
    const scoredModules = ["grammar","reading","listening","conjugation","prepositions","dictation","mockExam","tolci"];
    if (scoredModules.includes(type)) {
      log.correct = (log.correct || 0) + correctCount;
      log.answered = (log.answered || 0) + count;
    }
    const correctKey = type + "Correct";
    if (log[correctKey] === undefined) log[correctKey] = 0;
    log[correctKey] += correctCount;
    log.totalTime += durationSec;
    // progress.js 的"秒/题"读的是 timeSpent，之前只写 totalTime，所以速度图横轴永远是 0
    log.timeSpent = (log.timeSpent || 0) + durationSec;

    await window.Storage.set(window.IDB.STORES.studyLog, logKey, log);
  },

  // ===== 添加错题 =====
  async addMistake(mistake) {
    const mistakeId = `mistake_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const mistakeData = {
      id: mistakeId,
      module: mistake.module,        // grammar, reading, listening, etc.
      topic: mistake.topic,          // 具体知识点
      question: mistake.question,
      userAnswer: mistake.userAnswer,
      correctAnswer: mistake.correctAnswer,
      explanation: mistake.explanation || "",
      addedAt: Date.now(),
      resolved: false,
      // 原始题目信息：错题本"重做这道"要靠它还原题目对象。
      // 用展开写法补可选字段，老调用方不传就是 null，不影响已有记录。
      questionId: mistake.questionId ?? null,
      options: mistake.options ?? null,
      correct: mistake.correct ?? null,
      type: mistake.type ?? null,
      passageId: mistake.passageId ?? null
    };

    await window.Storage.set(window.IDB.STORES.mistakes, mistakeId, mistakeData);
    return mistakeId;
  },

  // ===== 移除错题 =====
  async removeMistake(id) {
    await window.Storage.delete(window.IDB.STORES.mistakes, id);
  },

  // ===== 标记错题为已解决 =====
  async resolveMistake(id) {
    const mistake = await window.Storage.get(window.IDB.STORES.mistakes, id);
    if (mistake) {
      mistake.resolved = true;
      mistake.resolvedAt = Date.now();
      await window.Storage.set(window.IDB.STORES.mistakes, id, mistake);
    }
  }
};

window.Utils = Utils;
