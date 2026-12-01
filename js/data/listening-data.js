/**
 * 意大利语 B2 备考 - 听力理解数据
 * transcript 文本通过浏览器 TTS 朗读，作为音频替代内容
 */
window.ListeningData = {
  passages: [
    // ==================== 1. 日常对话 ====================
    {
      id: "listening_01",
      title: "Al bar con gli amici",
      topic: "日常对话",
      level: "B2",
      transcript: "Ciao Marco! Da quanto tempo non ci vediamo! Accomodati, ti ho tenuto un posto al tavolo. Anche Gianni e Sara sono appena arrivati.\n\nGrazie Daniela! Infatti è da almeno due mesi che non riusciamo a organizzare una serata insieme. Il lavoro mi ha tenuto impegnatissimo in questo periodo. Ma dimmi, come stai? Ho saputo che hai cambiato ufficio.\n\nSì, esatto. Ora lavoro in centro, in una nuova azienda di comunicazione. È molto più comodo rispetto a prima, perché non devo più prendere l'autostrada ogni mattina. Inoltre ho orari più flessibili, il che mi permette di dedicarmi anche al corso di fotografia che ho iniziato il mese scorso.\n\nChe bella notizia! Io invece sono ancora allo stesso posto, ma sto pensando di iscrivermi a un master serale. Tu cosa ne pensi? Vale la pena rimettersi a studiare a trent'anni suonati?\n\nMa certo che sì! Non è mai troppo tardi per imparare qualcosa di nuovo. Anzi, secondo me, avere già un'esperienza lavorativa alle spalle ti aiuta a cogliere aspetti della formazione che da giovani non si apprezzano. Piuttosto, hai già deciso che tipo di master fare?",
      questions: [
        {
          id: "listening_01_q1",
          type: "choice",
          question: "Perché Marco non ha visto Daniela da molto tempo?",
          options: ["Perché era in viaggio all'estero", "Perché il lavoro lo ha tenuto molto impegnato", "Perché era malato", "Perché si era trasferito in un'altra città"],
          answer: 1,
          tip: "注意听 Marco 说 'Il lavoro mi ha tenuto impegnatissimo'，这句话直接说明了原因。"
        },
        {
          id: "listening_01_q2",
          type: "choice",
          question: "Cosa è cambiato nel lavoro di Daniela?",
          options: ["Ha trovato lavoro in un'azienda di fotografia", "Ora lavora in centro con orari più flessibili", "Ha smesso di lavorare", "Ha aperto un bar in centro"],
          answer: 1,
          tip: "Daniela 提到 'Ora lavoro in centro' 和 'ho orari più flessibili'，抓住这两个关键信息。"
        },
        {
          id: "listening_01_q3",
          type: "truefalse",
          question: "Daniela ha iniziato un corso di pittura il mese scorso.",
          answer: false,
          tip: "注意听清楚 Daniela 开始的是什么课程——她说的是 fotografia（摄影），不是 pittura（绘画）。"
        },
        {
          id: "listening_01_q4",
          type: "choice",
          question: "Cosa sta pensando di fare Marco?",
          options: ["Cambiare città", "Iscriversi a un master serale", "Aprire un'attività propria", "Prendersi un anno sabbatico"],
          answer: 1,
          tip: "Marco 明确说 'sto pensando di iscrivermi a un master serale'，听时注意 'master serale' 这个关键词组。"
        },
        {
          id: "listening_01_q5",
          type: "truefalse",
          question: "Daniela pensa che sia troppo tardi per rimettersi a studiare a trent'anni.",
          answer: false,
          tip: "Daniela 的原话是 'Non è mai troppo tardi per imparare qualcosa di nuovo'，她明确表示永远不嫌晚。"
        },
        {
          id: "listening_01_q6",
          type: "fill",
          question: "Secondo Daniela, avere già un'esperienza ____ alle spalle aiuta a cogliere aspetti della formazione che da giovani non si apprezzano.",
          answer: "lavorativa",
          tip: "听到 'esperienza' 后面跟的形容词，表示'工作方面的经验'，注意词性配合。"
        },
        {
          id: "listening_01_q7",
          type: "fill",
          question: "Daniela chiede a Marco se ha già deciso che tipo di ____ fare.",
          answer: "master",
          tip: "对话结尾 Daniela 问道 'che tipo di master fare'，注意前文也提到了这个词。"
        }
      ]
    },

    // ==================== 2. 新闻播报 ====================
    {
      id: "listening_02",
      title: "Telegiornale: allerta meteo nel Nord Italia",
      topic: "新闻播报",
      level: "B2",
      transcript: "Buonasera, sono le ore 20:00 e questo è il nostro telegiornale. La prima notizia di stasera riguarda il maltempo che sta colpendo il Nord Italia. La Protezione Civile ha emesso un'allerta arancione per le regioni del Piemonte, della Lombardia e del Veneto, dove si prevedono piogge abbondanti e venti fino a 80 chilometri all'ora.\n\nLe precipitazioni più intense sono attese a partire da questa notte e continueranno per tutta la giornata di domani. I tecnici stanno monitorando con attenzione il livello dei fiumi, in particolare del Po e dell'Adige, che potrebbero superare la soglia di guardia già entro le prime ore del mattino.\n\nNel frattempo, a causa delle fortissime raffiche di vento, diverse scuole comunali di Torino e Milano resteranno chiuse domani. Il sindaco di Milano ha firmato un'ordinanza nel pomeriggio e ha invitato tutti i cittadini a limitare gli spostamenti non necessari e a evitare le zone esposte, come i lungofiume e le aree verdi.\n\nInfine, ci giunge la notizia che sulla rete autostradale sono già state segnalate alcune code nei pressi di Bergamo per la chiusura temporanea di una corsia dovuta a un albero caduto. Si consiglia di consultare il sito dell'azienda autotrasporti per aggiornamenti in tempo reale prima di mettersi in viaggio. Passiamo ora alle notizie di politica estera.",
      questions: [
        {
          id: "listening_02_q1",
          type: "choice",
          question: "Quale livello di allerta è stato emesso dalla Protezione Civile?",
          options: ["Allerta gialla", "Allerta arancione", "Allerta rossa", "Allerta verde"],
          answer: 1,
          tip: "新闻中明确提到 'allerta arancione'，注意颜色词与 allerta 的搭配。"
        },
        {
          id: "listening_02_q2",
          type: "choice",
          question: "Quali regioni sono state maggiormente colpite dal maltempo?",
          options: ["Piemonte, Lombardia e Veneto", "Lazio, Campania e Toscana", "Sicilia, Calabria e Puglia", "Liguria, Emilia e Marche"],
          answer: 0,
          tip: "听新闻时注意地名列举，新闻中按顺序提到了 Piemonte, Lombardia 和 Veneto 三个大区。"
        },
        {
          id: "listening_02_q3",
          type: "truefalse",
          question: "Le precipitazioni più intense sono previste a partire da domani sera.",
          answer: false,
          tip: "新闻说的是 'a partire da questa notte'（今夜开始），不是明晚。注意区分 questa notte 和 domani sera。"
        },
        {
          id: "listening_02_q4",
          type: "fill",
          question: "I tecnici stanno monitorando con attenzione il livello dei fiumi, in particolare del Po e dell'____.",
          answer: "Adige",
          tip: "新闻中提到两个需要监控的河流，第二个是 Adige，注意河流名称首字母大写。"
        },
        {
          id: "listening_02_q5",
          type: "choice",
          question: "Cosa ha deciso il sindaco di Milano?",
          options: ["Di chiudere tutti i negozi", "Di chiudere le scuole comunali e invitare a limitare gli spostamenti", "Di sospendere i mezzi pubblici", "Di aprire i rifugi antitempesta"],
          answer: 1,
          tip: "听时注意 'sindaco di Milano' 后面的内容，他签署了法令关闭学校并呼吁市民减少不必要出行。"
        },
        {
          id: "listening_02_q6",
          type: "truefalse",
          question: "Sull'autostrada nei pressi di Bergamo è stata chiusa una corsia a causa di un albero caduto.",
          answer: true,
          tip: "新闻结尾提到 'chiusura temporanea di una corsia dovuta a un albero caduto'，抓住关键词 albero caduto。"
        },
        {
          id: "listening_02_q7",
          type: "fill",
          question: "Si consiglia di consultare il sito dell'azienda ____ per aggiornamenti in tempo reale.",
          answer: "autotrasporti",
          tip: "注意最后的建议——consultare il sito dell'azienda autotrasporti，这个词由 auto 和 trasporti 组成。"
        }
      ]
    },

    // ==================== 3. 校园场景 ====================
    {
      id: "listening_03",
      title: "Iscrizione all'università: segreteria studenti",
      topic: "校园场景",
      level: "B2",
      transcript: "Buongiorno! Vorrei iscrivermi alla facoltà di Lettere e Filosofia. Ho visto sul sito che il termine per le immatricolazioni è fissato per la fine di questo mese. Potrebbe darmi alcune informazioni sulle modalità di iscrizione?\n\nBuongiorno! Certamente. Per l'immatricolazione al primo anno le occorrono i seguenti documenti: un documento di identità valido, il diploma di maturità in originale, due fototessere e la ricevuta del pagamento della prima rata delle tasse universitarie, che ammonta a 156 euro. Il pagamento va effettuato tramite bollettino postale o tramite bonifico bancario.\n\nCapisco. E per quanto riguarda la scelta degli esami? Vorrei capire come funziona il sistema dei crediti formativi. Sono un po' confusa, perché vengo da un altro Paese e non conosco bene il sistema italiano.\n\nNon si preoccupi, è normalissimo. Ogni esame vale un certo numero di crediti formativi universitari, i cosiddetti CFU. Per ottenere la laurea triennale deve accumularne 180 in totale, distribuiti su tre anni di corso. Di solito al primo anno si sostengono gli esami di base, come Storia della letteratura italiana e Linguistica generale, mentre negli anni successivi può scegliere tra vari insegnamenti opzionali in base ai suoi interessi.\n\nPerfetto, tutto molto chiaro. Un'ultima domanda: è possibile frequentare dei corsi di lingua straniera oltre al piano di studi normale? Mi interesserebbe approfondire il francese e magari anche il tedesco. E c'è la possibilità di partecipare al programma Erasmus a partire dal secondo anno?",
        questions: [
        {
          id: "listening_03_q1",
          type: "choice",
          question: "Quali documenti NON sono necessari per l'immatricolazione?",
          options: ["Un documento di identità valido", "Il diploma di maturità", "Due fototessere", "Una lettera di presentazione"],
          answer: 3,
          tip: "使用排除法：工作人员列出了身份证、毕业证、两张证件照，没有提到推荐信。注意听列举内容。"
        },
        {
          id: "listening_03_q2",
          type: "fill",
          question: "La prima rata delle tasse universitarie ammonta a ____ euro.",
          answer: "156",
          tip: "注意听数字，工作人员明确说 'ammonta a 156 euro'，数字用意大利语读作 centocinquantasei。"
        },
        {
          id: "listening_03_q3",
          type: "choice",
          question: "Quanti crediti formativi (CFU) servono per la laurea triennale?",
          options: ["120 CFU", "150 CFU", "180 CFU", "210 CFU"],
          answer: 2,
          tip: "工作人员说 'deve accumularne 180 in totale'，注意数字 180 对应三年制学位。"
        },
        {
          id: "listening_03_q4",
          type: "truefalse",
          question: "La studentessa è italiana e conosce bene il sistema universitario italiano.",
          answer: false,
          tip: "学生说自己 'vengo da un altro Paese e non conosco bene il sistema italiano'，说明她是外国人。"
        },
        {
          id: "listening_03_q5",
          type: "truefalse",
          question: "Al primo anno si sostengono soprattutto esami di base.",
          answer: true,
          tip: "工作人员说 'al primo anno si sostengono gli esami di base'，之后才能选可选课程。"
        },
        {
          id: "listening_03_q6",
          type: "fill",
          question: "La studentessa chiede se è possibile frequentare corsi di lingua straniera, in particolare il francese e il ____.",
          answer: "tedesco",
          tip: "学生提到想学法语和德语，注意 'il tedesco' 的说法，首字母大写指语言。"
        },
        {
          id: "listening_03_q7",
          type: "choice",
          question: "A partire da quando è possibile partecipare al programma Erasmus?",
          options: ["Dal primo anno", "Dal secondo anno", "Dal terzo anno", "Solo dopo la laurea"],
          answer: 1,
          tip: "学生最后问到 'a partire dal secondo anno'，注意时间副词短语 dal secondo anno。"
        }
      ]
    },

    // ==================== 4. 工作面试 ====================
    {
      id: "listening_04",
      title: "Colloquio di lavoro per una posizione di marketing",
      topic: "工作面试",
      level: "B2",
      transcript: "Buongiorno, la ringrazio per essere qui oggi. Come sa, stiamo cercando una persona per la posizione di responsabile marketing digitale. Ho esaminato il suo curriculum e mi sembra molto interessante. Mi racconti qualcosa di lei e del suo percorso professionale.\n\nBuongiorno e grazie a voi per l'opportunità. Mi sono laureata in Scienze della Comunicazione presso l'Università di Bologna con il massimo dei voti. Successivamente ho ottenuto un master in Marketing Digitale e ho lavorato per tre anni in un'agenzia di comunicazione a Milano, dove mi occupavo principalmente della gestione dei social media e della pianificazione di campagne pubblicitarie online per vari clienti del settore moda.\n\nOttimo. E quali sono state le sue maggiori sfide professionali in quell'esperienza? Mi interessa capire come affronta le difficoltà e come gestisce la pressione quando le scadenze si avvicinano.\n\nUna delle sfide più grandi è stata senza dubbio la gestione di una campagna per un lancio di prodotto con un budget molto limitato e tempi ristretti. Ho dovuto trovare soluzioni creative, lavorando a stretto contatto con il team grafico e con quello commerciale. Alla fine la campagna ha superato le aspettative, raggiungendo un aumento delle vendite online del venti percento rispetto all'anno precedente. Ho imparato molto da quell'esperienza, soprattutto l'importanza della comunicazione interna tra i dipartimenti.\n\nMolto interessante. Mi dica, perché ha deciso di lasciare il suo attuale impiego? E cosa la attira in particolare della nostra azienda? Vorrei anche sapere quali sono i suoi punti di forza e in quali aree ritiene di dover ancora migliorare.",
        questions: [
        {
          id: "listening_04_q1",
          type: "choice",
          question: "In cosa si è laureata la candidata?",
          options: ["In Economia e Commercio", "In Scienze della Comunicazione", "In Informatica", "In Giurisprudenza"],
          answer: 1,
          tip: "候选人说 'Mi sono laureata in Scienze della Comunicazione'，注意专业名称的完整说法。"
        },
        {
          id: "listening_04_q2",
          type: "truefalse",
          question: "La candidata ha lavorato per cinque anni in un'agenzia di comunicazione a Roma.",
          answer: false,
          tip: "注意两个细节：她说工作了三年（tre anni），地点是米兰（Milano），不是五年和罗马。"
        },
        {
          id: "listening_04_q3",
          type: "choice",
          question: "Qual è stata una delle maggiori sfide professionali della candidata?",
          options: ["Gestire una campagna con budget limitato e tempi ristretti", "Coordinare un team di oltre 50 persone", "Lavorare all'estero senza conoscere la lingua", "Lanciare un prodotto su un mercato completamente nuovo"],
          answer: 0,
          tip: "她提到 'budget molto limitato e tempi ristretti'，抓住这两个关键描述词。"
        },
        {
          id: "listening_04_q4",
          type: "fill",
          question: "La campagna ha raggiunto un aumento delle vendite online del ____ percento rispetto all'anno precedente.",
          answer: "venti",
          tip: "注意听数字，她说 'del venti percento'，venti 是 20 的意大利语。"
        },
        {
          id: "listening_04_q5",
          type: "truefalse",
          question: "La candidata ha imparato l'importanza della comunicazione interna tra i dipartimenti.",
          answer: true,
          tip: "她明确说 'ho imparato... l'importanza della comunicazione interna tra i dipartimenti'，注意 comunicazione interna 这个词组。"
        },
        {
          id: "listening_04_q6",
          type: "fill",
          question: "L'intervistatore chiede alla candidata quali sono i suoi punti di ____ e in quali aree deve migliorare.",
          answer: "forza",
          tip: "面试官问 'punti di forza'，这是固定搭配，意为'优势/强项'。"
        },
        {
          id: "listening_04_q7",
          type: "choice",
          question: "Di che settore erano i clienti per cui lavorava la candidata?",
          options: ["Settore alimentare", "Settore moda", "Settore automobilistico", "Settore tecnologico"],
          answer: 1,
          tip: "她提到 'clienti del settore moda'，注意 settore moda 这个搭配。"
        }
      ]
    },

    // ==================== 5. 购物 ====================
    {
      id: "listening_05",
      title: "Al centro commerciale: restituzione di un prodotto",
      topic: "购物",
      level: "B2",
      transcript: "Buongiorno! Vorrei restituire questo paio di scarpe da ginnastica che ho comprato qui una settimana fa. Purtroppo, quando le ho indossate per la prima volta ieri, mi sono accorta che la suola destra si è staccata leggermente. Non credo sia un normale usura, perché le ho messe solo una volta.\n\nMi dispiace per l'inconveniente. Ha con sé lo scontrino o la fattura dell'acquisto? Senza un documento di acquisto purtroppo non possiamo procedere con alcuna restituzione. È la nostra politica aziendale.\n\nSì, certo, eccolo qui. Lo scontrino è datato 12 marzo e l'importo totale era di 89 euro e 99 centesimi. Vorrei sapere se è possibile avere il rimborso in contanti o se preferite rimborsarmi sulla carta di credito con cui ho pagato. In alternativa, potrei anche cambiare le scarpe con un altro paio dello stesso modello, se avete la mia taglia.\n\nVediamo un po'. Purtroppo non abbiamo più questo modello in magazzino nella sua taglia, quindi direi che il rimborso è l'opzione migliore. Può scegliere se preferisce il rimborso sulla carta o un buono acquisto del medesimo importo spendibile entro dodici mesi in tutti i nostri punti vendita. Quale soluzione le è più comoda?\n\nCredo che opterò per il rimborso sulla carta di credito. Però mi chiedevo: quanto tempo ci vorrà circa prima che l'importo venga accreditato sul mio conto? Nei negozi dove ho fatto restituzioni in passato ci sono voluti anche dieci giorni lavorativi.",
        questions: [
        {
          id: "listening_05_q1",
          type: "choice",
          question: "Perché la cliente vuole restituire le scarpe?",
          options: ["Perché sono della taglia sbagliata", "Perché la suola destra si è staccata", "Perché non le piace il colore", "Perché ha trovato un prezzo migliore altrove"],
          answer: 1,
          tip: "顾客说 'la suola destra si è staccata'，抓住 suola（鞋底）和 staccata（脱落）两个关键词。"
        },
        {
          id: "listening_05_q2",
          type: "truefalse",
          question: "La cliente ha indossato le scarpe più volte prima di notare il difetto.",
          answer: false,
          tip: "她说 'le ho messe solo una volta'，只穿了一次就发现问题。"
        },
        {
          id: "listening_05_q3",
          type: "fill",
          question: "L'importo totale della spesa era di 89 euro e ____ centesimi.",
          answer: "99",
          tip: "注意听金额中的数字部分——89 euro e 99 centesimi，99 用意大利语读作 novantanove。"
        },
        {
          id: "listening_05_q4",
          type: "choice",
          question: "Perché non è possibile cambiare le scarpe con un altro paio?",
          options: ["Perché il modello non è più in produzione", "Perché non hanno più il modello nella sua taglia", "Perché la cliente non vuole cambiare modello", "Perché le scarpe sono in saldo"],
          answer: 1,
          tip: "店员说 'non abbiamo più questo modello in magazzino nella sua taglia'，关键是 nella sua taglia。"
        },
        {
          id: "listening_05_q5",
          type: "choice",
          question: "Quali opzioni di rimborso vengono offerte alla cliente?",
          options: ["Solo contanti", "Solo buono acquisto", "Rimborso sulla carta o buono acquisto", "Solo accredito sul conto corrente"],
          answer: 2,
          tip: "店员提供了两个选择：刷卡退款或购物券，注意听 'rimborso sulla carta' 和 'buono acquisto'。"
        },
        {
          id: "listening_05_q6",
          type: "truefalse",
          question: "Il buono acquisto è spendibile entro sei mesi in tutti i punti vendita.",
          answer: false,
          tip: "注意时间——店员说的是 'dodici mesi'（12个月），不是 sei mesi（6个月）。"
        },
        {
          id: "listening_05_q7",
          type: "fill",
          question: "Nei negozi dove la cliente ha fatto restituzioni in passato ci sono voluti anche ____ giorni lavorativi.",
          answer: "dieci",
          tip: "顾客说 'dieci giorni lavorativi'，dieci 是 10 的意大利语，注意 giorni lavorativi（工作日）的用法。"
        }
      ]
    },

    // ==================== 6. 旅行 ====================
    {
      id: "listening_06",
      title: "In agenzia di viaggi: organizzare una vacanza in Sicilia",
      topic: "旅行",
      level: "B2",
      transcript: "Buongiorno! Sto pensando di organizzare una vacanza in Sicilia con la mia famiglia per il mese di agosto. Siamo in quattro, due adulti e due ragazzi di quattordici e sedici anni. Vorremmo una soluzione che combini il mare con la visita di alcuni siti archeologici e storici. Cosa ci consiglia?\n\nBuongiorno! La Sicilia è un'ottima scelta. Per una famiglia come la vostra, suggerirei di considerare la zona tra Taormina e Giardini Naxos, sulla costa ionica. Taormina è una delle città più belle dell'isola, con il suo famoso teatro greco e una vista spettacolare sull'Etna. Giardini Naxos, invece, è più a livello del mare e offre spiagge sabbiose facilmente accessibili. Potreste soggiornare a Giardini Naxos, dove gli alberghi costano generalmente meno, e fare delle gite a Taormina e nei dintorni.\n\nMi sembra un'idea fantastica. Per quanto riguarda gli spostamenti? È meglio noleggiare un'auto oppure usare i mezzi pubblici? Inoltre, mi chiedevo se conviene prenotare i biglietti per i siti archeologici in anticipo, dato che è agosto e mi aspetto molti turisti.\n\nPer gli spostamenti, il noleggio di un'auto è sicuramente la soluzione più flessibile, soprattutto se volete visitare anche Siracusa o la Valle dei Templi di Agrigento, che distano circa un'ora e mezza di strada. I mezzi pubblici esistono ma non sono sempre affidabili, in particolare nei mesi estivi quando ci sono molti turisti. Per quanto riguarda i biglietti dei siti, vi consiglio caldamente di prenotarli online con almeno due settimane di anticipo. In questo modo eviterete le code che ad agosto possono essere molto lunghe, soprattutto al teatro greco di Taormina.",
        questions: [
        {
          id: "listening_06_q1",
          type: "choice",
          question: "Quante persone compaiono nella famiglia del cliente?",
          options: ["Due persone", "Tre persone", "Quattro persone", "Cinque persone"],
          answer: 2,
          tip: "客户说 'Siamo in quattro, due adulti e due ragazzi'，注意数字 quattro 和后面的解释。"
        },
        {
          id: "listening_06_q2",
          type: "truefalse",
          question: "Il cliente vorrebbe una vacanza solo al mare senza visite culturali.",
          answer: false,
          tip: "客户说 'combini il mare con la visita di alcuni siti archeologici e storici'，说明既想去海边也想参观历史景点。"
        },
        {
          id: "listening_06_q3",
          type: "fill",
          question: "Taormina è famosa per il suo ____ greco e per una vista spettacolare sull'Etna.",
          answer: "teatro",
          tip: "旅行社提到 'il suo famoso teatro greco'，注意 teatro greco（希腊剧院）是固定说法。"
        },
        {
          id: "listening_06_q4",
          type: "choice",
          question: "Perché l'agente suggerisce di soggiornare a Giardini Naxos?",
          options: ["Perché è più vicina all'aeroporto", "Perché gli alberghi costano generalmente meno", "Perché ci sono più ristoranti", "Perché è una città più animata di sera"],
          answer: 1,
          tip: "旅行社说 'dove gli alberghi costano generalmente meno'，关键是 costano meno（花费更少）。"
        },
        {
          id: "listening_06_q5",
          type: "choice",
          question: "Cosa consiglia l'agente per gli spostamenti?",
          options: ["Usare i mezzi pubblici", "Noleggiare un'auto", "Partecipare a tour organizzati", "Usare i taxi"],
          answer: 1,
          tip: "旅行社说 'il noleggio di un'auto è sicuramente la soluzione più flessibile'，注意 flessibile（灵活的）这个词。"
        },
        {
          id: "listening_06_q6",
          type: "truefalse",
          question: "I mezzi pubblici in Sicilia sono sempre affidabili, soprattutto in estate.",
          answer: false,
          tip: "旅行社说 'non sono sempre affidabili, in particolare nei mesi estivi'，注意否定词 non。"
        },
        {
          id: "listening_06_q7",
          type: "fill",
          question: "L'agente consiglia di prenotare i biglietti online con almeno ____ settimane di anticipo.",
          answer: "due",
          tip: "旅行社说 'con almeno due settimane di anticipo'，due 是 2 的意大利语，注意 settimane di anticipo 的搭配。"
        }
      ]
    },

    // ==================== 7. 健康 ====================
    {
      id: "listening_07",
      title: "Dal medico di famiglia: sintomi e diagnosi",
      topic: "健康",
      level: "B2",
      transcript: "Dottore, da qualche settimana mi sento molto stanco, anche quando dormo a sufficienza. Inoltre, ultimamente ho perso l'appetito e ho perso anche qualche chilo senza motivo. Sono un po' preoccupato.\n\nCapisco. Da quanto tempo manifesta questi sintomi? Mi descriva esattamente cosa sente. Ha notato altri cambiamenti, come per esempio sudorazione notturna, febbre occasionale o dolori muscolari?\n\nDirei da circa tre settimane. No, la febbre non l'ho avuta, però a volte sento un po' di dolore al petto quando respiro profondamente. Questo mi preoccupa un po'.\n\nVedo. Le consiglio di fare alcuni esami del sangue per verificare la situazione. Nel frattempo, le prescrivo anche un integratore di ferro, perché dai sintomi che mi descrive potrebbe avere una leggera anemia. Torni tra dieci giorni con gli esiti degli esami e faremo il punto della situazione. Se entro due settimane non noterà miglioramenti, le farò fare una radiografia del torace per escludere altre problematiche.\n\nVa bene, dottore. Un'ultima domanda: devo cambiare qualcosa nella mia alimentazione nel frattempo?\n\nSì, le consiglio di mangiare più cibi ricchi di ferro, come spinaci, legumi e carne rossa. Inoltre, cerchi di riposare adeguatamente e eviti sforzi fisici eccessivi. Niente alcol e niente sigarette, almeno fino a quando non avremo i risultati degli esami.",
      questions: [
        {
          id: "listening_07_q1",
          type: "choice",
          question: "Da quanto tempo il paziente manifesta i sintomi?",
          options: ["Da una settimana", "Da due settimane", "Da tre settimane", "Da un mese"],
          answer: 2,
          tip: "患者说 'direi da circa tre settimane'，注意 circa（大约）和 tre settimane（三周）。"
        },
        {
          id: "listening_07_q2",
          type: "truefalse",
          question: "Il paziente ha avuto la febbre nelle ultime settimane.",
          answer: false,
          tip: "医生问有没有发烧，患者的回答是 'No, la febbre non l'ho avuta'，明确表示没有发烧。"
        },
        {
          id: "listening_07_q3",
          type: "fill",
          question: "Il medico prescrive un integratore di ____ perché potrebbe avere una leggera anemia.",
          answer: "ferro",
          tip: "医生说 'un integratore di ferro'，ferro（铁）是治疗贫血的关键营养素。"
        },
        {
          id: "listening_07_q4",
          type: "choice",
          question: "Cosa farà il paziente tra dieci giorni?",
          options: ["Una radiografia del torace", "Una visita specialistica", "Tornare dal medico con gli esiti degli esami", "Un ricovero in ospedale"],
          answer: 2,
          tip: "医生说 'Torni tra dieci giorni con gli esiti degli esami'，注意检查结果用 esiti。"
        },
        {
          id: "listening_07_q5",
          type: "truefalse",
          question: "Il medico consiglia di mangiare più cibi ricchi di ferro come pesce e frutta.",
          answer: false,
          tip: "医生建议吃菠菜、豆类和红肉（spinaci, legumi e carne rossa），不是鱼和水果。"
        },
        {
          id: "listening_07_q6",
          type: "fill",
          question: "Il medico consiglia di evitare ____ e sigarette fino ai risultati degli esami.",
          answer: "alcol",
          tip: "医生说 'Niente alcol e niente sigarette'，注意 alcol（酒）的拼写不带 accent。"
        }
      ]
    },

    // ==================== 8. 科技 ====================
    {
      id: "listening_08",
      title: "Presentazione di un nuovo smartphone al tecnologia",
      topic: "科技",
      level: "B2",
      transcript: "Benvenuti alla presentazione del nostro ultimo smartphone, il nuovo Model X Pro. Come potete vedere, questo dispositivo ha un design elegante con uno schermo AMOLED da 6,7 pollici che offre colori vividi e neri profondi. La risoluzione è di 3200 x 1440 pixel, la più alta mai vista su uno smartphone.\n\nPassiamo ora alla fotocamera. Il Model X Pro è dotato di un sistema a quattro fotocamere posteriori, con un sensore principale da 108 megapixel. Questo vi permetterà di scattare foto incredibili anche in condizioni di scarsa illuminazione. Inoltre, abbiamo introdotto una nuova funzione di intelligenza artificiale che ottimizza automaticamente le impostazioni in base alla scena.\n\nPer quanto riguarda la batteria, abbiamo integrato una batteria da 5000 mAh che garantisce un'autonomia di due giorni con un uso normale. E con la nostra nuova tecnologia di ricarica rapida da 65 watt, potrete caricare il telefono al 100% in soli 35 minuti.\n\nIl processore è il nostro ultimo modello Octa-core, che garantisce prestazioni il 30% superiori rispetto alla generazione precedente. Questo rende il Model X Pro perfetto per il gaming e per le applicazioni più esigenti.\n\nIl dispositivo sarà disponibile a partire dal prossimo mese in tre colorazioni: nero, argento e blu. Il prezzo di lancio sarà di 999 euro, con la possibilità di preordinarlo già da domani sul nostro sito web.",
      questions: [
        {
          id: "listening_08_q1",
          type: "choice",
          question: "Quante fotocamere posteriori ha il nuovo smartphone?",
          options: ["Due", "Tre", "Quattro", "Cinque"],
          answer: 2,
          tip: "演讲者说 'un sistema a quattro fotocamere posteriori'，quattro 是 4。"
        },
        {
          id: "listening_08_q2",
          type: "fill",
          question: "Il sensore principale della fotocamera ha ____ megapixel.",
          answer: "108",
          tip: "注意听数字，演讲者说 'sensore principale da 108 megapixel'，108 读作 centootto。"
        },
        {
          id: "listening_08_q3",
          type: "truefalse",
          question: "La batteria garantisce un'autonomia di tre giorni con un uso normale.",
          answer: false,
          tip: "演讲者说 'un'autonomia di due giorni'，不是三天。注意区分 due 和 tre。"
        },
        {
          id: "listening_08_q4",
          type: "choice",
          question: "Quanti watt ha la tecnologia di ricarica rapida?",
          options: ["35 watt", "50 watt", "65 watt", "100 watt"],
          answer: 2,
          tip: "演讲者明确说 'ricarica rapida da 65 watt'，65 读作 sessantacinque。"
        },
        {
          id: "listening_08_q5",
          type: "fill",
          question: "Il processore garantisce prestazioni il 30% ____ rispetto alla generazione precedente.",
          answer: "superiori",
          tip: "演讲者说 'prestazioni il 30% superiori'，注意比较级 superiori（更高）的用法。"
        },
        {
          id: "listening_08_q6",
          type: "choice",
          question: "Qual è il prezzo di lancio del nuovo smartphone?",
          options: ["799 euro", "899 euro", "999 euro", "1099 euro"],
          answer: 2,
          tip: "演讲者说 'Il prezzo di lancio sarà di 999 euro'，注意数字 999 读作 novecentonovantanove。"
        }
      ]
    },

    // ==================== 9. 文化 ====================
    {
      id: "listening_09",
      title: " visita guidata agli Uffizi di Firenze",
      topic: "文化",
      level: "B2",
      transcript: "Benvenuti alla Galleria degli Uffizi! Io sono la vostra guida turistica per oggi. La Galleria degli Uffizi è uno dei musei d'arte più importanti al mondo e raccoglie capolavori dal XIII al XVIII secolo. Oggi vi condurrò attraverso le sale più significative.\n\nLa nostra visita inizia nella sala dedicata a Giotto, il grande pittore del Duecento. Qui potete ammirare la celebre Maestà, un'opera che ha rivoluzionato la pittura medievale introducendo un maggior realismo nelle figure.\n\nProseguendo, troverete la sala dedicata a Leonardo da Vinci, dove sono esposte due opere minori ma di grande interesse: l'Annunciazione e l'Adorazione dei Magi. Questi dipinti mostrano la geniale capacità di Leonardo nello sfumare i contorni e creare atmosfere suggestive.\n\nLa sala successiva è dedicata a Michelangelo, con il celebre Tondo Doni, un'opera a tema sacro che dimostra la maestria del artista nella rappresentazione del corpo umano.\n\nInfine, non perdetevi la sala del Botticelli, dove potete ammirare La Primavera e La Nascita di Venere, due capolavori del Rinascimento italiano che raffigurano miti classici con straordinaria eleganza. La Primavera raffigura Venere tra le Grazie e Amore, circondata da fiori e piante simboliche.\n\nAvete circa due ore per visitare il museo in autonomia. Ricordate che la biglietteria chiude un'ora prima della chiusura del museo. Buona visita!",
      questions: [
        {
          id: "listening_09_q1",
          type: "choice",
          question: "Quale epoca coprono le opere della Galleria degli Uffizi?",
          options: ["Dal X al XV secolo", "Dal XIII al XVIII secolo", "Dal XV al XX secolo", "Dal XIV al XIX secolo"],
          answer: 1,
          tip: "导游说 'capolavori dal XIII al XVIII secolo'，即 13 世纪到 18 世纪。"
        },
        {
          id: "listening_09_q2",
          type: "truefalse",
          question: "La Maestà di Giotto ha introdotto un maggior realismo nella pittura medievale.",
          answer: true,
          tip: "导游说 'ha rivoluzionato la pittura medievale introducendo un maggior realismo'，抓住关键词 realismo。"
        },
        {
          id: "listening_09_q3",
          type: "fill",
          question: "Nella sala di Leonardo potete ammirare l'Annunciazione e l'Adorazione dei ____.",
          answer: "Mag i",
          tip: "注意听 'Adorazione dei Magi'，这是《三博士朝圣》的意大利语说法，Magi 需要大写。"
        },
        {
          id: "listening_09_q4",
          type: "choice",
          question: "Come si chiama l'opera di Michelangelo esposta nella sala?",
          options: ["La Creazione di Adamo", "Il Tondo Doni", "La Pietà", "Il Giudizio Universale"],
          answer: 1,
          tip: "导游明确说 'il celebre Tondo Doni'，Tondo 是圆形画幅，Doni 是委托人的姓氏。"
        },
        {
          id: "listening_09_q5",
          type: "fill",
          question: "I due capolavori di Botticelli sono La Primavera e La Nascita di ____.",
          answer: "Venere",
          tip: "《维纳斯的诞生》是 Botticelli 的代表作，Venere（维纳斯）是罗马神话中的爱神。"
        },
        {
          id: "listening_09_q6",
          type: "choice",
          question: "Quanto tempo hanno i visitatori per esplorare il museo in autonomia?",
          options: ["Un'ora", "Due ore", "Tre ore", "Quattro ore"],
          answer: 1,
          tip: "导游说 'Avete circa due ore per visitare il museo in autonomia'，注意 circa（大约）。"
        }
      ]
    },

    // ==================== 10. 日常对话 ====================
    {
      id: "listening_10",
      title: "Conversazione telefonica: prenotazione appuntamento",
      topic: "日常对话",
      level: "B2",
      transcript: "Studio dentistico Dottor Bianchi, buongiorno. Sono la segretaria Carla. Come posso aiutarla?\n\nBuongiorno! Vorrei prenotare un appuntamento per una visita di controllo. Sono un paziente del dottor Bianchi, mi chiamo Paolo Rossi.\n\nBuongiorno signor Rossi! Cerco subito nel sistema. Vedo che l'ultima sua visita risale a otto mesi fa. Che tipo di problema ha? Desidera solo un controllo di routine o ha qualche disturbo specifico?\n\nIn realtà ultimamente sento un po' di dolore quando mangio cibi freddi o bevande calde. Sembra provenire dal molare in alto a destra. Potrebbe essere un problema di sensibilità dentale?\n\nCapisco. In questo caso le consiglio di prenotare una visita ordinaria, non di urgenza. Ho disponibilità martedì prossimo alle ore 10:30 oppure mercoledì alle ore 16:00. Quale orario preferisce?\n\nIl martedì alle 10:30 va bene.Quanto tempo prima devo presentarmi in studio?\n\nLe consiglio di arrivare una quindicina di minuti prima per compilare il modulo anamnestico, soprattutto se è la prima volta che viene quest'anno. Porti con sé la tessera sanitaria e, se ha fatto radiografie di recente, le porti anche quelle.\n\nPerfetto, grazie mille. Arriverò in anticipo. Buongiorno!\n\nPrego, buongiorno e a martedì!",
      questions: [
        {
          id: "listening_10_q1",
          type: "choice",
          question: "Chi è il paziente che chiama?",
          options: ["Carla Bianchi", "Paolo Rossi", "Mario Bianchi", "Luigi Rossi"],
          answer: 1,
          tip: "患者说 'mi chiamo Paolo Rossi'，注意名字和姓氏的完整说法。"
        },
        {
          id: "listening_10_q2",
          type: "truefalse",
          question: "L'ultima visita del paziente è stata sei mesi fa.",
          answer: false,
          tip: "秘书说 'l'ultima sua visita risale a otto mesi fa'，是 8 个月，不是 6 个月。"
        },
        {
          id: "listening_10_q3",
          type: "fill",
          question: "Il paziente sente dolore quando mangia cibi freddi o beve bevende ____.",
          answer: "calde",
          tip: "患者说 'cibi freddi o bevande calde'，注意 calde（热的）与 freddi（冷的）相对。"
        },
        {
          id: "listening_10_q4",
          type: "choice",
          question: "Quale orario viene scelto per l'appuntamento?",
          options: ["Martedì alle 10:30", "Mercoledì alle 16:00", "Giovedì alle 10:30", "Venerdì alle 16:00"],
          answer: 0,
          tip: "患者选择了 'Il martedì alle 10:30 va bene'，注意选择的是第一个选项。"
        },
        {
          id: "listening_10_q5",
          type: "fill",
          question: "Il paziente deve arrivare ____ minuti prima per compilare il modulo.",
          answer: "quindici",
          tip: "秘书说 'una quindicina di minuti prima'，quindicina 意为约 15 分钟。"
        },
        {
          id: "listening_10_q6",
          type: "choice",
          question: "Cosa deve portare il paziente oltre alla tessera sanitaria?",
          options: ["Il passaporto", "Le radiografie recenti", "La carta di credito", "Una lettera del medico"],
          answer: 1,
          tip: "秘书说 'se ha fatto radiografie di recente, le porti anche quelle'，抓住关键词 radiografie。"
        }
      ]
    },

    // ==================== 11. 新闻播报 ====================
    {
      id: "listening_11",
      title: "Telegiornale: inaugurazione nuova linea metropolitana",
      topic: "新闻播报",
      level: "B2",
      transcript: "Buonasera, sono le ore 13:00 e questo è il TG1. Oggi è un giorno importante per la città di Roma: è stata inaugurata la nuova linea C della metropolitana. Il presidente della Regione Lazio, insieme al sindaco di Roma, ha tagliato il nastro questa mattina alla stazione San Giovanni.\n\nLa nuova linea collega il quartiere di San Giovanni a quello di Montecompatri, passando per il centro storico. Sono previste 22 stazioni in totale, di cui 8 permettono l'interscambio con le linee A e B. Il viaggio completo da un estremo all'altro dura circa 35 minuti.\n\nI treni della linea C sono i più moderni d'Italia, dotati di aria condizionata, connessione Wi-Fi gratuita e display informativi in tempo reale. Ogni treno può trasportare fino a 1200 passeggeri.\n\nLe corse partiranno dalle 5:30 del mattino fino alle 23:30, con una frequenza di un treno ogni 5 minuti nelle ore di punta e ogni 8 minuti nelle ore non di punta. Il biglietto costa come una corsa normale sulla metropolitana, quindi 1,50 euro per 100 minuti di viaggio.\n\nIl sindaco ha dichiarato che questa nuova linea ridurrà il traffico cittadino del 15% e contribuirà a migliorare la qualità dell'aria. I lavori sono durati quasi dieci anni e sono costati circa 3 miliardi di euro. Passiamo ora alle notizie sportive.",
      questions: [
        {
          id: "listening_11_q1",
          type: "choice",
          question: "Quale linea metropolitana è stata inaugurata oggi a Roma?",
          options: ["Linea A", "Linea B", "Linea C", "Linea D"],
          answer: 2,
          tip: "新闻明确说 'inaugurata la nuova linea C della metropolitana'，注意 line C 的说法。"
        },
        {
          id: "listening_11_q2",
          type: "fill",
      question: "La nuova linea collega San Giovanni a ____.",
          answer: "Montecompatri",
          tip: "新闻说 'il quartiere di San Giovanni a quello di Montecompatri'，注意地名首字母大写。"
        },
        {
          id: "listening_11_q3",
          type: "truefalse",
          question: "Il viaggio completo dura circa 50 minuti.",
          answer: false,
          tip: "新闻说 'dura circa 35 minuti'，不是 50 分钟。注意区分数字 35 和 50。"
        },
        {
          id: "listening_11_q4",
          type: "choice",
          question: "Quanti passeggeri può trasportare ogni treno?",
          options: ["800 passeggeri", "1000 passeggeri", "1200 passeggeri", "1500 passeggeri"],
          answer: 2,
          tip: "新闻说 'ogni treno può trasportare fino a 1200 passeggeri'，注意 fino a（最多）。"
        },
        {
          id: "listening_11_q5",
          type: "fill",
          question: "Il biglietto costa ____ euro per 100 minuti di viaggio.",
          answer: "1,50",
          tip: "新闻说 '1,50 euro'，注意意大利语中小数点用逗号表示，读作 uno virgola cinquanta。"
        },
        {
          id: "listening_11_q6",
          type: "choice",
          question: "Secondo il sindaco, il traffico cittadino si ridurrà del?",
          options: ["5%", "10%", "15%", "20%"],
          answer: 2,
          tip: "市长说 'ridurrà il traffico cittadino del 15%'，15% 读作 quindici percento。"
        }
      ]
    },

    // ==================== 12. 工作面试 ====================
    {
      id: "listening_12",
      title: "Colloquio di lavoro: posizione di sviluppatore software",
      topic: "工作面试",
      level: "B2",
      transcript: "Buongiorno, si accomodi. Sono il responsabile delle risorse umane. Prima di tutto, grazie per aver risposto al nostro annuncio. Come si presenta? Mi parli un po' di lei.\n\nBuongiorno! Mi chiamo Alessandra, ho 28 anni e mi sono laureata in Informatica all'Università di Pisa tre anni fa. Da allora lavoro come sviluppatore full-stack presso un'azienda che si occupa di e-commerce. Mi occupo principalmente di sviluppo in JavaScript e Python, e ho esperienza con vari framework come React e Django.\n\nInteressante. Vedo che ha lavorato su progetti di e-commerce. Mi può descrivere un progetto di cui va particolarmente orgogliosa?\n\nCerto. L'anno scorso ho guidato un team di cinque persone per sviluppare una nuova piattaforma di vendita online per un cliente del settore fashion. Il progetto aveva una scadenza molto serrata, tre mesi, ma siamo riusciti a completarlo in tempo. La piattaforma ha aumentato le vendite online del cliente del 40% nei primi sei mesi dopo il lancio. Sono stata molto orgogliosa di questo risultato.\n\nOttimo. E quali sono le sue competenze principali? E cosa cerca in un nuovo ambiente lavorativo?\n\nLe mie competenze principali sono la capacità di problem solving e il lavoro di squadra. Mi adatto facilmente a nuove tecnologie e amo imparare cose nuove. In un nuovo ambiente cerco soprattutto sfide professionali che mi permettano di crescere e collaborare con colleghi qualificati. Sono anche disponibile a lavorare da remoto due giorni a settimana, se necessario.\n\nPerfetto. Le faremo sapere entro la fine della settimana il risultato della selezione. Ha qualche domanda?",
      questions: [
        {
          id: "listening_12_q1",
          type: "choice",
          question: "Dove si è laureata la candidato?",
          options: ["All'Università di Roma", "All'Università di Milano", "All'Università di Pisa", "All'Università di Torino"],
          answer: 2,
          tip: "候选人说 'mi sono laureata in Informatica all'Università di Pisa'，注意大学名称。"
        },
        {
          id: "listening_12_q2",
          type: "truefalse",
          question: "La candidato ha esperienza con React ma non con Django.",
          answer: false,
          tip: "候选人说 'ho esperienza con vari framework come React e Django'，两者都有经验。"
        },
        {
          id: "listening_12_q3",
          type: "fill",
          question: "La candidato ha guidato un team di ____ persone per il progetto e-commerce.",
          answer: "cinque",
          tip: "她说 'ho guidato un team di cinque persone'，cinque 是 5 的意大利语。"
        },
        {
          id: "listening_12_q4",
          type: "choice",
          question: "Di quanto sono aumentate le vendite online nei primi sei mesi?",
          options: ["Del 20%", "Del 30%", "Del 40%", "Del 50%"],
          answer: 2,
          tip: "候选人说 'ha aumentato le vendite... del 40%'，40 读作 quaranta。"
        },
        {
          id: "listening_12_q5",
          type: "fill",
          question: "Le due competenze principali della candidato sono problem solving e lavoro di ____.",
          answer: "squadra",
          tip: "她说 'le mie competenze principali sono la capacità di problem solving e il lavoro di squadra'。"
        },
        {
          id: "listening_12_q6",
          type: "choice",
          question: "Quanti giorni a settimana è disponibile a lavorare da remoto?",
          options: ["Un giorno", "Due giorni", "Tre giorni", "Quattro giorni"],
          answer: 1,
          tip: "她说 'disponibile a lavorare da remoto due giorni a settimana'，注意是每周两天。"
        }
      ]
    },

    // ==================== 13. 校园场景 ====================
    {
      id: "listening_13",
      title: "Lezione universitaria: introduzione all'economia",
      topic: "校园场景",
      level: "B2",
      transcript: "Buongiorno a tutti! Oggi iniziamo il nostro corso di Introduzione all'Economia. Prima di tutto, voglio spiegarvi cosa studieremo questo semestre e come verrà valutata la vostra preparazione.\n\nL'economia è una scienza sociale che studia come le società gestiscono le risorse scarse per produrre beni e servizi e come questi vengono distribuiti tra i membri della società. Si divide in due grandi branche: microeconomia e macroeconomia.\n\nLa microeconomia analizza il comportamento dei singoli agenti economici, come consumatori e imprese, e come questi prendono decisioni riguardo a prezzi, produzione e consumo. La macroeconomia, invece, studia l'economia nel suo insieme, analizzando fenomeni come il PIL, l'inflazione, la disoccupazione e la politica monetaria.\n\nPer quanto riguarda il programma, traceremo prima le basi della teoria economica, poi passeremo ai mercati e ai meccanismi di formazione dei prezzi. Infine, analizzeremo alcuni temi di attualità economica, come la globalizzazione e i mercati finanziari.\n\nLa valutazione consiste in un esame scritto alla fine del corso, che vale il 70% del voto finale, e un progetto di gruppo su un tema a scelta, che vale il 30%. Sono previsti anche due esoneri durante il semestre, che possono sostituire l'esame scritto se superati con successo.\n\nAvete domande fin qui?",
      questions: [
        {
          id: "listening_13_q1",
          type: "choice",
          question: "Cosa studia l'economia?",
          options: ["Solo il comportamento delle imprese", "Come le società gestiscono le risorse scarse", "Solo i prezzi dei beni", "Solo la distribuzione della ricchezza"],
          answer: 1,
          tip: "教授说 'studia come le società gestiscono le risorse scarse'，抓住关键词 risorse scarse（稀缺资源）。"
        },
        {
          id: "listening_13_q2",
          type: "truefalse",
          question: "La microeconomia studia l'economia nel suo insieme.",
          answer: false,
          tip: "教授说 'La macroeconomia... studia l'economia nel suo insieme'，微观看个人，宏观看整体。"
        },
        {
          id: "listening_13_q3",
          type: "fill",
          question: "La macroeconomia analizza fenomeni come il PIL, l'inflazione, la ____ e la politica monetaria.",
          answer: "disoccupazione",
          tip: "宏观经济研究四大指标：PIL（国内生产总值）、inflazione（通货膨胀）、disoccupazione（失业）、politica monetaria（货币政策）。"
        },
        {
          id: "listening_13_q4",
          type: "choice",
          question: "Quanto vale l'esame scritto sul voto finale?",
          options: ["Il 50%", "Il 60%", "Il 70%", "L'80%"],
          answer: 2,
          tip: "教授说 'un esame scritto... che vale il 70% del voto finale'，70 读作 settanta。"
        },
        {
          id: "listening_13_q5",
          type: "fill",
          question: "Il progetto di gruppo vale il ____% del voto finale.",
          answer: "30",
          tip: "项目占 30%，与考试 70% 相加为 100%。注意数字 trenta。"
        },
        {
          id: "listening_13_q6",
          type: "choice",
          question: "Cosa possono sostituire l'esame scritto se superati?",
          options: ["Il progetto di gruppo", "Due esoneri durante il semestre", "Una presentazione orale", "Un esame orale"],
          answer: 1,
          tip: "教授说 'Sono previsti anche due esoneri... che possono sostituire l'esame scritto'，注意 esoneri（免试）。"
        }
      ]
    },

    // ==================== 14. 购物 ====================
    {
      id: "listening_14",
      title: "In negozio di abbigliamento: consulenza styl personale",
      topic: "购物",
      level: "B2",
      transcript: "Buongiorno! Benvenuta nel nostro negozio. Desidera qualcosa in particolare o ha bisogno di una consulenza?\n\nBuongiorno! In realtà sto cercando un abito per un'occasione speciale, un matrimonio a cui devo partecipare tra due settimane. Non so bene cosa scegliere, sono un po' indecisa.\n\nCapisco perfettamente! Che tipo di matrimonio sarà? Formale o più informale? E in che luogo si svolge?\n\nIl matrimonio è di sera, in una villa storica in campagna. L'abito da sposa sarà classico, quindi le invitate dovranno vestire in modo elegante ma non troppo formale, per non rubare la scena alla sposa.\n\nPerfetto! Per questo tipo di evento le consiglierei un abito midi in tessuto pregiato, magari in seta o in pizzo. Abbiamo appena ricevuto una nuova collezione con colori molto eleganti. Che colori preferisce? Predilige colori neutri o vuole osare qualcosa di più vivace?\n\nDi solito preferisco i colori neutri, ma per questa occasione pensavo a qualcosa di più particolare. Ho visto su una rivista che il verde smeraldo è molto di moda quest'anno.\n\nOttima scelta! Il verde smeraldo è un colore sofisticato che sta bene a quasi tutte le carnagioni. Abbiamo proprio un abito midi in seta verde smeraldo, con una linea a trapezio molto romantica. Vuole provarlo?\n\nSì, grazie! E per quanto riguarda gli accessori? Che scarpe e borsa consiglia?\n\nPer un abito del genere, le suggerisco scarpe con tacco medio in tono gold o nero, e una borsa piccola coordinata. Se desidera, abbiamo anche una selezione di gioielli discreti che completerebbero perfettamente l'outfit.",
      questions: [
        {
          id: "listening_14_q1",
          type: "choice",
          question: "Per quale occasione la cliente cerca un abito?",
          options: ["Per una festa di compleanno", "Per un matrimonio", "Per una cena di lavoro", "Per un colloquio"],
          answer: 1,
          tip: "客户说 'un matrimonio a cui devo partecipare'，抓住关键词 matrimonio。"
        },
        {
          id: "listening_14_q2",
          type: "truefalse",
          question: "Il matrimonio si svolge in un hotel in centro città.",
          answer: false,
          tip: "客户说 'in una villa storica in campagna'，是在乡间的历史别墅，不是市中心酒店。"
        },
        {
          id: "listening_14_q3",
          type: "fill",
          question: "La cliente prefersce un abito in ____ smeraldo, un colore molto di moda quest'anno.",
          answer: "verde",
          tip: "客户说 'il verde smeraldo è molto di moda'，注意 verde（绿色）和 smeraldo（祖母绿）的搭配。"
        },
        {
          id: "listening_14_q4",
          type: "choice",
          question: "Che tipo di abito consiglia il commesso?",
          options: ["Un abito lungo", "Un abito midi in seta o pizzo", "Un abito corto", "Un abito sportivo"],
          answer: 1,
          tip: "店员说 'un abito midi in tessuto pregiato, magari in seta o in pizzo'，注意 midi（中长款）。"
        },
        {
          id: "listening_14_q5",
          type: "fill",
          question: "Il commesso consiglia scarpe con tacco ____ in tono gold o nero.",
          answer: "medio",
          tip: "店员说 'scarpe con tacco medio'，tacco medio（中跟鞋）是正式场合的常见选择。"
        },
        {
          id: "listening_14_q6",
          type: "choice",
          question: "Cosa consiglia il commesso per completare l'outfit?",
          options: ["Una borsa grande", "Gioielli discreti", "Un cappello", "Una cintura larga"],
          answer: 1,
          tip: "店员说 'abbiamo anche una selezione di gioielli discreti che completerebbero perfettamente l'outfit'。"
        }
      ]
    },

    // ==================== 15. 旅行 ====================
    {
      id: "listening_15",
      title: "All'aeroporto:check-in e informazioni di viaggio",
      topic: "旅行",
      level: "B2",
      transcript: "Buongiorno! Benvenuto all'aeroporto di Fiumicino. Dove deve viaggiare oggi?\n\nBuongiorno! Devo partire per New York, volo AZ608 delle 11:30. È il momento di fare il check-in?\n\nCertamente. Mi mostra il suo passaporto e il biglietto, per favore? Ha bagagli da stiva?\n\nEcco i documenti. Sì, ho una valigia da 23 chili e un bagaglio a mano.\n\nPerfetto. Ledo il check-in. Ha preferenze per il posto sull'aereo? Corridoio o finestrino?\n\nUn posto al corridoio, per favore. Inoltre, mi chiedevo: devo fare scalo a Francoforte o il volo è diretto?\n\nIl volo AZ608 è un collegamento diretto, senza scali. La durata del volo è di circa 9 ore e 30 minuti. Atterrerà all'aeroporto JFK di New York. Mi raccomando, controlli che nella valigia non ci siano oggetti vietati come liquidi superiori a 100 millilitri o oggetti appuntiti.\n\nVa bene, grazie. Un'altra domanda: a che ora devo presentarmi al gate?\n\nLe consiglio di presentarsi al gate almeno 45 minuti prima della partenza, quindi entro le 10:45. Può trovare il gate indicato sullo schermo nella sala d'attesa. Buon viaggio!\n\nGrazie mille!",
      questions: [
        {
          id: "listening_15_q1",
          type: "choice",
          question: "Qual è la destinazione del passeggero?",
          options: ["Londra", "Parigi", "New York", "Berlino"],
          answer: 2,
          tip: "乘客说 'partire per New York'，注意 New York 需要用介词 per。"
        },
        {
          id: "listening_15_q2",
          type: "truefalse",
          question: "Il volo ha uno scalo a Francoforte.",
          answer: false,
          tip: "工作人员说 'è un collegamento diretto, senza scali'，是直飞，没有经停。"
        },
        {
          id: "listening_15_q3",
          type: "fill",
          question: "Il volo dura circa 9 ore e ____ minuti.",
          answer: "30",
          tip: "工作人员说 'circa 9 ore e 30 minuti'，注意数字 trenta。"
        },
        {
          id: "listening_15_q4",
          type: "choice",
          question: "Dove atterrerà l'aeroporto?",
          options: ["All'aeroporto di LaGuardia", "All'aeroporto JFK", "All'aeroporto di Newark", "All'aeroporto di Boston"],
          answer: 1,
          tip: "工作人员说 'atterrerà all'aeroporto JFK di New York'，JFK 是纽约的主要国际机场。"
        },
        {
          id: "listening_15_q5",
          type: "fill",
          question: "Il passeggero deve presentarsi al gate almeno ____ minuti prima della partenza.",
          answer: "45",
          tip: "工作人员说 'almeno 45 minuti prima'，quarantacinque 是 45 的意大利语。"
        },
        {
          id: "listening_15_q6",
          type: "choice",
          question: "Che posto preferisce il passeggero?",
          options: ["Finestrino", "Corridoio", "Centrale", "Non ha preferenze"],
          answer: 1,
          tip: "乘客说 'Un posto al corridoio, per favore'，corridoio（过道）是常用说法。"
        }
      ]
    },

    // ==================== 16. 健康 ====================
    {
      id: "listening_16",
      title: "In palestra: consigli per mantenersi in forma",
      topic: "健康",
      level: "B2",
      transcript: "Ciao Mario! È un po' che non ti vedo in palestra. Come va il tuo programma di allenamento?\n\nCiao Luca! In realtà sono stato fermo per due settimane perché avevo un po' di mal di schiena. Oggi volevo ricominciare, ma non so bene da dove ripartire.\n\nCapisco. Prima di tutto, ti consiglio di fare un po' di stretching per riattivare i muscoli. Poi, per ricominciare, ti suggerisco di iniziare con esercizi leggeri, magari cardio a bassa intensità come la cyclette o il tapis roulant. Ti conviene evitare i pesi per almeno una settimana, per non sforzare la schiena.\n\nVa bene, seguirò il tuo consiglio. Ma a lungo termine, quale programma mi consiglieresti per perdere qualche chilo? Ormai si avvicina l'estate e vorrei rimettermi in forma.\n\nPer perdere peso, la cosa più importante è combinare attività aerobica con una dieta equilibrata. Ti consiglio di allenarti almeno tre volte a settimana, per circa 45-60 minuti每一次. Gli esercizi migliori sono quelli che fanno bruciare molte calorie, come la corsa, il nuoto o il cyclette.\n\nE per quanto riguarda l'alimentazione? Cosa dovrei mangiare?\n\nCerca di evitare cibi processati e bevande zuccherate. Preferisci proteine magre come pollo, pesce e legumi, insieme a molta verdura e frutta. Non dimenticare di bere almeno due litri di acqua al giorno. E soprattutto, niente saltare i pasti, soprattutto la colazione!",
      questions: [
        {
          id: "listening_16_q1",
          type: "choice",
          question: "Perché Mario non è venuto in palestra per due settimane?",
          options: ["Perché era in vacanza", "Perché aveva mal di schiena", "Perché era malato", "Perché viaggiava"],
          answer: 1,
          tip: "Mario 说 'sono stato fermo per due settimane perché avevo un po' di mal di schiena'。"
        },
        {
          id: "listening_16_q2",
          type: "truefalse",
          question: "Luca consiglia di iniziare subito con i pesi per riattivare i muscoli.",
          answer: false,
          tip: "Luca 说 'ti conviene evitare i pesi per almeno una settimana'，建议避免重量训练。"
        },
        {
          id: "listening_16_q3",
          type: "fill",
          question: "Per perdere peso, Luca consiglia di allenarsi almeno ____ volte a settimana.",
          answer: "tre",
          tip: "Luca 说 'allenarti almeno tre volte a settimana'，tre 是 3 的意大利语。"
        },
        {
          id: "listening_16_q4",
          type: "choice",
          question: "Quali esercizi sono consigliati per bruciare calorie?",
          options: ["Yoga e pilates", "La corsa, il nuoto o il cyclette", "Solo pesi", "Solo stretching"],
          answer: 1,
          tip: "Luca 列举了 'la corsa, il nuoto o il cyclette'，这些都是有氧运动。"
        },
        {
          id: "listening_16_q5",
          type: "fill",
          question: "Luca consiglia di bere almeno ____ litri di acqua al giorno.",
          answer: "due",
          tip: "Luca 说 'bere almeno due litri di acqua al giorno'，due 是 2。"
        },
        {
          id: "listening_16_q6",
          type: "choice",
          question: "Cosa consiglia Luca di non saltare?",
          options: ["Il pranzo", "La cena", "La colazione", "Lo spuntino"],
          answer: 2,
          tip: "Luca 说 'soprattutto, niente saltare i pasti, soprattutto la colazione'，早餐尤其重要。"
        }
      ]
    },

    // ==================== 17. 科技 ====================
    {
      id: "listening_17",
      title: "Assistenza tecnica: problema con il computer",
      topic: "科技",
      level: "B2",
      transcript: "Supporto tecnico IT, buongiorno. Sono Marco, come posso aiutarla?\n\nBuongiorno! Ho un problema con il mio computer portatile. Ieri sera stavo lavorando normalmente, ma stamattina quando l'ho acceso, lo schermo è rimasto nero. Non risponde a nessun comando.\n\nCapisco. Ha provato a riavviarlo? A volte un semplice riavvio può risolvere il problema. Prema il pulsante di accensione per dieci secondi per spegnerlo completamente, poi lo riaccenda.\n\nHo provato, ma non cambia nulla. Lo schermo resta nero.\n\nVediamo. Provi a collegare il computer a un monitor esterno, se ne ha uno a disposizione. Se sul monitor esterno l'immagine appare, significa che il problema potrebbe essere nella scheda video o nel display del portatile.\n\nNon ho un monitor esterno a casa. Posso provare qualcos'altro?\n\nAltra cosa: sente rumori provenire dal computer? Ha notato se la ventola si accende o se il disco rigido fa dei rumori strani?\n\nOra che ci penso, sento un leggero ronzio e la ventola sembra funzionare, perché esce aria calda. Ma dello schermo proprio non c'è segnale.\n\nIn questo caso, il problema potrebbe essere molto serio. Le consiglio di portare il computer in assistenza per una diagnosi più accurata. Abbiamo un centro di riparazione in via Garibaldi 15. Vuole che prenoti un appuntamento per domani mattina?\n\nSì, grazie. Domani mattina va bene. A che ora?\n\nDomani alle 9:00. Ricordi di portare il computer e, se possibile, anche il caricabatterie originale.\n\nPerfetto, grazie mille per l'aiuto.\n\nPrego, a domani!",
      questions: [
        {
          id: "listening_17_q1",
          type: "choice",
          question: "Qual è il problema del computer del cliente?",
          options: ["Non si accende", "Lo schermo resta nero", "È molto lento", "Non si connette a Internet"],
          answer: 1,
          tip: "客户说 'lo schermo è rimasto nero'，屏幕是黑的，没有任何显示。"
        },
        {
          id: "listening_17_q2",
          type: "truefalse",
          question: "Il riavvio del computer ha risolto il problema.",
          answer: false,
          tip: "客户说 'Ho provato, ma non cambia nulla'，重启没有解决问题。"
        },
        {
          id: "listening_17_q3",
          type: "fill",
          question: "Il tecnico consiglia di collegare il computer a un monitor ____ se disponibile.",
          answer: "esterno",
          tip: "technician 说 'collegare il computer a un monitor esterno'，esterno（外部的）是关键词。"
        },
        {
          id: "listening_17_q4",
          type: "choice",
          question: "Cosa funziona ancora nel computer secondo il cliente?",
          options: ["Il mouse", "La tastiera", "La ventola e esce aria calda", "Il touchpad"],
          answer: 2,
          tip: "客户说 'sentо un leggero ronzio e la ventola sembra funzionare, perché esce aria calda'。"
        },
        {
          id: "listening_17_q5",
          type: "fill",
          question: "Il centro di riparazione si trova in via Garibaldi ____.",
          answer: "15",
          tip: "technician 说 'in via Garibaldi 15'，注意数字 15 的读法是 quindici。"
        },
        {
          id: "listening_17_q6",
          type: "choice",
          question: "Cosa deve portare il cliente in assistenza oltre al computer?",
          options: ["Il mouse", "Il caricabatterie originale", "Gli altoparlanti", "La stampante"],
          answer: 1,
          tip: "technician 说 'porti il computer e, se possibile, anche il caricabatterie originale'。"
        }
      ]
    },

    // ==================== 18. 文化 ====================
    {
      id: "listening_18",
      title: "Presentazione di un festival di cinema a Roma",
      topic: "文化",
      level: "B2",
      transcript: "Buonasera a tutti e benvenuti alla conferenza stampa del Festival del Cinema di Roma! Sono il direttore artistico e oggi vi presenteremo il programma della dodicesima edizione, che si terrà dal 15 al 25 ottobre prossimi.\n\nQuest'anno il festival presenta un programma ricchissimo, con oltre 150 film provenienti da 40 paesi diversi. La sezione principale, 'Concorso Officine', ospita 12 film in anteprima mondiale, provenienti da registi emergenti di grande talento.\n\nMa la novità più importante di quest'anno è la sezione 'Visioni Latine', dedicata al cinema dell'America Latina. Cinque film in concorso, provenienti da Messico, Argentina, Brasile e Cile, che esplorano temi come l'immigrazione, l'identità culturale e le tradizioni popolari.\n\nNon mancheranno poi le retrospettive dedicate ai grandi maestri del cinema. Avremo una retrospettiva completa di Federico Fellini, in occasione del centenario della sua nascita, con tutti i suoi capolavori restaurati in alta definizione.\n\nIl festival ospiterà anche numerosi ospiti illustri. Tra gli altri, saranno presenti l'attore americano Tom Hanks e la regista italiana Isabella Rossellini, che terranno masterclass aperte al pubblico.\n\nI biglietti saranno in vendita dal primo ottobre sul nostro sito web e nelle biglietterie del cinema Barberini. I prezzi partono da 8 euro per la singola proiezione, con abbonamenti a partire da 50 euro per dieci film. Buona visione a tutti!",
      questions: [
        {
          id: "listening_18_q1",
          type: "choice",
          question: "Quando si terrà il Festival del Cinema di Roma?",
          options: ["Dal 5 al 15 ottobre", "Dal 15 al 25 ottobre", "Dal 25 ottobre al 5 novembre", "Dal 1 al 10 novembre"],
          answer: 1,
          tip: "导演说 'si terrà dal 15 al 25 ottobre prossimi'，注意日期的表达。"
        },
        {
          id: "listening_18_q2",
          type: "truefalse",
          question: "Quest'anno ci sono circa 100 film in programma.",
          answer: false,
          tip: "导演说 'oltre 150 film'，是 150 多部，不是 100 部。oltre 意为“超过”。"
        },
        {
          id: "listening_18_q3",
          type: "fill",
          question: "La sezione principale 'Concorso Officine' ospita ____ film in anteprima mondiale.",
          answer: "12",
          tip: "导演说 '12 film in anteprima mondiale'，dodici 是 12 的意大利语。"
        },
        {
          id: "listening_18_q4",
          type: "choice",
          question: "Quale paese NON è menzionato nella sezione 'Visioni Latine'?",
          options: ["Messico", "Argentina", "Colombia", "Cile"],
          answer: 2,
          tip: "导演列举了 Messico, Argentina, Brasile e Cile，没有提到 Colombia（哥伦比亚）。"
        },
        {
          id: "listening_18_q5",
          type: "fill",
          question: "La retrospettiva è dedicata a Federico Fellini in occasione del centenario della sua ____.",
          answer: "nascita",
          tip: "导演说 'in occasione del centenario della sua nascita'，centenario della nascita 意为“诞辰百年”。"
        },
        {
          id: "listening_18_q6",
          type: "choice",
          question: "Quanto costa l'abbonamento minimo per dieci film?",
          options: ["30 euro", "50 euro", "80 euro", "100 euro"],
          answer: 1,
          tip: "导演说 'abbonamenti a partire da 50 euro per dieci film'，注意 a partire da（起步价）。"
        }
      ]
    },

    // ==================== 19. 日常对话 ====================
    {
      id: "listening_19",
      title: "In banca: apertura di un conto corrente",
      topic: "日常对话",
      level: "B2",
      transcript: "Buongiorno! Desidero aprire un conto corrente. Cosa devo fare?\n\nBuongiorno! Benvenuta in Banca Intesa. Per aprire un conto corrente le occorrono alcuni documenti: un documento di identità valido, il codice fiscale, e una prova di residenza, come una bolletta utenza recente o un estratto conto bancario.\n\nHo con me la carta d'identità e il codice fiscale. Per la prova di residenza, va bene una bolletta della luce di due mesi fa?\n\nPerfetto, va benissimo. Ora le chiedo: che tipo di conto desidera? Abbiamo il conto base, gratuito per i minori di 30 anni e per chi riceve lo stipendio sul conto, con operazioni gratuite illimitate. Oppure il conto Plus, che prevede una commissione mensile di 5 euro ma include una carta di credito, un'assicurazione viaggi e accesso a servizi premium.\n\nIl conto base sembra perfetto per me, dato che ho 27 anni. Però vorrei sapere se posso avere anche una carta di debito per fare acquisti online.\n\nCerto! La carta di debito è inclusa gratuitamente nel conto base. Le arriverà a casa entro cinque giorni lavorativi insieme al PIN. Può attivare i servizi di home banking tramite la nostra app o sul sito web.\n\nOttimo! Un'ultima domanda: quali sono le commissioni per i prelievi agli ATM di altre banche?\n\nPer i prelievi agli sportelli automatici di Banca Intesa sono gratuiti. Per quelli di altre banche in Italia, sono previsti 2 euro per ogni operazione. All'estero la commissione è di 3,50 euro. Esiste anche un'opzione per eliminare queste commissioni, passando al conto Plus.\n\nCapisco. Per ora vado con il conto base, grazie.\n\nPerfetto! Compili questo modulo e firmi qui. Benvenuta in Banca Intesa!",
      questions: [
        {
          id: "listening_19_q1",
          type: "choice",
          question: "Quale documento NON è necessario per aprire il conto?",
          options: ["Documento di identità", "Codice fiscale", "Passaporto", "Prova di residenza"],
          answer: 2,
          tip: "柜员列出了身份证、税务代码和居住证明，没有提到护照 passaporto。"
        },
        {
          id: "listening_19_q2",
          type: "truefalse",
          question: "Il conto base è gratuito per tutti i clienti.",
          answer: false,
          tip: "柜员说 'gratuito per i minori di 30 anni e per chi riceve lo stipendio sul conto'，有条件限制。"
        },
        {
          id: "listening_19_q3",
          type: "fill",
          question: "Il conto Plus prevede una commissione mensile di ____ euro.",
          answer: "5",
          tip: "柜员说 'una commissione mensile di 5 euro'，cinque 是 5 的意大利语。"
        },
        {
          id: "listening_19_q4",
          type: "choice",
          question: "Quanti anni ha la cliente?",
          options: ["25 anni", "27 anni", "30 anni", "35 anni"],
          answer: 1,
          tip: "客户说 'ho 27 anni'，并且因此符合免费账户的条件。"
        },
        {
          id: "listening_19_q5",
          type: "fill",
          question: "La carta di debito arriverà a casa entro ____ giorni lavorativi.",
          answer: "cinque",
          tip: "柜员说 'entro cinque giorni lavorativi'，cinque 是 5。"
        },
        {
          id: "listening_19_q6",
          type: "choice",
          question: "Qual è la commissione per i prelievi agli ATM di altre banche in Italia?",
          options: ["1 euro", "2 euro", "3 euro", "Gratuito"],
          answer: 1,
          tip: "柜员说 '2 euro per ogni operazione'，注意每次操作的费用。"
        }
      ]
    },

    // ==================== 20. 新闻播报 ====================
    {
      id: "listening_20",
      title: "Telegiornale: crisi climatica e misure del governo",
      topic: "新闻播报",
      level: "B2",
      transcript: "Buonasera, sono le ore 20:00. La notizia principale di oggi riguarda le nuove misure annunciate dal governo per contrastare i cambiamenti climatici. Il ministro dell'Ambiente ha presentato un piano quinquennale che prevede investimenti per 20 miliardi di euro.\n\nIl piano prevede la graduale eliminazione delle centrali elettriche a carbone entro il 2030, sostituite da fonti rinnovabili come il solare e l'eolico. Inoltre, sono previsti incentivi per l'acquisto di auto elettriche, con un contributo statale che può arrivare fino a 6000 euro per veicoli a basse emissioni.\n\nPer quanto riguarda l'edilizia, il governo stanzia fondi per la riqualificazione energetica degli edifici pubblici e privati. Saranno stanziati 3 miliardi di euro per l'installazione di pannelli solari e per l'isolamento termico degli immobili, con l'obiettivo di ridurre i consumi energetici del 40% entro il 2028.\n\nIl ministro ha anche annunciato nuove misure per la protezione delle foreste e della biodiversità. Saranno piantati 50 milioni di alberi nei prossimi cinque anni, in particolare nelle aree urbane più inquinate.\n\nLe reazioni politiche sono state contrastanti. L'opposizione ha criticato il piano definendolo 'troppo ambizioso e costoso', mentre le associazioni ambientaliste lo hanno accolto favorevolmente, pur chiedendo azioni più immediate. Il presidente del Consiglio ha concluso la conferenza stampa dicendo che 'il futuro del nostro pianeta è una responsabilità che dobbiamo condividere tutti'.\n\nQuesta sera alle 23:00, approfondimento speciale sul tema con esperti e rappresentanti del mondo scientifico. Buonasera e buona serata.",
      questions: [
        {
          id: "listening_20_q1",
          type: "choice",
          question: "Qual è l'argomento principale della notizia?",
          options: ["Nuove misure contro i cambiamenti climatici", "Aumento dei prezzi dell'energia", "Costruzione di nuove centrali nucleari", "Riforma del sistema sanitario"],
          answer: 0,
          tip: "新闻开头就说 'le nuove misure annunciate dal governo per contrastare i cambiamenti climatici'。"
        },
        {
          id: "listening_20_q2",
          type: "truefalse",
          question: "Le centrali elettriche a carbone saranno eliminate entro il 2025.",
          answer: false,
          tip: "新闻说 'eliminazione delle centrali elettriche a carbone entro il 2030'，是 2030 年，不是 2025。"
        },
        {
          id: "listening_20_q3",
          type: "fill",
          question: "Il contributo statale per l'acquisto di auto elettriche può arrivare fino a ____ euro.",
          answer: "6000",
          tip: "新闻说 'un contributo statale che può arrivare fino a 6000 euro'，seimila 是 6000。"
        },
        {
          id: "listening_20_q4",
          type: "choice",
          question: "Qual è l'obiettivo di riduzione dei consumi energetici entro il 2028?",
          options: ["Del 20%", "Del 30%", "Del 40%", "Del 50%"],
          answer: 2,
          tip: "新闻说 'ridurre i consumi energetici del 40% entro il 2028'，40 读作 quaranta。"
        },
        {
          id: "listening_20_q5",
          type: "fill",
          question: "Saranno piantati 50 milioni di ____ nei prossimi cinque anni.",
          answer: "alberi",
          tip: "新闻说 'saranno piantati 50 milioni di alberi'，alberi（树）是复数形式。"
        },
        {
          id: "listening_20_q6",
          type: "choice",
          question: "Come hanno reagito le associazioni ambientaliste al piano?",
          options: ["Lo hanno criticato", "Lo hanno accolto favorevolmente", "Non hanno espresso parere", "Lo hanno definito troppo costoso"],
          answer: 1,
          tip: "新闻说 'le associazioni ambientaliste lo hanno accolto favorevolmente'，尽管也提出了更多行动的请求。"
        }
      ]
    },

    // ==================== 21. 健康讲座 ====================
    {
      id: "listening_21",
      title: " Conferenza sulla sana alimentazione",
      topic: "健康讲座",
      level: "B2",
      transcript: "Buonasera a tutti e benvenuti a questa conferenza sulla sana alimentazione. Oggi parleremo di come costruire abitudini alimentari sane e sostenibili nel tempo. Come sapete, l'alimentazione è uno dei pilastri fondamentali della nostra salute, insieme all'esercizio fisico e al sonno adeguato.\n\nIniziamo con una premessa importante: non esiste una dieta perfetta che vada bene per tutti. Ogni persona ha esigenze diverse in base all'età, al sesso, al livello di attività fisica e alle condizioni di salute. Tuttavia, ci sono alcuni principi generali che possono guidare le nostre scelte.\n\nIl primo principio è la varietà. Mangiare cibi diversi ogni giorno assicura al nostro organismo tutti i nutrienti di cui ha bisogno. Purtroppo, molti italiani cadono nella monotonia alimentare, ripetendo gli stessi piatti della tradizione senza variare abbastanza.\n\nIl secondo principio è l'equilibrio tra i macronutrienti: carboidrati, proteine e grassi. I carboidrati dovrebbero rappresentare circa il 50-60% delle nostre calorie quotidiane, le proteine il 15-20% e i grassi il 20-30%. Attenzione però: non tutti i carboidrati sono uguali. Preferite quelli integrali, che rilasciano energia più lentamente.\n\nIl terzo principio riguarda le porzioni. Negli ultimi decenni, le porzioni medie sono aumentate in modo significativo, contribuendo all'epidemia di sovrappeso e obesità. Usare piatti più piccoli, mangiare lentamente e fermarsi quando ci si sente sazi sono strategie efficaci.\n\nInfine, voglio sottolineare l'importanza dell'idratazione. Bere almeno un litro e mezzo di acqua al giorno è essenziale per il corretto funzionamento del nostro organismo. Evitate le bibite zuccherate e limitate il consumo di alcol.\n\nGrazie per l'attenzione e sono a disposizione per eventuali domande.",
      questions: [
        {
          id: "listening_21_q1",
          type: "choice",
          question: "Secondo il relatore, quanti pilastri fondamentali ci sono per la salute?",
          options: ["Due", "Tre", "Quattro", "Cinque"],
          answer: 1,
          tip: "讲座开头提到三个支柱：alimentazione, esercizio fisico, sonno。"
        },
        {
          id: "listening_21_q2",
          type: "truefalse",
          question: "Esiste una dieta perfetta che va bene per tutti.",
          answer: false,
          tip: "演讲者明确说 'non esiste una dieta perfetta che vada bene per tutti'。"
        },
        {
          id: "listening_21_q3",
          type: "fill",
          question: "I carboidrati dovrebbero rappresentare circa il ____% delle calorie quotidiane.",
          answer: "50-60",
          tip: "演讲者说 50-60%，注意是范围不是单一数字。"
        },
        {
          id: "listening_21_q4",
          type: "choice",
          question: "Quale strategia NON è consigliata per controllare le porzioni?",
          options: ["Usare piatti più grandi", "Mangiare lentamente", "Fermarsi quando sazi", "Bere acqua prima dei pasti"],
          answer: 0,
          tip: "演讲者建议用小盘子，不是大盘子。其他三项都有提到。"
        },
        {
          id: "listening_21_q5",
          type: "fill",
          question: "Bere almeno ____ di acqua al giorno è essenziale.",
          answer: "un litro e mezzo",
          tip: "演讲者说 'almeno un litro e mezzo'，注意这个数量表达。"
        }
      ]
    },

    // ==================== 22. 机场广播 ====================
    {
      id: "listening_22",
      title: "Annuncio all'aeroporto",
      topic: "生活场景",
      level: "B2",
      transcript: "Attenzione passeggeri del volo AZ1234 in partenza per Roma Fiumicino. Il volo è in ritardo di circa quarantacinque minuti causa condizioni meteorologiche avverse. L'imbarco inizierà alle ore quattordici e trenta dal gate numero sette. Vi chiediamo di presentarvi al gate con almeno venti minuti di anticipo.\n\nPasseggeri con voli in connessione, siete pregati di rivolgervi al banco assistenza situato nell'area imbarchi per verificare le vostre coincidenze. Il personale della compagnia aerea è a disposizione per eventuali informazioni.\n\nSi ricorda che è vietato fumare all'interno dell'aeroporto e su tutti gli aeromobili. I telefoni cellulari devono essere mantenuti in modalità aereo durante le operazioni di decollo e atterraggio.\n\nInvitiamo i passeggeri con difficoltà motorie a contattare il personale per l'assistenza dedicata. Grazie per la vostra collaborazione e buon viaggio con Air Italy.",
      questions: [
        {
          id: "listening_22_q1",
          type: "choice",
          question: "Qual è la destinazione del volo AZ1234?",
          options: ["Roma Fiumicino", "Milano Malpensa", "Venezia Marco Polo", "Napoli Capodichino"],
          answer: 0,
          tip: "广播明确说 'in partenza per Roma Fiumicino'。"
        },
        {
          id: "listening_22_q2",
          type: "fill",
          question: "Il volo è in ritardo di circa ____ minuti.",
          answer: "quarantacinque",
          tip: "广播说 'in ritardo di circa quarantacinque minuti'，45 的意大利语是 quarantacinque。"
        },
        {
          id: "listening_22_q3",
          type: "choice",
          question: "Da quale gate partirà il volo?",
          options: ["Gate numero sette", "Gate numero sei", "Gate numero otto", "Gate numero nove"],
          answer: 0,
          tip: "广播说 'dal gate numero sette'。"
        },
        {
          id: "listening_22_q4",
          type: "truefalse",
          question: "I passeggeri possono fumare nelle aree designate dell'aeroporto.",
          answer: false,
          tip: "广播明确说 'è vietato fumare all'interno dell'aeroporto'。"
        },
        {
          id: "listening_22_q5",
          type: "fill",
          question: "I passeggeri devono presentarsi al gate con almeno ____ minuti di anticipo.",
          answer: "venti",
          tip: "广播说 'con almeno venti minuti di anticipo'，venti 是 20。"
        }
      ]
    },

    // ==================== 23. 新增：工作面试 (2026-08-25) ====================
    {
      id: "listening_23",
      title: "Colloquio di lavoro",
      topic: "工作面试",
      level: "B2",
      transcript: `Buongiorno, si accomodi pure. Prego, si sieda. Allora, prima di tutto, mi parli un po' di lei. Qual è il suo percorso di studi?

Grazie a lei. Mi chiamo Luca Bianchi, ho 28 anni e mi sono laureato in economia aziendale all'Università di Roma Tre tre anni fa. Durante gli studi ho fatto diversi stage, il più importante è stato quello presso un'azienda di consulenza dove ho lavorato per sei mesi come assistente contabile.

Interessante. E perché ha deciso di candidarsi per questa posizione?

Ho visto l'annuncio sul vostro sito web e l'azienda mi sembra molto interessante. In particolare, sono attratto dalla vostra cultura aziendale e dal fatto che offrite programmi di formazione continua. Inoltre, il ruolo offerto mi permetterebbe di mettere in pratica le competenze acquisite durante il mio master in gestione progetti.

A proposito del master, ce ne parli meglio?

Certo. Ho frequentato un master part-time in gestione progetti presso la Business School di Milano, che ho concluso sei mesi fa. Durante il master ho appreso metodologie agili, gestione di team multiculturali e utilizzo di software specifici come Microsoft Project e Asana.

Bene. Quali sono le sue principali competenze tecniche?

Parlo inglese fluente, certificato C1, e ho una buona conoscenza del pacchetto Office. Inoltre, ho esperienza con software ERP e database. Per quanto riguarda le soft skills, sono una persona organizzata, capace di lavorare sotto pressione e di gestire scadenze ravvicinate.

E come vede sé stesso tra cinque anni?

Vorrei crescere professionalmente all'interno dell'azienda, assumendo magari ruoli di maggiore responsabilità. Mi piacerebbe anche specializzarmi ulteriormente nella gestione di progetti internazionali.

Perfetto. Ha qualche domanda da porci?

Sì, vorrei sapere qual è l'orario di lavoro tipico e se c'è possibilità di smart working?

Certo. L'orario standard è dalle 9 alle 18, con pausa pranzo di un'ora. Offriamo anche due giorni di smart working a settimana dopo il periodo di prova. Altro?

No, grazie mille per il suo tempo. È stato un piacere conoscerla.

Il piacere è nostro. La contatteremo nei prossimi giorni per comunicarle l'esito del colloquio.`,
      questions: [
        {
          id: "listening_23_q1",
          type: "choice",
          question: "Qual è il titolo di studio di Luca Bianchi?",
          options: ["Laurea in economia aziendale", "Laurea in ingegneria", "Laurea in legge", "Laurea in informatica"],
          answer: 0,
          tip: "Luca 明确说 'mi sono laureato in economia aziendale'。"
        },
        {
          id: "listening_23_q2",
          type: "choice",
          question: "Dove ha fatto lo stage più importante?",
          options: ["In un'azienda di consulenza", "In una banca", "In un'azienda informatica", "In uno studio legale"],
          answer: 0,
          tip: "他提到 'presso un'azienda di consulenza'。"
        },
        {
          id: "listening_23_q3",
          type: "fill",
          question: "Luca ha frequentato un master in ____.",
          answer: "gestione progetti",
          tip: "Master 名称是 'gestione progetti'（项目管理）。"
        },
        {
          id: "listening_23_q4",
          type: "choice",
          question: "Quale certificazione linguistica ha Luca?",
          options: ["B1", "B2", "C1", "C2"],
          answer: 2,
          tip: "他说 'certificato C1'。"
        },
        {
          id: "listening_23_q5",
          type: "truefalse",
          question: "Luca può lavorare da casa tutti i giorni.",
          answer: false,
          tip: "公司只提供每周两天的远程工作时间，而不是每天。"
        }
      ]
    },

    // ==================== 24. 新增：天气预报 (2026-08-25) ====================
    {
      id: "listening_24",
      title: "Previsioni meteo",
      topic: "天气预报",
      level: "B2",
      transcript: `Buonasera e benvenuti al telegiornale meteorologico. Ora vediamo nel dettaglio le previsioni per domani, mercoledì 25 agosto.

Al Nord: cielo coperto su tutte le regioni con piogge diffuse, specialmente su Piemonte, Lombardia e Veneto. Temperature in calo, con massime intorno ai 20 gradi e minime intorno ai 15. Venti moderati provenienti da nord-ovest.

Al Centro: alternanza di nuvole e schiarite, con possibili rovesci isolati nel pomeriggio sulle zone appenniniche. Temperature stabili, con massime intorno ai 28 gradi e minime intorno ai 18. Venti deboli di direzione variabile.

Al Sud e Isole: tempo generalmente soleggiato, con qualche nube innocua in Sardegna. Temperature in lieve aumento, con massime che potrebbero superare i 32 gradi in Sicilia. Venti deboli provenienti da sud-ovest.

Per quanto riguarda i prossimi giorni, giovedì e venerdì saranno caratterizzati da un graduale miglioramento al Nord, mentre al Centro-Sud il sole sarà protagonista. Nel weekend è prevista una nuova perturbazione atlantica che potrebbe portare piogge al Nord e su parte del Centro.

Le temperature marine: Adriatico 26 gradi, Tirreno 27 gradi, Ligure 24 gradi, Sardegna 28 gradi, Sicilia 29 gradi.

Ricordiamo che siamo in estate, quindi non dimenticate la protezione solare nelle ore centrali della giornata. È tutto, buonasera e a domani.`,
      questions: [
        {
          id: "listening_24_q1",
          type: "choice",
          question: "Quale regione avrà le temperature più basse domani?",
          options: ["Sicilia", "Lombardia", "Toscana", "Sardegna"],
          answer: 1,
          tip: "Lombardia 最高气温约 20 度，是最低的。"
        },
        {
          id: "listening_24_q2",
          type: "choice",
          question: "Dove sono previste piogge diffuse?",
          options: ["Al Centro", "Al Sud", "Al Nord", "In Sardegna"],
          answer: 2,
          tip: "天气预报说 'Al Nord: cielo coperto su tutte le regioni con piogge diffuse'。"
        },
        {
          id: "listening_24_q3",
          type: "fill",
          question: "In ____ è prevista una nuova perturbazione atlantica.",
          answer: "weekend",
          tip: "预报说 'Nel weekend è prevista una nuova perturbazione atlantica'。"
        },
        {
          id: "listening_24_q4",
          type: "truefalse",
          question: "Le temperature aumenteranno al Nord nei prossimi giorni.",
          answer: false,
          tip: "预报说北部将逐渐好转，但温度变化不大。"
        },
        {
          id: "listening_24_q5",
          type: "choice",
          question: "Quanti gradi sono previsti nel Tirreno?",
          options: ["26 gradi", "27 gradi", "28 gradi", "29 gradi"],
          answer: 1,
          tip: "预报说 'Tirreno 27 gradi'。"
        }
      ]
    },

    // ====== 新增：大学讲座 - 可再生能源 (来源：CILS B2 听力) ======
    {
      id: "listening_25",
      title: "Lezione universitaria: energie rinnovabili",
      topic: "学术讲座",
      level: "B2",
      transcript: "Buongiorno a tutti e benvenuti alla mia lezione sulle energie rinnovabili. Oggi parleremo delle fonti energetiche sostenibili che stanno rivoluzionando il nostro approccio alla produzione di energia.\n\nCome sapete, il tema dell'energia è fondamentale per il futuro del nostro pianeta. Le fonti tradizionali, come il petrolio e il carbone, sono sempre più riconosciute come insostenibili per diversi motivi: l'inquinamento atmosferico, l'effetto serra e l'esaurimento delle riserve naturali.\n\nTra le energie rinnovabili, l'energia solare è senza dubbio la più promettente. I pannelli fotovoltaici convertono la luce del sole in elettricità senza emettere gas serra. Negli ultimi dieci anni, il costo dei pannelli solari è diminuito dell'ottanta per cento, rendendoli accessibili anche per le famiglie comuni.\n\nL'energia eolica è un'altra fonte in crescita. Gli aerogeneratori, comunemente chiamati turbine eoliche, sfruttano la forza del vento per produrre energia elettrica. L'Italia ha installato numerosi parchi eolici, soprattutto nelle regioni meridionali e nelle isole, dove il vento è più costante.\n\nInfine, l'energia idroelettrica rappresenta una tecnologia matura e affidabile. Le centrali idroelettriche sfruttano il movimento dell'acqua per generare elettricità. Tuttavia, questo tipo di energia presenta alcuni inconvenienti, come l'impatto sugli ecosistemi acquatici e la dipendenza dalle precipitazioni stagionali.\n\nPer concludere, possiamo dire che le energie rinnovabili rappresentano la chiave per un futuro sostenibile. Il passaggio da fonti fossili a fonti rinnovabili richiederà investimenti significativi, ma i benefici a lungo termine supereranno di gran lunga i costi iniziali. Vi ringrazio per l'attenzione e vi do appuntamento alla prossima lezione.",
      questions: [
        {
          id: "listening_25_q1",
          type: "choice",
          question: "Qual è il tema principale della lezione?",
          options: ["L'inquinamento atmosferico", "Le energie rinnovabili", "Il petrolio e il carbone", "Le centrali nucleari"],
          answer: 1,
          tip: "讲座开头就明确说 'parleremo delle fonti energetiche sostenibili'，即可持续能源，也就是可再生能源。"
        },
        {
          id: "listening_25_q2",
          type: "truefalse",
          question: "Il costo dei pannelli solari è aumentato negli ultimi dieci anni.",
          answer: false,
          tip: "讲座说 'il costo dei pannelli solari è diminuito dell'ottanta per cento'，即价格下降了80%。"
        },
        {
          id: "listening_25_q3",
          type: "choice",
          question: "Dove sono situati principalmente i parchi eolici in Italia?",
          options: ["Al Nord", "Al Centro", "Al Sud e nelle isole", "Ovunque in Italia"],
          answer: 2,
          tip: "讲座明确说 'soprattutto nelle regioni meridionali e nelle isole'，即南部和岛屿地区。"
        },
        {
          id: "listening_25_q4",
          type: "choice",
          question: "Qual è uno svantaggio dell'energia idroelettrica?",
          options: ["È troppo costosa", "Ha un impatto sugli ecosistemi acquatici", "È inquinante", "Non è affidabile"],
          answer: 1,
          tip: "讲座说 'l'impatto sugli ecosistemi acquatici'，即对水生生态系统的影响。"
        },
        {
          id: "listening_25_q5",
          type: "truefalse",
          question: "Secondo il professore, i benefici delle energie rinnovabili superano i costi iniziali.",
          answer: true,
          tip: "讲座结尾说 'i benefici a lungo termine supereranno di gran lunga i costi iniziali'，即长期利益将大大超过初始成本。"
        },
        {
          id: "listening_25_q6",
          type: "fill",
          question: "Gli aerogeneratori sfruttano la forza del ____ per produrre energia.",
          answer: "vento",
          tip: "讲座说 'sfruttano la forza del vento'，即利用风的力量。注意 vento 是阳性名词。"
        }
      ]
    },

    // ====== 新增：机场广播 ======
    {
      id: "listening_26",
      title: "Annuncio all'aeroporto",
      topic: "公共广播",
      level: "B2",
      transcript: "Attenzione passeggeri. Si informa che il volo AZ1245 con destinazione Roma Fiumicino, inizialmente previsto alle ore 14:30, subirà un ritardo di circa due ore a causa delle condizioni meteorologiche avverse. La nuova ora di partenza è prevista per le ore 16:30. I passeggeri sono pregati di presentarsi al gate B12 per le operazioni di imbarco a partire dalle ore 16:00.\n\nSi ricorda che il volo è soggetto a ulteriori modifiche in caso di peggioramento delle condizioni atmosferiche. Si consiglia di verificare regolarmente gli annunci tramite i display informativi o l'applicazione mobile della compagnia aerea.\n\nPer i passeggeri in transito che devono raggiungere connessioni nazionali e internazionali, si comunica che sarà disponibile un servizio di assistenza dedicato presso il banco informazioni dell'area imbarchi.\n\nCi scusiamo per il disagio e ringraziamo per la collaborazione.\n\nAttenzione passeggeri del volo LH7720 diretto a Monaco di Baviera: si prega di recarsi immediatamente al gate A08 per imbarco imminente. Tutti i passeggeri devono presentare documenti di identità e carta d'imbarco.\n\nIl prossimo annuncio riguarda un bambino smarrito nell'area negozi del terminal. I genitori sono pregati di rivolgersi al punto di assistenza vicino all'ingresso principale.",
      questions: [
        {
          id: "listening_26_q1",
          type: "choice",
          question: "Per quale motivo il volo AZ1245 subisce un ritardo?",
          options: ["Per un problema tecnico", "Per le condizioni meteorologiche", "Per uno sciopero del personale", "Per sovraccarico di passeggeri"],
          answer: 1,
          tip: "广播说 'a causa delle condizioni meteorologiche avverse'，即由于恶劣天气条件。"
        },
        {
          id: "listening_26_q2",
          type: "choice",
          question: "A che ora è ora previsto il volo AZ1245?",
          options: ["Alle 14:30", "Alle 16:00", "Alle 16:30", "Alle 18:30"],
          answer: 2,
          tip: "广播说新的出发时间是 'ore 16:30'，即16点30分。"
        },
        {
          id: "listening_26_q3",
          type: "choice",
          question: "Dove devono presentarsi i passeggeri del volo AZ1245?",
          options: ["Al gate A08", "Al gate B12", "Al banco informazioni", "All'ingresso principale"],
          answer: 1,
          tip: "广播说 'al gate B12'。"
        },
        {
          id: "listening_26_q4",
          type: "truefalse",
          question: "Il volo LH7720 è diretto a Roma.",
          answer: false,
          tip: "广播说 'volo LH7720 diretto a Monaco di Baviera'，即慕尼黑，不是罗马。"
        },
        {
          id: "listening_26_q5",
          type: "choice",
          question: "Cosa cercano gli annunci finali?",
          options: ["Un bambino smarrito", "Un animale domestico", "Un bagaglio smarrito", "Un passeggero malato"],
          answer: 0,
          tip: "广播最后说 'un bambino smarrito'，即一个走失的孩子。"
        }
      ]
    },
    // ==================== 13. 机场通知 ====================
    {
      id: "listening_27",
      title: "Annuncio in aeroporto",
      topic: "机场通知",
      level: "B2",
      transcript: "Attenzione Passeggeri del volo AZ1246 diretto a Milano Linate. Ci dispiace informare che il volo è in ritardo di circa 45 minuti a causa delle condizioni meteorologiche avverse nella zona di destinazione. I passeggeri sono pregati di presentarsi al banco check-in 3 per le procedure di riconferma. Il nuovo orario di partenza è previsto per le 16:45. Ci scusiamo per il disagio. Attenzione anche ai passeggeri del volo AF1004 per Parigi Charles de Gaulle: l'imbarco è aperto al gate 7. Si prega di presentarsi immediatamente per il controllo passaporto. Grazie.",
      questions: [
        {
          id: "listening_27_q1",
          type: "choice",
          question: "Qual è il motivo del ritardo del volo AZ1246?",
          options: ["Problemi tecnici", "Condizioni meteorologiche avverse", "Sciopero del personale", "Sovrabbondanza di passeggeri"],
          answer: 1,
          tip: "通知中明确说明 'a causa delle condizioni meteorologiche avverse'。"
        },
        {
          id: "listening_27_q2",
          type: "choice",
          question: "Di quanto è il ritardo del volo per Milano?",
          options: ["15 minuti", "30 minuti", "45 minuti", "Un'ora"],
          answer: 2,
          tip: "注意听 'in ritardo di circa 45 minuti'。"
        },
        {
          id: "listening_27_q3",
          type: "choice",
          question: "A che ora è previsto ora il decollo del volo AZ1246?",
          options: ["16:00", "16:45", "17:30", "18:00"],
          answer: 1,
          tip: "新的起飞时间是 '16:45'。"
        },
        {
          id: "listening_27_q4",
          type: "choice",
          question: "Dove devono presentarsi i passeggeri del volo per Parigi?",
          options: ["Gate 5", "Gate 7", "Banco check-in 3", "Ufficio informazioni"],
          answer: 1,
          tip: "巴黎航班在 'gate 7' 登机。"
        }
      ]
    },
    // ==================== 14. 大学讲座 ====================
    {
      id: "listening_28",
      title: "Lezione universitaria sull'energia rinnovabile",
      topic: "学术讲座",
      level: "B2",
      transcript: "Oggi parleremo delle fonti di energia rinnovabile e del loro ruolo nella transizione ecologica. L'Italia, come molti paesi europei, si è impegnata a raggiungere la neutralità carbonica entro il 2050. Questo obiettivo richiede un cambiamento radicale nel modo in cui produciamo e consumiamo energia. Le fonti rinnovabili principali sono tre: l'energia solare, eolica e idroelettrica. Il solare ha avuto una crescita esponenziale negli ultimi dieci anni, con un calo dei costi dell'80%. L'eolico, soprattutto quello offshore, rappresenta un'altra opportunità significativa. L'idroelettrico, sebbene più maturo, ha limiti di espansione in Italia a causa della conformazione del territorio. Ricordate che la transizione non riguarda solo la produzione energetica, ma anche l'efficienza degli edifici e i trasporti sostenibili. Per la prossima settimana, vi chiedo di leggere il rapporto dell'ENEA sulle prospettive delle rinnovabili in Italia.",
      questions: [
        {
          id: "listening_28_q1",
          type: "choice",
          question: "Entro quando l'Italia si è impegnata a raggiungere la neutralità carbonica?",
          options: ["2030", "2040", "2050", "2060"],
          answer: 2,
          tip: "讲座中明确提到 'entro il 2050'。"
        },
        {
          id: "listening_28_q2",
          type: "choice",
          question: "Quale fonte rinnovabile ha avuto un calo dei costi dell'80%?",
          options: ["Eolica", "Idroelettrica", "Solare", "Geotermica"],
          answer: 2,
          tip: "注意 'Il solare ha avuto una crescita... con un calo dei costi dell'80%'。"
        },
        {
          id: "listening_28_q3",
          type: "truefalse",
          question: "L'idroelettrico ha grandi possibilità di espansione in Italia.",
          answer: false,
          tip: "讲座说 'L'idroelettrico... ha limiti di espansione in Italia'，即扩张有限。"
        },
        {
          id: "listening_28_q4",
          type: "choice",
          question: "Cosa chiede il professore per la prossima settimana?",
          options: ["Scrivere un saggio", "Leggere un rapporto dell'ENEA", "Fare un esperimento", "Preparare una presentazione"],
          answer: 1,
          tip: "教授要求 'leggere il rapporto dell'ENEA'。"
        }
      ]
    }

  ]
};
