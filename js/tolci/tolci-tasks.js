/* ============================================
 * TOLC-I 每日任务模块
 * ============================================
 * 功能：
 *   1. 显示当日日期和任务列表（数学20/逻辑10/物理10/化学10/阅读2篇/词汇20）
 *   2. 每个任务有复选框和"开始学习"按钮
 *   3. 全屏学习模式：右上角计时器（番茄钟25+5/自定义/纯计时）
 *   4. 自动加载对应专项练习题
 *   5. 计时结束或任务完成弹出总结
 *   6. 暂停超过5分钟自动作废
 *   7. 预设模板可编辑
 *   8. 当天完成情况标记
 * ============================================ */

const TolciTasksModule = {
  // 深色主题下 #3E4A5C 这个深蓝灰会糊进背景里，标题和统计数字基本看不见。
  // 做成 getter 而不是写死常量：内联 style 和 Chart.js 的 color 都直接读它。
  get TOLCI_COLOR() {
    return (window.Theme && window.Theme.resolved() === "dark") ? "#8FA3BA" : "#3E4A5C";
  },

  // 默认任务模板
  _defaultTasks: [
    { id: "math",      name: "数学练习",     icon: "📈", subject: "math",      target: 20, type: "practice", route: "tolci-practice-math" },
    { id: "logic",     name: "逻辑练习",     icon: "🔍", subject: "logic",     target: 10, type: "practice", route: "tolci-practice-logic" },
    { id: "physics",   name: "物理练习",     icon: "⚙️", subject: "physics",   target: 10, type: "practice", route: "tolci-practice-physics" },
    { id: "chemistry", name: "化学练习",     icon: "🧪", subject: "chemistry", target: 10, type: "practice", route: "tolci-practice-chemistry" },
    { id: "reading",   name: "阅读理解",     icon: "📖", subject: "reading",   target: 2,  type: "reading",   route: "tolci-practice-reading", unit: "篇" },
    { id: "vocab",     name: "复习学术词汇", icon: "📚", subject: null,        target: 20, type: "vocab",     route: "tolci-vocab" }
  ],

  // 学习模式状态
  _studyState: {
    active: false,
    task: null,
    mode: "pomodoro",   // pomodoro / custom / free
    duration: 25 * 60,  // 秒
    remaining: 0,
    paused: false,
    pauseStartTime: 0,
    totalPauseTime: 0,
    startTime: 0,
    timer: null,
    completed: 0
  },

  /**
   * 渲染每日任务页面
   * @param {HTMLElement} container
   */
  async render(container) {
    const today = new Date();
    const todayStr = Utils.dateKey(today);
    const weekDays = ["周日","周一","周二","周三","周四","周五","周六"];
    const dayName = weekDays[today.getDay()];

    // 加载今日完成情况
    const todayProgress = await this._loadTodayProgress(todayStr);

    // 加载自定义模板
    const tasks = await this._loadTaskTemplate();

    container.innerHTML = `
      <div class="container-narrow">
        <!-- 日期标题 -->
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <div>
              <h2 style="margin:0 0 4px;font-size:var(--fs-xl);color:${this.TOLCI_COLOR}">📋 每日任务</h2>
              <p style="margin:0;font-size:14px;color:var(--text-muted)">${todayStr} · ${dayName}</p>
            </div>
            <button class="btn btn-ghost btn-sm" id="editTemplateBtn">✏️ 编辑模板</button>
          </div>
        </div>

        <!-- 今日进度概览 -->
        <div class="anim-fade-in-up delay-1" style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:24px">
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${todayProgress.completedCount}/${tasks.length}</div>
            <div style="font-size:12px;color:var(--text-muted)">已完成任务</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${todayProgress.totalDone}</div>
            <div style="font-size:12px;color:var(--text-muted)">今日刷题数</div>
          </div>
          <div class="card card-body" style="text-align:center;padding:16px">
            <div style="font-size:28px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${Utils.formatTime(todayProgress.totalTime)}</div>
            <div style="font-size:12px;color:var(--text-muted)">今日学习时长</div>
          </div>
        </div>

        <!-- 任务列表 -->
        <div class="anim-fade-in-up delay-2" id="taskList"></div>

        <!-- 编辑模板弹窗容器 -->
        <div id="templateEditor" style="display:none"></div>
      </div>
    `;

    // 渲染任务列表
    this._renderTaskList(container, tasks, todayProgress);

    // 编辑模板按钮
    container.querySelector("#editTemplateBtn").addEventListener("click", () => {
      this._showTemplateEditor(container, tasks);
    });
  },

  /**
   * 渲染任务列表
   */
  _renderTaskList(container, tasks, todayProgress) {
    const listEl = container.querySelector("#taskList");
    const completedTasks = todayProgress.completedTasks || {};

    listEl.innerHTML = tasks.map((task, i) => {
      const isCompleted = completedTasks[task.id];
      const currentDone = todayProgress.taskProgress?.[task.id] || 0;
      const pct = task.target > 0 ? Math.min(100, Math.round((currentDone / task.target) * 100)) : 0;

      return `
        <div class="card anim-hidden" style="margin-bottom:12px;animation-delay:${i * 50}ms;${isCompleted ? "opacity:0.6" : ""}">
          <div class="card-body" style="padding:16px 20px">
            <div style="display:flex;align-items:center;gap:14px">
              <!-- 复选框 -->
              <div style="width:24px;height:24px;border-radius:6px;border:2px solid ${isCompleted ? "var(--color-success)" : "var(--border-medium)"};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;background:${isCompleted ? "var(--color-success)" : "transparent"}" data-task-check="${task.id}">
                ${isCompleted ? '<span style="color:white;font-size:14px">✓</span>' : ""}
              </div>

              <!-- 任务信息 -->
              <div style="flex:1">
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                  <span style="font-size:18px">${task.icon}</span>
                  <span style="font-weight:600;font-size:15px;${isCompleted ? "text-decoration:line-through" : ""}">${task.name}</span>
                  ${isCompleted ? '<span class="badge badge-success" style="font-size:11px">已完成</span>' : ""}
                </div>
                <div style="font-size:13px;color:var(--text-muted)">
                  目标：${task.target} ${task.unit || "题"}${currentDone > 0 ? ` · 已完成 ${currentDone}` : ""}
                </div>
                ${currentDone > 0 && !isCompleted ? `
                  <div style="margin-top:6px;background:var(--bg-input);border-radius:6px;height:6px;overflow:hidden">
                    <div style="width:${pct}%;height:100%;background:${this.TOLCI_COLOR};transition:width 0.5s"></div>
                  </div>
                ` : ""}
              </div>

              <!-- 开始学习按钮 -->
              <button class="btn btn-primary btn-sm" data-task-start="${task.id}" ${isCompleted ? "disabled" : ""}>
                ${isCompleted ? "已完成" : "开始学习"}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // 触发动画
    listEl.querySelectorAll(".anim-hidden").forEach(el => {
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });

    // 绑定复选框
    listEl.querySelectorAll("[data-task-check]").forEach(el => {
      el.addEventListener("click", () => this._toggleTask(el.dataset.taskCheck));
    });

    // 绑定开始学习
    listEl.querySelectorAll("[data-task-start]").forEach(btn => {
      if (!btn.disabled) {
        btn.addEventListener("click", () => {
          const task = tasks.find(t => t.id === btn.dataset.taskStart);
          if (task) this._startStudyMode(container, task);
        });
      }
    });
  },

  /**
   * 切换任务完成状态
   */
  async _toggleTask(taskId) {
    const todayStr = Utils.dateKey();
    const key = `tolci_tasks_${todayStr}`;
    let dayData = await window.IDB.get("tolciTasks", key) || {
      id: key,
      date: todayStr,
      completedTasks: {},
      taskProgress: {}
    };

    if (dayData.completedTasks[taskId]) {
      delete dayData.completedTasks[taskId];
    } else {
      dayData.completedTasks[taskId] = true;
      Utils.toast("任务完成！", "success");
    }

    await window.IDB.set("tolciTasks", key, dayData);
    this.render(document.getElementById("mainContent"));
  },

  /**
   * 加载今日进度
   */
  async _loadTodayProgress(todayStr) {
    // 从 tolciProgress 获取今日做题数据
    let allProgress = [];
    try {
      allProgress = await window.IDB.getAll("tolciProgress");
    } catch (e) {}

    const todayRecords = allProgress.filter(r => r.dateStr === todayStr);
    const totalDone = todayRecords.length;
    const totalTime = todayRecords.reduce((sum, r) => sum + (r.timeSpent || 0), 0);

    // 按学科统计
    const taskProgress = {};
    todayRecords.forEach(r => {
      if (r.subject) {
        taskProgress[r.subject] = (taskProgress[r.subject] || 0) + 1;
      }
    });

    // 阅读理解按文章数算
    if (taskProgress.reading) {
      taskProgress.reading = Math.ceil(taskProgress.reading / 5); // 假设每篇5题
    }

    // 获取已完成任务
    const key = `tolci_tasks_${todayStr}`;
    const dayData = await window.IDB.get("tolciTasks", key) || { completedTasks: {} };

    return {
      totalDone,
      totalTime,
      taskProgress,
      completedTasks: dayData.completedTasks || {},
      completedCount: Object.keys(dayData.completedTasks || {}).length
    };
  },

  /**
   * 加载任务模板
   */
  async _loadTaskTemplate() {
    try {
      const saved = await window.IDB.get("tolciTasks", "template");
      if (saved && saved.tasks) return saved.tasks;
    } catch (e) {}
    return this._defaultTasks;
  },

  /**
   * 显示模板编辑器
   */
  _showTemplateEditor(container, tasks) {
    const editor = container.querySelector("#templateEditor");
    editor.style.display = "block";

    const modal = Utils.showModal("✏️ 编辑任务模板", `
      <div id="templateEditList">
        ${tasks.map((t, i) => `
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
            <span style="font-size:20px">${t.icon}</span>
            <input type="text" class="input-field" value="${Utils.escapeHtml(t.name)}" data-edit-name="${t.id}" style="flex:1;font-size:13px">
            <input type="number" class="input-field" value="${t.target}" data-edit-target="${t.id}" style="width:70px;font-size:13px" min="1" max="100">
            <span style="font-size:12px;color:var(--text-muted)">${t.unit || "题"}</span>
          </div>
        `).join("")}
      </div>
      <div style="margin-top:16px;text-align:center">
        <button class="btn btn-primary" id="saveTemplateBtn">保存模板</button>
        <button class="btn btn-ghost" id="resetTemplateBtn">恢复默认</button>
      </div>
    `);

    modal.querySelector("#saveTemplateBtn").addEventListener("click", async () => {
      const updated = tasks.map(t => {
        const nameInput = modal.querySelector(`[data-edit-name="${t.id}"]`);
        const targetInput = modal.querySelector(`[data-edit-target="${t.id}"]`);
        return { ...t, name: nameInput?.value || t.name, target: parseInt(targetInput?.value) || t.target };
      });
      await window.IDB.set("tolciTasks", "template", { id: "template", tasks: updated, updatedAt: Date.now() });
      Utils.closeModal(modal);
      Utils.toast("模板已保存", "success");
      this.render(document.getElementById("mainContent"));
    });

    modal.querySelector("#resetTemplateBtn").addEventListener("click", async () => {
      await window.IDB.delete("tolciTasks", "template");
      Utils.closeModal(modal);
      Utils.toast("已恢复默认模板", "success");
      this.render(document.getElementById("mainContent"));
    });
  },

  /**
   * 开始全屏学习模式
   */
  _startStudyMode(container, task) {
    const state = this._studyState;
    state.container = container;
    state.active = true;
    state.task = task;
    state.mode = "pomodoro";
    state.duration = 25 * 60;
    state.remaining = state.duration;
    state.paused = false;
    state.totalPauseTime = 0;
    state.startTime = Date.now();
    state.completed = 0;

    // 渲染全屏学习模式
    container.innerHTML = `
      <div id="studyMode" style="position:fixed;top:0;left:0;right:0;bottom:0;background:var(--bg-cream);z-index:9999;overflow-y:auto">
        <!-- 顶部栏 -->
        <div style="display:flex;justify-content:space-between;align-items:center;padding:16px 24px;background:${this.TOLCI_COLOR};color:#FFF8F0">
          <div>
            <span style="font-size:20px">${task.icon}</span>
            <span style="font-weight:600;margin-left:8px">${Utils.escapeHtml(task.name)}</span>
          </div>
          <div style="display:flex;align-items:center;gap:16px">
            <!-- 计时器 -->
            <div id="studyTimer" style="font-family:monospace;font-size:24px;font-weight:700">25:00</div>
            <!-- 模式切换 -->
            <select id="timerMode" class="input-field" style="width:auto;font-size:13px;padding:4px 8px;color:var(--text-primary)">
              <option value="pomodoro">番茄钟 25+5</option>
              <option value="custom">自定义</option>
              <option value="free">纯计时</option>
            </select>
            <!-- 暂停/退出 -->
            <button class="btn btn-sm" id="pauseBtn" style="background:rgba(255,255,255,0.2);color:#FFF8F0">⏸ 暂停</button>
            <button class="btn btn-sm" id="exitBtn" style="background:rgba(255,255,255,0.2);color:#FFF8F0">✕ 退出</button>
          </div>
        </div>

        <!-- 自定义时长输入（默认隐藏） -->
        <div id="customDurationRow" style="display:none;padding:12px 24px;background:var(--bg-warm);text-align:center">
          <label style="font-size:13px;margin-right:8px">时长（分钟）：</label>
          <input type="number" id="customMinutes" class="input-field" value="30" min="1" max="120" style="width:80px">
          <button class="btn btn-primary btn-sm" id="setCustomBtn">设定</button>
        </div>

        <!-- 内容区域 -->
        <div style="padding:24px;max-width:800px;margin:0 auto" id="studyContent">
          <div style="text-align:center;padding:48px 24px">
            <div style="font-size:64px;margin-bottom:16px">${task.icon}</div>
            <h2 style="margin-bottom:8px">${Utils.escapeHtml(task.name)}</h2>
            <p class="text-muted" style="margin-bottom:32px">目标：${task.target} ${task.unit || "题"} · 点击下方按钮开始</p>
            <button class="btn btn-primary btn-lg" id="loadContentBtn">开始答题</button>
          </div>
        </div>
      </div>
    `;

    // 启动计时器
    this._startStudyTimer();

    // 绑定事件
    const studyEl = container.querySelector("#studyMode");

    studyEl.querySelector("#timerMode").addEventListener("change", (e) => {
      const mode = e.target.value;
      state.mode = mode;
      if (mode === "pomodoro") {
        state.duration = 25 * 60;
        state.remaining = state.duration;
        studyEl.querySelector("#customDurationRow").style.display = "none";
      } else if (mode === "custom") {
        studyEl.querySelector("#customDurationRow").style.display = "block";
      } else if (mode === "free") {
        state.duration = 0;
        state.remaining = 0;
        studyEl.querySelector("#customDurationRow").style.display = "none";
        studyEl.querySelector("#studyTimer").textContent = "自由模式";
      }
      this._updateTimerDisplay();
    });

    studyEl.querySelector("#setCustomBtn").addEventListener("click", () => {
      const minutes = parseInt(studyEl.querySelector("#customMinutes").value) || 30;
      state.duration = minutes * 60;
      state.remaining = state.duration;
      this._updateTimerDisplay();
    });

    studyEl.querySelector("#pauseBtn").addEventListener("click", () => this._togglePause());
    studyEl.querySelector("#exitBtn").addEventListener("click", () => this._exitStudyMode());

    studyEl.querySelector("#loadContentBtn").addEventListener("click", () => {
      this._loadStudyContent(container, task);
    });
  },

  /**
   * 启动学习计时器
   */
  _startStudyTimer() {
    const state = this._studyState;
    if (state.timer) clearInterval(state.timer);

    state.timer = setInterval(() => {
      if (state.paused) {
        // 检查暂停超时（5分钟）
        const pauseDuration = Date.now() - state.pauseStartTime;
        if (pauseDuration > 5 * 60 * 1000) {
          this._autoCancel();
          return;
        }
        return;
      }

      // 纯计时模式没有剩余时间，但仍要刷新计时显示，否则时钟永远停在 00:00
      if (state.mode === "free") {
        this._updateTimerDisplay();
        return;
      }

      state.remaining--;
      this._updateTimerDisplay();

      if (state.remaining <= 0) {
        clearInterval(state.timer);
        this._studyComplete("timer_end");
      }
    }, 1000);
  },

  /**
   * 更新计时器显示
   */
  _updateTimerDisplay() {
    const el = document.getElementById("studyTimer");
    if (!el) return;

    const state = this._studyState;
    if (state.mode === "free") {
      const elapsed = Math.floor((Date.now() - state.startTime - state.totalPauseTime) / 1000);
      el.textContent = Utils.formatTime(elapsed);
      return;
    }

    const min = Math.floor(state.remaining / 60);
    const sec = state.remaining % 60;
    el.textContent = `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

    // 最后5分钟红色
    if (state.remaining < 300 && state.remaining > 0) {
      el.style.color = "#FFB347";
    }
    if (state.remaining < 60 && state.remaining > 0) {
      el.style.color = "#FF6B6B";
      el.style.animation = "pulse 1s infinite";
    }
  },

  /**
   * 暂停/继续
   */
  _togglePause() {
    const state = this._studyState;
    const btn = document.getElementById("pauseBtn");
    if (!state.paused) {
      state.paused = true;
      state.pauseStartTime = Date.now();
      if (btn) btn.textContent = "▶ 继续";
    } else {
      state.paused = false;
      state.totalPauseTime += Date.now() - state.pauseStartTime;
      if (btn) btn.textContent = "⏸ 暂停";
    }
  },

  /**
   * 加载学习内容
   */
  async _loadStudyContent(container, task) {
    const contentEl = container.querySelector("#studyContent");
    if (window.Adaptive) await window.Adaptive.init();

    if (task.type === "vocab") {
      // 词汇复习 - 跳转到词汇本
      App.navigate(task.route);
      return;
    }

    // 练习题 - 调用练习模块
    if (task.subject) {
      const dataMap = {
        math: () => window.TolciMathData,
        logic: () => window.TolciLogicData,
        physics: () => window.TolciPhysicsData,
        chemistry: () => window.TolciChemistryData,
        reading: () => window.TolciReadingData
      };
      const data = dataMap[task.subject]?.();
      if (!data) return;

      if (task.type === "reading") {
        // 阅读理解 - 随机选文章
        const passages = data.passages || [];
        const selected = Utils.shuffle(passages).slice(0, task.target);
        const allQuestions = selected.flatMap(p => (p.questions || []).map(q => ({ ...q, _passage: p, _subject: task.subject })));
        TolciPracticeModule._state.passage = null;
        // 错过的题优先（多篇文章混在一起时按全局权重排，不按文章归属）
        const ordered = window.Adaptive
          ? window.Adaptive.order("tolci:" + task.subject, allQuestions)
          : Utils.shuffle(allQuestions);
        TolciPracticeModule.startPractice(contentEl, task.subject, null, ordered);
      } else {
        // 其他学科 - 按做题状态加权抽题
        const pool = window.Adaptive
          ? window.Adaptive.order("tolci:" + task.subject, data.questions || [])
          : Utils.shuffle(data.questions || []);
        TolciPracticeModule.startPractice(contentEl, task.subject, null, pool.slice(0, task.target));
      }
    }
  },

  /**
   * 学习模式的结果页要写进全屏层里的 #studyContent，
   * 写 #mainContent 会被 z-index:9999 的全屏层盖住，用户什么也看不到
   */
  _studyLayerContent() {
    const layer = document.getElementById("studyMode");
    const inner = layer && layer.querySelector("#studyContent");
    return inner || this._studyState.container || document.getElementById("mainContent");
  },

  /**
   * 学习完成
   */
  _studyComplete(reason) {
    const state = this._studyState;
    if (state.timer) clearInterval(state.timer);

    const elapsed = Math.floor((Date.now() - state.startTime - state.totalPauseTime) / 1000);

    const container = this._studyLayerContent();
    container.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:48px 24px">
          <div style="font-size:64px;margin-bottom:16px">${reason === "timer_end" ? "⏰" : "✅"}</div>
          <h2 style="margin-bottom:8px">${reason === "timer_end" ? "时间到！" : "学习完成！"}</h2>
          <p class="text-muted" style="margin-bottom:24px">${state.task.name} · ${reason === "timer_end" ? "计时结束" : "手动退出"}</p>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-bottom:32px">
            <div>
              <div style="font-size:36px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${Utils.formatTime(elapsed)}</div>
              <div style="font-size:13px;color:var(--text-muted)">学习时长</div>
            </div>
            <div>
              <div style="font-size:36px;font-weight:700;color:${this.TOLCI_COLOR};font-family:var(--font-serif)">${state.completed}</div>
              <div style="font-size:13px;color:var(--text-muted)">完成题数</div>
            </div>
          </div>
          <button class="btn btn-primary" onclick="TolciTasksModule._exitStudyMode()">返回任务列表</button>
        </div>
      </div>
    `;

    state.active = false;
  },

  /**
   * 退出学习模式
   */
  _exitStudyMode() {
    const state = this._studyState;
    if (state.timer) clearInterval(state.timer);

    // 只补记"完成"，不要无条件翻转：_toggleTask 是勾选开关，
    // 已经完成过的任务再进来退出一次会变回未完成
    if (state.task) {
      this._markTaskDone(state.task.id);
    }

    const target = this._studyState.container || document.getElementById("mainContent");
    state.active = false;
    this._studyState.task = null;
    this._studyState.container = null;
    this.render(target);
  },

  /**
   * 只置为已完成（幂等）
   */
  async _markTaskDone(taskId) {
    const todayStr = Utils.dateKey();
    const key = `tolci_tasks_${todayStr}`;
    const dayData = await window.IDB.get("tolciTasks", key) || {
      id: key, date: todayStr, completedTasks: {}, taskProgress: {}
    };
    if (dayData.completedTasks[taskId]) return;
    dayData.completedTasks[taskId] = true;
    await window.IDB.set("tolciTasks", key, dayData);
  },

  /**
   * 学习模式里每答一题调一次（由练习模块回调）
   */
  noteAnswered() {
    if (this._studyState && this._studyState.active) {
      this._studyState.completed = (this._studyState.completed || 0) + 1;
    }
  },

  /**
   * 暂停超时自动作废
   */
  _autoCancel() {
    const state = this._studyState;
    if (state.timer) clearInterval(state.timer);
    state.active = false;

    Utils.toast("暂停超过5分钟，学习已自动作废", "warning", 5000);

    const container = this._studyLayerContent();
    container.innerHTML = `
      <div class="container-narrow">
        <div class="card anim-pop-in" style="text-align:center;padding:48px 24px">
          <div style="font-size:48px;margin-bottom:16px">⏸️</div>
          <h2 style="margin-bottom:8px">学习已暂停超时</h2>
          <p class="text-muted" style="margin-bottom:24px">暂停超过5分钟，本次学习已自动作废</p>
          <button class="btn btn-primary" onclick="TolciTasksModule._exitStudyMode()">返回任务列表</button>
        </div>
      </div>
    `;
  }
};

window.TolciTasksModule = TolciTasksModule;
