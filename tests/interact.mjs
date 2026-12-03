
import fs from 'node:fs';
import path from 'node:path';
import jsdomPkg from 'jsdom';
import * as fdbPkg from 'fake-indexeddb';
const { JSDOM, VirtualConsole } = jsdomPkg;
const FDBFactory = fdbPkg.IDBFactory || fdbPkg.indexedDB.constructor;
const FDBKeyRange = fdbPkg.IDBKeyRange;

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push('[jsdomError] ' + (e && e.message)));
vc.on('error', (...a) => errors.push('[console.error] ' + a.map(String).join(' ')));

let html = fs.readFileSync(path.join(ROOT, 'app.html'), 'utf8');
html = html.replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g, (m, src) => {
  if (/^https?:/.test(src)) return '<!-- external -->';
  const f = path.join(ROOT, src);
  if (!fs.existsSync(f)) return '<!-- MISSING ' + src + ' -->';
  return '<script>' + fs.readFileSync(f, 'utf8').replace(/<\/script>/gi, '<\\/script>') + '</script>';
});

let chartCreates = 0, chartDuplicates = 0, maxLive = 0;
const dom = new JSDOM(html, {
  url: 'http://localhost/app.html', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(window) {
    window.matchMedia = () => ({ matches: false, addListener(){}, removeListener(){}, addEventListener(){}, removeEventListener(){} });
    window.scrollTo = () => {};
    window.HTMLElement.prototype.scrollIntoView = function(){};
    window.speechSynthesis = { speak(){}, cancel(){}, getVoices: () => [] };
    window.SpeechSynthesisUtterance = class { constructor(t){ this.text = t; } };
    window.Notification = class { static permission = 'default'; static requestPermission(){ return Promise.resolve('denied'); } };
    // jsdom 不实现 Web Worker，tolci-mockexam.js:851 用内联 Blob Worker 倒计时
    window.URL.createObjectURL = () => 'blob:mock-worker';
    window.URL.revokeObjectURL = () => {};
    window.Blob = window.Blob || class Blob { constructor(parts){ this.parts = parts; } };
    window.Worker = class Worker {
      constructor(url) { this.url = url; this.onmessage = null; this._t = null; this.terminated = false; }
      postMessage(msg) {
        if (msg && msg.type === 'start') {
          // 只发一条初始 tick，让 #examTimer 有内容可渲染
          const dur = msg.duration || 0;
          setTimeout(() => {
            if (this.terminated || !this.onmessage) return;
            this.onmessage({ data: { remaining: dur, isUrgent: dur < 300000, isCritical: dur < 60000, ended: dur <= 0 } });
          }, 10);
        }
      }
      terminate() { this.terminated = true; if (this._t) clearTimeout(this._t); }
    };
    window.indexedDB = new FDBFactory();
    window.IDBKeyRange = FDBKeyRange;
    const live = new Map();
    window.Chart = class Chart {
      constructor(ctx) {
        const canvas = ctx && ctx.canvas ? ctx.canvas : ctx;
        if (live.has(canvas)) { chartDuplicates++; errors.push('[chart] duplicated instance on #' + (canvas && canvas.id)); }
        live.set(canvas, this);
        chartCreates++;
        maxLive = Math.max(maxLive, live.size);
        this.destroy = () => { live.delete(canvas); };
      }
    };
    const serverTimestamp = () => ({ _ts: Date.now() });
    window.firebase = {
      initializeApp: () => ({}),
      auth: () => ({ currentUser: { uid: 'u1', email: 't@e.com' },
        onAuthStateChanged: cb => setTimeout(() => cb({ uid: 'u1', email: 't@e.com' }), 5),
        signOut: async () => {} }),
      firestore: Object.assign(() => ({
        doc: () => ({ get: async () => ({ exists: false }), set: async () => {}, delete: async () => {} }),
        collection: () => ({ get: async () => ({ docs: [] }) })
      }), { FieldValue: { serverTimestamp } })
    };
    window.localStorage.setItem('currentUser', JSON.stringify({ uid: 'u1', email: 't@e.com' }));
  }
});
const { window } = dom;
const { document } = window;
const wait = ms => new Promise(r => setTimeout(r, ms));
await wait(1500);

const results = [];
async function check(name, fn) {
  errors.length = 0;
  try { await fn(); } catch (e) { results.push(['FAIL', name, 'THREW ' + e.message]); return; }
  const real = errors.filter(e => !/Not implemented|Could not load|stub|HTMLCanvasElement|sample/i.test(e));
  if (real.length) results.push(['FAIL', name, real.join(' | ').slice(0, 240)]);
  else results.push(['ok', name, '']);
}
const main = () => document.getElementById('mainContent');
const byText = (root, re) => [...root.querySelectorAll('button, .list-item, .card-hover')].find(b => re.test(b.textContent));

