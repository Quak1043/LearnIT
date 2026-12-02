/* ============================================
 * 自适应出题 - 按每道题的历史正确率调整出题优先级
 * ============================================
 * 数据来源：
 *   B2   - 本模块写入的 answers store（每题一条聚合记录）
 *   TOLC - 复用 tolci-practice 已经在写的 tolciProgress（每次作答一行），启动时聚合
 * 没有任何历史时权重全相同，抽题结果等价于原来的随机，行为不变。
 * ============================================ */

const Adaptive = {
  STORE: "answers",
  _stats: new Map(),   // "module|questionId" -> 聚合记录
  _ready: null,

  key(module, qid) { return module + "|" + qid; },

  async init() {
    if (this._ready) return this._ready;
    this._ready = (async () => {
      try {
        (await window.IDB.getAll(this.STORE)).forEach(r => { if (r && r.id) this._stats.set(r.id, r); });
      } catch (e) { /* 读不到就按全新用户处理 */ }

      try {
        // tolciProgress 是每次作答一行，按时间排好后聚合成每题一条，
        // 这样用户之前做过的 TOLC 题目立刻参与权重计算，不用从头攒
        const rows = await window.IDB.getAll("tolciProgress");
        rows.filter(r => r && r.questionId)
          .sort((a, b) => (a.date || 0) - (b.date || 0))
          .forEach(r => this._apply("tolci:" + r.subject, r.questionId, r.isCorrect));
      } catch (e) { /* 同上 */ }
    })();
    return this._ready;
  },

  _apply(module, qid, isCorrect) {
    const id = this.key(module, qid);
    let rec = this._stats.get(id);
    if (!rec) {
      rec = { id, module, questionId: qid, attempts: 0, correct: 0, streak: 0, lastCorrect: null };
      this._stats.set(id, rec);
    }
    rec.attempts += 1;
    // 先读旧的 lastCorrect 再覆盖，否则连对判定永远是第一级
    if (isCorrect) { rec.correct += 1; rec.streak = rec.lastCorrect ? rec.streak + 1 : 1; }
    else rec.streak = 0;
    rec.lastCorrect = !!isCorrect;
    return rec;
  },

  record(module, qid, isCorrect) {
    if (!qid) return;
    const rec = this._apply(module, qid, isCorrect);
    // TOLC 的逐次作答已由 tolci-practice 写进 tolciProgress，这里只更新内存：
    // 两边都落库的话，下次启动聚合成两倍次数，正确率会被算错
    if (String(module).startsWith("tolci:")) return;
    try { window.IDB.set(this.STORE, rec.id, rec); } catch (e) { /* 写不进去不影响答题 */ }
  },

  // 权重：正确率低、上次还答错 -> 更高；连对两次或做过太多次 -> 更低
  _weight(rec) {
    if (!rec) return 1.2;                       // 没做过：略高于基准，保证新题也会轮到
    const acc = rec.attempts ? rec.correct / rec.attempts : 0;
    let w = 1 + 4 * (1 - acc);                  // 正确率 0% 权重 5，100% 权重 1
    if (rec.lastCorrect === false) w *= 2;      // 刚答错：再翻一倍
    if (rec.streak >= 2) w *= 0.4;              // 连对 2 次以上：明显让路
    return w / (1 + 0.15 * rec.attempts);       // 做过太多次的适当降温，防止一道题刷屏
  },

  // 加权随机抽 n 题：按 random ** (1/w) 排序等价于无放回加权抽样，一次遍历搞定
  pick(module, questions, n) {
    const list = Array.isArray(questions) ? questions : [];
    if (list.length === 0) return [];
    return list
      .map(q => ({ q, k: Math.pow(Math.random(), 1 / this._weight(q && q.id ? this._stats.get(this.key(module, q.id)) : null)) }))
      .sort((a, b) => b.k - a.k)
      .slice(0, Math.min(n, list.length))
      .map(x => x.q);
  },

  // 全量排序：顺序即优先出题顺序（语法一个分类全做时用）
  order(module, questions) {
    return this.pick(module, questions, (questions || []).length);
  },

  // 给界面用：这个模块记了多少题、其中多少题正确率不到 70%
  summary(module) {
    const prefix = module + "|";
    let total = 0, weak = 0;
    this._stats.forEach((r, k) => {
      if (!k.startsWith(prefix)) return;
      total++;
      if (r.attempts && r.correct / r.attempts < 0.7) weak++;
    });
    return { total, weak };
  }
};

window.Adaptive = Adaptive;
