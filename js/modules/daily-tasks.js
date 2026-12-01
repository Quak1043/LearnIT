/* ============================================
 * 每日任务模块
 * ============================================ */

const DailyTasksModule = {
  tasks: [
    {id: "grammar", title: "语法练习", target: 20, icon: "📖", module: "grammar"},
    {id: "reading", title: "阅读理解", target: 2, icon: "📰", module: "reading"},
    {id: "listening", title: "听力练习", target: 1, icon: "🎧", module: "listening"},
    {id: "flashcards", title: "闪卡复习", target: 30, icon: "🃏", module: "flashcards"},
    {id: "writing", title: "写作练习", target: 1, icon: "✍️", module: "writing"},
    {id: "speaking", title: "口语练习", target: 1, icon: "🗣️", module: "speaking"}
  ],

  async render(container) {
    const today = Utils.dateKey();
    const tasksData = await this.getTasksData(today);

    container.innerHTML = `
      <div class="container">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">每日任务</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">${new Date().toLocaleDateString("zh-CN", {year:"numeric", month:"long", day:"numeric"})} · 养成学习习惯</p>

        <div class="card anim-fade-in-up delay-2" style="margin-bottom:20px">
          <div class="card-body">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px">
              <span style="font-weight:600">今日进度</span>
              <span style="color:var(--color-primary);font-weight:700" id="progressPercent">${tasksData.progress}%</span>
            </div>
            <div style="background:var(--bg-secondary);height:12px;border-radius:6px;overflow:hidden">
              <div id="progressBar" style="width:${tasksData.progress}%;background:var(--gradient-warm);height:100%;transition:width 0.3s ease"></div>
            </div>
          </div>
        </div>

        <div id="taskList"></div>

        <div class="card anim-fade-in-up delay-4" style="margin-top:24px">
          <div class="card-body">
            <h4 style="margin-bottom:12px">任务设置</h4>
            <p class="text-muted" style="font-size:14px;margin-bottom:16px">自定义每日学习目标</p>
            <div id="taskSettings"></div>
          </div>
        </div>
      </div>
    `;

    this.renderTasks(tasksData);
    this.renderSettings();
  },

  // 设置里的"每日学习目标"(10/20/30/50) 原来没人读，这里把它当总题量目标，
  // 按各项默认权重摊到每个任务上（语法占大头，阅读/听力按篇算）。
  getTasks() {
    const target = parseInt(window.Utils.setting("dailyTarget", 0), 10);
    let tasks = this.tasks;

    if (target && target !== 20) {
      const grammarRatio = 0.6;
      const grammarTarget = Math.max(5, Math.round(target * grammarRatio));
      const rest = Math.max(1, Math.round((target - grammarTarget) / 4));
      tasks = this.tasks.map(t => {
        if (t.id === "grammar") return { ...t, target: grammarTarget };
        if (t.id === "reading" || t.id === "listening") return { ...t, target: Math.max(1, Math.round(rest / 3)) };
        if (t.id === "flashcards") return { ...t, target: rest * 3 };
        return { ...t, target: 1 };
      });
    }

    // 任务设置里的逐项目标（updateTarget 写的 dailyTaskTargets）之前没有任何消费者，
    // 改了数字刷新就变回去。这里把它当最终覆盖值。
    const custom = window.Utils.lsGet("dailyTaskTargets") || {};
    return tasks.map(t => {
      const v = parseInt(custom[t.id], 10);
      return v > 0 ? { ...t, target: v } : t;
    });
  },

  async getTasksData(today) {
    const tasks = this.getTasks();
    // 从本地存储读取任务数据
    const savedTasks = window.Utils.lsGet("dailyTasks_" + today) || {};
    const logs = await window.IDB.getAll(window.IDB.STORES.studyLog);
    const todayLog = logs.find(l => l.date === today) || {};

    const completed = tasks.filter(t => {
      const saved = savedTasks[t.id];
      if (saved?.completed) return true;
      
      // 自动检测完成状态
      let current = 0;
      switch(t.id) {
        case "grammar": current = todayLog.grammar || 0; break;
        case "reading": current = todayLog.reading || 0; break;
        case "listening": current = todayLog.listening || 0; break;
        case "flashcards": current = todayLog.flashcards || 0; break;
        case "writing": current = todayLog.writing || 0; break;
        case "speaking": current = todayLog.speaking || 0; break;
      }
      return current >= t.target;
    }).length;

    const progress = Math.round((completed / tasks.length) * 100);

    return {tasks, savedTasks, todayLog, completed, progress};
  },

  renderTasks(data) {
    const list = document.getElementById("taskList");
    list.innerHTML = data.tasks.map((task, i) => {
      const saved = data.savedTasks[task.id] || {};
      const completed = saved.completed;
      
      let current = 0;
      switch(task.id) {
        case "grammar": current = data.todayLog.grammar || 0; break;
        case "reading": current = data.todayLog.reading || 0; break;
        case "listening": current = data.todayLog.listening || 0; break;
        case "flashcards": current = data.todayLog.flashcards || 0; break;
        case "writing": current = data.todayLog.writing || 0; break;
        case "speaking": current = data.todayLog.speaking || 0; break;
      }

      const progress = Math.min((current / task.target) * 100, 100);

      return `
        <div class="card anim-fade-in-up" style="margin-bottom:12px;animation-delay:${(i+2)*60}ms;${completed ? 'opacity:0.7' : ''}">
          <div class="card-body" style="display:flex;align-items:center;gap:12px;padding:16px">
            <div style="width:40px;height:40px;border-radius:10px;background:${completed ? 'var(--color-success)' : 'var(--bg-secondary)'};display:flex;align-items:center;justify-content:center;font-size:20px" onclick="DailyTasksModule.toggleTask('${task.id}')">
              ${completed ? '✓' : task.icon}
            </div>
            <div style="flex:1">
              <div style="font-weight:600;${completed ? 'text-decoration:line-through;color:var(--text-muted)' : ''}">${task.title}</div>
              <div style="font-size:13px;color:var(--text-muted)">${current} / ${task.target}</div>
              <div style="background:var(--bg-secondary);height:4px;border-radius:2px;margin-top:8px;overflow:hidden">
                <div style="width:${progress}%;background:var(--color-primary);height:100%;transition:width 0.3s ease"></div>
              </div>
            </div>
            <button class="btn btn-sm ${completed ? 'btn-secondary' : 'btn-primary'}" onclick="DailyTasksModule.startTask('${task.module}')">
              ${completed ? '复习' : '开始'}
            </button>
          </div>
        </div>
      `;
    }).join("");
  },

  renderSettings() {
    const settings = document.getElementById("taskSettings");
    const customTargets = window.Utils.lsGet("dailyTaskTargets") || {};

    settings.innerHTML = this.getTasks().map(task => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
        <span>${task.icon} ${task.title}</span>
        <div style="display:flex;align-items:center;gap:8px">
          <input type="number" value="${customTargets[task.id] || task.target}" 
            style="width:60px;padding:4px 8px;border:1px solid var(--border-color);border-radius:4px;text-align:center"
            onchange="DailyTasksModule.updateTarget('${task.id}', this.value)">
          <span class="text-muted">题/篇</span>
        </div>
      </div>
    `).join("");
  },

  async toggleTask(taskId) {
    // 本地日期，用 toISOString 会在 UTC 与本地不同日时记到昨天
    const today = new Date().toLocaleDateString("sv-SE");
    const key = "dailyTasks_" + today;
    const saved = window.Utils.lsGet(key) || {};

    // 新用户这里 saved[taskId] 是 undefined，直接读 .completed 会抛 TypeError
    const cur = saved[taskId] || {};
    saved[taskId] = { ...cur, completed: !cur.completed };
    window.Utils.lsSet(key, saved);

    // 刷新页面
    App.renderPage("dailytasks");
  },

  updateTarget(taskId, value) {
    const customTargets = window.Utils.lsGet("dailyTaskTargets") || {};
    customTargets[taskId] = parseInt(value);
    window.Utils.lsSet("dailyTaskTargets", customTargets);
    
    this.renderSettings();
  },

  startTask(module) {
    App.navigate(module);
  }
};

window.DailyTasksModule = DailyTasksModule;
