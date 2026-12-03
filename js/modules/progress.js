/* ============================================
 * 学习进度追踪模块
 * ============================================ */

const ProgressModule = {
  async render(container) {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">学习进度</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">查看你的学习数据统计</p>
        
        <div class="card anim-fade-in-up delay-2" style="margin-bottom:20px">
          <div class="card-body">
            <div style="display:flex;gap:16px;overflow-x:auto;padding-bottom:8px" id="chartTabs">
              <button class="btn btn-sm btn-primary" data-chart="daily">每日刷题</button>
              <button class="btn btn-sm btn-secondary" data-chart="accuracy">正确率</button>
              <button class="btn btn-sm btn-secondary" data-chart="speed">做题速度</button>
              <button class="btn btn-sm btn-secondary" data-chart="radar">能力雷达</button>
              <button class="btn btn-sm btn-secondary" data-chart="heatmap">学习热力图</button>
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:20px">
          <div class="card-body">
            <canvas id="progressChart" height="300"></canvas>
          </div>
        </div>

        <div class="grid-2 anim-fade-in-up delay-4" style="margin-bottom:20px">
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="totalQuestions">0</div>
              <div style="font-size:13px;color:var(--text-muted)">总答题数</div>
            </div>
          </div>
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="totalTime">0h</div>
              <div style="font-size:13px;color:var(--text-muted)">学习时长</div>
            </div>
          </div>
        </div>

        <div class="grid-2 anim-fade-in-up delay-5">
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="studyDays">0</div>
              <div style="font-size:13px;color:var(--text-muted)">学习天数</div>
            </div>
          </div>
          <div class="card">
            <div class="card-body" style="text-align:center">
              <div style="font-size:32px;font-weight:700;color:var(--color-primary);font-family:var(--font-serif)" id="avgAccuracy">0%</div>
              <div style="font-size:13px;color:var(--text-muted)">平均正确率</div>
            </div>
          </div>
        </div>
      </div>
    `;

    // 加载数据并渲染图表
    await this.loadData();
  },

  async loadData() {
    // 从 IndexedDB 读取数据
    const allLogs = await window.IDB.getAll(window.IDB.STORES.studyLog);
    const allMistakes = await window.IDB.getAll(window.IDB.STORES.mistakes);
    const allFlashcards = await window.IDB.getAll(window.IDB.STORES.flashcards);

    // 计算统计数据
    // 口径要和 helpers.js:scoredModules 对齐，否则做完模考总答题数不动
    const totalQuestions = allLogs.reduce((sum, log) => 
      sum + this._b2Count(log), 0);
    const totalTime = allLogs.reduce((sum, log) => sum + (log.totalTime||0), 0);
    // 之前用 allLogs.length 当"学习天数"，其实是总天数，重复学习不改变数字
    const studyDays = new Set(allLogs.map(log => log.date)).size;
    
    // 计算平均正确率
    let totalCorrect = 0;
    let totalAnswered = 0;
    allLogs.forEach(log => {
      totalCorrect += (log.correct||0);
      totalAnswered += (log.answered||0);
    });
    const avgAccuracy = totalAnswered > 0 ? Math.round(totalCorrect / totalAnswered * 100) : 0;

    // 更新统计数字：从 0 滚到终值（countUp 会先把终值写好，动画失败也不会显示 0）
    Utils.countUp(document.getElementById("totalQuestions"), totalQuestions);
    Utils.countUp(document.getElementById("totalTime"), totalTime, (v) => Utils.formatDuration(Math.round(v)));
    Utils.countUp(document.getElementById("studyDays"), studyDays);
    Utils.countUp(document.getElementById("avgAccuracy"), avgAccuracy, (v) => Math.round(v) + "%");

    // 渲染默认图表（每日刷题）
    this.renderDailyChart(allLogs);

    // 绑定标签切换
    this.bindChartTabs(allLogs);
  },

  // 全部判分模块的题量之和（雷达图/热力图/总数统一用它，避免各处口径不一致）
  // 含 tolci：TOLC-I 练习和模考现在都记在 log.tolci 上，不算进来进度页会比"我的"页少一截
  _b2Count(log) {
    return (log.grammar||0) + (log.reading||0) + (log.listening||0) +
      (log.conjugation||0) + (log.prepositions||0) + (log.dictation||0) +
      (log.mockExam||0) + (log.tolci||0);
  },

  // 有真实数据来源的模块（词汇/口语在数据层没有判分记录，画出来恒为 50 是误导）
  _radarAxes: [
    { name: "语法", count: "grammar", correct: "grammarCorrect" },
    { name: "阅读", count: "reading", correct: "readingCorrect" },
    { name: "听力", count: "listening", correct: "listeningCorrect" },
    { name: "听写", count: "dictation", correct: "dictationCorrect" },
    { name: "介词", count: "prepositions", correct: "prepositionsCorrect" },
    { name: "模考", count: "mockExam", correct: "mockExamCorrect" }
  ],

  // Chart.js 不允许同一个 canvas 上挂两个实例，切换图表前必须销毁旧的
  _destroyChart() {
    if (this._chart) {
      this._chart.destroy();
      this._chart = null;
    }
  },

  bindChartTabs(allLogs) {
    const tabs = document.querySelectorAll("#chartTabs button");
    tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.replace("btn-primary", "btn-secondary"));
        tab.classList.replace("btn-secondary", "btn-primary");
        
        const chartType = tab.dataset.chart;
        switch(chartType) {
          case "daily": this.renderDailyChart(allLogs); break;
          case "accuracy": this.renderAccuracyChart(allLogs); break;
          case "speed": this.renderSpeedChart(allLogs); break;
          case "radar": this.renderRadarChart(allLogs); break;
          case "heatmap": this.renderHeatmapChart(allLogs); break;
        }
      });
    });
  },

  renderDailyChart(allLogs) {
    this._destroyChart();
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 准备最近7天的数据
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = Utils.dateKey(date);
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      const dayTotal = dayLog ? 
        (dayLog.grammar||0) + (dayLog.reading||0) + (dayLog.listening||0) + 
        (dayLog.conjugation||0) + (dayLog.prepositions||0) + (dayLog.dictation||0) : 0;
      data.push(dayTotal);
    }

    this._chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          label: "刷题数",
          data: data,
          backgroundColor: "#A0522D",
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {display: false},
          title: {display: true, text: "每日刷题量（近7天）"}
        },
        scales: {
          y: {beginAtZero: true}
        }
      }
    });
  },

  renderAccuracyChart(allLogs) {
    this._destroyChart();
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = Utils.dateKey(date);
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      if (dayLog && dayLog.answered > 0) {
        data.push(Math.round((dayLog.correct / dayLog.answered) * 100));
      } else {
        data.push(0);
      }
    }

    this._chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "正确率%",
          data: data,
          borderColor: "#A0522D",
          backgroundColor: "rgba(160, 82, 45, 0.1)",
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {display: false},
          title: {display: true, text: "正确率变化（近7天）"}
        },
        scales: {
          y: {beginAtZero: true, max: 100}
        }
      }
    });
  },

  renderSpeedChart(allLogs) {
    this._destroyChart();
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = Utils.dateKey(date);
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      if (dayLog && dayLog.answered > 0) {
        data.push(Math.round((dayLog.timeSpent || 0) / dayLog.answered));
      } else {
        data.push(0);
      }
    }

    this._chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: "秒/题",
          data: data,
          borderColor: "#8B4513",
          backgroundColor: "rgba(139, 69, 19, 0.1)",
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {display: false},
          title: {display: true, text: "平均每题耗时（秒）- 越低越好"}
        },
        scales: {
          y: {beginAtZero: true}
        }
      }
    });
  },

  renderRadarChart(allLogs) {
    this._destroyChart();
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 只画有真实数据来源的模块；缺数据画 0 并标出来，不要用 50 假装"中等水平"
    const modules = {};
    this._radarAxes.forEach(a => { modules[a.name] = { correct: 0, total: 0 }; });

    allLogs.forEach(log => {
      this._radarAxes.forEach(a => {
        if (log[a.count]) {
          modules[a.name].total += log[a.count];
          modules[a.name].correct += (log[a.correct] || 0);
        }
      });
    });

    const data = Object.values(modules).map(m => 
      m.total > 0 ? Math.round((m.correct / m.total) * 100) : 0
    );

    this._chart = new Chart(ctx, {
      type: "radar",
      data: {
        labels: Object.keys(modules),
        datasets: [{
          label: "能力评估",
          data: data,
          backgroundColor: "rgba(160, 82, 45, 0.2)",
          borderColor: "#A0522D",
          pointBackgroundColor: "#A0522D"
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {display: false},
          title: {display: true, text: "各模块能力雷达图"}
        },
        scales: {
          r: {beginAtZero: true, max: 100}
        }
      }
    });
  },

  renderHeatmapChart(allLogs) {
    this._destroyChart();
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 创建最近12周的数据
    const weeks = [];
    const data = [];
    for (let w = 11; w >= 0; w--) {
      const weekData = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date();
        date.setDate(date.getDate() - (w * 7 + (6 - d)));
        const dateStr = Utils.dateKey(date);
        
        const dayLog = allLogs.find(log => log.date === dateStr);
        const total = dayLog ? this._b2Count(dayLog) : 0;
        weekData.push(total);
      }
      weeks.push(weekData);
    }

    // 简化为柱状图展示
    const labels = [];
    const values = [];
    for (let i = 0; i < 12; i++) {
      labels.push(`W${12-i}`);
      values.push(weeks[i].reduce((a,b) => a+b, 0));
    }

    this._chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{
          label: "学习强度",
          data: values,
          backgroundColor: values.map(v => 
            v === 0 ? "#f0f0f0" : 
            v < 10 ? "#ffccc7" : 
            v < 30 ? "#ffa39e" : 
            v < 50 ? "#ff7875" : "#ff4d4f"
          ),
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {display: false},
          title: {display: true, text: "周学习强度热力图（颜色越深=学习越多）"}
        },
        scales: {
          y: {beginAtZero: true}
        }
      }
    });
  }
};

window.ProgressModule = ProgressModule;
