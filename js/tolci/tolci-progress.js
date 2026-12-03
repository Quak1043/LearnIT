/* ============================================
 * TOLC-I 进度追踪模块
 * ============================================
 * 渲染 TOLC-I 进度页，包含 7 种 Chart.js 图表：
 *   1. 每日刷题量柱状图（近7天/30天/全部）
 *   2. 正确率变化折线图（各模块可显示/隐藏）
 *   3. 做题速度曲线（每模块平均每题耗时秒数）
 *   4. 知识点雷达图（累计数据）
 *   5. 学术词汇量增长曲线
 *   6. 学习时长热力图（类似 GitHub 贡献图）
 *   7. 模考成绩历史表
 * 数据从 IndexedDB 的 tolciProgress 和 tolciMockResults 集合读取
 * ============================================ */

const TolciProgressModule = {
  // 深色主题下 #3E4A5C 这个深蓝灰会糊进背景里，标题和统计数字基本看不见。
  // 做成 getter 而不是写死常量：内联 style 和 Chart.js 的 color 都直接读它。
  get TOLCI_COLOR() {
    return (window.Theme && window.Theme.resolved() === "dark") ? "#8FA3BA" : "#3E4A5C";
  },

  // 学科配置
  _subjects: [
    { id: "math",      name: "数学", color: "#3E4A5C" },
    { id: "logic",     name: "逻辑", color: "#5B7B9C" },
    { id: "physics",   name: "物理", color: "#D49A3D" },
    { id: "chemistry", name: "化学", color: "#5B8C5A" },
    { id: "reading",   name: "阅读", color: "#A0522D" }
  ],

  _range: 30,  // 默认近 30 天（和模板里默认高亮的按钮保持一致）
  _charts: {}, // 存储 Chart 实例

  /**
   * 渲染进度页
   * @param {HTMLElement} container - 主容器
   */
  async render(container) {
    container.innerHTML = `
      <div class="container-narrow">
        <!-- 标题 -->
        <div class="anim-fade-in-up" style="margin-bottom:20px">
          <h2 style="margin:0 0 4px;font-size:var(--fs-xl);color:${this.TOLCI_COLOR}">📊 TOLC-I 学习进度</h2>
          <p class="text-muted" style="margin:0;font-size:14px">全方位追踪你的备考轨迹</p>
        </div>

        <!-- 时间范围切换 -->
        <div class="anim-fade-in-up delay-1" style="display:flex;gap:8px;margin-bottom:24px">
          <button class="btn btn-sm btn-ghost" data-range="7">近 7 天</button>
          <button class="btn btn-sm btn-primary" data-range="30">近 30 天</button>
          <button class="btn btn-sm btn-ghost" data-range="0">全部</button>
        </div>

        <!-- 图表容器 -->
        <div class="anim-fade-in-up delay-2" style="margin-bottom:24px">
          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">1. 每日刷题量</h3>
            <canvas id="chartDailyVolume" height="200"></canvas>
          </div>

          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">2. 正确率变化趋势</h3>
            <canvas id="chartAccuracy" height="200"></canvas>
          </div>

          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">3. 做题速度曲线（秒/题）</h3>
            <canvas id="chartSpeed" height="200"></canvas>
          </div>

          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">4. 知识点掌握雷达图</h3>
            <canvas id="chartRadar" height="250"></canvas>
          </div>

          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">5. 学术词汇量增长</h3>
            <canvas id="chartVocabGrowth" height="200"></canvas>
          </div>

          <div class="card card-body" style="padding:20px;margin-bottom:16px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">6. 学习时长热力图</h3>
            <div id="heatmapContainer" style="overflow-x:auto"></div>
          </div>

          <div class="card card-body" style="padding:20px">
            <h3 style="margin:0 0 12px;font-size:var(--fs-md);color:var(--color-primary-dark)">7. 模考成绩历史</h3>
            <div id="mockHistoryTable"></div>
          </div>
        </div>
      </div>
    `;

    // 绑定时间范围切换
    container.querySelectorAll("[data-range]").forEach(btn => {
      btn.addEventListener("click", () => {
        this._range = parseInt(btn.dataset.range);
        container.querySelectorAll("[data-range]").forEach(b => {
          b.classList.remove("btn-primary");
          b.classList.add("btn-ghost");
        });
        btn.classList.remove("btn-ghost");
        btn.classList.add("btn-primary");
        this._renderAllCharts(container);
      });
    });

    // 渲染所有图表
    await this._renderAllCharts(container);
  },

  /**
   * 渲染所有图表
   */
  async _renderAllCharts(container) {
    // 销毁旧图表
    Object.values(this._charts).forEach(c => c?.destroy?.());
    this._charts = {};

    const progress = await this._loadProgress();
    const mockResults = await this._loadMockResults();
    const vocab = await this._loadVocab();

    this._chartDailyVolume(container, progress);
    this._chartAccuracy(container, progress);
    this._chartSpeed(container, progress);
    this._chartRadar(container, progress);
    this._chartVocabGrowth(container, vocab);
    this._renderHeatmap(container, progress);
    this._renderMockHistory(container, mockResults);
  },

  /**
   * 加载进度数据
   */
  async _loadProgress() {
    try {
      let data = await window.IDB.getAll("tolciProgress");
      // 按时间范围过滤
      if (this._range > 0) {
        const cutoff = Date.now() - this._range * 24 * 60 * 60 * 1000;
        data = data.filter(r => (r.date || 0) >= cutoff);
      }
      data.sort((a, b) => (a.date || 0) - (b.date || 0));
      return data;
    } catch (e) {
      return [];
    }
  },

  async _loadMockResults() {
    try {
      const data = await window.IDB.getAll("tolciMockResults");
      data.sort((a, b) => (a.date || 0) - (b.date || 0));
      return data;
    } catch (e) {
      return [];
    }
  },

  async _loadVocab() {
    try {
      const data = await window.IDB.getAll("tolciVocab");
      data.sort((a, b) => (a.addedAt || 0) - (b.addedAt || 0));
      return data;
    } catch (e) {
      return [];
    }
  },

  /**
   * 获取日期标签
   */
  // days 可选：选"全部"时由调用方传入按数据跨度算出的天数
  _getDateLabels(days) {
    const span = days || (this._range > 0 ? this._range : 30);
    const labels = [];
    for (let i = span - 1; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      labels.push(Utils.dateKey(d));
    }
    return labels;
  },

  // 按现有数据算出实际需要画多少天（选"全部"时用），至少 30 天、最多 365 天
  _spanDays(records) {
    if (!records || records.length === 0) return 30;
    let oldest = Infinity;
    records.forEach(r => {
      const t = r.date || r.addedAt || 0;
      if (t && t < oldest) oldest = t;
    });
    if (!isFinite(oldest)) return 30;
    const days = Math.ceil((Date.now() - oldest) / (24 * 60 * 60 * 1000)) + 1;
    return Math.max(30, Math.min(365, days));
  },

  /**
   * 图表1: 每日刷题量柱状图
   */
  _chartDailyVolume(container, progress) {
    const canvas = container.querySelector("#chartDailyVolume");
    if (!canvas || !window.Chart) return;

    const labels = this._getDateLabels(this._range > 0 ? this._range : this._spanDays(progress));
    const datasets = this._subjects.map(subj => {
      const data = labels.map(date => {
        return progress.filter(r => r.subject === subj.id && r.dateStr === date).length;
      });
      return {
        label: subj.name,
        data,
        backgroundColor: subj.color,
        borderRadius: 4
      };
    });

    this._charts.dailyVolume = new Chart(canvas, {
      type: "bar",
      data: { labels: labels.map(l => l.slice(5)), datasets },
      options: {
        responsive: true,
        scales: {
          x: { stacked: true, ticks: { font: { size: 10 } } },
          y: { stacked: true, beginAtZero: true, ticks: { precision: 0 } }
        },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } }
      }
    });
  },

  /**
   * 图表2: 正确率变化折线图
   */
  _chartAccuracy(container, progress) {
    const canvas = container.querySelector("#chartAccuracy");
    if (!canvas || !window.Chart) return;

    const labels = this._getDateLabels(this._range > 0 ? this._range : this._spanDays(progress));
    const datasets = this._subjects.map(subj => {
      const data = labels.map(date => {
        const dayRecords = progress.filter(r => r.subject === subj.id && r.dateStr === date);
        if (dayRecords.length === 0) return null;
        const correct = dayRecords.filter(r => r.isCorrect).length;
        return Math.round((correct / dayRecords.length) * 100);
      });
      return {
        label: subj.name,
        data,
        borderColor: subj.color,
        backgroundColor: subj.color + "20",
        tension: 0.3,
        pointRadius: 3,
        spanGaps: true
      };
    });

    this._charts.accuracy = new Chart(canvas, {
      type: "line",
      data: { labels: labels.map(l => l.slice(5)), datasets },
      options: {
        responsive: true,
        scales: {
          y: { beginAtZero: true, max: 100, ticks: { callback: v => v + "%" } }
        },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } }
      }
    });
  },

  /**
   * 图表3: 做题速度曲线
   */
  _chartSpeed(container, progress) {
    const canvas = container.querySelector("#chartSpeed");
    if (!canvas || !window.Chart) return;

    const labels = this._getDateLabels(this._range > 0 ? this._range : this._spanDays(progress));
    const datasets = this._subjects.map(subj => {
      const data = labels.map(date => {
        const dayRecords = progress.filter(r => r.subject === subj.id && r.dateStr === date);
        if (dayRecords.length === 0) return null;
        const totalTime = dayRecords.reduce((sum, r) => sum + (r.timeSpent || 0), 0);
        return Math.round(totalTime / dayRecords.length);
      });
      return {
        label: subj.name,
        data,
        borderColor: subj.color,
        backgroundColor: subj.color + "20",
        tension: 0.3,
        pointRadius: 3,
        spanGaps: true
      };
    });

    this._charts.speed = new Chart(canvas, {
      type: "line",
      data: { labels: labels.map(l => l.slice(5)), datasets },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true, ticks: { callback: v => v + "s" } } },
        plugins: { legend: { position: "bottom", labels: { boxWidth: 12, font: { size: 11 } } } }
      }
    });
  },

  /**
   * 图表4: 知识点雷达图
   */
  _chartRadar(container, progress) {
    const canvas = container.querySelector("#chartRadar");
    if (!canvas || !window.Chart) return;

    // 按学科 + 知识点统计正确率
    const dataMap = {
      math: () => window.TolciMathData,
      logic: () => window.TolciLogicData,
      physics: () => window.TolciPhysicsData,
      chemistry: () => window.TolciChemistryData,
      reading: () => window.TolciReadingData
    };

    const labels = [];
    const accuracyData = [];

    this._subjects.forEach(subj => {
      const data = dataMap[subj.id]?.();
      const topics = data?.topics || [];
      topics.forEach(topic => {
        const topicRecords = progress.filter(r => r.subject === subj.id && r.topicId === topic.id);
        if (topicRecords.length > 0) {
          const correct = topicRecords.filter(r => r.isCorrect).length;
          const acc = Math.round((correct / topicRecords.length) * 100);
          labels.push(`${subj.name}·${topic.name}`);
          accuracyData.push(acc);
        }
      });
    });

    // 没数据时只隐藏 canvas 并显示提示，绝不能把 canvas 从 DOM 里删掉：
    // 删掉后再切时间范围，querySelector("#chartRadar") 永远是 null，雷达图就再也画不出来
    let empty = canvas.parentElement.querySelector(".chart-empty-hint");
    if (labels.length === 0) {
      canvas.style.display = "none";
      if (!empty) {
        empty = document.createElement("p");
        empty.className = "text-muted chart-empty-hint";
        empty.style.cssText = "text-align:center;padding:24px";
        empty.textContent = "暂无数据，开始练习后即可看到知识点掌握情况";
        canvas.parentElement.appendChild(empty);
      }
      return;
    }
    canvas.style.display = "";
    if (empty) empty.remove();

    this._charts.radar = new Chart(canvas, {
      type: "radar",
      data: {
        labels,
        datasets: [{
          label: "正确率 (%)",
          data: accuracyData,
          backgroundColor: "rgba(62,74,92,0.2)",
          borderColor: this.TOLCI_COLOR,
          borderWidth: 2,
          pointBackgroundColor: this.TOLCI_COLOR,
          pointRadius: 4
        }]
      },
      options: {
        responsive: true,
        scales: {
          r: { beginAtZero: true, max: 100, ticks: { stepSize: 25, font: { size: 9 } }, pointLabels: { font: { size: 10 } } }
        },
        plugins: { legend: { display: false } }
      }
    });
  },

  /**
   * 图表5: 学术词汇量增长曲线
   */
  _chartVocabGrowth(container, vocab) {
    const canvas = container.querySelector("#chartVocabGrowth");
    if (!canvas || !window.Chart) return;

    const labels = this._getDateLabels(this._range > 0 ? this._range : this._spanDays(vocab));
    const data = labels.map(date => {
      return vocab.filter(v => (v.dateStr || Utils.dateKey(new Date(v.addedAt || 0))) <= date).length;
    });

    this._charts.vocabGrowth = new Chart(canvas, {
      type: "line",
      data: {
        labels: labels.map(l => l.slice(5)),
        datasets: [{
          label: "词汇总量",
          data,
          borderColor: "#A0522D",
          backgroundColor: "rgba(160,82,45,0.15)",
          fill: true,
          tension: 0.3,
          pointRadius: 2
        }]
      },
      options: {
        responsive: true,
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
        plugins: { legend: { display: false } }
      }
    });
  },

  /**
   * 图表6: 学习时长热力图（GitHub 风格）
   */
  _renderHeatmap(container, progress) {
    const el = container.querySelector("#heatmapContainer");
    if (!el) return;

    // 按日期统计做题量
    const dayMap = {};
    progress.forEach(r => {
      const date = r.dateStr || Utils.dateKey(new Date(r.date || 0));
      dayMap[date] = (dayMap[date] || 0) + 1;
    });

    // 生成近 12 周的热力图
    const weeks = 12;
    const today = new Date();
    const cells = [];

    for (let w = weeks - 1; w >= 0; w--) {
      for (let d = 0; d < 7; d++) {
        const date = new Date(today);
        date.setDate(date.getDate() - (w * 7 + (6 - d)));
        const dateStr = Utils.dateKey(date);
        const count = dayMap[dateStr] || 0;

        let bg = "var(--bg-input)";
        if (count > 0) bg = "rgba(62,74,92,0.3)";
        if (count >= 5) bg = "rgba(62,74,92,0.5)";
        if (count >= 10) bg = "rgba(62,74,92,0.75)";
        if (count >= 20) bg = "rgba(62,74,92,1)";

        cells.push(`<div style="display:inline-block;width:12px;height:12px;margin:2px;background:${bg};border-radius:2px;animation:heatCellIn 0.3s ease forwards;opacity:0" title="${dateStr}: ${count} 题"></div>`);
      }
    }

    el.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:0;max-width:400px">
        ${cells.join("")}
      </div>
      <div style="display:flex;align-items:center;gap:6px;margin-top:12px;font-size:11px;color:var(--text-muted)">
        <span>少</span>
        <div style="width:12px;height:12px;background:var(--bg-input);border-radius:2px"></div>
        <div style="width:12px;height:12px;background:rgba(62,74,92,0.3);border-radius:2px"></div>
        <div style="width:12px;height:12px;background:rgba(62,74,92,0.5);border-radius:2px"></div>
        <div style="width:12px;height:12px;background:rgba(62,74,92,0.75);border-radius:2px"></div>
        <div style="width:12px;height:12px;background:rgba(62,74,92,1);border-radius:2px"></div>
        <span>多</span>
      </div>
    `;
  },

  /**
   * 图表7: 模考成绩历史表
   */
  _renderMockHistory(container, mockResults) {
    const el = container.querySelector("#mockHistoryTable");
    if (!el) return;

    if (mockResults.length === 0) {
      el.innerHTML = '<p class="text-muted" style="text-align:center;padding:24px">暂无模考记录</p>';
      return;
    }

    el.innerHTML = `
      <div style="overflow-x:auto">
        <table style="width:100%;border-collapse:collapse;font-size:13px">
          <thead>
            <tr style="border-bottom:2px solid var(--border-medium)">
              <th style="text-align:left;padding:8px">日期</th>
              <th style="text-align:center;padding:8px">总分</th>
              <th style="text-align:center;padding:8px">数学</th>
              <th style="text-align:center;padding:8px">逻辑</th>
              <th style="text-align:center;padding:8px">物理</th>
              <th style="text-align:center;padding:8px">化学</th>
              <th style="text-align:center;padding:8px">阅读</th>
              <th style="text-align:center;padding:8px">用时</th>
            </tr>
          </thead>
          <tbody>
            ${mockResults.slice().reverse().map((r, i) => {
              const acc = r.total > 0 ? Math.round((r.correct / r.total) * 100) : 0;
              const color = acc >= 70 ? "var(--color-success)" : acc >= 50 ? "var(--color-warning)" : "var(--color-error)";
              return `<tr style="border-bottom:1px solid var(--border-light)">
                <td style="padding:8px">${Utils.formatDate(r.date)}</td>
                <td style="text-align:center;padding:8px;font-weight:700;color:${color}">${r.correct}/${r.total}</td>
                <td style="text-align:center;padding:8px">${r.subjectScores?.math?.correct || 0}/${r.subjectScores?.math?.total || 0}</td>
                <td style="text-align:center;padding:8px">${r.subjectScores?.logic?.correct || 0}/${r.subjectScores?.logic?.total || 0}</td>
                <td style="text-align:center;padding:8px">${r.subjectScores?.physics?.correct || 0}/${r.subjectScores?.physics?.total || 0}</td>
                <td style="text-align:center;padding:8px">${r.subjectScores?.chemistry?.correct || 0}/${r.subjectScores?.chemistry?.total || 0}</td>
                <td style="text-align:center;padding:8px">${r.subjectScores?.reading?.correct || 0}/${r.subjectScores?.reading?.total || 0}</td>
                <td style="text-align:center;padding:8px">${Utils.formatTime(r.timeSpent)}</td>
              </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }
};

window.TolciProgressModule = TolciProgressModule;
