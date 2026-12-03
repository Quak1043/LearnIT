/* ============================================
 * 设置模块
 * ============================================ */

const SettingsModule = {
  async render(container) {
    container.innerHTML = `
      <div class="container container-narrow">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">设置</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">自定义你的学习体验</p>

        <div class="card anim-fade-in-up delay-2" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">🔑 API 配置</h4>
            <div style="margin-bottom:16px">
              <label style="display:block;margin-bottom:8px;font-weight:500">DeepSeek API Key</label>
              <input type="password" id="deepseekApiKey" placeholder="sk-..." 
                style="width:100%;padding:10px;border:1px solid var(--border-color);border-radius:8px">
              <p style="font-size:12px;color:var(--text-muted);margin-top:4px">用于 AI 写作批改和口语对话。部署后由服务器统一提供 Key（前端不保存）；本地直接打开文件时请填写你自己的 Key，直接连 DeepSeek。</p>
              <label style="display:block;margin:16px 0 8px;font-weight:500">API 中转口令（可选）</label>
              <input type="password" id="apiProxyToken" placeholder="与服务端 API_PROXY_TOKEN 相同"
                style="width:100%;padding:10px;border:1px solid var(--border-color);border-radius:8px">
              <p style="font-size:12px;color:var(--text-muted);margin-top:4px">服务端设置了 <code>API_PROXY_TOKEN</code> 时必填，否则 /api/ai 会返回 401。</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="SettingsModule.saveApiKey()">保存</button>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">☁️ 云端同步</h4>
            <div id="syncStatus" style="font-size:13px;line-height:1.9"></div>
            <p style="font-size:12px;color:var(--text-muted);margin:8px 0 10px">
              未配置 Firebase 或规则不允许时，所有数据只写在本机 IndexedDB，换设备不带走。
            </p>
            <button class="btn btn-secondary btn-sm" onclick="SettingsModule.testSync()">测试云端写入</button>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">🔔 通知设置</h4>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
              <div>
                <div style="font-weight:500">每日学习提醒</div>
                <div style="font-size:13px;color:var(--text-muted)">提醒你完成每日任务</div>
              </div>
              <label class="toggle">
                <input type="checkbox" id="dailyReminder" onchange="SettingsModule.toggleSetting('dailyReminder')">
                <span class="toggle-slider"></span>
              </label>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
              <div>
                <div style="font-weight:500">闪卡复习提醒</div>
                <div style="font-size:13px;color:var(--text-muted)">提醒你复习到期的闪卡</div>
              </div>
              <label class="toggle">
                <input type="checkbox" id="flashcardReminder" onchange="SettingsModule.toggleSetting('flashcardReminder')">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-4" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">⚙️ 学习设置</h4>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
              <div>
                <div style="font-weight:500">每日学习目标</div>
                <div style="font-size:13px;color:var(--text-muted)">每日刷题数量</div>
              </div>
              <select id="dailyTarget" style="padding:8px;border-radius:6px;border:1px solid var(--border-color)" onchange="SettingsModule.saveSetting('dailyTarget', this.value)">
                <option value="10">10 题</option>
                <option value="20">20 题</option>
                <option value="30">30 题</option>
                <option value="50">50 题</option>
              </select>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
              <div>
                <div style="font-weight:500">字体大小</div>
                <div style="font-size:13px;color:var(--text-muted)">题目和阅读内容的字体</div>
              </div>
              <select id="fontSize" style="padding:8px;border-radius:6px;border:1px solid var(--border-color)" onchange="SettingsModule.saveSetting('fontSize', this.value)">
                <option value="14">小</option>
                <option value="16" selected>中</option>
                <option value="18">大</option>
              </select>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
              <div>
                <div style="font-weight:500">TTS 语音速度</div>
                <div style="font-size:13px;color:var(--text-muted)">听力材料播放速度</div>
              </div>
              <select id="ttsSpeed" style="padding:8px;border-radius:6px;border:1px solid var(--border-color)" onchange="SettingsModule.saveSetting('ttsSpeed', this.value)">
                <option value="0.6">慢</option>
                <option value="0.8" selected>正常</option>
                <option value="1">快</option>
              </select>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
              <div>
                <div style="font-weight:500">考试日期</div>
                <div style="font-size:13px;color:var(--text-muted)">首页显示倒计时</div>
              </div>
              <input type="date" id="examDate" style="padding:8px;border-radius:6px;border:1px solid var(--border-color);background:var(--bg-input);color:var(--text-primary)" onchange="SettingsModule.saveSetting('examDate', this.value)">
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-5" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">📱 辅助功能</h4>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
              <div>
                <div style="font-weight:500">主题</div>
                <div style="font-size:13px;color:var(--text-muted)">浅色 / 深色 / 跟随系统</div>
              </div>
              <select id="themeMode" style="padding:8px;border-radius:6px;border:1px solid var(--border-color)" onchange="SettingsModule.saveTheme(this.value)">
                <option value="light">浅色</option>
                <option value="dark">深色</option>
                <option value="auto">跟随系统</option>
              </select>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border-color)">
              <div>
                <div style="font-weight:500">悬浮翻译</div>
                <div style="font-size:13px;color:var(--text-muted)">鼠标悬停显示意大利语翻译</div>
              </div>
              <label class="toggle">
                <input type="checkbox" id="hoverTranslate" onchange="SettingsModule.toggleSetting('hoverTranslate')">
                <span class="toggle-slider"></span>
              </label>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
              <div>
                <div style="font-weight:500">音效反馈</div>
                <div style="font-size:13px;color:var(--text-muted)">答题正确/错误时的音效</div>
              </div>
              <label class="toggle">
                <input type="checkbox" id="soundEffects" onchange="SettingsModule.toggleSetting('soundEffects')">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-6" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">💾 数据管理</h4>
            <div style="display:flex;gap:12px;flex-wrap:wrap">
              <button class="btn btn-secondary" onclick="SettingsModule.exportData()">导出数据</button>
              <button class="btn btn-secondary" onclick="SettingsModule.importData()">导入数据</button>
              <button class="btn btn-secondary" onclick="SettingsModule.clearCache()">清除离线缓存</button>
              <button class="btn btn-secondary" style="color:var(--color-error);border-color:var(--color-error)" onclick="SettingsModule.clearData()">清除所有数据</button>
            </div>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-7">
          <div class="card-body" style="text-align:center">
            <p style="font-size:13px;color:var(--text-muted)">LearnIT v1.0</p>
            <p style="font-size:12px;color:var(--text-muted)">意大利语 B2 + TOLC-I 备考平台</p>
          </div>
        </div>
      </div>
    `;

    this.loadSettings();
  },

  loadSettings() {
    // 加载 API Key
    const apiKey = window.Utils.lsGet("deepseek_api_key") || "";
    if (apiKey) {
      document.getElementById("deepseekApiKey").value = apiKey;
    }
    const proxyToken = window.Utils.lsGet("api_proxy_token") || "";
    if (proxyToken) {
      document.getElementById("apiProxyToken").value = proxyToken;
    }

    this.renderSyncStatus();

    // 加载设置
    const settings = window.Utils.lsGet("app_settings") || {};
    
    if (settings.dailyReminder) document.getElementById("dailyReminder").checked = true;
    if (settings.flashcardReminder) document.getElementById("flashcardReminder").checked = true;
    if (settings.hoverTranslate) document.getElementById("hoverTranslate").checked = true;
    if (settings.soundEffects) document.getElementById("soundEffects").checked = true;
    
    if (settings.dailyTarget) document.getElementById("dailyTarget").value = settings.dailyTarget;
    if (settings.fontSize) {
      document.getElementById("fontSize").value = settings.fontSize;
      this.saveSetting("fontSize", settings.fontSize); // 恢复到全局样式
    }
    if (settings.ttsSpeed) document.getElementById("ttsSpeed").value = settings.ttsSpeed;

    const themeSelect = document.getElementById("themeMode");
    if (themeSelect && window.Theme) themeSelect.value = window.Theme.mode();

    const examDateInput = document.getElementById("examDate");
    if (examDateInput && settings.examDate) examDateInput.value = settings.examDate;
  },

  saveApiKey() {
    const apiKey = document.getElementById("deepseekApiKey").value.trim();
    const proxyToken = document.getElementById("apiProxyToken").value.trim();
    // 置空要能清掉旧值，否则填错了没法改回来
    if (apiKey) window.Utils.lsSet("deepseek_api_key", apiKey);
    else window.localStorage.removeItem("deepseek_api_key");
    if (proxyToken) window.Utils.lsSet("api_proxy_token", proxyToken);
    else window.localStorage.removeItem("api_proxy_token");
    alert("已保存！");
  },

  renderSyncStatus() {
    const el = document.getElementById("syncStatus");
    if (!el) return;
    const configured = window.FirebaseConfig && window.FirebaseConfig.isConfigured();
    const uid = window.Storage && window.Storage._uid;
    const denied = window.Storage && window.Storage._syncDenied;

    const dot = (ok) => ok
      ? '<span style="color:var(--color-success,#2E7D32)">●</span>'
      : '<span style="color:var(--text-muted)">●</span>';

    let rows = "";
    rows += `<div>${dot(configured)} Firebase 配置：${configured ? "已配置" : "未配置（本地模式）"}</div>`;
    rows += `<div>${dot(!!uid)} 登录状态：${uid ? "已登录" : "未登录"}</div>`;
    rows += `<div>${dot(configured && !!uid && !denied)} 读写权限：${
      !configured ? "不适用" : denied ? '<span style="color:var(--color-error)">被 Firestore 规则拒绝</span>' : "正常"
    }</div>`;

    if (denied) {
      rows += `<div style="margin-top:8px;font-size:12px;color:var(--color-error);line-height:1.7">
        规则拒绝了读写，数据目前只存在本机。<br>
        修复：在项目里执行 <code>firebase deploy --only firestore:rules</code>（规则文件是仓库根的
        <code>firestore.rules</code>）。
      </div>`;
    }
    el.innerHTML = rows;
  },

  async testSync() {
    const uid = window.Storage && window.Storage._uid;
    if (!window.FirebaseConfig || !window.FirebaseConfig.isConfigured()) {
      window.Utils.toast("Firebase 未配置，当前是纯本地模式", "warning");
      return;
    }
    if (!uid) {
      window.Utils.toast("还没登录，无法测试云端写入", "warning");
      return;
    }
    window.Utils.toast("正在测试云端写入...", "info");
    const key = "_conn_test";
    const payload = { id: key, ts: Date.now() };
    try {
      await window.Storage.set("settings", key, payload);
      if (window.Storage._syncDenied) {
        window.Utils.toast("云端写入被 Firestore 规则拒绝，请部署 firestore.rules", "error", 6000);
      } else {
        window.Utils.toast("云端写入成功，同步链路正常", "success");
      }
    } catch (e) {
      window.Utils.toast("测试失败：" + (e && e.message ? e.message : e), "error", 6000);
    }
    this.renderSyncStatus();
  },

  toggleSetting(key) {
    const settings = window.Utils.lsGet("app_settings") || {};
    const on = document.getElementById(key).checked;
    settings[key] = on;
    window.Utils.lsSet("app_settings", settings);

    // 悬浮翻译真正的实现在 TolciContextMenu 里，之前这个开关只是存了个值没人读
    if (key === "hoverTranslate" && window.TolciContextMenu) {
      window.TolciContextMenu.toggleTooltip(on);
    }
    // 每日提醒/闪卡提醒要用户授权通知权限，开关打开时顺手申请
    if ((key === "dailyReminder" || key === "flashcardReminder") && on
        && "Notification" in window && Notification.permission === "default") {
      Notification.requestPermission().then(p => {
        if (p !== "granted") {
          settings[key] = false;
          window.Utils.lsSet("app_settings", settings);
          document.getElementById(key).checked = false;
          window.Utils.toast("浏览器未授权通知，提醒无法开启", "warning");
        }
      });
    }
  },

  saveSetting(key, value) {
    const settings = window.Utils.lsGet("app_settings") || {};
    settings[key] = value;
    window.Utils.lsSet("app_settings", settings);
    
    if (key === "fontSize") {
      // 项目里的字号变量是 --fs-* 一套；--fs-body 根本不存在，改了也没效果
      const px = parseInt(value, 10) || 16;
      document.documentElement.style.setProperty("--fs-base", px + "px");
      document.documentElement.style.setProperty("--fs-md", (px + 2) + "px");
      document.documentElement.style.setProperty("--fs-lg", (px + 6) + "px");
    }
  },

  saveTheme(mode) {
    if (!window.Theme) return;
    window.Theme.set(mode);
    window.Utils.toast("主题已切换", "success");
  },

  async clearCache() {
    // 只清 Service Worker 的离线缓存，不动 IndexedDB 里的学习数据
    let removed = 0;
    if (window.caches && window.caches.keys) {
      const keys = await window.caches.keys();
      for (const key of keys) {
        if (await window.caches.delete(key)) removed++;
      }
    }
    if (removed) {
      window.Utils.toast("已清除 " + removed + " 个离线缓存，正在刷新", "success");
      setTimeout(() => window.location.reload(), 800);
    } else {
      window.Utils.toast("没有可清除的离线缓存", "info");
    }
  },

  async exportData() {
    const storeNames = [
      "progress", "mistakes", "flashcards", "settings", "dailyTasks", "studyLog",
      "writings", "speaking", "answers",
      "tolciProgress", "tolciMistakes", "tolciVocab", "tolciMockResults", "tolciTasks"
    ];
    const data = { exportDate: new Date().toISOString(), settings: window.Utils.lsGet("app_settings") || {}, stores: {} };
    for (const name of storeNames) {
      if (!window.IDB.STORES[name]) continue;
      try {
        data.stores[name] = await window.IDB.getAll(window.IDB.STORES[name]);
      } catch (e) {
        data.stores[name] = [];
      }
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    // 用本地日期做文件名，别用 UTC（凌晨导出会差一天）
    a.download = "learnit_backup_" + window.Utils.dateKey() + ".json";
    a.click();
  },

  importData() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      
      const reader = new FileReader();
      reader.onload = async (event) => {
        try {
          const data = JSON.parse(event.target.result);
          if (data.settings) window.Utils.lsSet("app_settings", data.settings);
          if (data.stores) {
            for (const [name, items] of Object.entries(data.stores)) {
              const store = window.IDB.STORES[name];
              if (!store || !Array.isArray(items)) continue;
              for (const item of items) {
                const key = item.id ||
                  (name === "studyLog" && item.date ? "studylog_" + item.date : null) ||
                  ("imp_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8));
                await window.Storage.set(store, key, item);
              }
            }
          }
          alert("数据导入成功！");
          window.location.reload();
        } catch (err) {
          alert("导入失败，请检查文件格式");
        }
      };
      reader.readAsText(file);
    };
    input.click();
  },

  async clearData() {
    if (confirm("确定要清除所有学习数据吗？此操作不可恢复！")) {
      if (confirm("再次确认：所有数据将被永久删除")) {
        // 只清学习数据，别把登录态和 API Key 一起删了
        // （localStorage.clear() 会顺手删掉 currentUser 与 deepseek_api_key，
        //   清完刷新就被踢回登录页，看起来像"数据清空把账号也清掉了"）
        window.localStorage.removeItem("app_settings");
        window.localStorage.removeItem("dailyTaskTargets");
        Object.keys(window.localStorage)
          .filter(k => k.startsWith("dailyTasks_"))
          .forEach(k => window.localStorage.removeItem(k));
        await window.Storage.clearAll();
        alert("数据已清除");
        window.location.reload();
      }
    }
  }
};

window.SettingsModule = SettingsModule;