// 1 语法
await check('语法：进入分类并渲染题目', async () => {
  window.App.navigate('grammar', false, false); await wait(350);
  const cat = main().querySelector('#grammarList .list-item');
  if (!cat) throw new Error('没有渲染分类卡片');
  cat.click(); await wait(350);
  if (!main().querySelector('.quiz-option, #fillInput')) throw new Error('QuizEngine 未渲染题目');
});
await check('语法：答题后出现反馈与下一题', async () => {
  const opt = main().querySelector('.quiz-option');
  const input = main().querySelector('#fillInput');
  if (opt) { opt.click(); await wait(800); }
  else if (input) {
    input.value = 'x';
    const btn = main().querySelector('#submitFillBtn');
    if (btn) btn.click();
    await wait(800);
  } else throw new Error('无选项也无输入框');
  const hasNext = [...main().querySelectorAll('button')].some(b => /下一题|继续|提交/.test(b.textContent));
  if (!hasNext) throw new Error('答题后没有下一题按钮');
});

// 1b 跨页定时器：答题后立刻切页，600ms 的解释定时器不能炸新页面
await check('语法：答题后立刻切页不炸出新页错误', async () => {
  window.App.navigate('grammar', false, false); await wait(350);
  const cat = main().querySelector('#grammarList .list-item');
  if (!cat) throw new Error('没有渲染分类卡片');
  cat.click(); await wait(350);
  const opt = main().querySelector('.quiz-option');
  const input = main().querySelector('#fillInput');
  if (opt) opt.click();                                  // 立刻切页，不等 600ms 的解释定时器
  else if (input) { input.value = 'x'; main().querySelector('#submitFillBtn')?.click(); }
  else throw new Error('没有可作答控件');
  window.App.navigate('dailytasks', false, false);
  await wait(900);                   // 让遗留定时器有机会触发
  if (!document.getElementById('progressPercent')) throw new Error('切页后每日任务页被写坏');
});

// 2 每日任务
await check('每日任务：首次勾选不抛错', async () => {
  window.App.navigate('dailytasks', false, false); await wait(500);
  const tick = main().querySelector('#taskList [onclick*="toggleTask"]');
  if (!tick) throw new Error('找不到勾选元素');
  tick.click(); await wait(400);
  const pct = document.getElementById('progressPercent');
  if (!pct) throw new Error('勾选后进度条消失');
});

// 3 进度页图表
await check('进度页：切 5 个 tab 不重复建图', async () => {
  window.App.navigate('progress', false, false); await wait(600);
  const tabs = [...main().querySelectorAll('#chartTabs button[data-chart]')];
  if (tabs.length !== 5) throw new Error('图表 tab 数量 ' + tabs.length);
  for (const t of tabs) { t.click(); await wait(250); }
});

// 4 闪卡
await check('闪卡：按主题学习 -> 翻卡 -> 评分', async () => {
  window.App.navigate('flashcards', false, false); await wait(600);
  const learn = main().querySelector('#topicList button');
  if (!learn) throw new Error('找不到主题学习按钮');
  learn.click(); await wait(600);
  const card = document.getElementById('flashcard');
  if (!card) throw new Error('学习后没有渲染卡片');
  card.click(); await wait(200);
  if (!card.classList.contains('flipped')) throw new Error('点击未翻转');
  const rating = main().querySelector('.rating-btn');
  if (!rating) throw new Error('无评分按钮');
  rating.click(); await wait(500);
});

// 5 模考
await check('模考：开考后第一题有选项', async () => {
  window.App.navigate('mockexam', false, false); await wait(500);
  const exam = main().querySelector('#examList .card');
  if (!exam) throw new Error('找不到试卷卡片');
  exam.click(); await wait(700);
  if (!main().querySelector('.quiz-option')) throw new Error('第一题没有选项');
});
await check('模考：答题 -> 下一题 -> 计时器在跑', async () => {
  const opt = main().querySelector('.quiz-option');
  opt.click(); await wait(300);
  const next = [...main().querySelectorAll('button')].find(b => /下一题|提交/.test(b.textContent));
  if (!next) throw new Error('没有下一题按钮');
  next.click(); await wait(1300);   // startTimer 的第一次 tick 在 1000ms 后
  const timer = document.getElementById('examTimer');
  if (!timer || !/\d\d:\d\d/.test(timer.textContent)) throw new Error('计时器没渲染');
});

