/* ============================================
 * SM2 间隔重复算法变体
 * 基于艾宾浩斯遗忘曲线的闪卡复习调度
 * ============================================ */

const SM2 = {
  // 评分等级
  RATINGS: {
    AGAIN: 0,   // 忘了 - 重置
    HARD: 1,    // 困难 - 稍微延长
    GOOD: 2,    // 良好 - 正常进度
    EASY: 3     // 简单 - 加速进度
  },

  // 间隔映射表（天）
  INTERVALS: {
    0: 0,    // Again → 当天重做
    1: 1,    // Hard → 1天后
    2: null, // Good → 按 ease factor 计算
    3: null  // Easy → 按 ease factor 计算（加速）
  },

  // leech（顽固卡）阈值：累计忘记这么多次就标成顽固卡
  LEECH_THRESHOLD: 4,

  // 初始化新卡片
  createCard() {
    return {
      ease: 2.5,          // 难度系数（初始 2.5）
      interval: 0,        // 当前间隔（天）
      repetitions: 0,     // 已复习次数
      // 新卡不该一创建就"到期"：给 1 天缓冲，否则"待复习"和"新卡片"统计会重叠
      dueDate: Date.now() + 24 * 60 * 60 * 1000, // 下次到期时间
      lastReview: null,   // 上次复习时间
      lapses: 0,          // 累计忘记次数（leech 判定用）
      leech: false        // 是否顽固卡
    };
  },

  // 重置一张卡的学习进度（保留单词/释义等业务字段）
  resetCard(card) {
    return {
      ...card,
      ease: 2.5,
      interval: 0,
      repetitions: 0,
      dueDate: Date.now() + 24 * 60 * 60 * 1000,
      lastReview: null,
      lapses: 0,
      leech: false
    };
  },

  // 计算下一次复习时间
  review(card, rating) {
    const now = Date.now();
    let { ease, interval, repetitions } = card;

    // leech 用全生命周期的累计 lapse：只在"忘了"时 +1，其它评分不清零
    let lapses = card.lapses || 0;
    let leech = !!card.leech;

    switch (rating) {
      case this.RATINGS.AGAIN:
        // 忘了：重置
        repetitions = 0;
        interval = 0;
        ease = Math.max(1.3, ease - 0.2);
        lapses += 1;
        // 一旦达到阈值就永久标记（除非用户手动重置卡片进度）
        if (lapses >= this.LEECH_THRESHOLD) leech = true;
        break;

      case this.RATINGS.HARD:
        // 困难：稍微延长
        if (repetitions === 0) {
          interval = 1;
        } else if (repetitions === 1) {
          interval = 3;
        } else {
          interval = Math.round(interval * 1.2);
        }
        ease = Math.max(1.3, ease - 0.15);
        repetitions += 1;
        break;

      case this.RATINGS.GOOD:
        // 良好：正常进度
        if (repetitions === 0) {
          interval = 1;
        } else if (repetitions === 1) {
          interval = 3;
        } else if (repetitions === 2) {
          interval = 7;
        } else {
          interval = Math.round(interval * ease);
        }
        repetitions += 1;
        break;

      case this.RATINGS.EASY:
        // 简单：加速进度
        if (repetitions === 0) {
          interval = 4;
        } else if (repetitions === 1) {
          interval = 10;
        } else {
          interval = Math.round(interval * ease * 1.3);
        }
        ease = Math.min(3.0, ease + 0.15);
        repetitions += 1;
        break;
    }

    // 计算下次到期时间戳
    const dueDate = now + (interval * 24 * 60 * 60 * 1000);

    return {
      ...card,
      ease: Math.round(ease * 100) / 100,
      interval,
      repetitions,
      dueDate,
      lastReview: now,
      lapses,
      leech
    };
  },

  // 获取到期卡片
  getDueCards(cards) {
    const now = Date.now();
    return cards.filter(card => card.dueDate <= now);
  },

  // 获取新卡片（从未复习过的）
  // 用 lastReview 判断：AGAIN 会把 repetitions 归零，用 repetitions===0 会把旧卡误判成新卡
  getNewCards(cards) {
    return cards.filter(card => !card.lastReview);
  },

  // 格式化间隔显示
  formatInterval(interval) {
    if (interval === 0) return "<1天";
    if (interval < 30) return `${interval}天`;
    if (interval < 365) return `${Math.round(interval / 30)}个月`;
    return `${(interval / 365).toFixed(1)}年`;
  }
};

window.SM2 = SM2;
