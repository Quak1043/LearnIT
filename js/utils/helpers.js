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

  formatDuration(seconds) {
    if (seconds < 60) return `${seconds}秒`;
    const m = Math.floor(seconds / 60);
    if (m < 60) return `${m}分钟`;
    const h = Math.floor(m / 60);
    return `${h}小时${m % 60}分钟`;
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
      const resp = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(apiKey ? { ...payload, apiKey } : payload)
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
      utterance.rate = 0.9;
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
  compareTexts(expected, actual) {
    const expectedWords = expected.toLowerCase().trim().split(/\s+/);
    const actualWords = actual.toLowerCase().trim().split(/\s+/);
    const results = [];

    expectedWords.forEach((word, i) => {
      const actualWord = actualWords[i] || "";
      results.push({
        expected: word,
        actual: actualWord,
        correct: word === actualWord
      });
    });

    // 检查多余词
    if (actualWords.length > expectedWords.length) {
      actualWords.slice(expectedWords.length).forEach(word => {
        results.push({ expected: "", actual: word, correct: false, extra: true });
      });
    }

    const correctCount = results.filter(r => r.correct).length;
    const score = Math.round((correctCount / expectedWords.length) * 100);

    return { results, score, correctCount, total: expectedWords.length };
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
    const today = new Date().toISOString().split("T")[0];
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
      dictation: 0,
      conjugation: 0,
      prepositions: 0,
      culture: 0,
      totalTime: 0,
      correct: 0,
      answered: 0
    };

    if (log[type] !== undefined) {
      log[type] += count;
    }
    // 只有判分模块才计入正确率分母（写作/口语/闪卡等不计 right/wrong）
    const scoredModules = ["grammar","reading","listening","conjugation","prepositions","dictation","mockExam"];
    if (scoredModules.includes(type)) {
      log.correct = (log.correct || 0) + correctCount;
      log.answered = (log.answered || 0) + count;
    }
    const correctKey = type + "Correct";
    if (log[correctKey] === undefined) log[correctKey] = 0;
    log[correctKey] += correctCount;
    log.totalTime += durationSec;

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
      resolved: false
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
