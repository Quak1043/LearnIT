/* ============================================
 * B2 听力理解模块
 * ============================================ */

const ListeningModule = {
  _currentAudio: null,
  _hasPlayed: false,

  render(container) {
    const passages = window.ListeningData?.passages || [];
    container.innerHTML = `
      <div class="container-narrow">
        <h2 class="anim-fade-in-up" style="margin-bottom:8px">听力理解</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">使用 TTS 朗读，模拟考试时只播放一遍</p>
        <div id="listeningList"></div>
      </div>
    `;

    const list = container.querySelector("#listeningList");
    passages.forEach((p, i) => {
      const el = document.createElement("div");
      el.className = "card card-hover anim-hidden";
      el.style.animationDelay = `${i * 50}ms`;
      el.style.marginBottom = "12px";
      el.style.cursor = "pointer";
      el.innerHTML = `
        <div class="card-body" style="padding:16px 20px">
          <div style="display:flex;align-items:center;gap:12px">
            <span class="badge badge-primary">${p.topic}</span>
            <span class="badge badge-success">${p.questions?.length || 5} 题</span>
          </div>
          <h3 style="margin:12px 0 4px;font-family:var(--font-serif);font-size:var(--fs-md)">${p.title}</h3>
        </div>
      `;
      el.addEventListener("click", () => this.startPassage(p));
      list.appendChild(el);
      requestAnimationFrame(() => {
        el.classList.add("animate-in");
        el.classList.remove("anim-hidden");
      });
    });
  },

  startPassage(passage) {
    this._currentPassage = passage;
    this._hasPlayed = false;
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container-narrow">
        <div class="anim-fade-in-up" style="margin-bottom:24px">
          <span class="badge badge-primary">${passage.topic}</span>
          <h2 style="margin:12px 0 8px;font-family:var(--font-serif)">${passage.title}</h2>
        </div>

        <!-- 音频播放器 -->
        <div class="audio-player anim-fade-in-up delay-1" style="margin-bottom:24px">
          <div class="audio-player-header">
            <span class="audio-title">🎧 听力音频</span>
            <span class="badge badge-warning" id="playCount">未播放</span>
          </div>
          <div class="audio-controls" style="margin-top:16px">
            <button class="audio-play-btn" id="playBtn" onclick="ListeningModule.playAudio()">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <div class="audio-progress-wrap">
              <span class="audio-time" id="audioTime">00:00</span>
              <div class="progress-bar" style="flex:1">
                <div class="progress-fill" id="audioProgress" style="width:0%"></div>
              </div>
            </div>
          </div>
          <p style="font-size:var(--fs-xs);color:var(--text-muted);margin-top:12px;text-align:center">⚠️ 音频只播放一遍，请仔细听</p>
        </div>

        <div id="listeningQuestions" style="display:none" class="anim-fade-in-up delay-2">
          <button class="btn btn-primary btn-lg" style="width:100%;margin-bottom:16px" onclick="ListeningModule.startQuestions()">开始答题</button>
        </div>
      </div>
    `;
  },

  playAudio() {
    const passage = this._currentPassage;
    if (!passage) return;

    // 页面上写着"只播放一遍"，原来 onend 又把按钮解禁了，等于无限重播；这里真的执行一次限制
    if (this._hasPlayed) {
      Utils.toast("本段音频只播放一遍，请重新进入这篇练习", "warning");
      return;
    }

    const playBtn = document.getElementById("playBtn");
    playBtn.disabled = true;

    // 使用浏览器 TTS
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(passage.transcript);
      utterance.lang = "it-IT";
      // 语速跟设置里的"TTS 语音速度"走，没设置过保持原来的 0.95
      utterance.rate = Number(Utils.setting("ttsSpeed", 0.95)) || 0.95;
      utterance.pitch = 1;

      // 尝试找到意大利语语音
      const voices = window.speechSynthesis.getVoices();
      const itVoice = voices.find(v => v.lang.startsWith("it"));
      if (itVoice) utterance.voice = itVoice;

      const totalTime = passage.transcript.length * 0.06; // 估算时长
      const startTime = Date.now();

      const progressInterval = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        const pct = Math.min(100, (elapsed / totalTime) * 100);
        const progEl = document.getElementById("audioProgress");
        const timeEl = document.getElementById("audioTime");
        if (progEl) progEl.style.width = pct + "%";
        if (timeEl) timeEl.textContent = Utils.formatTime(Math.round(elapsed));
      }, 200);

      utterance.onend = () => {
        clearInterval(progressInterval);
        const progEl = document.getElementById("audioProgress");
        const timeEl = document.getElementById("audioTime");
        if (progEl) progEl.style.width = "100%";
        if (timeEl) timeEl.textContent = Utils.formatTime(Math.round(totalTime));

        this._hasPlayed = true;
        const badge = document.getElementById("playCount");
        if (badge) {
          badge.textContent = "已播放";
          badge.className = "badge badge-success";
        }
        // 保持禁用，兑现"只播放一遍"
        playBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;

        document.getElementById("listeningQuestions").style.display = "block";
        Utils.toast("音频播放完毕，可以开始答题", "success");
      };

      utterance.onerror = () => {
        clearInterval(progressInterval);
        playBtn.disabled = false;
        Utils.toast("音频播放失败，请重试", "error");
      };

      window.speechSynthesis.speak(utterance);
      playBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;
    } else {
      Utils.toast("浏览器不支持语音合成", "error");
      playBtn.disabled = false;
    }
  },

  startQuestions() {
    const main = document.getElementById("mainContent");
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    QuizEngine.start(main, this._currentPassage.questions, {
      module: "listening",
      showTip: true
    });
  }
};

window.ListeningModule = ListeningModule;
