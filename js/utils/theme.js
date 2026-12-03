/* ============================================
 * 主题：浅色 / 深色 / 跟随系统
 * 具体配色全部在 css/theme.css 的 CSS 变量里，
 * 这里只负责把 data-theme 挂到 <html> 上并记住选择。
 * ============================================ */

const Theme = {
  _key: "app_settings",
  _modes: ["light", "dark", "auto"],
  _media: null,

  _readSettings() {
    try {
      return JSON.parse(window.localStorage.getItem(this._key) || "{}") || {};
    } catch (e) {
      return {};
    }
  },

  _writeSettings(settings) {
    try {
      window.localStorage.setItem(this._key, JSON.stringify(settings));
      return true;
    } catch (e) {
      return false;
    }
  },

  _prefersDark() {
    return !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
  },

  // 用户选的是 light / dark / auto 哪一种
  mode() {
    const m = this._readSettings().theme;
    return this._modes.includes(m) ? m : "light";
  },

  // 扣除 auto 之后实际生效的主题
  resolved() {
    const m = this.mode();
    if (m !== "auto") return m;
    return this._prefersDark() ? "dark" : "light";
  },

  apply(mode) {
    const m = this._modes.includes(mode) ? mode : "light";
    const actual = m === "auto" ? (this._prefersDark() ? "dark" : "light") : m;
    document.documentElement.setAttribute("data-theme", actual);
    // 手机状态栏配色要跟着走，否则深色页面顶上还是陶土色
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", actual === "dark" ? "#17120E" : "#A0522D");
    this._syncButton(actual);
    this._syncChart(actual);
    return actual;
  },

  set(mode) {
    const m = this._modes.includes(mode) ? mode : "light";
    const settings = this._readSettings();
    settings.theme = m;
    this._writeSettings(settings);
    this.apply(m);
    // 图表颜色是创建时烤进去的，切换主题后只有重渲染当前页才能换色。
    // 只重渲染真的有图表的页：模考进行中重渲染会把计时器和答题状态清掉。
    const chartRoutes = ["progress", "tolci-progress", "mockexam"];
    if (window.Chart && window.App && chartRoutes.includes(window.App._currentRoute)) {
      window.App.navigate(window.App._currentRoute, false, false);
    }
  },

  toggle() {
    this.set(this.resolved() === "dark" ? "light" : "dark");
  },

  // Chart.js 的坐标轴/图例默认 #666，在深色背景上几乎看不见。
  // 只改全局默认值：已经建好的图表不受影响，所以 set() 里会重渲染当前页。
  _syncChart(actual) {
    if (!window.Chart || !window.Chart.defaults) return;
    window.Chart.defaults.color = actual === "dark" ? "#C9B8A6" : "#666666";
    window.Chart.defaults.borderColor = actual === "dark" ? "rgba(255,255,255,0.10)" : "rgba(0,0,0,0.10)";
  },

  // 顶栏那个按钮：深色时显示太阳，浅色时显示月亮
  _syncButton(actual) {
    const btn = document.getElementById("themeBtn");
    if (!btn) return;
    btn.textContent = actual === "dark" ? "☀️" : "🌙";
    btn.title = actual === "dark" ? "切换到浅色模式" : "切换到深色模式";
    btn.setAttribute("aria-label", btn.title);
  },

  init() {
    this.apply(this.mode());
    if (this._media || !window.matchMedia) return;
    this._media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => { if (this.mode() === "auto") this.apply("auto"); };
    if (this._media.addEventListener) this._media.addEventListener("change", onChange);
    else if (this._media.addListener) this._media.addListener(onChange);
  }
};

window.Theme = Theme;

// head 里执行时按钮还没解析出来，图标要等 DOM 就绪后再同步一次
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", function () { Theme._syncButton(Theme.resolved()); });
}

// theme.js 在 head 里加载，尽早把主题挂上，避免先闪一下浅色再变深
Theme.init();
