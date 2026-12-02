/* 自适应出题的自检：不依赖浏览器，直接喂历史再统计抽题频率
 * 运行：cd tests && node adaptive.mjs
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const SRC = fs.readFileSync(path.join(ROOT, 'js/utils/adaptive.js'), 'utf8');

// 假的 IDB：只记录写入，读回空库（等价于全新用户）
const writes = [];
const fakeIDB = {
  async getAll() { return []; },
  async set(store, id, data) { writes.push({ store, id, data }); }
};

function load() {
  const win = { IDB: fakeIDB };
  new Function('window', SRC)(win);
  return win.Adaptive;
}

const results = [];
async function check(name, fn) {
  try { await fn(); results.push(['ok', name, '']); }
  catch (e) { results.push(['FAIL', name, e.message]); }
}

// 10 道题：q1 连错 3 次，q2 连对 4 次，其余 8 道没做过
const QUESTIONS = Array.from({ length: 10 }, (_, i) => ({ id: 'q' + (i + 1) }));
async function prepare() {
  const A = load();
  await A.init();
  for (let i = 0; i < 3; i++) A.record('grammar', 'q1', false);
  for (let i = 0; i < 4; i++) A.record('grammar', 'q2', true);
  return A;
}

// 每次抽 3 题，跑 3000 轮，统计每道题被抽中的比例
function hitRates(A, rounds = 3000) {
  const hits = new Map(QUESTIONS.map(q => [q.id, 0]));
  for (let r = 0; r < rounds; r++) {
    for (const q of A.pick('grammar', QUESTIONS, 3)) hits.set(q.id, hits.get(q.id) + 1);
  }
  const out = {};
  for (const [id, n] of hits) out[id] = n / rounds;
  return out;
}

const A = await prepare();

await check('做错的题明显比做对的题更常出现', () => {
  const rate = hitRates(A);
  if (!(rate.q1 > rate.q2 * 2)) throw new Error(`q1=${rate.q1.toFixed(3)} q2=${rate.q2.toFixed(3)}，错题优势不足`);
  console.log('    抽中率 q1(错3次)=' + rate.q1.toFixed(3) + '  q2(对4次)=' + rate.q2.toFixed(3) + '  新题=' + rate.q3.toFixed(3));
});

await check('没做过的题不会被挤掉', () => {
  const rate = hitRates(A);
  const fresh = ['q3','q4','q5','q6','q7','q8','q9','q10'].map(id => rate[id]);
  const avg = fresh.reduce((a, b) => a + b, 0) / fresh.length;
  if (avg <= 0) throw new Error('新题抽中率为 0');
  if (avg * 8 < 0.5) throw new Error('新题总份额过低 ' + avg.toFixed(3));
  console.log('    新题平均抽中率 ' + avg.toFixed(3));
});

await check('没有历史时抽题仍然均匀（老用户零风险）', async () => {
  const B = load();
  await B.init();
  const rate = hitRates(B);
  const vals = Object.values(rate);
  const min = Math.min(...vals), max = Math.max(...vals);
  if (min < 0.18 || max > 0.42) throw new Error(`分布不均 min=${min.toFixed(3)} max=${max.toFixed(3)}`);
  console.log('    全新用户抽中率 min=' + min.toFixed(3) + ' max=' + max.toFixed(3));
});
await check('order() 全量排序：错题排最前', () => {
  const ordered = A.order('grammar', QUESTIONS).map(q => q.id);
  if (ordered.length !== QUESTIONS.length) throw new Error('order 丢题 ' + ordered.length);
  const pos1 = ordered.indexOf('q1'), pos2 = ordered.indexOf('q2');
  if (!(pos1 < pos2)) throw new Error(`错题 q1 位置 ${pos1} 不比连对题 q2 的 ${pos2} 靠前`);
  console.log('    order 前三 ' + ordered.slice(0, 3).join(','));
});

await check('B2 的答题记录落库（answers store）', () => {
  const w = writes.filter(x => x.store === 'answers');
  if (!w.length) throw new Error('没有写 answers store');
  if (!w.every(x => x.data && x.data.id === x.id)) throw new Error('写入记录缺 id');
  console.log('    写入 ' + w.length + ' 条，示例 ' + JSON.stringify(w[w.length - 1].data));
});

await check('TOLC 的答题只更新内存、不落库（避免与 tolciProgress 双写）', () => {
  const before = writes.length;
  A.record('tolci:math', 'math_085', false);
  if (writes.length !== before) throw new Error('TOLC 记录被重复落库了');
  if (!A.summary('tolci:math').total) throw new Error('TOLC 记录没进内存');
});

await check('summary() 统计弱项题数', () => {
  const s = A.summary('grammar');
  if (s.total !== 2) throw new Error('total=' + s.total);
  if (s.weak !== 1) throw new Error('weak=' + s.weak);
});

console.log('=== 自适应出题自检 ' + results.length + ' 项 ===');
for (const [s, n, d] of results) console.log(' ' + s.padEnd(4) + ' ' + n + (d ? ' :: ' + d : ''));
process.exit(results.some(r => r[0] === 'FAIL') ? 1 : 0);