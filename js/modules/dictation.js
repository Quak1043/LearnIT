/* ============================================
 * 听写练习模块
 * ============================================ */

const DictationModule = {
  sentences: [
    "Buongiorno, come stai oggi?",
    "Vado in ufficio ogni mattina.",
    "Ho studiato l'italiano per due anni.",
    "La mia famiglia vive a Roma.",
    "Il libro è molto interessante.",
    "Domani andrò al cinema.",
    "Non ho capito la domanda.",
    "Posso aiutarti con i compiti?",
    "Il ristorante è chiuso di lunedì.",
    "Mi piace molto la cucina italiana.",
    "Quanto costa questo vestito?",
    "Devo comprare del pane.",
    "Non ho tempo oggi, sono impegnato.",
    "La lezione inizia alle nove.",
    "Scrivo una email al professore.",
    "Hai visto il nuovo film di Mario?",
    "Il museo apre alle dieci.",
    "Non mi ricordo il suo nome.",
    "Possiamo vederci domani?",
    "L'autobus arriva in ritardo.",
    // 问候和介绍
    "Piacere, mi chiamo Marco.",
    "Come ti chiami tu?",
    "Di dove sei?",
    "Sono italiano, vivo a Milano.",
    "Abito in centro da cinque anni.",
    "Ci conosciamo già?",
    "È un piacere incontrarti.",
    "Ti presento il mio amico.",
    "Come va il lavoro?",
    "Tutto bene, grazie e tu?",
    // 时间和日程
    "Che ore sono adesso?",
    "È l'una e mezza.",
    "Ci vediamo alle tre.",
    "L'appuntamento è per domani.",
    "Il treno parte alle sette.",
    "Ho una riunione alle dieci.",
    "Quanto tempo ci vuole?",
    "Tra un'ora sarò pronto.",
    "Ieri ho lavorato fino alle sei.",
    "La prossima settimana partirò.",
    // 日常生活
    "La mattina mi alzo alle sette.",
    "Faccio colazione con caffè e brioche.",
    "Vado in palestra tre volte a settimana.",
    "Faccio la spesa al supermercato.",
    "Cucino il pranzo ogni giorno.",
    "La sera leggo un libro.",
    "Domenica riposo a casa.",
    "Il fine settimana vado in montagna.",
    "Faccio una passeggiata nel parco.",
    "Lavo i piatti dopo mangiato.",
    // 工作和职业
    "Lavoro come insegnante.",
    "Sono impiegato in un'azienda.",
    "Il mio capo è molto gentile.",
    "Ho cambiato lavoro recentemente.",
    "Cerco un nuovo impiego.",
    "Devo finire questo progetto.",
    "La riunione è stata interessante.",
    "Ho una presentazione domani.",
    "Il colloquio è andato bene.",
    "Mi piace la mia professione.",
    // 学习和教育
    "Studio all'università.",
    "Frequento un corso di italiano.",
    "Devo preparare l'esame.",
    "La lezione è molto utile.",
    "Il professore spiega bene.",
    "Ho preso un buon voto.",
    "Studio ogni sera.",
    "Faccio i compiti dopo scuola.",
    "La scuola inizia a settembre.",
    "Mi laureo tra un anno.",
    // 爱好和兴趣
    "Mi piace giocare a calcio.",
    "Nel tempo libero leggo.",
    "Ascolto musica classica.",
    "Guardo film italiani.",
    "Faccio fotografia nel weekend.",
    "Mi piace cucinare piatti tipici.",
    "Pratico yoga ogni mattina.",
    "Gioco a scacchi con mio padre.",
    "Viaggio durante le vacanze.",
    "Colleziono francobolli antichi.",
    // 旅行和交通
    "Prendo l'aereo per Roma.",
    "Il biglietto costa poco.",
    "Ho prenotato l'albergo.",
    "Dove si trova la stazione?",
    "Quanto dura il viaggio?",
    "Preferisco viaggiare in treno.",
    "Il traffico era terribile.",
    "Mi sono perso in centro.",
    "Il paesaggio era bellissimo.",
    "Ho visitato molti musei.",
    // 食物和餐厅
    "Vorrei prenotare un tavolo.",
    "Il menù, per favore.",
    "Cosa consiglia il cameriere?",
    "Pago con la carta di credito.",
    "Il conto, prego.",
    "Era tutto delizioso.",
    "Non mangio carne.",
    "Sono allergico ai crostacei.",
    "Porti il caffè, grazie.",
    "Un bicchiere di vino rosso.",
    // 购物
    "Quanto costa questa maglietta?",
    "È in offerta questo prodotto?",
    "Posso provare questo vestito?",
    "Non c'è la mia taglia.",
    "Dov'è il camerino?",
    "Pago in contanti.",
    "Ha lo scontrino, per favore?",
    "Il negozio chiude alle nove.",
    "Ho comprato un regalo.",
    "Non mi piace questo colore.",
    // 健康
    "Mi sento poco bene.",
    "Devo andare dal medico.",
    "Ho il raffreddore.",
    "Prendo questa medicina tre volte.",
    "Il dottore mi ha prescritto delle analisi.",
    "Mi fa male la testa.",
    "Dormo male ultimamente.",
    "Fumo troppo, devo smettere.",
    "Faccio attività fisica regolare.",
    "Bisogna mangiare sano.",
    // 天气和季节
    "Che tempo fa oggi?",
    "Oggi c'è il sole.",
    "Piove da tre giorni.",
    "Fa molto caldo d'estate.",
    "In inverno nevica spesso.",
    "L'autunno è la mia stagione preferita.",
    "La temperatura è scesa di molto.",
    "Domani sarà nuvoloso.",
    "Il vento è forte oggi.",
    "Guarda che bel tramonto!",
    // 计划和愿望
    "Domani andrò dal dentista.",
    "Voglio imparare una nuova lingua.",
    "Spero di trovare lavoro presto.",
    "Quest'anno viaggerò in Spagna.",
    "Mi piacerebbe comprare una casa.",
    "Penso di cambiare città.",
    "Domenica organizzo una festa.",
    "Fra un mese sarò in ferie.",
    "Presto mi sposo.",
    "Il prossimo anno compirò trent'anni.",
    // 意见和观点
    "Secondo me hai ragione.",
    "Non sono d'accordo con te.",
    "È un'ottima idea.",
    "Questo film mi è piaciuto molto.",
    "Preferisco il mare alla montagna.",
    "Credo che sia importante.",
    "È meglio arrivare in anticipo.",
    "Non mi convince questa proposta.",
    "Sono convinto di poterci riuscire.",
    "Troppo tempo al telefono fa male.",
    // 家庭和朋友
    "Mio padre è ingegnere.",
    "Mia madre insegna alle elementari.",
    "Ho due fratelli e una sorella.",
    "I miei genitori vivono a Napoli.",
    "Mia moglie lavora in ospedale.",
    "Mio figlio va a scuola.",
    "I nonni vengono a trovarci.",
    "Il mio migliore amico si chiama Luca.",
    "Ci vediamo spesso il fine settimana.",
    "La mia famiglia è molto unita.",
    // 城市和生活
    "Milano è una città cara.",
    "Il centro storico è bellissimo.",
    "Abito in un appartamento grande.",
    "Il quartiere è tranquillo.",
    "Vicino a casa c'è un parco.",
    "La vita in città è stressante.",
    "Il costo della vita è aumentato.",
    "Cerco un quartiere più silenzioso.",
    "Questa zona è molto animata.",
    "Il mercato rionale è vicino.",
    // 媒体和科技
    "Uso il computer ogni giorno.",
    "Il mio telefono è nuovo.",
    "Non ho capito come funziona.",
    "Devo caricare il laptop.",
    "La connessione internet è lenta.",
    "Guardo le notizie online.",
    "Preferisco leggere il giornale.",
    "I social media sono utili.",
    "Devo aggiornare il software.",
    "L'intelligenza artificiale cambia il mondo."
  ],

  currentIndex: 0,
  userAnswer: "",
  startTime: null,

  render(container) {
    this.currentIndex = 0;
    this.userAnswer = "";
    
    container.innerHTML = `
      <div class="container container-narrow">
        <h2 style="margin-bottom:8px" class="anim-fade-in-up">听写练习</h2>
        <p class="text-muted anim-fade-in-up delay-1" style="margin-bottom:24px">听句子并输入听到的内容</p>

        <div class="card anim-fade-in-up delay-2" style="margin-bottom:20px">
          <div class="card-body" style="text-align:center">
            <div style="font-size:14px;color:var(--text-muted);margin-bottom:12px">
              <span id="currentNum">1</span> / ${this.sentences.length}
            </div>
            <button class="btn btn-primary" id="playBtn" style="width:200px;height:60px;font-size:18px;border-radius:30px" onclick="DictationModule.playAudio()">
              🔊 播放句子
            </button>
          </div>
        </div>

        <div class="card anim-fade-in-up delay-3" style="margin-bottom:20px">
          <div class="card-body">
            <textarea id="answerInput" placeholder="在这里输入你听到的句子..." 
              style="width:100%;min-height:120px;padding:12px;border:1px solid var(--border-color);border-radius:8px;font-size:16px;resize:vertical"></textarea>
          </div>
        </div>

        <div class="anim-fade-in-up delay-4" style="display:flex;gap:12px;margin-bottom:20px">
          <button class="btn btn-secondary" style="flex:1" onclick="DictationModule.playAudio()">🔊 重播</button>
          <button class="btn btn-primary" style="flex:1" onclick="DictationModule.checkAnswer()">检查</button>
        </div>

        <div id="resultArea" style="display:none"></div>

        <div class="card anim-fade-in-up delay-5" style="margin-top:24px">
          <div class="card-body">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span>正确率</span>
              <span style="font-weight:700;color:var(--color-primary)" id="accuracyDisplay">0%</span>
            </div>
          </div>
        </div>
      </div>
    `;

    this.startTime = Date.now();
    this.updateAccuracy();
  },

  playAudio() {
    const text = this.sentences[this.currentIndex];
    
    // 使用 Web Speech API 进行 TTS
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "it-IT";
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    } else {
      alert("您的浏览器不支持语音合成功能");
    }
  },

  checkAnswer() {
    const input = document.getElementById("answerInput").value.trim();
    if (!input) {
      alert("请先输入你听到的内容");
      return;
    }

    const correct = this.sentences[this.currentIndex];
    const result = this.compareAnswers(input, correct);
    
    const resultArea = document.getElementById("resultArea");
    resultArea.style.display = "block";
    resultArea.innerHTML = `
      <div class="card" style="margin-bottom:16px">
        <div class="card-body">
          <div style="margin-bottom:12px">
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px">正确答案</div>
            <div style="font-size:16px;color:var(--color-success)">${this.escapeHtml(correct)}</div>
          </div>
          <div style="margin-bottom:12px">
            <div style="font-size:13px;color:var(--text-muted);margin-bottom:4px">你的答案</div>
            <div style="font-size:16px;${result.score < 100 ? 'color:var(--color-error)' : 'color:var(--color-success)'}">${this.escapeHtml(input)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="badge ${result.score >= 80 ? 'badge-success' : result.score >= 50 ? 'badge-warning' : 'badge-error'}">
              得分: ${result.score}/100
            </span>
            <span style="font-size:13px;color:var(--text-muted)">错误: ${result.errors} 处</span>
          </div>
        </div>
      </div>
    `;

    // 记录到本地存储
    this.saveResult(input, correct, result.score);

    // 自动进入下一题或显示完成
    setTimeout(() => {
      this.nextQuestion();
    }, 2000);
  },

  compareAnswers(user, correct) {
    const userWords = user.toLowerCase().replace(/[.,!?]/g, "").split(/\s+/);
    const correctWords = correct.toLowerCase().replace(/[.,!?]/g, "").split(/\s+/);
    
    let errors = 0;
    const maxLen = Math.max(userWords.length, correctWords.length);
    
    for (let i = 0; i < maxLen; i++) {
      if (userWords[i] !== correctWords[i]) {
        errors++;
      }
    }

    const score = Math.max(0, 100 - Math.round((errors / maxLen) * 100));
    return {score, errors};
  },

  saveResult(userAnswer, correctAnswer, score) {
    const today = new Date().toISOString().split("T")[0];
    const results = window.Utils.lsGet("dictation_results") || [];
    
    results.push({
      date: today,
      userAnswer,
      correctAnswer,
      score,
      sentenceIndex: this.currentIndex
    });
    
    window.Utils.lsSet("dictation_results", results);

    // 记录到学习日志（合并到每日 studylog，供进度统计）
    Utils.recordStudyLog("dictation", 1, 0, score >= 60 ? 1 : 0);
  },

  nextQuestion() {
    if (this.currentIndex < this.sentences.length - 1) {
      this.currentIndex++;
      document.getElementById("answerInput").value = "";
      document.getElementById("currentNum").textContent = this.currentIndex + 1;
      document.getElementById("resultArea").style.display = "none";
      
      // 自动播放下一题
      this.playAudio();
    } else {
      // 练习完成
      this.showCompletion();
    }
  },

  showCompletion() {
    const main = document.getElementById("mainContent");
    main.innerHTML = `
      <div class="container container-narrow">
        <div class="card anim-fade-in-up" style="text-align:center;padding:40px 20px">
          <div style="font-size:64px;margin-bottom:20px">🎉</div>
          <h2 style="margin-bottom:12px">听写练习完成！</h2>
          <p class="text-muted" style="margin-bottom:24px">你已完成所有句子的听写</p>
          <div style="display:flex;gap:12px;justify-content:center">
            <button class="btn btn-primary" onclick="DictationModule.render(document.getElementById('mainContent'))">再练一次</button>
            <button class="btn btn-secondary" onclick="App.navigate('home')">返回首页</button>
          </div>
        </div>
      </div>
    `;
  },

  updateAccuracy() {
    const results = window.Utils.lsGet("dictation_results") || [];
    if (results.length > 0) {
      const avg = Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length);
      document.getElementById("accuracyDisplay").textContent = avg + "%";
    }
  },

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
};

window.DictationModule = DictationModule;
