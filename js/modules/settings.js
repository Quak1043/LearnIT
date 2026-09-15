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
              <p style="font-size:12px;color:var(--text-muted);margin-top:4px">用于 AI 写作批改和口语对话。部署后由服务器统一提供 Key（前端不保存）；本地直接打开文件时请填写你自己的 Key，填写后优先使用。</p>
            </div>
            <button class="btn btn-primary btn-sm" onclick="SettingsModule.saveApiKey()">保存</button>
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
          </div>
        </div>

        <div class="card anim-fade-in-up delay-5" style="margin-bottom:16px">
          <div class="card-body">
            <h4 style="margin-bottom:16px">📱 辅助功能</h4>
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

    // 加载设置
    const settings = window.Utils.lsGet("app_settings") || {};
    
    if (settings.dailyReminder) document.getElementById("dailyReminder").checked = true;
    if (settings.flashcardReminder) document.getElementById("flashcardReminder").checked = true;
    if (settings.hoverTranslate) document.getElementById("hoverTranslate").checked = true;
    if (settings.soundEffects) document.getElementById("soundEffects").checked = true;
    
    if (settings.dailyTarget) document.getElementById("dailyTarget").value = settings.dailyTarget;
    if (settings.fontSize) document.getElementById("fontSize").value = settings.fontSize;
    if (settings.ttsSpeed) document.getElementById("ttsSpeed").value = settings.ttsSpeed;
  },

  saveApiKey() {
    const apiKey = document.getElementById("deepseekApiKey").value.trim();
    if (apiKey) {
      window.Utils.lsSet("deepseek_api_key", apiKey);
      alert("API Key 已保存！");
    }
  },

  toggleSetting(key) {
    const settings = window.Utils.lsGet("app_settings") || {};
    settings[key] = document.getElementById(key).checked;
    window.Utils.lsSet("app_settings", settings);
  },

  saveSetting(key, value) {
    const settings = window.Utils.lsGet("app_settings") || {};
    settings[key] = value;
    window.Utils.lsSet("app_settings", settings);
    
    if (key === "fontSize") {
      document.documentElement.style.setProperty("--fs-body", value + "px");
    }
  },

  async exportData() {
    const storeNames = [
      "progress", "mistakes", "flashcards", "settings", "dailyTasks", "studyLog",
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
    a.download = "learnit_backup_" + new Date().toISOString().split("T")[0] + ".json";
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
        // 清除本地存储
        window.localStorage.clear();
        await window.Storage.clearAll();
        alert("数据已清除");
        window.location.reload();
      }
    }
  }
};

window.SettingsModule = SettingsModule;
