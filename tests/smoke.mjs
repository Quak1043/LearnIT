
import fs from 'node:fs';
import path from 'node:path';
import jsdomPkg from 'jsdom';
import * as fdbPkg from 'fake-indexeddb';
const FDBFactory = fdbPkg.IDBFactory || fdbPkg.indexedDB.constructor;
const FDBKeyRange = fdbPkg.IDBKeyRange;
const { JSDOM, VirtualConsole } = jsdomPkg;

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');

const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push('[jsdomError] ' + (e && e.message)));

let html = fs.readFileSync(path.join(ROOT, 'app.html'), 'utf8');

// 把本地 script 内联进来，去掉外链
const missing = [];
html = html.replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g, (m, src) => {
  if (/^https?:/.test(src)) return '<!-- external stripped: ' + src + ' -->';
  const file = path.join(ROOT, src);
  if (!fs.existsSync(file)) { missing.push(src); return '<!-- MISSING: ' + src + ' -->'; }
  const code = fs.readFileSync(file, 'utf8');
  return '<script>' + code.replace(/<\/script>/gi, '<\\/script>') + '</script>';
});
if (missing.length) console.log('!! app.html 引用了不存在的脚本: ' + missing.join(', '));

const dom = new JSDOM(html, {
  url: 'http://localhost/app.html',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  virtualConsole: vc,
  beforeParse(window) {
    window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    window.scrollTo = () => {};
    window.HTMLElement.prototype.scrollIntoView = function () {};
    window.speechSynthesis = { speak() {}, cancel() {}, getVoices: () => [] };
    window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
    window.Notification = class { static permission = 'default'; static requestPermission() { return Promise.resolve('denied'); } };
    window.Chart = class { constructor() { this.destroy = () => {}; } destroy() {} };
    window.firebase = {
      initializeApp: () => ({}),
      auth: () => ({
        currentUser: { uid: 'test-uid', email: 'test@example.com' },
        onAuthStateChanged: (cb) => { setTimeout(() => cb({ uid: 'test-uid', email: 'test@example.com' }), 5); },
        signOut: async () => {}
      }),
      firestore: () => ({
        doc: () => ({ get: async () => ({ exists: false }), set: async () => {}, delete: async () => {} }),
        collection: () => ({ get: async () => ({ docs: [] }) })
      })
    };
    window.indexedDB = new FDBFactory();
    window.IDBKeyRange = FDBKeyRange;
    window.localStorage.setItem('currentUser', JSON.stringify({ uid: 'test-uid', email: 'test@example.com' }));
  }
});

const { window } = dom;
const wait = (ms) => new Promise(r => setTimeout(r, ms));
await wait(1500);

if (!window.App) {
  console.log('FATAL: App 未定义');
  console.log(errors.slice(0, 20).join('\n'));
  process.exit(1);
}

const routes = ['home','b2-home','practice','grammar','grammar-detail','reading','listening','writing','speaking','flashcards','mockexam','mistakes','progress','dailytasks','dictation','conjugation','prepositions','culture','examtips','profile','settings','tolci-home','tolci-practice-math','tolci-practice-logic','tolci-practice-physics','tolci-practice-chemistry','tolci-practice-reading','tolci-mockexam','tolci-vocab','tolci-progress','tolci-tasks','tolci-mistakes'];

const failures = [];
for (const route of routes) {
  errors.length = 0;
  try {
    window.App.navigate(route, false, false);
    await wait(300);
  } catch (e) {
    failures.push(route + ' THREW ' + e.message);
    continue;
  }
  const main = window.document.getElementById('mainContent');
  const txt = (main && main.textContent) || '';
  const dead = txt.includes('页面加载失败') || txt.includes('结果加载失败');
  if (dead) failures.push(route + ' -> 页面加载失败: ' + txt.replace(/\s+/g, ' ').trim().slice(0, 200));
  const realErrs = errors.filter(e => !/Not implemented|Could not load|stub/i.test(e));
  if (realErrs.length) failures.push(route + ' CONSOLE: ' + realErrs.join(' | ').slice(0, 300));
}

console.log('=== 路由冒烟：' + routes.length + ' 条，失败 ' + failures.length + ' ===');
failures.forEach(f => console.log('  - ' + f));
process.exit(0);