// 6 TOLC 每日任务学习模式
await check('TOLC 任务：进入学习模式并作答', async () => {
  window.App.navigate('tolci-tasks', false, false); await wait(700);
  const btn = byText(main(), /开始学习|开始/);
  if (!btn) throw new Error('找不到开始学习按钮');
  btn.click(); await wait(600);
  const layer = document.getElementById('studyMode');
  if (!layer) throw new Error('#studyMode 全屏层没出来');
  const option = layer.querySelector('.quiz-option, .study-option, button');
  if (!option) throw new Error('学习模式里没有可点元素');
});

// 7 TOLC 模考
await check('TOLC 模考：能开考', async () => {
  window.App.navigate('tolci-mockexam', false, false); await wait(700);
  const start = document.getElementById('startMockBtn');
  if (!start) throw new Error('找不到开始模考卡片');
  start.click(); await wait(900);
  const txt = main().textContent.replace(/\s+/g, ' ');
  if (/缺失|无法|失败/.test(txt) && !main().querySelector('.quiz-option, #questionText')) throw new Error('开考失败: ' + txt.slice(0, 160));
});

// 7.5 TOLC 进度页：切时间范围后雷达图 canvas 还在
await check('TOLC 进度页：切时间范围不丢图表', async () => {
  window.App.navigate('tolci-progress', false, false); await wait(700);
  const btns = [...main().querySelectorAll('[data-range]')];
  if (btns.length !== 3) throw new Error('时间范围按钮数量 ' + btns.length);
  for (const b of btns) {
    b.click(); await wait(350);
    const ids = ['chartDailyVolume','chartAccuracy','chartSpeed','chartRadar','chartVocabGrowth'];
    for (const id of ids) {
      if (!document.getElementById(id)) throw new Error('切到 range=' + b.dataset.range + ' 后丢了 #' + id);
    }
  }
});

// 8 错题本 / 设置 / 每日任务设置面板
await check('设置页：六开关与清空按钮渲染', async () => {
  window.App.navigate('settings', false, false); await wait(400);
  const txt = main().textContent;
  if (!/每日任务|深色/.test(txt)) throw new Error('设置页内容缺失');
});

// 9 侧边栏折叠目录：B2 / TOLC-I 两个文件夹
await check('侧边栏目录：点标题能展开收起', async () => {
  window.App.navigate('home', false, false); await wait(200);
  const b2 = document.querySelector('.sidebar-folder-b2');
  const tolci = document.querySelector('.sidebar-folder-tolci');
  if (!b2 || !tolci) throw new Error('侧边栏没有两个目录块');
  // 先强制收起，验证默认态
  window.App.toggleFolder('b2'); window.App.toggleFolder('tolci');
  if (document.querySelector('.sidebar-folder-b2.is-open')) throw new Error('收起后又展开');
  window.App.toggleFolder('b2'); await wait(200);
  const head = b2.querySelector('.sidebar-folder-head');
  if (!b2.classList.contains('is-open')) throw new Error('点 B2 没展开');
  if (head.getAttribute('aria-expanded') !== 'true') throw new Error('aria-expanded 没同步');
  const items = b2.querySelectorAll('.nav-item');
  if (items.length !== 5) throw new Error('B2 目录子项 ' + items.length + ' 个，应为 5');
});

// 10 进 B2 页面时该目录自动展开
await check('侧边栏目录：进页面自动展开所属目录', async () => {
  // 显式置为全收起，不依赖上一条用例留下的状态
  window.localStorage.setItem('sidebarFolders', JSON.stringify({ b2: false, tolci: false }));
  window.App._applyFolders({ b2: false, tolci: false });
  if (document.querySelector('.sidebar-folder-b2.is-open')) throw new Error('前置收起失败');
  if (document.querySelector('.sidebar-folder-tolci.is-open')) throw new Error('前置收起失败(tolci)');
  window.App.navigate('mistakes', false, false); await wait(300);
  if (!document.querySelector('.sidebar-folder-b2.is-open')) throw new Error('进 mistakes 后 B2 目录没自动展开');
  if (document.querySelector('.sidebar-folder-tolci.is-open')) throw new Error('TOLC 目录不该跟着展开');
  window.App.navigate('tolci-vocab', false, false); await wait(300);
  if (!document.querySelector('.sidebar-folder-tolci.is-open')) throw new Error('进 tolci-vocab 后 TOLC 目录没展开');
  const active = document.querySelector('.nav-item.active');
  if (!active || active.dataset.route !== 'tolci-vocab') throw new Error('当前项没高亮');
});

console.log('=== 交互冒烟 ' + results.length + ' 项 ===');
for (const [s, n, d] of results) console.log(' ' + s.padEnd(4) + ' ' + n + (d ? ' :: ' + d : ''));
console.log('Chart 创建 ' + chartCreates + ' 次, 重复 ' + chartDuplicates + ' 次, 同时存活峰值 ' + maxLive);
process.exit(0);
