/* ============================================
 * TOLC-I 右键菜单和悬浮翻译模块
 * ============================================
 * 功能：
 *   1. init() - 初始化右键菜单
 *      - 禁用 TOLC-I 练习区域的浏览器默认右键菜单
 *      - 自定义 floating menu，选项"加入词汇本"
 *      - 移动端长按 800ms 触发相同菜单
 *   2. initTooltip() - 初始化悬浮翻译
 *      - 鼠标悬浮在意大利语单词上时弹出 tooltip 显示中文翻译
 *      - 查词顺序：B2 页 = B2 词库 > 扩充词表；TOLC 页 = TOLC 词典 > B2 词库 > 扩充词表
 *      - 扩充词表在 js/data/glossary-data.js（由 tools/build-glossary.mjs 生成）
 *      - 可在设置中开启/关闭
 *   3. showContextMenu(x, y, word, context, subject, sourceId)
 *   4. hideContextMenu()
 * ============================================ */

const TolciContextMenu = {
  _initialized: false,
  _tooltipInitialized: false,
  _menuEl: null,
  _tooltipEl: null,
  _longPressTimer: null,
  _currentSelection: null,  // 当前选中的单词信息
  _dictCache: null,  // 归一化词典索引（懒构建，见 _dictIndex()）

  // 菜单样式配置
  _menuStyle: {
    position: "fixed",
    background: "#FFFFFF",
    borderRadius: "12px",
    boxShadow: "0 8px 28px rgba(139,69,19,0.18)",
    border: "1px solid var(--border-light)",
    padding: "8px",
    zIndex: "100000",
    minWidth: "180px",
    display: "none",
    animation: "scaleIn 0.15s ease forwards"
  },

  _tooltipStyle: {
    position: "fixed",
    background: "#3D2817",
    color: "#FFF8F0",
    padding: "8px 14px",
    borderRadius: "8px",
    fontSize: "13px",
    lineHeight: "1.6",
    maxWidth: "280px",
    zIndex: "100001",
    display: "none",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    pointerEvents: "none"
  },

  /**
   * 初始化右键菜单
   */
  init() {
    if (this._initialized) return;
    this._initialized = true;

    // 创建菜单 DOM
    this._menuEl = document.createElement("div");
    this._menuEl.id = "tolciContextMenu";
    Object.assign(this._menuEl.style, this._menuStyle);
    document.body.appendChild(this._menuEl);

    // 监听 contextmenu 事件 - 在所有页面生效
    document.addEventListener("contextmenu", (e) => {
      // 排除登录页面和设置页面
      const excludeArea = e.target.closest(".auth-page, .auth-container, #settingsPage");
      if (excludeArea) return;

      // 输入框/文本域里不要抢右键，否则用户没法粘贴
      if (e.target.closest("input, textarea, [contenteditable='true']")) return;

      // 获取选中的文本
      const selection = window.getSelection();
      const selectedText = selection?.toString().trim();

      // 如果有选中文本，使用选中文本；否则尝试获取点击的单词
      let word = "";
      let context = "";
      if (selectedText) {
        word = selectedText;
        // 尝试获取上下文（选中内容所在的句子）
        const range = selection.getRangeAt(0);
        const container = range.commonAncestorContainer.parentElement;
        context = container?.textContent || "";
      } else {
        // 尝试获取点击位置所在的单词
        word = this._getWordAtPoint(e.target, e.clientX, e.clientY);
        context = e.target.textContent || "";
      }

      // 只有在真的是意大利语单词上才接管右键；其它地方保留浏览器原生菜单
      // （原来无条件 preventDefault，整站都没法"复制/打开链接/检查元素"了）
      if (!word || word.length < 2) return;

      e.preventDefault();

      // 识别来源学科
      const subject = this._detectSubject(e.target);

      this._currentSelection = {
        word,
        context: context.substring(0, 500),  // 限制上下文长度
        subject,
        sourceId: ""
      };

      this.showContextMenu(e.clientX, e.clientY, word, context, subject);
    });

    // 点击其他区域关闭菜单
    document.addEventListener("click", (e) => {
      if (this._menuEl && !this._menuEl.contains(e.target)) {
        this.hideContextMenu();
      }
    });

    // 滚动时关闭菜单
    document.addEventListener("scroll", () => this.hideContextMenu(), true);

    // 移动端长按触发
    this._setupLongPress();

    // ESC 关闭
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.hideContextMenu();
    });
  },

  /**
   * 移动端长按触发
   */
  _setupLongPress() {
    let touchTimer = null;

    document.addEventListener("touchstart", (e) => {
      // 排除登录页面
      const excludeArea = e.target.closest(".auth-page, .auth-container");
      if (excludeArea) return;

      const touch = e.touches[0];
      const target = e.target;

      touchTimer = setTimeout(() => {
        // 长按 800ms 触发
        const word = this._getWordAtPoint(target, touch.clientX, touch.clientY);
        if (!word || word.length < 1) return;

        const context = target.textContent || "";
        const subject = this._detectSubject(target);

        this._currentSelection = {
          word,
          context: context.substring(0, 500),
          subject,
          sourceId: ""
        };

        this.showContextMenu(touch.clientX, touch.clientY, word, context, subject);

        // 触觉反馈
        if (navigator.vibrate) navigator.vibrate(50);
      }, 800);
    }, { passive: true });

    document.addEventListener("touchmove", () => {
      if (touchTimer) {
        clearTimeout(touchTimer);
        touchTimer = null;
      }
    }, { passive: true });

    document.addEventListener("touchend", () => {
      if (touchTimer) {
        clearTimeout(touchTimer);
        touchTimer = null;
      }
    }, { passive: true });
  },

  /**
   * 获取指定坐标处的单词
   */
  _getWordAtPoint(element, x, y) {
    if (element.nodeType === Node.TEXT_NODE) {
      const range = document.createRange();
      const text = element.textContent;
      const words = text.split(/\s+/);
      let offset = 0;

      for (const word of words) {
        if (!word) continue;
        const start = offset;
        const end = offset + word.length;
        try {
          range.setStart(element, start);
          range.setEnd(element, end);
          const rect = range.getBoundingClientRect();
          if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
            return word.replace(/[.,;:!?'"()«»]/g, "").trim();
          }
        } catch (e) {}
        offset = end + 1; // +1 for the space
      }
    }

    // 递归检查子元素
    if (element.childNodes) {
      for (const child of element.childNodes) {
        const word = this._getWordAtPoint(child, x, y);
        if (word) return word;
      }
    }

    return "";
  },

  /**
   * 扩充词表（悬浮翻译兜底）
   * 语料统计出的高频词，只在与 B2/TOLC 词典都不冲突时生效
   */
  _getGlossary() {
    try {
      return window.GlossaryData?.words || {};
    } catch (e) {}
    return {};
  },

  /**
   * 获取 B2 词汇表（扁平化）
   */
  _getB2Vocabulary() {
    const result = {};
    try {
      const vocab = window.VocabularyData;
      if (vocab && vocab.words) {
        // 遍历所有主题
        for (const topicWords of Object.values(vocab.words)) {
          if (Array.isArray(topicWords)) {
            for (const w of topicWords) {
              if (w.word && w.translation) {
                result[w.word.toLowerCase()] = w.translation;
              }
            }
          }
        }
      }
    } catch (e) {}
    return result;
  },

  /**
   * 词条归一化：去掉前置冠词，便于用正文里的裸词命中
   * "l'inquinamento" -> "inquinamento"，"il riscaldamento globale" -> "riscaldamento globale"
   */
  _normalizeKey(key) {
    let k = String(key || "").toLowerCase().trim();
    k = k.replace(/^l[''’]/, "");
    k = k.replace(
      /^(il|lo|la|i|gli|le|un|uno|una|del|dello|della|dei|degli|delle|nel|nello|nella|nei|negli|nelle|sul|sullo|sulla|sui|sugli|sulle|al|allo|alla|ai|agli|alle|dal|dallo|dalla|dai|dagli|dalle)\s+/,
      ""
    );
    return k.trim();
  },

  /**
   * 构建归一化词典索引（懒加载，只建一次）
   *
   * 原来的查表是 dict[word] 整词精确匹配，但 B2 词库 508 条里有 394 条是多词短语、
   * 64 条带冠词撇号（"l'inquinamento"），正文切出来的词却是裸词（"inquinamento"），
   * 结果 B2 词库 90% 是死条目、阅读正文命中率只有 3%。
   *
   * 这里给词条建几种变体：去冠词、去撇号、去尾元音（兼容复数）。
   * 注意：多词短语只建整条，不拆成单词——拆了会把 "il costo della vita" 里的
   * "della" 当成"生活成本"、把 "prima classe" 里的 "prima" 当成"头等舱"，
   * 正文里悬停任何词都弹出莫名其妙的释义。宁可漏，不可错。
   */
  _dictIndex() {
    if (this._dictCache) return this._dictCache;

    const noApos = (s) => s.replace(/['\u2019]/g, "");
    const build = (source) => {
      const idx = new Map();
      const add = (key, translation) => {
        const k = String(key || "").trim();
        if (k && !idx.has(k)) idx.set(k, translation);
      };
      for (const [raw, translation] of Object.entries(source)) {
        const norm = this._normalizeKey(raw);
        if (!norm) continue;
        const lowerRaw = raw.toLowerCase();
        add(lowerRaw, translation);
        add(noApos(lowerRaw), translation);
        add(norm, translation);
        add(noApos(norm), translation);
        // 短语只建整条，不拆词——拆了会把 "il costo della vita" 的 "della"
        // 当成"生活成本"，正文里悬停任何虚词都弹出莫名其妙的释义
        if (norm.includes(" ")) continue;
        // 正文里 "L'inquinamento" 去撇号后是 "linquinamento"，补上这个拼接形式
        const m = lowerRaw.match(/^l['\u2019](.+)$/);
        if (m) add("l" + m[1], translation);
        // 去尾元音兼容复数/变形：trasformazione / trasformazioni -> trasformazion
        const stem = noApos(norm).replace(/[aeiou]$/, "");
        if (stem.length >= 5) add(stem, translation);
      }
      return idx;
    };

    try {
      // 两套词库分开建：B2 是通用词、TOLC 是学术词，同一个词可能意思不同
      // （lavoro 在 B2 是"工作"、在物理题里是"功"），查的时候按当前页面选优先级
      // 扩充词表只补缺：Object.assign 后面的覆盖前面的，所以专业词典放在后面，
      // 同一个词有精确义项时（lavoro 在 TOLC 是"功"）不会被通用词表覆盖。
      this._dictCache = {
        b2: build(Object.assign({}, this._getGlossary(), this._getB2Vocabulary())),
        tolci: build(
          Object.assign({}, this._getGlossary(), window.TolciVocabData?.dictionary || {})
        ),
      };
    } catch (e) {
      this._dictCache = { b2: new Map(), tolci: new Map() };
    }
    return this._dictCache;
  },

  /**
   * 在某一套索引里查词（含去尾元音、去冠词兜底）
   */
  _lookupIn(idx, base) {
    if (idx.has(base)) return idx.get(base);
    const stem = base.replace(/[aeiou]$/, "");
    if (stem.length >= 4 && idx.has(stem)) return idx.get(stem);
    const stripped = this._normalizeKey(base);
    if (stripped && idx.has(stripped)) return idx.get(stripped);
    return "";
  },

  /**
   * 查询单词释义，命中不到返回空串
   * TOLC 页面优先用学术词典，其它页面优先用 B2 词库（两者都在时并列显示）
   */
  _lookup(word) {
    if (!word) return "";
    try {
      const { b2, tolci } = this._dictIndex();
      const base = String(word)
        .toLowerCase()
        .replace(/[.,;:!?"()«»]/g, "")
        .replace(/['\u2019]/g, "")
        .trim();
      if (!base) return "";

      // TOLC 页面优先学术词典，其它页面只用 B2 词库。
      // 不能全局合并：TOLC 词典里 "lavoro" 是物理的"功"、"momento" 是"力矩"，
      // 在 B2 阅读里悬停这两个词弹出这些释义纯属误导。
      const onTolci = /(^|#)tolci-/.test(window.location.hash || "");
      if (onTolci) return this._lookupIn(tolci, base) || this._lookupIn(b2, base);
      return this._lookupIn(b2, base);
    } catch (e) {}
    return "";
  },

  /**
   * 检测来源学科
   */
  _detectSubject(target) {
    // 从当前路由或页面内容推断
    const route = window.location.hash?.replace("#", "") || "";
    
    if (route.includes("math")) return "math";
    if (route.includes("logic")) return "logic";
    if (route.includes("physics")) return "physics";
    if (route.includes("chemistry")) return "chemistry";
    if (route.includes("reading")) return "reading";
    
    // 从页面内容推断
    const text = target?.textContent || document.body.textContent || "";
    const subjectKeywords = {
      math: ["equazione", "funzione", "triangolo", "derivata", "geometria"],
      logic: ["sillogismo", "insieme", "deduzione", "premessa"],
      physics: ["velocità", "forza", "energia", "termodinamica", "elettrone"],
      chemistry: ["atomo", "molecola", "reazione", "acido", "ossido"],
      reading: ["brano", "testo", "autore", "paragrafo"]
    };

    const lowerText = text.toLowerCase();
    for (const [subj, keywords] of Object.entries(subjectKeywords)) {
      if (keywords.some(kw => lowerText.includes(kw))) return subj;
    }

    return "general";
  },

  /**
   * 显示右键菜单
   * @param {number} x - 屏幕 x 坐标
   * @param {number} y - 屏幕 y 坐标
   * @param {string} word - 选中的单词
   * @param {string} context - 上下文
   * @param {string} subject - 学科
   * @param {string} sourceId - 来源 ID
   */
  showContextMenu(x, y, word, context, subject, sourceId = "") {
    if (!this._menuEl) this.init();
    if (!this._menuEl) return;

    // 查询词典（B2 + TOLC-I，走归一化索引，能命中带冠词/复数的写法）
    const translation = this._lookup(word);

    this._currentSelection = { word, context: context?.substring(0, 500) || "", subject, sourceId };

    // 构建菜单内容
    this._menuEl.innerHTML = `
      <div style="padding:8px 12px;border-bottom:1px solid var(--border-light);margin-bottom:4px">
        <div style="font-weight:700;font-size:14px;color:var(--color-primary-dark)">${Utils.escapeHtml(word)}</div>
        ${translation ? `<div style="font-size:12px;color:var(--text-secondary);margin-top:2px">${Utils.escapeHtml(translation)}</div>` : '<div style="font-size:11px;color:var(--text-muted);margin-top:2px">词典中暂无释义</div>'}
      </div>
      <div style="padding:6px 12px;cursor:pointer;border-radius:6px;font-size:13px;color:var(--color-primary);transition:background 0.15s" onmouseover="this.style.background='var(--bg-card-hover)'" onmouseout="this.style.background='transparent'" id="ctxAddVocab">
        📚 加入词汇本
      </div>
      ${translation ? `
        <div style="padding:6px 12px;cursor:pointer;border-radius:6px;font-size:13px;color:var(--color-primary);transition:background 0.15s" onmouseover="this.style.background='var(--bg-card-hover)'" onmouseout="this.style.background='transparent'" id="ctxCopyWord">
          📋 复制单词
        </div>
        <div style="padding:6px 12px;cursor:pointer;border-radius:6px;font-size:13px;color:var(--color-info);transition:background 0.15s" onmouseover="this.style.background='var(--bg-card-hover)'" onmouseout="this.style.background='transparent'" id="ctxSpeak">
          🔊 朗读单词
        </div>
      ` : ""}
    `;

    // 定位菜单（避免超出屏幕）
    this._menuEl.style.display = "block";
    const menuRect = this._menuEl.getBoundingClientRect();
    const adjustedX = Math.min(x, window.innerWidth - menuRect.width - 10);
    const adjustedY = Math.min(y, window.innerHeight - menuRect.height - 10);
    this._menuEl.style.left = adjustedX + "px";
    this._menuEl.style.top = adjustedY + "px";

    // 绑定菜单项事件
    const addVocabBtn = this._menuEl.querySelector("#ctxAddVocab");
    if (addVocabBtn) {
      addVocabBtn.addEventListener("click", () => {
        if (window.TolciVocabModule?.addToVocab) {
          TolciVocabModule.addToVocab(
            this._currentSelection.word,
            translation,
            this._currentSelection.context,
            this._currentSelection.subject,
            this._currentSelection.sourceId
          );
        }
        this.hideContextMenu();
      });
    }

    const copyBtn = this._menuEl.querySelector("#ctxCopyWord");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard?.writeText(word).then(() => {
          Utils.toast("已复制", "success", 1500);
        });
        this.hideContextMenu();
      });
    }

    const speakBtn = this._menuEl.querySelector("#ctxSpeak");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => {
        Utils.speak(word, "it-IT");
        this.hideContextMenu();
      });
    }
  },

  /**
   * 隐藏右键菜单
   */
  hideContextMenu() {
    if (this._menuEl) {
      this._menuEl.style.display = "none";
    }
  },

  /**
   * 初始化悬浮翻译 tooltip
   */
  initTooltip() {
    if (this._tooltipInitialized) return;
    this._tooltipInitialized = true;

    // 创建 tooltip DOM
    this._tooltipEl = document.createElement("div");
    this._tooltipEl.id = "tolciTooltip";
    Object.assign(this._tooltipEl.style, this._tooltipStyle);
    document.body.appendChild(this._tooltipEl);

    // 监听器一直挂着，开关状态在事件里实时判断
    // （原来初始化时若开关是关的就直接 return，之后从设置里打开也不会生效）
    const tooltipOn = () => Utils.lsGet("tolci_tooltip_enabled", false);

    // 监听 mouseover/mousemove - 在所有页面生效
    document.addEventListener("mouseover", (e) => {
      if (!tooltipOn()) { this._hideTooltip(); return; }
      // 排除登录页面和设置页面
      const excludeArea = e.target.closest(".auth-page, .auth-container, #settingsPage");
      if (excludeArea) {
        this._hideTooltip();
        return;
      }

      const word = this._getWordAtPoint(e.target, e.clientX, e.clientY);
      if (!word || word.length < 2) {
        this._hideTooltip();
        return;
      }

      // 查询词典
      // 查询 B2 + TOLC-I 词汇（归一化索引）
      const translation = this._lookup(word);

      if (translation) {
        this._showTooltip(e.clientX, e.clientY, word, translation);
      } else {
        this._hideTooltip();
      }
    });

    // 鼠标移出时隐藏
    document.addEventListener("mouseout", (e) => {
      if (!tooltipOn()) return;
      // 排除区域
      const excludeArea = e.target.closest(".auth-page, .auth-container, #settingsPage");
      if (excludeArea && !e.relatedTarget?.closest(".page-content")) {
        this._hideTooltip();
      }
    });

    // 鼠标移动时更新位置
    document.addEventListener("mousemove", (e) => {
      if (!tooltipOn()) return;
      if (this._tooltipEl.style.display === "none") return;

      // 排除区域
      const excludeArea = e.target.closest(".auth-page, .auth-container, #settingsPage");
      if (excludeArea) {
        this._hideTooltip();
        return;
      }

      const word = this._getWordAtPoint(e.target, e.clientX, e.clientY);
      if (!word || word.length < 2) {
        this._hideTooltip();
        return;
      }

      // 查询 B2 + TOLC-I 词汇（归一化索引）
      const translation = this._lookup(word);

      if (translation) {
        this._showTooltip(e.clientX, e.clientY, word, translation);
      } else {
        this._hideTooltip();
      }
    });
  },

  /**
   * 显示 tooltip
   */
  _showTooltip(x, y, word, translation) {
    if (!this._tooltipEl) return;

    this._tooltipEl.innerHTML = `
      <div style="font-weight:700;margin-bottom:2px">${Utils.escapeHtml(word)}</div>
      <div style="opacity:0.9;font-size:12px">${Utils.escapeHtml(translation)}</div>
    `;

    this._tooltipEl.style.display = "block";

    // 定位（避免超出屏幕，偏移到鼠标右上方）
    const tooltipRect = this._tooltipEl.getBoundingClientRect();
    let left = x + 12;
    let top = y - tooltipRect.height - 8;

    if (left + tooltipRect.width > window.innerWidth - 10) {
      left = x - tooltipRect.width - 12;
    }
    if (top < 10) {
      top = y + 18;
    }

    this._tooltipEl.style.left = left + "px";
    this._tooltipEl.style.top = top + "px";
  },

  /**
   * 隐藏 tooltip
   */
  _hideTooltip() {
    if (this._tooltipEl) {
      this._tooltipEl.style.display = "none";
    }
  },

  /**
   * 切换 tooltip 开关
   */
  toggleTooltip(enabled) {
    Utils.lsSet("tolci_tooltip_enabled", enabled);
    // 关掉只需要把标记置 false + 隐藏；开着则保证监听已经建立
    this._tooltipEnabled = !!enabled;
    if (enabled) {
      if (!this._tooltipInitialized) {
        this.initTooltip();
      }
      Utils.toast("已开启悬浮翻译", "success", 2000);
    } else {
      this._hideTooltip();
      Utils.toast("已关闭悬浮翻译", "info", 2000);
    }
  }
};

window.TolciContextMenu = TolciContextMenu;
