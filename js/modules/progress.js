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
    const totalQuestions = allLogs.reduce((sum, log) => 
      sum + (log.grammar||0) + (log.reading||0) + (log.listening||0) + 
      (log.conjugation||0) + (log.prepositions||0) + (log.dictation||0), 0);
    const totalTime = allLogs.reduce((sum, log) => sum + (log.totalTime||0), 0);
    const studyDays = allLogs.length;
    
    // 计算平均正确率
    let totalCorrect = 0;
    let totalAnswered = 0;
    allLogs.forEach(log => {
      totalCorrect += (log.correct||0);
      totalAnswered += (log.answered||0);
    });
    const avgAccuracy = totalAnswered > 0 ? Math.round(totalCorrect / totalAnswered * 100) : 0;

    // 更新统计数字
    document.getElementById("totalQuestions").textContent = totalQuestions;
    document.getElementById("totalTime").textContent = Utils.formatDuration(totalTime);
    document.getElementById("studyDays").textContent = studyDays;
    document.getElementById("avgAccuracy").textContent = avgAccuracy + "%";

    // 渲染默认图表（每日刷题）
    this.renderDailyChart(allLogs);

    // 绑定标签切换
    this.bindChartTabs(allLogs);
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
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 准备最近7天的数据
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      const dayTotal = dayLog ? 
        (dayLog.grammar||0) + (dayLog.reading||0) + (dayLog.listening||0) + 
        (dayLog.conjugation||0) + (dayLog.prepositions||0) + (dayLog.dictation||0) : 0;
      data.push(dayTotal);
    }

    new Chart(ctx, {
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
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      if (dayLog && dayLog.answered > 0) {
        data.push(Math.round((dayLog.correct / dayLog.answered) * 100));
      } else {
        data.push(0);
      }
    }

    new Chart(ctx, {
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
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    const labels = [];
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split("T")[0];
      labels.push(date.toLocaleDateString("zh-CN", {weekday:"short"}));
      
      const dayLog = allLogs.find(log => log.date === dateStr);
      if (dayLog && dayLog.answered > 0) {
        data.push(Math.round((dayLog.timeSpent || 0) / dayLog.answered));
      } else {
        data.push(0);
      }
    }

    new Chart(ctx, {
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
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 计算各模块的正确率
    const modules = {
      "语法": {correct: 0, total: 0},
      "阅读": {correct: 0, total: 0},
      "听力": {correct: 0, total: 0},
      "词汇": {correct: 0, total: 0},
      "口语": {correct: 0, total: 0}
    };

    allLogs.forEach(log => {
      if (log.grammar) {modules["语法"].total += log.grammar; modules["语法"].correct += (log.grammarCorrect||0);}
      if (log.reading) {modules["阅读"].total += log.reading; modules["阅读"].correct += (log.readingCorrect||0);}
      if (log.listening) {modules["听力"].total += log.listening; modules["听力"].correct += (log.listeningCorrect||0);}
    });

    const data = Object.values(modules).map(m => 
      m.total > 0 ? Math.round((m.correct / m.total) * 100) : 50
    );

    new Chart(ctx, {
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
    const ctx = document.getElementById("progressChart").getContext("2d");
    
    // 创建最近12周的数据
    const weeks = [];
    const data = [];
    for (let w = 11; w >= 0; w--) {
      const weekData = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date();
        date.setDate(date.getDate() - (w * 7 + (6 - d)));
        const dateStr = date.toISOString().split("T")[0];
        
        const dayLog = allLogs.find(log => log.date === dateStr);
        const total = dayLog ? 
          (dayLog.grammar||0) + (dayLog.reading||0) + (dayLog.listening||0) : 0;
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

    new Chart(ctx, {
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
