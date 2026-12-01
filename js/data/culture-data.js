/* ============================================
 * 文化背景阅读数据
 * ============================================ */

window.CultureData = {
  articles: [
    {
      id: "culture_01",
      title: "Il Rinascimento italiano",
      category: "艺术",
      categoryIt: "Arte",
      text: "Il Rinascimento è un periodo storico-culturale che ha avuto inizio in Italia nel XIV secolo e si è diffuso in tutta Europa nei secoli successivi. Questo movimento ha segnato una rinascita dell'interesse per la classicità greca e romana, portando a una profonda trasformazione nel campo dell'arte, della letteratura, della scienza e della filosofia.\n\nI principali centri del Rinascimento erano Firenze, Roma, Venezia e Milano. Firenze, in particolare, divenne il centro nevralgico del movimento, grazie al patronage dei Medici, una potente famiglia bancaria. Artisti come Leonardo da Vinci, Michelangelo, Raffaello e Botticelli crearono opere che sono considerate capolavori assoluti dell'arte mondiale.\n\nIl Rinascimento ha introdotto nuove tecniche artistiche come la prospettiva, il chiaroscuro e l'anatomia artistica. Ha anche visto lo sviluppo dell'umanesimo, una filosofia che pone l'uomo al centro dell'universo e valorizza le sue capacità intellettuali e creative. Questo periodo ha gettato le basi per la modernità e continua a influenzare la cultura occidentale fino ai nostri giorni.",
      questions: [
        {id: "culture_01_q1", type: "choice", question: "Dove ha avuto inizio il Rinascimento?", options: ["A Roma", "A Firenze", "A Venezia", "A Milano"], correct: 1, explanation: "文艺复兴起源于意大利佛罗伦萨。", tip: "注意发源地。"},
        {id: "culture_01_q2", type: "choice", question: "Chi erano i Medici?", options: ["Artisti", "Scrittori", "Banchieri", "Sovrani"], correct: 2, explanation: "美第奇家族是佛罗伦萨的银行家家族，赞助了大量艺术家。", tip: "了解赞助人制度。"},
        {id: "culture_01_q3", type: "choice", question: "Quale técnica fu introdotta durante il Rinascimento?", options: ["L'astrazione", "La prospettiva", "L'impressionismo", "Il cubismo"], correct: 1, explanation: "透视法是文艺复兴时期引入的新绘画技术。", tip: "记住透视法的发明。"},
        {id: "culture_01_q4", type: "truefalse", question: "Il Rinascimento ha influenzato solo l'arte.", correct: false, correction: "文艺复兴影响了艺术、文学、科学和哲学等领域。", tip: "全面理解文艺复兴的影响。"}
      ]
    },
    {
      id: "culture_02",
      title: "La cucina italiana nel mondo",
      category: "社会",
      categoryIt: "Società",
      text: "La cucina italiana è universalmente conosciuta e apprezzata in tutto il mondo. Ogni regione italiana ha le sue specialità culinarie, frutto di tradizioni secolari e di prodotti locali di alta qualità.\n\nL'Italia è famosa per la pasta, che esiste in centinaia di forme diverse, dalla spaghetti ai rigatoni, dai farfalle alle lasagne. Ogni forma di pasta è pensata per accompagnare un tipo specifico di sugo. Il pomodoro, introdotto dall'America nel XVI secolo, è diventato l'ingrediente fondamentale della cucina italiana.\n\nLa pizza napoletana, proclamata patrimonio UNESCO nel 2017, rappresenta l'eccellenza della cucina italiana. La mozzarella di bufala campana, il basilico fresco e l'olio extravergine d'oliva sono gli ingredienti essenziali di una vera pizza napoletana.\n\nIl caffè espresso, nato a Milano all'inizio del XX secolo, è diventato un simbolo del made in Italy. Gli italiani bevono in media tre tazze di caffè al giorno, principalmente al bar.",
      questions: [
        {id: "culture_02_q1", type: "choice", question: "Cosa determina le specialità culinarie delle regioni italiane?", options: ["Il clima", "Le tradizioni e i prodotti locali", "I ristoranti", "Gli chef"], correct: 1, explanation: "各地区特色菜肴取决于传统和当地产品。", tip: "理解地区差异的根源。"},
        {id: "culture_02_q2", type: "choice", question: "Quando fu introdotto il pomodoro in Italia?", options: ["Nel XV secolo", "Nel XVI secolo", "Nel XVII secolo", "Nel XVIII secolo"], correct: 1, explanation: "西红柿在16世纪从美洲引入意大利。", tip: "了解食材历史。"},
        {id: "culture_02_q3", type: "choice", question: "Quale piatto italiano è patrimonio UNESCO?", options: ["La pasta", "La pizza napoletana", "Il risotto", "La focaccia"], correct: 1, explanation: "那不勒斯披萨于2017年被列为联合国教科文组织遗产。", tip: "记住重要认证。"},
        {id: "culture_02_q4", type: "choice", question: "Dove è nato l'espresso?", options: ["A Napoli", "A Roma", "A Milano", "A Venezia"], correct: 2, explanation: "浓缩咖啡于20世纪初在米兰诞生。", tip: "了解咖啡历史。"}
      ]
    },
    {
      id: "culture_03",
      title: "Feste e tradizioni italiane",
      category: "习俗",
      categoryIt: "Tradizioni",
      text: "L'Italia è un paese ricco di feste e tradizioni che riflettono la sua storia millenaria e la sua profonda religiosità. Le festività italiane combinano elementi cattolici con tradizioni pagane precedenti.\n\nIl Carnevale, celebrato in febbraio prima della Quaresima, è famoso in tutto il mondo. Il Carnevale di Venezia, con le sue maschere elaborate, è considerato uno dei più belli e misteriosi. Durante questo periodo, i veneziani indossano costumi sgargianti e maschere intricate, creando un'atmosfera magica.\n\nLa Pasqua in Italia è celebrata con grande solennità. La domenica di Pasqua le famiglie si riuniscono per un pranzo tradizionale che include l'agnello, le uova pasquali e la colomba, un dolce a forma di colomba che simboleggia la pace.\n\nIl Natale in Italia dura dal 24 dicembre al 6 gennaio. La notte di Natale si cenando con il cenone, un pasto abbondante che include il pesce. Il 6 gennaio si celebra l'Epifania, quando la Befana, una strega buona, porta regali ai bambini.",
      questions: [
        {id: "culture_03_q1", type: "choice", question: "Quando si celebra il Carnevale?", options: ["Prima di Natale", "Prima della Quaresima", "Dopo Pasqua", "A Capodanno"], correct: 1, explanation: "狂欢节在封斋期之前的二月庆祝。", tip: "了解宗教日历。"},
        {id: "culture_03_q2", type: "choice", question: "Cosa simboleggia la colomba di Pasqua?", options: ["La rinascita", "La pace", "L'amore", "La fortuna"], correct: 1, explanation: "鸽子象征和平。", tip: "了解节日象征。"},
        {id: "culture_03_q3", type: "choice", question: "Chi porta i regali nella notte dell'Epifania?", options: ["Babbo Natale", "La Befana", "I Re Magi", "Gli angeli"], correct: 1, explanation: "主显节时，善良的女巫贝法娜给孩子带来礼物。", tip: "了解意大利特有的传统。"},
        {id: "culture_03_q4", type: "truefalse", question: "Il cenone di Natale include sempre la carne.", correct: false, correction: "圣诞晚餐传统上吃鱼而不是肉。", tip: "注意饮食传统。"}
      ]
    },
    {
      id: "culture_04",
      title: "L'arte italiana del XVI e XVII secolo",
      category: "艺术",
      categoryIt: "Arte",
      text: "Dopo il Rinascimento, l'arte italiana ha conosciuto nuovi sviluppi nel XVI e XVII secolo, dando vita a due importanti movimenti: il Manierismo e il Barocco.\n\nIl Manierismo, sorto a Firenze nella seconda metà del XVI secolo, ha rappresentato una rottura con l'equilibrio rinascimentale. Gli artisti manieristi cercavano di rappresentare figure allungate e pose complesse, creando composizioni dinamiche e talvolta surreali. I principali rappresentanti di questo movimento sono Pontormo, Bronzino e Parmigianino.\n\nIl Barocco, nato a Roma all'inizio del XVII secolo, ha segnato l'arte europea per quasi due secoli. Questo stile si caratterizza per il dinamismo, il movimento, il contrasto tra luce e ombra (chiaroscuro) e l'emozione drammatica. Caravaggio, con i suoi dipinti realistici e la sua rivoluzionaria tecnica luministica, è considerato il padre del Barocco. Bernini e Borromini, invece, hanno creato opere architettoniche e scultoree che esprimono la grandezza della Chiesa cattolica post-tridentina.",
      questions: [
        {id: "culture_04_q1", type: "choice", question: "Dove è nato il Manierismo?", options: ["A Roma", "A Venezia", "A Firenze", "A Milano"], correct: 2, explanation: "样式主义在佛罗伦萨诞生。", tip: "了解艺术流派发源地。"},
        {id: "culture_04_q2", type: "choice", question: "Chi è considerato il padre del Barocco?", options: ["Raffaello", "Caravaggio", "Michelangelo", "Bernini"], correct: 1, explanation: "卡拉瓦乔被认为是巴洛克之父。", tip: "记住关键人物。"},
        {id: "culture_04_q3", type: "choice", question: "Qual è una caratteristica del Barocco?", options: ["L'equilibrio", "Il chiaroscuro", "La semplicità", "La geometria"], correct: 1, explanation: "明暗对比是巴洛克艺术的特征。", tip: "了解巴洛克风格特点。"},
        {id: "culture_04_q4", type: "choice", question: "Quale stile rappresenta una rottura con il Rinascimento?", options: ["Il Realismo", "Il Manierismo", "Il Neoclassicismo", "Il Romanticismo"], correct: 1, explanation: "样式主义代表了与文艺复兴的决裂。", tip: "理解艺术史演变。"}
      ]
    },
    {
      id: "culture_05",
      title: "Il fascino dei laghi italiani",
      category: "地理",
      categoryIt: "Geografia",
      text: "I laghi italiani sono tra le destinazioni turistiche più amate del paese, grazie ai loro paesaggi incantevoli e al loro clima mite. I principali laghi si trovano nelle regioni settentrionali, ai piedi delle Alpi.\n\nIl Lago di Como, celebre per la sua forma a 'Y' invertita, è considerato uno dei laghi più belli del mondo. Le sue rive sono punteggiate da ville aristocratiche e giardini botanici. Numerose personalità del mondo dello spettacolo e della politica hanno posseduto residenze qui, da George Clooney a Madonna.\n\nIl Lago di Garda è il lago più grande d'Italia. Offre una varietà di paesaggi: montagne a nord, colline collinari a sud. È famoso per i suoi parchi tematici, come Gardaland, e per le città storiche come Sirmione, con le sue grotte catulline.\n\nIl Lago di Maggiore, condiviso con la Svizzera, si distingue per le sue isole, tra cui Isola Bella con il suo splendido palazzo barocco. I giardini dell'Isola Bella, creati nel XVII secolo, sono considerati un capolavoro dell'arte dei giardini.",
      questions: [
        {id: "culture_05_q1", type: "choice", question: "Dove si trovano principalmente i laghi italiani?", options: ["Al centro", "A sud", "Nel nord", "Sulle isole"], correct: 2, explanation: "意大利湖泊主要位于北部。", tip: "了解地理分布。"},
        {id: "culture_05_q2", type: "choice", question: "Qual è la forma del Lago di Como?", options: ["Circolare", "A 'Y' invertita", "Allungata", "Irregolare"], correct: 1, explanation: "科莫湖呈倒Y形。", tip: "记住独特形状。"},
        {id: "culture_05_q3", type: "choice", question: "Qual è il lago più grande d'Italia?", options: ["Il Lago di Como", "Il Lago di Garda", "Il Lago di Maggiore", "Il Lago di Bracciano"], correct: 1, explanation: "加尔达湖是意大利最大的湖泊。", tip: "了解基本数据。"},
        {id: "culture_05_q4", type: "truefalse", question: "Il Lago di Maggiore è condiviso con un altro paese.", correct: true, correction: "", tip: "注意国际边界。"}
      ]
    },
    {
      id: "culture_06",
      title: "L'industria della moda italiana",
      category: "经济",
      categoryIt: "Economia",
      text: "L'Italia è riconosciuta a livello mondiale come capitale della moda. Il made in Italy rappresenta un simbolo di qualità, eleganza e artigianalità che ha conquistato i mercati internazionali.\n\nLe grandi case di moda italiane sono nate principalmente a Milano e Firenze. Gucci, fondato a Firenze nel 1921, è diventato un marchio globale sinonimo di lusso e stile. Prada, nato a Milano nel 1913, è noto per le sue linee eleganti e innovative. Versace, creato da Gianni Versace nel 1978, ha rivoluzionato il mondo della moda con i suoi design audaci e glamour.\n\nLa Settimana della Moda di Milano è uno degli eventi più importanti del calendario moda internazionale, insieme a Parigi e New York. Due volte l'anno, designer e appassionati di moda da tutto il mondo si riuniscono nella capitale lombarda per scoprire le nuove collezioni.\n\nIl tessile italiano, in particolare la seta e il cashmere, è considerato tra i migliori al mondo. Le aziende italiane del settore combinano tecnologie avanzate con tradizioni artigianali secolari, garantendo prodotti di eccellenza.",
      questions: [
        {id: "culture_06_q1", type: "choice", question: "Dove sono nate le grandi case di moda italiane?", options: ["A Roma e Napoli", "A Milano e Firenze", "A Venezia e Torino", "A Genova e Bologna"], correct: 1, explanation: "主要时尚品牌诞生于米兰和佛罗伦萨。", tip: "了解时尚产业地理。"},
        {id: "culture_06_q2", type: "choice", question: "Quando è stato fondato Gucci?", options: ["Nel 1913", "Nel 1921", "Nel 1978", "Nel 1985"], correct: 1, explanation: "古驰于1921年在佛罗伦萨创立。", tip: "记住品牌历史。"},
        {id: "culture_06_q3", type: "choice", question: "Quale evento moda si tiene a Milano?", options: ["La Settimana della Moda", "Il Salone del Mobile", "Il Festival di Sanremo", "La Fiera del Libro"], correct: 0, explanation: "米兰时装周是重要时尚活动。", tip: "了解时尚活动。"},
        {id: "culture_06_q4", type: "choice", question: "Cosa caratterizza il tessile italiano?", options: ["Il prezzo basso", "La combinazione di tecnologia e artigianato", "La produzione di massa", "L'uso di materiali sintetici"], correct: 1, explanation: "意大利纺织品结合了先进技术和传统工艺。", tip: "理解意大利制造的核心。"}
      ]
    },
    {
      id: "culture_07",
      title: "L'università più antiche d'Italia",
      category: "教育",
      categoryIt: "Istruzione",
      text: "L'Italia vanta alcune delle università più antiche e prestigiose d'Europa. La tradizione accademica italiana risale al Medioevo e ha contribuito in modo fondamentale allo sviluppo del sapere occidentale.\n\nL'Università di Bologna, fondata nel 1088, è considerata la più antica del mondo occidentale. Originariamente era un centro di studi giuridici, ma nel corso dei secoli ha ampliato la sua offerta a tutte le discipline. Oggi conta oltre 80.000 studenti e mantiene un'altissima reputazione internazionale.\n\nL'Università di Padova, fondata nel 1222, è la seconda università più antica d'Italia. È nota per i suoi contributi alla scienza e alla medicina. Galileo vi insegnò per molti anni e l'università vanta il primo teatro anatomico del mondo.\n\nLa Scuola Medica Salernitana, sebbene oggi non esista più come istituzione, è stata la prima università medica della storia e influenzò la formazione medica europea per secoli.\n\nLe università italiane continuano a eccellere in molti campi, dalle scienze umanistiche all'ingegneria, dall'arte al design.",
      questions: [
        {id: "culture_07_q1", type: "choice", question: "Qual è l'università più antica del mondo occidentale?", options: ["L'Università di Padova", "L'Università di Bologna", "La Scuola Medica Salernitana", "L'Università di Roma"], correct: 1, explanation: "博洛尼亚大学成立于1088年，是西方世界最古老的大学。", tip: "记住重要年份。"},
        {id: "culture_07_q2", type: "choice", question: "Dove insegnò Galileo?", options: ["A Bologna", "A Padova", "A Pisa", "A Firenze"], correct: 1, explanation: "伽利略在帕多瓦大学任教多年。", tip: "了解著名学者与大学的关系。"},
        {id: "culture_07_q3", type: "choice", question: "Cosa era la Scuola Medica Salernitana?", options: ["Un'Accademia di arte", "La prima università medica", "Una scuola di legge", "Un conservatorio"], correct: 1, explanation: "萨莱诺医学院是历史上第一所医学院。", tip: "了解医学教育历史。"},
        {id: "culture_07_q4", type: "truefalse", question: "L'Università di Padova ha il primo teatro anatomico del mondo.", correct: true, correction: "", tip: "记住重要发明。"}
      ]
    },
    {
      id: "culture_08",
      title: "Il problema dell'immigrazione in Italia",
      category: "社会",
      categoryIt: "Società",
      text: "L'Italia, grazie alla sua posizione geografica al centro del Mediterraneo, è stata storicamente un paese di destinazione per i flussi migratori. Negli ultimi decenni, con l'aggravarsi dei conflitti nel Nord Africa e in Medio Oriente, l'Italia è diventata una delle principali porte d'ingresso per i migranti che cercano di raggiungere l'Europa.\n\nIl tema dell'immigrazione suscita un dibattito acceso nella società italiana. I sostenitori ritengono che gli immigrati contribuiscano all'economia e alla società, soprattutto in un contesto di invecchiamento della popolazione e di carenza di manodopera. I critici temono invece che l'immigrazione possa esercitare una pressione sui servizi pubblici e sul mercato del lavoro.\n\nIl governo italiano cerca da anni un equilibrio, collaborando con gli altri stati membri dell'Unione Europea per stabilire un meccanismo equo di redistribuzione dei richiedenti asilo e rafforzando la cooperazione con i paesi di origine per contrastare il traffico di esseri umani.\n\nLe comunità immigrate sono presenti in Italia da molto tempo. Esiste per esempio una numerosa comunità cinese, concentrata soprattutto a Prato e a Milano, oltre a comunità provenienti dalle Filippine, dal Bangladesh e dall'India.",
      questions: [
        {id: "culture_08_q1", type: "choice", question: "Perché l'Italia è una destinazione popolare per gli immigrati?", options: ["È al centro del Mediterraneo", "Ha le leggi più permissive", "Offre migliori stipendi", "È l'unico paese UE"], correct: 0, explanation: "意大利位于地中海中心,地理位置优越。", tip: "理解地理因素。"},
        {id: "culture_08_q2", type: "choice", question: "Qual è una preoccupazione riguardo all'immigrazione?", options: ["Il sovraccarico dei servizi pubblici", "La mancanza di cultura", "L'eccesso di cibo", "La scarsità di case"], correct: 0, explanation: "担心公共服务的压力是主要关切之一。", tip: "了解社会讨论焦点。"},
        {id: "culture_08_q3", type: "choice", question: "Dove vive principalmente la comunità cinese in Italia?", options: ["A Roma e Napoli", "A Prato e Milano", "A Venezia e Firenze", "A Torino e Genova"], correct: 1, explanation: "华人社区主要在普拉托和米兰。", tip: "了解华人分布。"},
        {id: "culture_08_q4", type: "truefalse", question: "L'Italia ha sempre avuto una politica migratoria molto restrittiva.", correct: false, correction: "意大利历史上移民政策相对宽松。", tip: "了解历史背景。"}
      ]
    }
  ]
};

window.CultureData = window.CultureData || {};
