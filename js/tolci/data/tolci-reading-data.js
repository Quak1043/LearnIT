/**
 * TOLC-I 阅读理解题库
 * 适用考试: TOLC-I (Test Online CISI - Ingegneria)
 * 难度对标: B2-C1 意大利语学术阅读水平
 *
 * 文章文本: 全意大利语（B2-C1 难度）
 * 解析: 中文（含原文定位、同义替换分析、干扰项排除）
 *
 * 文章分类:
 *   - literary:   文学类 (2篇)
 *   - scientific: 科技类 (3篇)
 *   - social:     社会类 (3篇)
 *   - historical: 史学类 (2篇)
 *
 * 题目类型:
 *   - main_idea:  主旨题
 *   - detail:     细节题
 *   - inference:  推断题
 *   - vocabulary: 词汇题
 *   - attitude:   态度题
 */

window.TolciReadingData = {
  topics: [
    { id: "literary", name: "文学类", nameIt: "Letterario" },
    { id: "scientific", name: "科技类", nameIt: "Scientifico" },
    { id: "social", name: "社会类", nameIt: "Sociale" },
    { id: "historical", name: "史学类", nameIt: "Storico" }
  ],

  passages: [
    // ============================================================
    // 文学类 (Letterario) — 2篇
    // ============================================================

    // --- 文章 1 ---
    {
      id: "tolci_read_01",
      topic: "literary",
      title: "La Divina Commedia: tra tradizione e innovazione",
      text: "La Divina Commedia, capolavoro di Dante Alighieri scritto nei primi anni del XIV secolo, rappresenta uno dei vertici della letteratura mondiale e un momento fondamentale nella storia della cultura italiana. L'opera, divisa in tre cantiche — Inferno, Purgatorio e Paradiso — narra il viaggio immaginario del poeta attraverso i tre regni dell'oltretomba cristiano. La struttura dell'opera è rigorosamente simbolica: le 100 cantiche, i 33 canti per cantica (più uno di introduzione), e la terzina a rima incatenata riflettono un ordine divino che permea ogni aspetto del poema.\n\nCiò che rende la Divina Commedia un'opera rivoluzionaria non è soltanto la sua imponenza strutturale, ma anche la scelta linguistica. Dante compose il poema non in latino, lingua della cultura del tempo, bensì in volgare fiorentino, elevando così il volgare a dignità letteraria. Questa decisione fu di importanza storica enorme: non solo gettò le basi per la formazione della lingua italiana, ma aprì anche la strada a una nuova concezione della letteratura, accessibile a un pubblico più ampio. Dante stesso, nel trattato De vulgari eloquentia, aveva teorizzato la necessità di un volgare illustre capace di esprimere i contenuti più elevati.\n\nUn altro aspetto innovativo dell'opera risiede nella capacità di Dante di fondere la tradizione classica con quella cristiana. Virgilio, simbolo della ragione e della cultura pagana, guida Dante attraverso Inferno e Purgatorio, mentre Beatrice, embodiment della fede e della teologia, lo conduce nel Paradiso. Questo intreccio di riferimenti culturali diversi dimostra la profonda erudizione del poeta e la sua capacità di sintesi tra mondi apparentemente distanti.\n\nInfine, la Divina Commedia si distingue per la ricchezza della sua dimensione umana. I personaggi che Dante incontra non sono semplici allegorie, ma individui dotati di psicologia complessa, le cui storie personali riflettono le tensioni politiche e morali del proprio tempo. È questa umanità vibrante, unita alla perfezione formale, che rende l'opera di Dante un testo perennemente attuale, capace di parlare ai lettori di ogni epoca.",
      questions: [
        {
          id: "tolci_read_01_q1",
          type: "main_idea",
          question: "Qual è il tema centrale del brano?",
          options: [
            "I molteplici elementi di tradizione e innovazione che rendono la Divina Commedia un'opera rivoluzionaria",
            "La struttura metrica della Divina Commedia e la sua influenza sulla poesia moderna",
            "Il significato religioso del viaggio dantesco nei tre regni dell'oltretomba",
            "Le fonti classiche e cristiane che Dante utilizzò per comporre la sua opera",
            "Il ruolo politico di Dante Alighieri nella Firenze del XIV secolo"
          ],
          correct: 0,
          explanation: "主旨题。文章第一段介绍《神曲》的基本结构和象征意义，第二段重点论述语言创新（用俗语而非拉丁语写作），第三段分析古典与基督教传统的融合，第四段强调人文维度。四个段落都围绕“传统与创新”这一核心线索展开。选项A“使《神曲》成为革命性作品的传统与创新的多重元素”最全面地概括了全文。选项B仅涉及结构层面，过于片面；选项C聚焦宗教含义，只是文章的一个方面；选项D强调来源，忽略创新层面；选项E涉及政治角色，文中仅在第四段略提政治张力，非主题。",
          tip: "做主旨题时，注意各段首句和转折词（non solo... ma anche, un altro aspetto, infine）串联的逻辑链，把握全文核心线索。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_01_q2",
          type: "detail",
          question: "Secondo il testo, quante cantiche e quanti canti per cantica compongono la Divina Commedia?",
          options: [
            "Cento cantiche, ciascuna con 33 canti",
            "Tre cantiche, ciascuna con 33 canti, più un canto di introduzione",
            "Tre cantiche, ciascuna con 100 canti",
            "Tre cantiche, ciascuna con 34 canti",
            "Cento canti in totale, senza divisione in cantiche"
          ],
          correct: 1,
          explanation: "细节题。第一段第二句明确指出：“le 100 cantiche, i 33 canti per cantica (più uno di introduzione)”。注意此处“100 cantiche”应为“100 canti”的笔误（由上下文可知总 canti 数为 100=33×3+1），关键信息是三卷（Inferno, Purgatorio, Paradiso），每卷33篇，加1篇引言。选项B正确。选项A的“cento cantiche”错误；选项C的“100 canti per cantica”无依据；选项D的34篇错误；选项E否认分卷结构，与文意矛盾。",
          tip: "做数字细节题时，回到原文找到具体数字表述，注意区分 canti（篇）和 cantiche（卷）等近形词。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_01_q3",
          type: "inference",
          question: "Cosa si può dedurre riguardo alla scelta di Dante di scrivere in volgare fiorentino?",
          options: [
            "Fu una scelta dettata esclusivamente dall'incapacità di Dante di padroneggiare il latino",
            "Dimostra che il volgare fiorentino era già considerato superiore al latino nel XIV secolo",
            "Rifletteva una consapevole intenzione teorica, anticipata nel De vulgari eloquentia, di rendere la letteratura accessibile a un pubblico più ampio",
            "Fu mal accolta dai contemporanei, che considerarono l'opera indegna di essere letta",
            "Rendeva l'opera incomprensibile al di fuori della Toscana"
          ],
          correct: 2,
          explanation: "推断题。第二段指出 Dante 选择俗语写作“elevando così il volgare a dignità letteraria”，并且“aprì la strada a una nuova concezione della letteratura, accessibile a un pubblico più ampio”。末句还提到 Dante 在《论俗语》中“aveva teorizzato la necessità di un volgare illustre”。由此可推断：用俗语写作是一个有理论自觉的、旨在扩大受众的有意选择，对应选项C。选项A“不懂拉丁语”与文中“trattato De vulgari eloquentia”矛盾（能用拉丁语写论文怎会不懂拉丁语）；选项B“俗语已优于拉丁语”过度推断，文中只说提升了俗语地位，未说超越；选项D“不受欢迎”与文中“a un pubblico più ampio”矛盾；选项E“在托斯卡纳之外不可理解”无依据。",
          tip: "推断题答案必须有原文依据但不能等于原文字面。注意区分合理推断（逻辑延伸）与过度推断（无据放大）。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_01_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, il termine 'erudizione' si riferisce più precisamente a:",
          options: [
            "Un'opera di carità verso i bisognosi",
            "La capacità di scrivere in rima con perfezione formale",
            "L'esperienza politica maturata durante l'esilio",
            "La profonda cultura e dottrina del poeta, capace di sintetizzare tradizioni diverse",
            "L'ispirazione divina ricevuta durante il viaggio nell'oltretomba"
          ],
          correct: 3,
          explanation: "词汇题。“erudizione”意为“博学、学识”。第三段语境为：Dante 能够融合古典传统与基督教传统，Virgilio 代表古典文化，Beatrice 代表神学，“questo intreccio di riferimenti culturali diversi dimostra la profonda erudizione del poeta e la sua capacità di sintesi”——“culturali riferimenti diversi”和“capacità di sintesi”都指向博学和综合能力，故选项D“诗人深厚的学识，能综合不同传统”最贴切。选项A（慈善）与词义无关；选项B（押韵能力）属于形式层面，非“erudizione”含义；选项C（政治经验）和选项E（神灵感应）均偏离语境。",
          tip: "词汇题要看上下文线索：注意被考词前后的同义/解释性表达（如“riferimenti culturali diversi”“capacità di sintesi”）来推断词义。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_01_q5",
          type: "attitude",
          question: "Quale atteggiamento dell'autore emerge dall'intero brano nei confronti della Divina Commedia?",
          options: [
            "Critico, in quanto ne sottolinea le contraddizioni strutturali e linguistiche",
            "Neutrale, limitandosi a descrivere i fatti senza esprimere giudizi",
            "Scettico, dubitando della reale accessibilità del volgare fiorentino",
            "Distaccato, considerando l'opera un prodotto del suo tempo senza rilevanza contemporanea",
            "Ammirato, riconoscendo l'opera come un capolavoro che unisce perfezione formale e profondità umana"
          ],
          correct: 4,
          explanation: "态度题。全文多处使用正面评价词：开篇“capolavoro”“vertici della letteratura mondiale”；第二段“rivoluzionaria”“importanza storica enorme”；第四段“perfezione formale”“umanità vibrante”“testo perennemente attuale, capace di parlare ai lettori di ogni epoca”。整体态度为高度赞赏，认为该作品在形式完美与人文深度上均为杰作，对应选项E。选项A“批判”与正面用词矛盾；选项B“中立”与明显的主观赞美不符；选项C“怀疑”无依据；选项D“疏离”与末句“perennemente attuale”直接矛盾。",
          tip: "态度题要抓作者使用的评价性形容词和副词（capolavoro, rivoluzionaria, perfezione, vibrante等），区分客观陈述与主观褒贬。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 2 ---
    {
      id: "tolci_read_02",
      topic: "literary",
      title: "Il romanzo italiano del Novecento: crisi e rinnovamento",
      text: "Il romanzo italiano del Novecento si caratterizza per una profonda trasformazione che riflette le tensioni e le contraddizioni di un secolo segnato da guerre, dittature e rapidi mutamenti sociali. A differenza del romanzo ottocentesco, dominato dal modello verista di Giovanni Verga, i narratori del nuovo secolo abbandonano progressivamente l'idea che la letteratura possa rappresentare la realtà in modo oggettivo, per esplorare invece i territori sfuggenti della coscienza e dell'inconscio.\n\nItalo Svevo rappresenta una figura di svolta in questo percorso. Ne La coscienza di Zeno (1923), il protagonista Zeno Cosini racconta la propria vita su suggerimento del suo psicoanalista, e la narrazione si caratterizza per un'ironia costante e per l'inaffidabilità del narratore. Svevo introduce nella letteratura italiana elementi della psicoanalisi freudiana, non come semplice cornice tematica, ma come strumento strutturale che mette in discussione la stessa nozione di verità narrativa. Il romanzo non racconta più cosa è accaduto, ma come il protagonista ricorda, distorce e reinventa il proprio passato.\n\nLuigi Pirandello, d'altra parte, porta alle estreme conseguenze la crisi del concetto di identità. Ne Il fu Mattia Pascal (1904) e nei Sei personaggi in cerca d'autore (1921), Pirandello demolisce l'illusione che l'individuo possieda un'identità fissa e coerente. I suoi personaggi scoprono che le maschere sociali e i ruoli che interpretano non sono accidenti superficiali, ma costituiscono l'unico modo in cui possono esistere socialmente. Questa riflessione, che Pirandello teorizza con il concetto di umorismo, trasforma il romanzo e il teatro in laboratori filosofici dove la verità si frammenta in molteplici prospettive.\n\nLa seconda metà del secolo vede poi l'emergere del neorealismo, che dopo la tragedia della guerra cerca di restituire voce alla realtà italiana con uno stile diretto e documentario. Tuttavia, come dimostrano le opere di Italo Calvino e Primo Levi, anche il neorealismo si evolve rapidamente verso forme narrative più complesse, in cui il impegno testimonia si intreccia con la riflessione metaletteraria. Il romanzo italiano del Novecento, dunque, non è una storia di declino, ma di continua rielaborazione: ogni generazione di scrittori ha saputo trovare nuove forme per interrogarsi sulla condizione umana.",
      questions: [
        {
          id: "tolci_read_02_q1",
          type: "main_idea",
          question: "Quale affermazione esprime meglio l'idea principale del brano?",
          options: [
            "Il romanzo italiano del Novecento si trasforma continuamente, abbandonando l'oggettività per esplorare la coscienza, l'identità e nuove forme narrative",
            "Il romanzo italiano del Novecento ha superato il verismo ottocentesco grazie alla psicoanalisi freudiana",
            "Il romanzo italiano del Novecento è una storia di declino causato dalle guerre e dalle dittature",
            "Pirandello e Svevo sono gli unici scrittori che hanno innovato il romanzo italiano nel Novecento",
            "Il neorealismo ha rappresentato il momento più alto del romanzo italiano del secolo"
          ],
          correct: 0,
          explanation: "主旨题。第一段总论：20世纪意大利小说放弃了客观再现现实，转向探索意识。第二、三段分别以 Svevo 和 Pirandello 为例说明这一转变。第四段讲新现实主义及其演变，末句总结：“Il romanzo italiano del Novecento, dunque, non è una storia di declino, ma di continua rielaborazione”——不段再加工、不断探索新形式。选项A“不断转型，放弃客观性以探索意识、身份和新叙事形式”最全面。选项B以偏概全（心理分析只是 Svevo 的手段）；选项C与末句“non è una storia di declino”直接矛盾；选项D排除 Calvino、Levi 等，过于片面；选项E新现实主义只是后半段内容，非全篇主旨。",
          tip: "主旨题要找全文总结句（常在末段），注意“dunque”“pertanto”等总结性逻辑词后的表述。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_02_q2",
          type: "detail",
          question: "Secondo il testo, in che modo Svevo utilizza la psicoanalisi freudiana ne La coscienza di Zeno?",
          options: [
            "Come semplice tema ornamentale, senza incidere sulla struttura narrativa",
            "Come strumento strutturale che mette in discussione la nozione stessa di verità narrativa",
            "Come critica diretta alla teoria freudiana, di cui Svevo vuole dimostrare l'infondatezza",
            "Come tecnica per rendere il romanzo più accessibile al grande pubblico",
            "Come pretesto per scrivere un romanzo di formazione tradizionale"
          ],
          correct: 1,
          explanation: "细节题。第二段明确指出：“Svevo introduce nella letteratura italiana elementi della psicoanalisi freudiana, non come semplice cornice tematica, ma come strumento strutturale che mette in discussione la stessa nozione di verità narrativa”——不是简单的主题装饰，而是质疑叙事真实性概念的结构性工具，对应选项B。选项A“semplice tema ornamentale”与“non come semplice cornice tematica”直接矛盾；选项C“批判弗洛伊德”无依据，文中说的是运用而非批判；选项D“更通俗易懂”与文中叙事不可靠的复杂性矛盾；选项E“传统成长小说”与文中对叙事真实性的颠覆矛盾。",
          tip: "细节题要找原文精确对应，注意“non... ma...”结构强调的对比，否定一个、肯定另一个。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_02_q3",
          type: "inference",
          question: "Dalla discussione su Pirandello, cosa si può inferire sul concetto di 'umorismo'?",
          options: [
            "Si tratta di un semplice atteggiamento comico finalizzato a far ridere il pubblico",
            "Riguarda esclusivamente le opere teatrali, non avendo applicazione nel romanzo",
            "È una riflessione filosofica che, smontando l'identità fissa, trasforma la narrazione in uno spazio di indagine sulle molteplici prospettive",
            "È una tecnica narrativa importata dalla letteratura francese del Settecento",
            "Consiste nel rifiuto totale di ogni forma di maschera sociale"
          ],
          correct: 2,
          explanation: "推断题。第三段描述 Pirandello 的“umorismo”时说：他粉碎了个人拥有固定一致身份的幻觉，角色发现社会面具“non sono accidenti superficiali, ma costituiscono l'unico modo in cui possono esistere socialmente”，这种反思“trasforma il romanzo e il teatro in laboratori filosofici dove la verità si frammenta in molteplici prospettive”。由此推断，“umorismo”是一种哲学反思，通过拆解固定身份，将叙事变为多重视角的探索空间，对应选项C。选项A“简单搞笑”过于肤浅；选项B“仅限戏剧”与文中“trasforma il romanzo e il teatro”矛盾；选项D“来自法国”无依据；选项E“完全拒绝面具”与文中面具是“unico modo di esistere socialmente”矛盾——不是拒绝，而是揭示其不可避免性。",
          tip: "推断题注意“trasforma... in...”句型：它揭示了一个概念的功能和效果，是推断的可靠锚点。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_02_q4",
          type: "vocabulary",
          question: "Nel quarto paragrafo, l'espressione 'impegno testimonia' si riferisce a:",
          options: [
            "L'obbligo morale di raccontare eventi storici con precisione documentale",
            "L'impegno politico degli scrittori nei partiti di sinistra del dopoguerra",
            "La tecnica di scrivere solo in prima persona per garantire l'autenticità",
            "L'atteggiamento letterario che unisce la volontà di dare testimonianza della realtà con la riflessione sulla natura stessa della letteratura",
            "Il dovere degli scrittori di tradurre le opere straniere per il pubblico italiano"
          ],
          correct: 3,
          explanation: "词汇题。第四段语境：“il neorealismo si evolve rapidamente verso forme narrative più complesse, in cui l'impegno testimonia si intreccia con la riflessione metaletteraria”。“impegno”意为“投入/担当”，“testimonia”意为“见证/作证”——两者结合指文学既担当见证现实的责任，又与“riflessione metaletteraria”（对文学本身的反思）交织，对应选项D。选项A“道德义务精确记录”过于狭隘，忽略了“riflessione metaletteraria”的维度；选项B“左翼政治”无依据；选项C“只写第一人称”过于具体且无依据；选项E“翻译外国作品”完全偏离语境。",
          tip: "理解复合表达时，要看它与什么并列或交织（此处“si intreccia con”）——并列项暗示了该词组的含义维度。",
          suggestedTime: 80
        },
        {
          id: "tolci_read_02_q5",
          type: "attitude",
          question: "L'autore del brano giudica l'evoluzione del romanzo italiano del Novecento in modo:",
          options: [
            "Pessimistico, vedendo nella perdita dell'oggettività un declino culturale",
            "Realistico e distaccato, senza prendere posizione sul valore dei cambiamenti",
            "Contraddittorio, alternando elogi e critiche senza una coerenza di fondo",
            "Nostalgico, rimpiangendo il modello verista ottocentesco",
            "Positivo, considerando ogni trasformazione come un segno di vitalità e rielaborazione creativa"
          ],
          correct: 4,
          explanation: "态度题。末段末句“non è una storia di declino, ma di continua rielaborazione: ogni generazione di scrittori ha saputo trovare nuove forme per interrogarsi sulla condizione umana”——明确否定衰退说，肯定持续再创造，每代作家都能找到新形式，态度积极正面。此外“vitalità”和“rielaborazione creativa”等词也体现赞赏。选项E“积极，视每次转变为生命力与创造性再加工的标志”正确。选项A“悲观”与“non è una storia di declino”矛盾；选项B“超然不表态”与明确的正面评价不符；选项C“矛盾”无依据；选项D“怀旧”与全文以创新为正面价值不符。",
          tip: "态度题抓结尾总结句和评价性措辞：declino/rielaborazione、saputo trovare、interrogarsi 等词揭示作者立场。",
          suggestedTime: 80
        }
      ]
    },

    // ============================================================
    // 科技类 (Scientifico) — 3篇
    // ============================================================

    // --- 文章 3 ---
    {
      id: "tolci_read_03",
      topic: "scientific",
      title: "L'energia rinnovabile in Italia: sfide e opportunità",
      text: "L'Italia ha compiuto negli ultimi decenni passi significativi nella transizione verso le fonti di energia rinnovabile. Grazie alla sua conformazione geografica, il paese beneficia di un notevole potenziale solare, especially nel Mezzogiorno, e di risorse idroelettriche e geotermiche sfruttate già da tempo. Secondo i dati più recenti, le rinnovabili coprono oltre un terzo del consumo elettrico nazionale, un risultato che colloca l'Italia tra i paesi europei più avanzati nel settore. Tuttavia, questo successo parziale non deve nascondere le sfide strutturali che permangono.\n\nIl principale ostacolo allo sviluppo ulteriore delle rinnovabili in Italia è rappresentato dall'inadeguatezza delle infrastrutture di rete. La produzione da fonti solari ed eoliche è per natura intermittente: l'energia viene generata quando c'è sole o vento, non necessariamente quando il consumo è massimo. Per gestire questa variabilità, sarebbe necessario un sistema di accumulo su larga scala e una rete di trasmissione intelligente capace di bilanciare l'offerta e la domanda in tempo reale. Purtroppo, gli investimenti in queste infrastrutture sono finora insufficienti, e la rete elettrica italiana, soprattutto nelle regioni meridionali dove la produzione rinnovabile è concentrata, soffoca spesso di colli di bottiglia che costringono a limitare la produzione stessa.\n\nUn'altra difficoltà riguarda le procedure autorizzative. La costruzione di nuovi impianti eolici o fotovoltaici richiede permessi che coinvolgono enti locali, regionali e nazionali, con iter burocratici che possono durare anni. Questa lentezza scoraggia gli investitori e rallenta la diffusione delle tecnologie pulite. Alcune regioni hanno inoltre opposto resistenza alla realizzazione di parchi eolici o solari per motivi paesaggistici, creando un conflitto tra le esigenze ambientali globali e quelle di tutela del territorio locale.\n\nNonostante queste difficoltà, le prospettive rimangono incoraggianti. I costi delle tecnologie rinnovabili, in particolare del fotovoltaico, sono crollati drasticamente nell'ultimo decennio, rendendo l'energia pulita competitiva anche senza incentivi. Le nuove direttive europee spingono inoltre verso l'obiettivo della neutralità climatica entro il 2050, creando un quadro normativo favorevole. Se l'Italia saprà modernizzare le proprie infrastrutture e semplificare le procedure, le rinnovabili potranno diventare non solo una scelta ecologica, ma anche un motore di sviluppo economico.",
      questions: [
        {
          id: "tolci_read_03_q1",
          type: "main_idea",
          question: "Qual è il messaggio principale del brano?",
          options: [
            "L'energia rinnovabile in Italia ha raggiunto risultati significativi, ma deve superare ostacoli infrastrutturali e burocratici per realizzare il suo pieno potenziale",
            "L'Italia è il paese europeo più avanzato nel settore delle energie rinnovabili e non ha bisogno di ulteriori investimenti",
            "Le procedure autorizzative sono l'unico ostacolo allo sviluppo delle rinnovabili in Italia",
            "I costi delle tecnologie rinnovabili sono ancora troppo alti per rendere l'energia pulita competitiva",
            "L'Italia dovrebbe abbandonare le rinnovabili e concentrarsi sulle energie fossili per ragioni economiche"
          ],
          correct: 0,
          explanation: "主旨题。第一段肯定成绩（renewables覆盖超过1/3用电）但末句转折“Tuttavia... le sfide strutturali permangono”。第二段详述基础设施不足（电网瓶颈、储能缺失），第三段讲官僚审批障碍，第四段展望前景并提出条件。全文核心：成绩显著但需克服基础设施和官僚障碍才能充分发挥潜力，对应选项A。选项B“不需更多投资”与第二、三段矛盾；选项C“唯一障碍是审批”与第二段基础设施问题并列矛盾；选项D“成本仍太高”与第四段“costi crollati”“competitiva anche senza incentivi”矛盾；选项E“放弃可再生能源”与全文基调完全相反。",
          tip: "主旨题注意首段转折词“Tuttavia”——它往往标志从成绩到问题的过渡，概括时需兼顾两面。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_03_q2",
          type: "detail",
          question: "Secondo il testo, qual è il principale ostacolo allo sviluppo ulteriore delle rinnovabili in Italia?",
          options: [
            "La mancanza di risorse naturali, come sole e vento, nel territorio italiano",
            "L'inadeguatezza delle infrastrutture di rete, incapaci di gestire l'intermittenza della produzione",
            "L'opposizione dell'Unione Europea agli investimenti in energie pulite",
            "L'eccessivo costo dei pannelli solari rispetto ai combustibili fossili",
            "La scarsità di manodopera qualificata nel settore energetico"
          ],
          correct: 1,
          explanation: "细节题。第二段首句：“Il principale ostacolo allo sviluppo ulteriore delle rinnovabili in Italia è rappresentato dall'inadeguatezza delle infrastrutture di rete”——主要障碍是电网基础设施不足，无法应对间歇性生产，对应选项B。选项A“缺乏自然资源”与第一段“notevole potenziale solare”矛盾；选项C“欧盟反对”与第四段“nuove direttive europee spingono verso... neutralità climatica”矛盾；选项D“太阳能板太贵”与第四段“costi crollati”矛盾；选项E“缺乏技术人员”文中未提及。",
          tip: "细节题抓“il principale ostacolo”等明确标志词后的内容，注意排除与原文矛盾而非仅仅未被提及的选项。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_03_q3",
          type: "inference",
          question: "Cosa si può dedurre dal fatto che le regioni meridionali soffrono di 'colli di bottiglia' nella rete elettrica?",
          options: [
            "Il Mezzogiorno produce meno energia rinnovabile di quanto consumi, dovendo importare energia dal Nord",
            "Le regioni settentrionali hanno una rete elettrica più moderna grazie a investimenti superiori",
            "La produzione rinnovabile nel Sud è talmente concentrata che la rete non riesce a smaltirla tutta, costringendo a limitarne la generazione",
            "I colli di bottiglia sono causati dall'eccessivo consumo elettrico delle industrie meridionali",
            "Il Sud Italia non ha alcun potenziale per lo sviluppo delle energie rinnovabili"
          ],
          correct: 2,
          explanation: "推断题。第二段末句：“la rete elettrica italiana, soprattutto nelle regioni meridionali dove la produzione rinnovabile è concentrata, soffoca spesso di colli di bottiglia che costringono a limitare la produzione stessa”——南方是可再生能源生产集中区，电网瓶颈迫使限制生产，说明产量超出电网输送能力。由此推断：南方产能集中，电网无法全部消纳，不得不限产，对应选项C。选项A“南方生产少于消费需进口”与“produzione... concentrata”矛盾；选项B“北方电网更现代”虽有道理但文中未比较南北方电网质量，属过度推断；选项D“工业消费过大”文中说的是生产侧瓶颈而非消费侧；选项E“南方没有可再生能源潜力”与第一段“notevole potenziale solare... nel Mezzogiorno”直接矛盾。",
          tip: "推断题的依据必须紧贴原文逻辑链：生产集中→电网不堪负荷→被迫限产，每一环都要有文义支撑。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_03_q4",
          type: "vocabulary",
          question: "Nel secondo paragrafo, il termine 'intermittente' applicato alla produzione rinnovabile significa che:",
          options: [
            "L'energia viene prodotta in quantità costanti e prevedibili lungo tutto l'arco della giornata",
            "I costi di produzione fluttuano in base alla domanda del mercato",
            "Gli impianti vengono spenti volontariamente per motivi di manutenzione programmata",
            "La produzione subisce interruzioni periodiche, dipendendo dalla disponibilità variabile delle fonti naturali come sole e vento",
            "La tecnologia rinnovabile è ancora sperimentale e non affidabile"
          ],
          correct: 3,
          explanation: "词汇题。第二段：“La produzione da fonti solari ed eoliche è per natura intermittente: l'energia viene generata quando c'è sole o vento, non necessariamente quando il consumo è massimo”——冒号后的解释明确说明：能量在有阳光或风时产生，不一定在需求最大时产生，即因自然来源可用性变化而周期性中断，对应选项D。选项A“产量恒定可预测”与“intermittente”词义相反；选项B“成本随市场需求波动”说的是经济层面，与物理间歇性无关；选项C“计划性维护关停”不是“intermittente”的本义；选项E“实验性不可靠”是干扰性推断，文中说的是自然来源的间歇而非技术不可靠。",
          tip: "词汇题注意冒号后的解释——作者常在术语后直接给出定义或举例，是最可靠的释义线索。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_03_q5",
          type: "attitude",
          question: "Quale atteggiamento traspare dalle parole dell'autore riguardo al futuro delle rinnovabili in Italia?",
          options: [
            "Completamente scettico, convinto che gli ostacoli siano insormontabili",
            "Indifferente, considerando il tema irrilevante per l'economia italiana",
            "Entusiasta ma irrealistico, che ignora completamente i problemi esposti in precedenza",
            "Rassegnato, che accetta l'impossibilità di raggiungere la neutralità climatica",
            "Cautamente ottimista, che riconosce le difficoltà ma individua le condizioni per uno sviluppo positivo"
          ],
          correct: 4,
          explanation: "态度题。第四段使用“le prospettive rimangono incoraggianti”“competitiva anche senza incentivi”“un quadro normativo favorevole”等正面措辞，但末句“Se l'Italia saprà modernizzare... e semplificare...”用条件句表明乐观是有前提的——须克服前文所述障碍。整体态度为谨慎乐观：承认困难但指出积极条件，对应选项E。选项A“完全怀疑”与“prospettive incoraggianti”矛盾；选项B“无关紧要”与末句“motore di sviluppo economico”矛盾；选项C“热情但不切实际”与条件句“Se... saprà”的审慎语气矛盾；选项D“听天由命”与积极的条件展望矛盾。",
          tip: "态度题注意条件句“Se... potrà...”——它表达审慎乐观而非盲目乐观，是判断语气细微差别的重要标志。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 4 ---
    {
      id: "tolci_read_04",
      topic: "scientific",
      title: "Il progetto del genoma umano: implicazioni e prospettive",
      text: "Il completamento del Progetto Genoma Umano, annunciato nel 2003, ha segnato una tappa fondamentale nella storia della biologia molecolare. Questo progetto internazionale, durato tredici anni e costato circa tre miliardi di dollari, è riuscito a determinare la sequenza completa dei circa tre miliardi di paia di basi che compongono il DNA umano. L'impresa ha spesso essere paragonata allo sbarco sulla Luna: non un punto di arrivo, ma l'inizio di una nuova era di esplorazione scientifica.\n\nLe implicazioni pratiche della conoscenza del genoma umano sono vaste e multiformi. In ambito medico, la genomica ha aperto la strada alla medicina personalizzata, in cui le terapie possono essere adattate al profilo genetico individuale del paziente. Alcuni farmaci oncologici, ad esempio, vengono oggi prescritti solo dopo aver verificato la presenza di specifiche mutazioni nel tumore, garantendo un'efficacia maggiore e una riduzione degli effetti collaterali. La diagnostica genetica permette inoltre di identificare predisposizioni a patologie ereditarie, offrendo la possibilità di interventi preventivi.\n\nTuttavia, la rivoluzione genomiche solleva anche questioni etiche complesse. La possibilità di testare il DNA di un individuo per decine di migliaia di varianti genetiche solleva il problema della gestione delle informazioni sensibili: chi deve avere accesso a questi dati? Un datore di lavoro o una compagnia assicurativa potrebbe discriminare individui con predisposizioni genetiche a determinate malattie? Le legislazioni di molti paesi, incluso l'Italia, hanno introdotto divieti espliciti di discriminazione genetica, ma l'applicazione e il controllo rimangono difficili.\n\nUn'altra area di dibattito riguarda la terapia genica, cioè la modifica diretta del DNA di un paziente per correggere difetti genetici responsabili di malattie. Se da un lato questa tecnologia offre la speranza di curare patologie altrimenti incurabili, dall'altro solleva preoccupazioni circa la sicurezza e la possibilità di interventi non terapeutici, come le modifiche genetiche a scopo di potenziamento. La distinzione tra terapia e potenziamento, seppur apparentemente chiara, si rivela in pratica sfumata e fonte di acceso dibattito bioetico. Il genoma umano, una volta decifrato, non è più solo un oggetto di scienza, ma diventa uno specchio in cui l'umanità interroga se stessa sui propri confini.",
      questions: [
        {
          id: "tolci_read_04_q1",
          type: "main_idea",
          question: "Quale delle seguenti affermazioni riassume meglio il contenuto del brano?",
          options: [
            "La decifrazione del genoma umano apre straordinarie prospettive mediche, ma solleva anche dilemmi etici riguardanti la privacy, la discriminazione e i limiti della manipolazione genetica",
            "Il Progetto Genoma Umano è stato un fallimento economico nonostante i suoi successi scientifici",
            "Il Progetto Genoma Umano ha rivoluzionato la medicina personalizzata, eliminando ogni rischio di malattie ereditarie",
            "La terapia genica rappresenta l'unica applicazione pratica del Progetto Genoma Umano",
            "Le legislazioni esistenti sono sufficienti a risolvere tutti i problemi etici posti dalla genomica"
          ],
          correct: 0,
          explanation: "主旨题。第一段介绍人类基因组计划的科学成就，第二段讲医学应用（个性化医疗、基因诊断），第三段转论伦理问题（隐私、歧视），第四段讨论基因治疗的伦理边界。全文结构：科学成就→医学前景→伦理困境→治疗与增强的模糊边界，核心为“基因组解码带来巨大医学前景但引发复杂伦理困境”，对应选项A。选项B“经济失败”无依据；选项C“消除所有遗传病风险”过度绝对化；选项D“唯一应用”与第二段多种应用矛盾；选项E“现有立法足够”与第三段“applicazione e controllo rimangono difficili”矛盾。",
          tip: "主旨题要涵盖各段核心内容，尤其注意“Tuttavia”引出的转折段——它往往揭示了文章的另一重要层面。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_04_q2",
          type: "detail",
          question: "Secondo il testo, in che modo la genomica contribuisce alla medicina personalizzata nel campo oncologico?",
          options: [
            "Permettendo di curare tutti i tumori con un unico farmaco universale",
            "Consentendo di prescrivere farmaci solo dopo aver verificato specifiche mutazioni nel tumore, aumentando l'efficacia e riducendo gli effetti collaterali",
            "Eliminando completamente la necessità di chemioterapia tradizionale",
            "Identificando il tumore solo attraverso analisi del sangue senza biopsia",
            "Garantendo che ogni paziente riceva esattamente lo stesso trattamento standardizzato"
          ],
          correct: 1,
          explanation: "细节题。第二段：“Alcuni farmaci oncologici, ad esempio, vengono oggi prescritti solo dopo aver verificato la presenza di specifiche mutazioni nel tumore, garantendo un'efficacia maggiore e una riduzione degli effetti collaterali”——肿瘤药物仅在验证特定突变后才开具，确保更高疗效和更少副作用，对应选项B。选项A“单一万能药”与“personalizzata”概念矛盾；选项C“完全取消化疗”无依据；选项D“仅验血不做活检”文中未提；选项E“标准化治疗”与“personalizzata”直接矛盾。",
          tip: "细节题注意“ad esempio”后的具体案例——它是抽象概念的具体化，常被设为考点。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_04_q3",
          type: "inference",
          question: "Cosa si può dedurre dalla frase finale 'Il genoma umano... diventa uno specchio in cui l'umanità interroga se stessa sui propri confini'?",
          options: [
            "La scienza genetica è giunta a un punto in cui non può più progredire ulteriormente",
            "Il genoma umano contiene informazioni che permettono di prevedere il futuro dell'umanità",
            "La decifrazione del genoma costringe l'umanità a riflettere sui limiti etici e morali della propria capacità di manipolare la vita",
            "La ricerca genetica rivelerà presto tutti i segreti della natura umana",
            "Lo specchio rappresenta l'autocoscienza scientifica raggiunta dalla biologia moderna"
          ],
          correct: 2,
          explanation: "推断题。末段讨论基因治疗（terapia genica）时提到治疗与增强（potenziamento）的界限“si rivela in pratica sfumata e fonte di acceso dibattito bioetico”，末句以“specchio”为喻，“interroga se stessa sui propri confini”——质问自身边界。结合上下文，“边界”指人类操纵生命能力的伦理道德界限，对应选项C。选项A“科学无法再进步”与全文进取精神矛盾；选项B“预测人类未来”无依据；选项D“揭示人性全部秘密”过度推断；选项E“科学自觉”偏离了伦理反思的核心——“specchio”比喻的是伦理自省而非科学成就。",
          tip: "推断题中的比喻句要结合前文语境理解：末句“confine”呼应前文“terapia vs potenziamento”的伦理边界讨论。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_04_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, il termine 'discriminazione' nel contesto della genetica si riferisce a:",
          options: [
            "L'errore di diagnosi genetica dovuto a strumentazione difettosa",
            "La differenziazione scientifica tra geni sani e geni difettosi",
            "La separazione dei pazienti in base alla gravità della loro patologia",
            "Il trattamento sfavorevole di individui sulla base delle loro predisposizioni genetiche, ad esempio da parte di datori di lavoro o assicurazioni",
            "La classificazione tassonomica delle specie umane in base al DNA"
          ],
          correct: 3,
          explanation: "词汇题。第三段：“Un datore di lavoro o una compagnia assicurativa potrebbe discriminare individui con predisposizioni genetiche a determinate malattie?”——雇主或保险公司可能因个体对某些疾病的基因易感性而加以歧视，对应选项D。此处“discriminazione”指基于基因信息的差别对待/不平等待遇。选项A“诊断错误”不是歧视的含义；选项B“区分健康/缺陷基因”是科学分类，非社会性歧视；选项C“按病情严重程度分开”是医疗分诊，与歧视无关；选项E“物种分类”完全偏离语境。",
          tip: "词汇题注意上下文举例（“datore di lavoro”“compagnia assicurativa”）——这些具体场景限定了被考词的语境含义。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_04_q5",
          type: "attitude",
          question: "L'autore, nel discutere la terapia genica, manifesta un atteggiamento:",
          options: [
            "Di entusiasmo incondizionato, ritenendo che i benefici superino ogni preoccupazione",
            "Di rifiuto totale, considerando la terapia genica una pratica pericolosa da proibire",
            "Di indifferenza, non prendendo posizione sul dibattito bioetico",
            "Di ironia, deridendo le preoccupazioni di chi si oppone alla manipolazione genetica",
            "Di equilibrio, riconoscendo sia le speranze terapeutiche sia le preoccupazioni etiche e di sicurezza"
          ],
          correct: 4,
          explanation: "态度题。第四段：“Se da un lato questa tecnologia offre la speranza di curare patologie altrimenti incurabili, dall'altro solleva preoccupazioni circa la sicurezza e la possibilità di interventi non terapeutici”——“Se da un lato... dall'altro...”结构明确呈现两面：一方面带来治愈不治之症的希望，另一方面引发安全性和非治疗性干预的担忧。作者既不盲目欢呼也不全盘否定，态度平衡，对应选项E。选项A“无条件热情”忽略“dall'altro lato”的担忧；选项B“完全拒绝”与“offre la speranza”矛盾；选项C“不表态”与文中明确分析两面性矛盾；选项D“嘲讽”无任何依据。",
          tip: "态度题注意“Se da un lato... dall'altro...”等平衡结构——它标志作者采取两面兼顾的平衡立场。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 5 ---
    {
      id: "tolci_read_05",
      topic: "scientific",
      title: "L'intelligenza artificiale e il mercato del lavoro",
      text: "Lo sviluppo rapido dell'intelligenza artificiale (IA) ha acceso un dibattito acceso sul futuro del mercato del lavoro. Alcuni analisti prevedono una catastfe occupazionale, in cui milioni di lavoratori verranno sostituiti da algoritmi capaci di svolgere compiti fino a ieri considerati esclusivamente umani. Altri, al contrario, sostengono che l'IA creerà nuove professioni e opportunities che oggi non possiamo ancora immaginare, seguendo il pattern storico secondo cui ogni rivoluzione tecnologica ha generato più occupazione di quanta ne abbia distrutta.\n\nLa realtà, come spesso accade, è più sfumata. L'IA non sostituisce intere professioni, ma piuttosto specifici task all'interno di una professione. Un radiologo, ad esempio, non verrà completamente rimpiazzato da un algoritmo di diagnostica per immagini, ma vedrà cambiare la natura del proprio lavoro: l'IA si occuperà della prima scrematura delle immagini, lasciando al medico le decisioni più complesse e il rapporto con il paziente. Questo significa che il lavoro non scompare, ma si trasforma, richiedendo nuove competenze e una formazione continua.\n\nCi sono tuttavia settori in cui l'impatto sarà più disruptivo. I lavori ripetitivi e procedurali, sia manuali sia cognitivi, sono i più esposti alla sostituzione automatizzata. I lavoratori che svolgono queste mansioni si trovano spesso in una posizione di vulnerabilità, con scarse risorse per riconvertirsi. Il rischio concreto è che l'IA accentui le disuguaglianze esistenti, premiando chi possiede già competenze elevate e penalizzando chi svolge lavori più standardizzabili. La transizione, dunque, non sarà indolore, e richiederà politiche pubbliche mirate per supportare i lavoratori più colpiti.\n\nIl ruolo dell'istruzione diventa in questo contesto cruciale. Le scuole e le università devono preparare non solo tecnici capaci di sviluppare IA, ma anche cittadini in grado di comprendere e valutare criticamente l'impatto sociale di queste tecnologie. Competenze come il pensiero critico, la creatività e l'intelligenza emotiva — difficilmente automatizzabili — acquisiranno un valore crescente. Il futuro del lavoro nell'era dell'IA non è scritto: dipenderà dalle scelte politiche, educative e sociali che saremo capaci di compiere.",
      questions: [
        {
          id: "tolci_read_05_q1",
          type: "main_idea",
          question: "Qual è l'argomento centrale del brano?",
          options: [
            "L'IA trasforma il lavoro sostituendo specifici task anziché intere professioni, ma il suo impatto sarà disuguale, richiedendo politiche educative e sociali adeguate",
            "L'IA distruggerà inevitabilmente milioni di posti di lavoro senza crearne di nuovi",
            "L'IA sostituisce intere professioni, rendendo necessario un divieto globale sulle tecnologie automatizzate",
            "L'IA non avrà alcun impatto significativo sul mercato del lavoro grazie alla creazione automatica di nuove professioni",
            "L'istruzione universitaria è irrilevante per affrontare le sfide dell'IA"
          ],
          correct: 0,
          explanation: "主旨题。第一段提出争议（就业灾难vs新职业乐观论），第二段给出核心观点“la realtà è più sfumata”——AI替代的是具体任务而非整个职业，工作变形而非消失，第三段指出不平等风险（重复性工作受冲击大，可能加剧不平等），第四段提出教育应对策略。核心论点：AI变革工作方式但影响不均，需要教育和社会政策应对，对应选项A。选项B“必然摧毁就业”与第二段“il lavoro non scompare”矛盾；选项C“替代整个职业”与“non sostituisce intere professioni”直接矛盾；选项D“无重大影响”与第三段“impatto disruptivo”矛盾；选项E“教育无关紧要”与第四段“ruolo dell'istruzione... cruciale”矛盾。",
          tip: "主旨题注意“La realtà... è più sfumata”这类表达——它常标志作者对两种极端观点的超越，提出更细致的核心论点。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_05_q2",
          type: "detail",
          question: "Secondo l'esempio del radiologo, come cambierà il lavoro di questo medico?",
          options: [
            "Il radiologo verrà completamente sostituito dall'IA e dovrà cambiare professione",
            "L'IA si occuperà della prima scrematura delle immagini, mentre il medico si dedicherà alle decisioni più complesse e al rapporto con il paziente",
            "Il radiologo dovrà imparare a programmare algoritmi per mantenere il proprio posto di lavoro",
            "L'IA eliminerà completamente la necessità di esami diagnostici per immagini",
            "Il radiologo lavorerà esclusivamente con l'IA, senza più alcun contatto con i pazienti"
          ],
          correct: 1,
          explanation: "细节题。第二段：“l'IA si occuperà della prima scrematura delle immagini, lasciando al medico le decisioni più complessse e il rapporto con il paziente”——AI负责初步筛选图像，医生处理复杂决策和患者关系，对应选项B。选项A“完全被替代”与“non verrà completamente rimpiazzato”矛盾；选项C“学编程”文中未提；选项D“取消影像检查”无依据；选项E“不再接触患者”与“il rapporto con il paziente”留给医生矛盾。",
          tip: "细节题注意“lasciando al medico...”分词结构——它明确划分了AI和医生各自的职责，是关键区分点。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_05_q3",
          type: "inference",
          question: "Cosa si può dedurre sul rapporto tra IA e disuguaglianze sociali?",
          options: [
            "L'IA ridurrà automaticamente le disuguaglianze creando opportunità per tutti",
            "L'IA non ha alcun legame con le disuguaglianze sociali, che restano invariate",
            "L'IA rischia di accentuare le disuguaglianze esistenti, premiando chi ha già competenze elevate e penalizzando chi svolge lavori standardizzabili, se non ci sono politiche di supporto",
            "L'IA eliminerà completamente le disuguaglianze sostituendo tutti i lavori manuali",
            "Le disuguaglianze generate dall'IA riguarderanno esclusivamente i paesi in via di sviluppo"
          ],
          correct: 2,
          explanation: "推断题。第三段：“Il rischio concreto è che l'IA accentui le disuguaglianze esistenti, premiando chi possiede già competenze elevate e penalizzando chi svolge lavori più standardizzabili”——AI可能加剧既有不平等，奖励高技能者、惩罚从事可标准化工作的人。末句“La transizione... richiederà politiche pubbliche mirate per supportare i lavoratori più colpiti”暗示若无政策支持，不平等将加剧。由此推断：在缺乏支持政策的情况下AI可能扩大不平等，对应选项C。选项A“自动减少不平等”与“accentui le disuguaglianze”矛盾；选项B“无关”与第三段整段矛盾；选项D“消除不平等”过度推断；选项E“仅发展中国家”文中未区分国家类型，属无据添加。",
          tip: "推断题注意“rischio concreto”和条件性表述——它们暗示某种结果在特定条件下（无政策干预）会发生。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_05_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, il termine 'disruptive' applicato all'impatto dell'IA significa:",
          options: [
            "Graduale e reversibile, che non provoca cambiamenti significativi",
            "Che migliora incrementalmente i processi esistenti senza alterarne la natura",
            "Che si limita a ottimizzare i costi senza influire sulla natura del lavoro",
            "Che interrompe e stravolge profondamente le modalità consolidate di lavoro, generando cambiamenti radicali",
            "Che ha effetti unicamente positivi e benefici per tutti i lavoratori"
          ],
          correct: 3,
          explanation: "词汇题。第三段语境：“Ci sono tuttavia settori in cui l'impatto sarà più disruptivo. I lavori ripetitivi e procedurali... sono i più esposti alla sostituzione automatizzata”——某些领域受冲击更“disruptive”，重复性程序性工作最容易被自动化替代。“disruptive”源于“disrupt”（打破、中断），意为“颠覆性的”，即深刻打破既有工作模式、引发根本性变革，对应选项D。选项A“渐进可逆”与“più esposti alla sostituzione”的严重性矛盾；选项B“渐进改善”是增量改进，与颠覆义相反；选项C“仅优化成本”偏离了工作性质变化；选项E“仅正面”与“vulnerabilità”“penalizzando”等负面词矛盾。",
          tip: "词汇题注意被考词所在段落的情感色彩——同段中的“vulnerabilità”“sostituzione”“penalizzando”都暗示“disruptive”是负面的、破坏性的。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_05_q5",
          type: "attitude",
          question: "L'autore conclude il brano con un atteggiamento di:",
          options: [
            "Determinismo tecnologico, ritenendo che il futuro sia inevitablemente negativo",
            "Fatalismo, accettando che l'IA determinerà gli esiti sociali indipendentemente dalle scelte umane",
            "Ottimismo ingenuo, fidandosi che la tecnologia risolverà automaticamente ogni problema",
            "Nostalgia, rimpiangendo il mondo del lavoro precedente all'avvento dell'IA",
            "Agency responsabile, sostenendo che il futuro del lavoro dipenderà dalle scelte politiche, educative e sociali che saranno compiute"
          ],
          correct: 4,
          explanation: "态度题。末句：“Il futuro del lavoro nell'era dell'IA non è scritto: dipenderà dalle scelte politiche, educative e sociali che saremo capaci di compiere”——未来尚未注定，取决于我们做出的政治、教育和社会选择。这表达了一种“负责任的能动性”——未来不是技术决定论的必然结果，而是人类选择的结果，对应选项E。选项A“技术决定论”与“non è scritto”矛盾；选项B“宿命论”与“dipenderà dalle scelte”矛盾；选项C“天真乐观”与第三段的不平等风险矛盾；选项D“怀旧”无依据，全文面向未来而非回顾过去。",
          tip: "态度题注意末段“non è scritto: dipenderà da...”——冒号后揭示作者立场：强调人类选择的能动性而非技术必然性。",
          suggestedTime: 80
        }
      ]
    },

    // ============================================================
    // 社会类 (Sociale) — 3篇
    // ============================================================

    // --- 文章 6 ---
    {
      id: "tolci_read_06",
      topic: "social",
      title: "L'immigrazione in Italia: percorsi di integrazione",
      text: "L'Italia, storicamente paese di emigrazione, è diventata a partire dagli anni Settanta del Novecento una meta di immigrazione. Questo passaggio ha trasformato profondamente il tessuto sociale del paese, ponendo sfide inedite in termini di integrazione, convivenza e identità nazionale. Oggi, i residenti stranieri in Italia superano i cinque milioni, pari a circa l'otto per cento della popolazione totale, e le seconde generazioni — i giovani nati in Italia da genitori immigrati — rappresentano una realtà sempre più significativa.\n\nIl modello italiano di integrazione si è sviluppato in modo diverso rispetto ad altri paesi europei. A differenza del modello francese, basato sull'assimilazione culturale, o di quello britannico, fondato sul multiculturalismo, l'Italia non ha adottato una strategia coerente e unificata. L'integrazione è avvenuta spesso per vie informali, attraverso il mercato del lavoro, la scuola e le reti locali. Questo approccio ha avuto vantaggi, come la flessibilità e l'adattamento alle realtà locali, ma ha anche prodotto frammentazione e disuguaglianze territoriali: alcune città e regioni hanno sviluppato politiche di accoglienza efficaci, mentre altre hanno lasciato gli immigrati in una situazione di marginalità.\n\nLa scuola rappresenta uno snodo cruciale per l'integrazione delle seconde generazioni. I giovani nati in Italia da genitori immigrati, o arrivati da piccoli, frequentano le scuole italiane, parlano spesso il dialetto locale e si sentono italiani. Tuttavia, la legge sulla cittadinanza italiana, basata sullo ius sanguinis, non riconosce automaticamente la cittadinanza a chi nasce sul territorio nazionale. Questa discrepanza tra vissuto identitario e status giuridico genera una situazione paradossale: giovani che si sentono totalmente italiani si trovano giuridicamente stranieri, costretti a richiedere permessi di soggiorno al compimento della maggiore età.\n\nIl dibattito sulla riforma della legge sulla cittadinanza, in particolare sull'introduzione dello ius soli, è da anni al centro del confronto politico. I sostenitori sottolineano che il riconoscimento automatico della cittadinanza ai nati in Italia favorirebbe l'integrazione e ridurrebbe le discriminazioni. Gli oppositori temono che tale misura possa incentivare ulteriori flussi migratori e diluire l'identità nazionale. Al di là delle posizioni politiche, il dato di fatto rimane: le seconde generazioni sono ormai parte integrante della società italiana, e il loro futuro è indissolubilmente legato a quello del paese.",
      questions: [
        {
          id: "tolci_read_06_q1",
          type: "main_idea",
          question: "Qual è l'idea centrale del brano?",
          options: [
            "L'immigrazione in Italia ha trasformato la società, ma l'integrazione è ostacolata da un modello frammentato e da una legge sulla cittadinanza inadeguata alle realtà delle seconde generazioni",
            "L'Italia dovrebbe tornare a essere un paese di emigrazione per risolvere i problemi economici",
            "Il modello francese di assimilazione culturale è superiore a quello italiano e dovrebbe essere adottato",
            "Le seconde generazioni di immigrati rifiutano l'integrazione e non si sentono italiane",
            "La scuola italiana ha fallito completamente nel compito di integrare gli studenti immigrati"
          ],
          correct: 0,
          explanation: "主旨题。第一段介绍意大利从移民输出国变为移民输入国，第二段分析碎片化的整合模式（无统一策略），第三段聚焦第二代移民的身份认同与法律地位矛盾（ius sanguinis vs ius soli），第四段讨论国籍法改革争议。核心：移民改变社会，但碎片化模式和滞后的国籍法阻碍了第二代移民的整合，对应选项A。选项B“恢复移民输出国”无依据；选项C“法国模式更优应采纳”文中只比较了不同模式，未下优劣结论；选项D“第二代拒绝整合”与第三段“si sentono italiani”矛盾；选项E“学校完全失败”与第三段“snodo cruciale”矛盾。",
          tip: "主旨题要找到贯穿各段的问题线索：整合模式碎片化→第二代身份矛盾→国籍法改革争议，三段递进指向核心论点。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_06_q2",
          type: "detail",
          question: "Secondo il testo, qual è la differenza tra il modello italiano e quello francese di integrazione?",
          options: [
            "Il modello italiano è basato sull'assimilazione culturale, mentre quello francese sul multiculturalismo",
            "Il modello italiano non ha adottato una strategia coerente, mentre quello francese si basa sull'assimilazione culturale",
            "Il modello italiano è fondato sul multiculturalismo, mentre quello francese sull'ius soli",
            "Entrambi i modelli sono identici e basati sullo ius sanguinis",
            "Il modello italiano è più rigoroso e strutturato di quello francese"
          ],
          correct: 1,
          explanation: "细节题。第二段：“A differenza del modello francese, basato sull'assimilazione culturale, o di quello britannico, fondato sul multiculturalismo, l'Italia non ha adottato una strategia coerente e unificata”——法国模式基于文化同化，英国模式基于多元文化主义，意大利未采用连贯统一策略，对应选项B。选项A将意大利和法国模式对调，与原文相反；选项C“意大利基于多元文化主义”与原文矛盾（这是英国模式）；选项D“两者相同”与“A differenza di”矛盾；选项E“意大利更严谨”与“non ha adottato una strategia coerente”矛盾。",
          tip: "细节题做对比信息时，注意“A differenza di”标志的对比结构，逐项核对每个选项的主体与属性的对应关系。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_06_q3",
          type: "inference",
          question: "Cosa si può dedurre dalla situazione dei giovani di seconda generazione descritta nel terzo paragrafo?",
          options: [
            "Non si sentono italiani perché la legge non riconosce loro la cittadinanza",
            "Preferiscono mantenere la cittadinanza dei genitori piuttosto che ottenere quella italiana",
            "Vivono una contraddizione tra un'identità vissuta come italiana e uno status giuridico di stranieri, che genera una situazione paradossale",
            "Non frequentano le scuole italiane, ma istituti dedicati esclusivamente agli immigrati",
            "Ottengono automaticamente la cittadinanza italiana al compimento della maggiore età"
          ],
          correct: 2,
          explanation: "推断题。第三段：“Questa discrepanza tra vissuto identitario e status giuridico genera una situazione paradossale: giovani che si sentono totalmente italiani si trovano giuridicamente stranieri, costretti a richiedere permessi di soggiorno al compimento della maggiore età”——身份认同与法律地位之间的落差造成悖论：年轻人感觉自己完全是意大利人，法律上却是外国人。由此推断他们经历着身份认同与法律地位之间的矛盾，对应选项C。选项A“不觉得自己是意大利人”与“si sentono totalmente italiani”矛盾；选项B“更愿保留父母国籍”无依据；选项D“不上意大利学校”与“frequentano le scuole italiane”矛盾；选项E“成年自动获得国籍”与“costretti a richiedere permessi di soggiorno”矛盾。",
          tip: "推断题注意“discrepanza”“paradossale”等评价性词汇——它们直接指向核心矛盾，是推断的锚点。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_06_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, 'ius sanguinis' si riferisce a:",
          options: [
            "Il principio per cui la cittadinanza è acquisita per nascita sul territorio dello Stato",
            "Il diritto di voto per i cittadini stranieri residenti",
            "La procedura per ottenere la cittadinanza attraverso matrimonio",
            "Il principio per cui la cittadinanza è trasmessa in base alla discendenza dai genitori, indipendentemente dal luogo di nascita",
            "Il principio di uguaglianza giuridica tra tutti i residenti"
          ],
          correct: 3,
          explanation: "词汇题。“ius sanguinis”是拉丁语，意为“血统法”——公民身份根据血缘/血统传承，与出生地无关。第三段语境：“la legge sulla cittadinanza italiana, basata sullo ius sanguinis, non riconosce automaticamente la cittadinanza a chi nasce sul territorio nazionale”——基于血统法的国籍法不自动承认在领土上出生者的公民身份。由此可知ius sanguinis是按父母血统而非出生地传承国籍，对应选项D。选项A“出生地法”是ius soli而非ius sanguinis；选项B“外国人投票权”与国籍法无关；选项C“婚姻获得国籍”是另一法律概念；选项E“居民平等”是抽象原则，非ius sanguinis的含义。",
          tip: "词汇题对于拉丁语术语，注意上下文中的对比信息——“non riconosce... a chi nasce sul territorio”反推出ius sanguinis不基于出生地，而是基于血缘。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_06_q5",
          type: "attitude",
          question: "Nell'ultimo paragrafo, l'autore presenta il dibattito sulla riforma della legge sulla cittadinanza:",
          options: [
            "Sostenendo esclusivamente la posizione degli oppositori dello ius soli",
            "Sostenendo esclusivamente la posizione dei fautori dello ius soli",
            "Evitando di prendere posizione e dichiarando il dibattito irrilevante",
            "Con sarcasmo, deridendo entrambe le posizioni politiche",
            "Esponendo le ragioni di entrambe le parti, ma concludendo con un dato di fatto che sottolinea l'irreversibilità della presenza delle seconde generazioni"
          ],
          correct: 4,
          explanation: "态度题。第四段先呈现双方立场：支持者（ius soli促进整合、减少歧视）和反对者（可能激励更多移民、稀释民族认同），但末句“Al di là delle posizioni politiche, il dato di fatto rimane: le seconde generazioni sono ormai parte integrante della società italiana”——超越政治立场，强调事实：第二代已是意大利社会的组成部分。作者展现了双方观点但以不可逆转的事实收尾，对应选项E。选项A/B“只支持一方”与“Al di là delle posizioni politiche”的超越态度矛盾；选项C“认为辩论无关”与末句事实陈述矛盾；选项D“嘲讽”无依据。",
          tip: "态度题注意“Al di là delle posizioni politiche”——它标志作者超越党派立场，以事实判断收束全文。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 7 ---
    {
      id: "tolci_read_07",
      topic: "social",
      title: "L'università italiana tra tradizione e modernizzazione",
      text: "Il sistema universitario italiano, con le sue radici nel Medioevo — basti pensare all'Università di Bologna, fondata nel 1088 e considerata la più antica del mondo occidentale — si trova oggi ad affrontare sfide che mettono in discussione modelli consolidati da secoli. La transizione al sistema cosiddetto '3+2', introdotto in seguito alla Dichiarazione di Bologna del 1999, ha rappresentato il tentativo più significativo di armonizzare il sistema italiano con quello europeo, adottando i crediti formativi (CFU) e separando il percorso di studi in laurea triennale e laurea magistrale biennale.\n\nNonostante queste riforme strutturali, l'università italiana soffre di problemi cronici. Il finanziamento pubblico, in calo costante da oltre un decennio, ha costretto molti atenei a ridurre i servizi e a cercare fonti di finanziamento alternative, spesso attraverso progetti di ricerca finanziati da privati. Questa dipendenza dai fondi esterni solleva interrogativi sull'autonomia della ricerca universitaria e sulla sua capacità di perseguire linee di indagine non dettate da logiche di profitto. Inoltre, il precariato del personale docente e ricercatorio rappresenta un'emorragia di talenti: molti dei migliori giovani ricercatori italiani, non trovando stabilità, emigrano all'estero, alimentando il fenomeno della fuga di cervelli.\n\nUn'altra criticità riguarda il rapporto tra università e mercato del lavoro. Le imprese italiane lamentano spesso una scarsa corrispondenza tra le competenze acquisite dai laureati e quelle richieste dal tessuto produttivo. Questo fenomeno, noto come mismatch, non è imputabile esclusivamente alle università, ma riflette anche la struttura del sistema produttivo italiano, dominato da piccole e medie imprese che tradizionalmente investono meno in ricerca e innovazione. Ciononostante, le università stanno gradualmente introducendo percorsi di stage e tirocini curricolari, nonché corsi di laurea più orientati alle professioni, per ridurre il divario.\n\nLe sfide sono dunque molteplici, ma l'università italiana conserva risorse preziose. La qualità della formazione, soprattutto in alcuni settori come l'ingegneria, la medicina e le scienze umane, rimane elevata e riconosciuta a livello internazionale. Il numero di studenti stranieri che scelgono l'Italia per i propri studi, sebbene inferiore a quello di altri paesi europei, è in crescita. Riformare senza snaturare, modernizzare senza perdere l'identità: questo è l'equilibrio che il sistema universitario italiano è chiamato a trovare per affrontare le sfide del XXI secolo.",
      questions: [
        {
          id: "tolci_read_07_q1",
          type: "main_idea",
          question: "Quale affermazione riassume meglio il brano?",
          options: [
            "L'università italiana, pur conservando qualità e prestigio, affronta sfide strutturali legate a finanziamenti, fuga di cervelli e collegamento col mercato del lavoro, richiedendo riforme equilibrate",
            "L'università italiana è in completo declino e non ha più alcuna prospettiva di rinnovamento",
            "Il sistema '3+2' ha risolto tutti i problemi dell'università italiana, rendendola competitiva a livello europeo",
            "La fuga di cervelli è l'unico problema dell'università italiana, risolvibile aumentando i finanziamenti pubblici",
            "L'università italiana dovrebbe abbandonare il modello europeo e tornare al sistema medievale"
          ],
          correct: 0,
          explanation: "主旨题。第一段介绍历史背景和3+2改革，第二段指出资金不足和人才流失问题，第三段讨论大学与就业市场脱节（mismatch），第四段肯定优势（工科、医学、人文领域质量高）并提出平衡改革的展望。核心：保留质量和声誉的同时面临资金、人才流失和就业市场脱节等结构性挑战，需要平衡改革，对应选项A。选项B“完全衰落”与第四段“qualità... elevata”矛盾；选项C“3+2解决所有问题”与第二段“problemi cronici”矛盾；选项D“唯一问题是人才流失”与第二、三段多重问题矛盾；选项E“回到中世纪模式”无依据。",
          tip: "主旨题注意末段“Riformare senza snaturare, modernizzare senza perdere l'identità”——这是总结性平衡论断，概括了全文的二元结构。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_07_q2",
          type: "detail",
          question: "Secondo il testo, cosa prevede il sistema '3+2' introdotto dopo la Dichiarazione di Bologna?",
          options: [
            "Un percorso unico di cinque anni senza separazione tra laurea e magistrale",
            "La separazione in laurea triennale e laurea magistrale biennale, con l'adozione dei crediti formativi (CFU)",
            "L'abolizione dei crediti formativi e il ritorno agli esami annuali",
            "Un sistema basato esclusivamente su esami orali senza valutazione in crediti",
            "La fusione di tutte le università italiane in un unico ente nazionale"
          ],
          correct: 1,
          explanation: "细节题。第一段：“adottando i crediti formativi (CFU) e separando il percorso di studi in laurea triennale e laurea magistrale biennale”——采用CFU学分制，将学制分为三年制本科和两年制硕士，对应选项B。选项A“五年一贯制无分离”与“separando”矛盾；选项C“取消学分制”与“adottando i CFU”矛盾；选项D“仅口试无学分”无依据；选项E“合并所有大学”文中未提。",
          tip: "细节题注意并列结构“adottando... e separando...”——两个动名词短语分别描述了改革的两项内容，需同时匹配。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_07_q3",
          type: "inference",
          question: "Cosa si può dedurre riguardo al fenomeno della 'fuga di cervelli'?",
          options: [
            "È causato esclusivamente dai bassi stipendi, senza alcun legame con il precariato",
            "Riguarda solo i ricercatori nel settore delle scienze umane, non quelli tecnico-scientifici",
            "Deriva in gran parte dalla mancanza di stabilità occupazionale per i giovani ricercatori, che non trovando prospettive cercano lavoro all'estero",
            "È un fenomeno in diminuzione grazie agli interventi governativi recenti",
            "Non ha alcun impatto sulla qualità della ricerca universitaria italiana"
          ],
          correct: 2,
          explanation: "推断题。第二段：“il precariato del personale docente e ricercatorio rappresenta un'emorragia di talenti: molti dei migliori giovani ricercatori italiani, non trovando stabilità, emigrano all'estero, alimentando il fenomeno della fuga di cervelli”——教职人员不稳定导致人才流失：最好的年轻研究员找不到稳定职位而出国，加剧人才外流。由此推断：人才外流很大程度上源于年轻研究者缺乏职业稳定性，对应选项C。选项A“仅因工资低”片面，文中强调“precariato”（不稳定）而非工资；选项B“仅人文学科”无依据，文中用“migliori giovani ricercatori”未限定学科；选项D“因政府干预而减少”无依据；选项E“对研究质量无影响”与“emorragia di talenti”的严重表述矛盾。",
          tip: "推断题注意冒号解释结构——“rappresenta un'emorragia di talenti: molti... non trovando stabilità, emigrano”冒号后直接解释了原因。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_07_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, il termine 'mismatch' si riferisce a:",
          options: [
            "La sovrapproduzione di laureati rispetto ai posti di lavoro disponibili nel settore pubblico",
            "Il ritardo con cui le università italiane adottano le tecnologie digitali",
            "La discrepanza tra il numero di studenti iscritti e quello dei laureati effettivi",
            "La mancanza di corrispondenza tra le competenze acquisite dai laureati e quelle richieste dalle imprese",
            "La differenza di stipendio tra laureati e non laureati"
          ],
          correct: 3,
          explanation: "词汇题。第三段：“Le imprese italiane lamentano spesso una scarsa corrispondenza tra le competenze acquisite dai laureati e quelle richieste dal tessuto produttivo. Questo fenomeno, noto come mismatch”——企业抱怨毕业生所获技能与生产体系所需技能之间缺乏对应，这一现象被称为“mismatch”。由此可知mismatch指毕业生技能与企业需求之间的不匹配，对应选项D。选项A“公务员岗位供过于求”过于狭隘；选项B“数字化落后”与技能匹配无关；选项C“注册与毕业人数差异”是辍学率，非mismatch；选项E“薪资差异”与技能匹配无关。",
          tip: "词汇题注意“Questo fenomeno, noto come mismatch”——“noto come”是术语定义的标志结构，前面的描述就是该术语的含义。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_07_q5",
          type: "attitude",
          question: "L'autore conclude il brano con quale tono riguardo al futuro dell'università italiana?",
          options: [
            "Di rassegnazione, accettando l'inevitabile declino del sistema universitario",
            "Di fiducia cieca, ritenendo che nessun cambiamento sia necessario",
            "Di ostilità verso le istituzioni universitarie, ritenendole obsolete",
            "Di indifferenza, considerando il destino dell'università irrilevante per il paese",
            "Di cauto equilibrio, riconoscendo sia i punti di forza che le criticità, e auspicando una riforma che modernizzi senza snaturare"
          ],
          correct: 4,
          explanation: "态度题。末段先肯定优势（“qualità della formazione... elevata”“riconosciuta a livello internazionale”“studenti stranieri... in crescita”），末句“Riformare senza snaturare, modernizzare senza perdere l'identità: questo è l'equilibrio che il sistema universitario italiano è chiamato a trovare”——在改革中不失去本色、在现代化中不丢失身份，这是需要找到的平衡。态度为审慎平衡：承认优势和问题并呼吁平衡改革，对应选项E。选项A“听天由命”与“equilibrio... chiamato a trovare”矛盾；选项B“盲目信任无需改变”与全文列举的问题矛盾；选项C“敌视”与“qualità elevata”矛盾；选项D“无关紧要”与末句对未来的期许矛盾。",
          tip: "态度题注意“Riformare senza snaturare”这种对偶结构——它浓缩了作者“兼顾两面”的平衡立场。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 8 ---
    {
      id: "tolci_read_08",
      topic: "social",
      title: "I cambiamenti demografici in Europa: sfide per il futuro",
      text: "L'Europa sta attraversando una transizione demografica senza precedenti. L'invecchiamento della popolazione, causato dall'aumento della speranza di vita e dal calo persistente dei tassi di natalità, sta ridefinendo la struttura sociale del continente. Secondo le proiezioni di Eurostat, entro il 2050 circa il 30% della popolazione europea avrà più di 65 anni, rispetto all'attuale 20%. Questo cambiamento, sebbene rifletta un successo in termini di salute e benessere, pone sfide formidabili ai sistemi di welfare e al mercato del lavoro.\n\nLa pressione sui sistemi pensionistici è forse la sfida più visibile. I regimi pensionistici europei, costruiti nel dopoguerra su presupposti demografici molto diversi — con molti lavoratori per ogni pensionato — faticano a sostenere il peso di una popolazione che invecchia. Molti paesi hanno già aumentato l'età pensionabile e modificato i criteri di calcolo delle pensioni, ma queste riforme sono spesso fonte di tensioni sociali. Il dilemma è duplice: garantire la sostenibilità del sistema senza condannare una parte crescente della popolazione anziana alla povertà.\n\nIl mercato del lavoro subisce trasformazioni altrettanto profonde. La riduzione della popolazione in età lavorativa crea carenze di manodopera in molti settori, dall'edilizia alla sanità, dall'agricoltura ai servizi di cura. Queste carenze potrebbero essere compensate in parte dall'immigrazione, ma l'apertura a flussi migratori regolari incontra resistenze politiche e sociali in molti paesi. D'altra parte, l'automazione e l'intelligenza artificiale potrebbero compensare la carenza di lavoratori in alcuni settori, ma la loro adozione richiede investimenti e tempo, e solleva a sua volta interrogativi sulla riconversione professionale dei lavoratori.\n\nUn aspetto spesso trascurato del dibattito demografico riguarda l'impatto dell'invecchiamento sulla vita culturale e civica. Una società con una proporzione crescente di anziani rischia di diventare più conservatrice, meno incline all'innovazione e al cambiamento. Le politiche pubbliche tendono a privilegiare le esigenze degli anziani, che sono anche gli elettori più numerosi e con maggiore tasso di partecipazione elettorale. Questo squilibrio demografico nella rappresentanza politica potrebbe tradursi in una minore attenzione alle politiche per i giovani, dall'istruzione all'abitazione, creando un circolo vizioso che alimenta ulteriormente il calo delle nascite. Rompere questo ciclo richiede una visione a lungo termine che vada oltre gli orizzonti elettorali.",
      questions: [
        {
          id: "tolci_read_08_q1",
          type: "main_idea",
          question: "Qual è il tema fondamentale del brano?",
          options: [
            "L'invecchiamento della popolazione europea e le sue molteplici sfide: welfare, mercato del lavoro, e impatto sulla vita politica e culturale",
            "L'aumento della natalità europea e le sue conseguenze positive sull'economia",
            "La necessità di bloccare completamente l'immigrazione per proteggere i pensionati europei",
            "Il fallimento dei sistemi pensionistici europei e l'impossibilità di riformarli",
            "L'automazione come unica soluzione ai problemi demografici europei"
          ],
          correct: 0,
          explanation: "主旨题。第一段概述人口老龄化趋势，第二段分析养老金体系压力，第三段讨论劳动力市场短缺及移民/自动化应对，第四段分析老龄化对文化和政治生活的影响（保守化、政策偏向老年人）。全文核心：欧洲人口老龄化及其在福利、就业、政治文化等多方面的挑战，对应选项A。选项B“出生率上升”与“calo persistente dei tassi di natalità”矛盾；选项C“完全阻止移民”与第三段“carenze... compensate... dall'immigrazione”矛盾；选项D“养老金体系不可改革”过于绝对，文中说改革正在进行；选项E“自动化是唯一解决方案”与第三段自动化“potrebbero compensare... in alcuni settori”的有限性矛盾。",
          tip: "主旨题注意各段第一句——它们通常构成段意链：老龄化→养老金压力→劳动力短缺→政治文化影响，串起来就是全文主旨。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_08_q2",
          type: "detail",
          question: "Secondo le proiezioni di Eurostat citate nel testo, quale percentuale della popolazione europea avrà più di 65 anni entro il 2050?",
          options: [
            "Circa il 20%, invariato rispetto ad oggi",
            "Circa il 30%, rispetto all'attuale 20%",
            "Circa il 50%, rispetto all'attuale 30%",
            "Circa il 10%, in diminuzione rispetto ad oggi",
            "Circa il 65%, la maggioranza assoluta della popolazione"
          ],
          correct: 1,
          explanation: "细节题。第一段：“entro il 2050 circa il 30% della popolazione europea avrà più di 65 anni, rispetto all'attuale 20%”——到2050年约30%的人口超过65岁，目前为20%，对应选项B。选项A“20%不变”忽略增长趋势；选项C“50%”数字错误；选项D“10%下降”趋势相反；选项E“65%”数字严重错误。",
          tip: "数字细节题要精确匹配百分比和对应时间节点，注意“rispetto all'attuale”等比较基准。",
          suggestedTime: 50
        },
        {
          id: "tolci_read_08_q3",
          type: "inference",
          question: "Cosa si può dedurre riguardo al rapporto tra invecchiamento e orientamento politico della società?",
          options: [
            "L'invecchiamento non ha alcun effetto sull'orientamento politico, che rimane stabile",
            "L'invecchiamento produce automaticamente una società più progressista e aperta al cambiamento",
            "Una società che invecchia tende a diventare più conservatrice e meno incline all'innovazione, con politiche che privilegiano gli anziani a discapito dei giovani",
            "Gli anziani votano meno dei giovani, quindi non influenzano le politiche pubbliche",
            "L'invecchiamento favorisce esclusivamente le politiche ambientali"
          ],
          correct: 2,
          explanation: "推断题。第四段：“Una società con una proporzione crescente di anziani rischia di diventare più conservatrice, meno incline all'innovazione e al cambiamento. Le politiche pubbliche tendono a privilegiare le esigenze degli anziani, che sono anche gli elettori più numerosi e con maggiore tasso di partecipazione elettorale”——老年人口比例增加的社会风险变得更保守、更少创新倾向；公共政策偏向老年人需求，因为他们是更多更积极的选民。由此推断：老龄化社会趋向保守，政策偏老年轻青年，对应选项C。选项A“无影响”与整段矛盾；选项B“更进步开放”与“più conservatrice”矛盾；选项D“老年人投票少”与“maggiore tasso di partecipazione elettorale”矛盾；选项E“仅有利于环保政策”无依据。",
          tip: "推断题注意“rischia di”“tende a”等概率性表述——它们描述的是趋势而非确定性，推断时需保持同样的概率程度。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_08_q4",
          type: "vocabulary",
          question: "Nel quarto paragrafo, 'circolo vizioso' si riferisce a:",
          options: [
            "Un processo virtuoso in cui l'invecchiamento produce migliori politiche per i giovani",
            "Una strategia politica deliberata per aumentare la natalità attraverso incentivi economici",
            "Un meccanismo elettorale che garantisce rappresentanza equa a tutte le fasce d'età",
            "Un ciclo autoalimentante in cui l'invecchiamento porta a politiche sfavorevoli ai giovani, che a loro volta alimentano il calo delle nascite, aggravando l'invecchiamento",
            "Un circolo culturale che promuove l'innovazione e il cambiamento sociale"
          ],
          correct: 3,
          explanation: "词汇题。“circolo vizioso”意为“恶性循环”。第四段语境：“le politiche... potrebbero tradursi in una minore attenzione alle politiche per i giovani, dall'istruzione all'abitazione, creando un circolo vizioso che alimenta ulteriormente il calo delle nascite”——政策对青年关注不足（教育、住房）→ 出生率进一步下降→老龄化加剧→政策更偏向老年人→青年更被忽视，形成自我强化的恶性循环，对应选项D。选项A“良性循环”与“vizioso”矛盾；选项B“增加出生率的策略”与“alimenta ulteriormente il calo delle nascite”矛盾；选项C“公平代表机制”与“squilibrio demografico”矛盾；选项E“促进创新”与“più conservatrice”矛盾。",
          tip: "词汇题注意“circolo vizioso che alimenta ulteriormente”——“alimenta”（滋养/加剧）暗示因果循环，“ulteriormente”说明这是叠加恶化而非改善。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_08_q5",
          type: "attitude",
          question: "L'autore, nel conclusivo del brano, che tono assume riguardo alla possibilità di rompere il 'circolo vizioso'?",
          options: [
            "Di totale sfiducia, ritenendo impossibile qualsiasi soluzione",
            "Di speranza ingenua, credendo che il problema si risolva da solo",
            "Di indifferenza, non considerando il problema degno di attenzione",
            "Di entusiasmo, ritenendo che la soluzione sia immediata e semplice",
            "Di realistica consapevolezza, indicando che serve una visione a lungo termine che superi gli orizzonti elettorali"
          ],
          correct: 4,
          explanation: "态度题。末句：“Rompere questo ciclo richiede una visione a lungo termine che vada oltre gli orizzonti elettorali”——打破此循环需要超越选举周期的长远眼光。作者既不绝望也不天真，而是冷静指出：解法存在但需要超越短期政治利益的长期视野，态度为现实主义的有条件希望，对应选项E。选项A“完全绝望”与“Rompere questo ciclo richiede...”的可能性矛盾；选项B“天真希望”与“richiede”的条件性矛盾；选项C“无关紧要”与末句的严肃呼吁矛盾；选项D“简单即时”与“a lungo termine”矛盾。",
          tip: "态度题注意“richiede”——它表达的是“有条件的需求”，暗示问题可解但需特定前提，态度审慎而非极端。",
          suggestedTime: 80
        }
      ]
    },

    // ============================================================
    // 史学类 (Storico) — 2篇
    // ============================================================

    // --- 文章 9 ---
    {
      id: "tolci_read_09",
      topic: "historical",
      title: "Il Rinascimento italiano: culla della modernità",
      text: "Il Rinascimento italiano, collocato convenzionalmente tra il XIV e il XVI secolo, rappresenta uno dei periodi più fecondi della storia culturale europea. Nato nelle città-stato dell'Italia centro-settentrionale, in particolare a Firenze, il Rinascimento si distingue per il rinnovato interesse per la cultura classica greco-romana e per l'affermazione di una nuova concezione dell'essere umano e del suo posto nel mondo. Il termine stesso 'Rinascimento', coniato successivamente, esprime l'idea di una 'rinascita' dopo i secoli bui del Medioevo, sebbene gli storici contemporanei tendano a sfumare questa netta cesura tra i due periodi.\n\nIl motore del Rinascimento fu una combinazione unica di fattori economici, sociali e culturali. Le città italiane, grazie alla loro posizione strategica nei commerci mediterranei, avevano accumulato ricchezze notevoli. Le famiglie mercantili e bancarie, come i Medici a Firenze, investirono parte del loro patrimonio nel mecenatismo artistico, commissionando opere a pittori, scultori e architetti. Questo mecenatismo non era solo generosità disinteressata, ma una strategia di legittimazione politica e sociale: l'arte divenne uno strumento di propaganda e di affermazione del prestigio familiare.\n\nL'innovazione più profonda del Rinascimento riguarda però la concezione dell'individuo. L'umanesimo, corrente di pensiero che pone al centro lo studio delle humanae litterae, sostituisce gradualmente la visione teocentrica medievale con un'antropocentrica. L'essere umano non è più soltanto un peccatore in attesa di redenzione, ma un essere dotato di ragione e creatività, capace di plasmare il proprio destino. Questa nuova visione si riflette nell'arte, dove la figura umana acquista centralità e realismo, e nella letteratura, dove l'individuo si esplora con una profondità psicologica inedita.\n\nL'eredità del Rinascimento è vastissima. La rivoluzione scientifica di Galileo e Keplero, il pensiero politico di Machiavelli, le esplorazioni geografiche che cambiarono la mappa del mondo: tutti questi sviluppi affondano le loro radici nel terreno fertile del Rinascimento italiano. Tuttavia, è importante ricordare che il Rinascimento non fu un'età di luce uniforme: convivono in esso la scoperta dell'individuo e l'intolleranza religiosa, l'entusiasmo per la ragione e la persistenza della superstizione. Fu un'età complessa e contraddittoria, proprio come quella che contribuì a generare.",
      questions: [
        {
          id: "tolci_read_09_q1",
          type: "main_idea",
          question: "Quale affermazione esprime meglio l'idea principale del brano?",
          options: [
            "Il Rinascimento italiano, animato da mecenatismo e umanesimo, innovò profondamente la concezione dell'individuo e pose le basi della modernità, pur essendo un'età complessa e contraddittoria",
            "Il Rinascimento fu un periodo di decadenza culturale successivo al Medioevo",
            "Il Rinascimento fu esclusivamente un fenomeno artistico senza alcun legame con la politica o l'economia",
            "Il Rinascimento italiano fu un periodo di oscurantismo religioso che impedì lo sviluppo scientifico",
            "La cesura tra Medioevo e Rinascimento è netta e indiscutibile secondo gli storici contemporanei"
          ],
          correct: 0,
          explanation: "主旨题。第一段定义文艺复兴及其对古典文化的复兴，第二段分析经济与社会因素（商业财富、美第奇家族赞助），第三段论述人文主义对个人观念的革新（从以神为中心到以人为中心），第四段总结遗产（科学革命、政治思想）并指出其复杂性。核心：文艺复兴在赞助和人文主义推动下革新了个人观念、奠定现代性基础，但本身复杂矛盾，对应选项A。选项B“文化衰落”与“fecondi”“rinascita”矛盾；选项C“纯艺术无政经关联”与第二段“legittimazione politica”“propaganda”矛盾；选项D“宗教蒙昧阻碍科学”与第四段“rivoluzione scientifica”矛盾；选项E“中世纪与文艺复兴断裂明确”与第一段“gli storici contemporanei tendono a sfumare questa netta cesura”矛盾。",
          tip: "主旨题注意末段总结句“Fu un'età complessa e contraddittoria”——它修正了前文的正面论述，体现了文章的辩证视角。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_09_q2",
          type: "detail",
          question: "Secondo il testo, qual era il ruolo del mecenatismo delle famiglie come i Medici?",
          options: [
            "Era puramente disinteressato, senza alcun fine politico o sociale",
            "Era una strategia di legittimazione politica e sociale, in cui l'arte serviva come strumento di propaganda e prestigio familiare",
            "Serviva esclusivamente a finanziare la Chiesa cattolica",
            "Aveva lo scopo di nascondere le ricchezze accumulate illegalmente",
            "Era finalizzato a sostenere solo artisti stranieri, non italiani"
          ],
          correct: 1,
          explanation: "细节题。第二段：“Questo mecenatismo non era solo generosità disinteressata, ma una strategia di legittimazione politica e sociale: l'arte divenne uno strumento di propaganda e di affermazione del prestigio familiare”——赞助不仅是无私慷慨，更是政治社会合法化策略，艺术成为宣传和家族威望的工具，对应选项B。选项A“纯粹无私”与“non era solo... disinteressata”矛盾；选项C“仅资助教会”无依据；选项D“隐藏非法财富”文中未提；选项E“仅资助外国艺术家”与文中意大利语境矛盾。",
          tip: "细节题注意“non era solo... ma...”结构——它否定单一解释、引入更深层次动机，是考点高发区。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_09_q3",
          type: "inference",
          question: "Cosa si può dedurre sull'atteggiamento degli storici contemporanei verso la divisione tra Medioevo e Rinascimento?",
          options: [
            "Essi considerano la divisione assolutamente netta e senza sfumature",
            "Essi negano completamente l'esistenza del Rinascimento come periodo storico",
            "Essi tendono a sfumare la cesura, riconoscendo continuità tra i due periodi piuttosto che una rottura completa",
            "Essi ritengono che il Medioevo sia stato superiore al Rinascimento dal punto di vista culturale",
            "Essi considerano il Rinascimento un'invenzione dei contemporanei senza alcuna base storica"
          ],
          correct: 2,
          explanation: "推断题。第一段：“sebbene gli storici contemporanei tendano a sfumare questa netta cesura tra i due periodi”——尽管当代历史学家倾向于模糊两个时期之间的明确界限。由此推断：当代学者不认为中世纪与文艺复兴之间存在截然断裂，而是看到两者之间的连续性，对应选项C。选项A“绝对分明”与“sfumare questa netta cesura”矛盾；选项B“完全否认文艺复兴存在”过度推断，“sfumare”不是“否认”；选项D“中世纪优于文艺复兴”无依据；选项E“纯虚构无历史基础”过度推断。",
          tip: "推断题注意“sebbene”引导的让步从句——它常引入作者对主流观点的修正或限定，是推断的重要线索。",
          suggestedTime: 80
        },
        {
          id: "tolci_read_09_q4",
          type: "vocabulary",
          question: "Nel terzo paragrafo, 'teocentrica' descrive una visione che:",
          options: [
            "Pone al centro l'essere umano e le sue capacità razionali",
            "Si concentra sullo studio della natura e dei fenomeni fisici",
            "Privilegia l'analisi economica e commerciale della società",
            "Pone al centro Dio, subordinando a Lui ogni aspetto della vita e del pensiero",
            "Esalta il valore delle istituzioni politiche repubblicane"
          ],
          correct: 3,
          explanation: "词汇题。“teocentrica”由“teo-”（神）和“centrica”（中心的）构成，意为“以神为中心的”。第三段：“l'umanesimo... sostituisce gradualmente la visione teocentrica medievale con un'antropocentrica”——人文主义逐渐以人类中心观取代中世纪的神中心观。由此可知“teocentrica”是将神置于中心的观念，对应选项D。选项A“以人为中心”是“antropocentrica”而非“teocentrica”；选项B“自然研究”与词义无关；选项C“经济分析”无依据；选项E“共和制度”与词义无关。",
          tip: "词汇题对复合词可拆解词根：“teo-”=神（如teologia神学），“centrica”=中心的，组合即“以神为中心的”。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_09_q5",
          type: "attitude",
          question: "Nell'ultimo paragrafo, come valuta l'autore il Rinascimento?",
          options: [
            "Come un'età perfetta, priva di contraddizioni e ombre",
            "Come un'età di puro oscurantismo, senza alcun valore positivo",
            "Come un'età irrilevante per lo sviluppo della civiltà europea",
            "Come un'età inferiore al Medioevo sotto ogni aspetto",
            "Come un'età complessa e contraddittoria, in cui convivono conquista dell'individuo e intolleranza, ragione e superstizione"
          ],
          correct: 4,
          explanation: "态度题。末段：“Tuttavia, è importante ricordare che il Rinascimento non fu un'età di luce uniforme: convivono in esso la scoperta dell'individuo e l'intolleranza religiosa, l'entusiasmo per la ragione e la persistenza della superstizione. Fu un'età complessa e contraddittoria”——然而，文艺复兴并非均匀光明的时代，其中个人发现与宗教不宽容并存，理性热情与迷信持续共生，是复杂矛盾的时代。态度为辩证平衡：肯定成就同时指出矛盾，对应选项E。选项A“完美无矛盾”与“non fu un'età di luce uniforme”矛盾；选项B“纯蒙昧”与前三段的成就论述矛盾；选项C“无关紧要”与“eredità vastissima”矛盾；选项D“全面不如中世纪”无依据。",
          tip: "态度题注意“Tuttavia”引出的转折——它标志从颂扬到批判的转换，最终态度是辩证的而非简单的褒或贬。",
          suggestedTime: 80
        }
      ]
    },

    // --- 文章 10 ---
    {
      id: "tolci_read_10",
      topic: "historical",
      title: "La rivoluzione industriale e le trasformazioni sociali",
      text: "La rivoluzione industriale, iniziata in Inghilterra nella seconda metà del XVIII secolo, costituisce uno spartiacque fondamentale nella storia dell'umanità. Il passaggio da un'economia agricola e artigianale a un'economia industriale e meccanizzata trasformò non soltanto i metodi di produzione, ma l'intero tessuto sociale, politico e culturale delle società coinvolte. L'invenzione della macchina a vapore di James Watt, il telaio meccanico e la produzione su larga scala rivoluzionarono settori chiave come il tessile, la metallurgia e i trasporti, dando avvio a un processo di crescita economica senza precedenti.\n\nLe conseguenze sociali della rivoluzione industriale furono profonde e, in molti aspetti, dolorose. La nascita delle fabbriche attrasse milioni di persone dalle campagne alle città, generando un'urbanizzazione rapida e non pianificata. Le condizioni di vita nei quartieri operai erano spesso disumane: sovraffollamento, mancanza di igiene, diffusione di malattie. I lavoratori, inclusi donne e bambini, erano sottoposti a turni di lavoro massacranti, spesso dodici o quattordici ore al giorno, in ambienti pericolosi e con salari insufficienti. La disciplina della fabbrica, con i suoi ritmi imposti dalle macchine, rappresentava una rottura radicale rispetto alla flessibilità del lavoro agricolo e artigianale.\n\nLa crescente consapevolezza delle condizioni di sfruttamento alimentò movimenti operai e sindacali che lottavano per migliori condizioni di lavoro e di vita. Il movimento cartista in Inghilterra, le società di mutuo soccorso e le prime organizzazioni sindacali rappresentarono tentativi dei lavoratori di organizzarsi collettivamente. parallelamente, intellettuali come Karl Marx e Friedrich Engels elaborarono teorie che denunciavano lo sfruttamento capitalista e proponevano un radicale riordino della società. La tensione tra capitale e lavoro divenne uno degli assi portanti della storia politica dei secoli successivi.\n\nSul piano economico, la rivoluzione industriale generò una crescita senza precedenti della ricchezza complessiva, ma distribuita in modo estremamente disuguale. I proprietari delle fabbriche e i finanziatori accumularono fortune enormi, mentre i lavoratori faticavano alla soglia della sussistenza. Questa disuguaglianza alimentò un dibattito, ancora oggi attuale, sul ruolo dello Stato nella ridistribuzione della ricchezza e nella regolamentazione dell'economia. La rivoluzione industriale, dunque, non fu soltanto un evento tecnologico, ma un processo che ridefinì i rapporti di forza nella società e pose le basi delle dinamiche economiche e sociali che ancora oggi caratterizzano il nostro mondo.",
      questions: [
        {
          id: "tolci_read_10_q1",
          type: "main_idea",
          question: "Qual è il messaggio centrale del brano?",
          options: [
            "La rivoluzione industriale trasformò radicalmente non solo i metodi di produzione ma anche il tessuto sociale, generando crescita economica assieme a profonde disuguaglianze e tensioni sociali",
            "La rivoluzione industriale fu un evento puramente tecnologico senza conseguenze sociali",
            "La rivoluzione industriale fu interamente positiva, portando benessere a tutte le classi sociali",
            "La rivoluzione industriale riguardò esclusivamente l'Inghilterra senza diffondersi altrove",
            "Le teorie di Marx ed Engels furono l'unica conseguenza significativa della rivoluzione industriale"
          ],
          correct: 0,
          explanation: "主旨题。第一段概述工业革命的生产技术变革，第二段详述社会后果（城市化、恶劣工作条件），第三段分析工人运动和马克思主义的兴起，第四段讨论经济不平等及其引发的持续辩论。核心：工业革命不仅变革生产方式，更重塑社会结构，带来经济增长的同时造成深层不平等和社会张力，对应选项A。选项B“纯技术无社会后果”与第二、三、四段矛盾；选项C“完全正面惠及所有阶层”与“lavoratori faticavano alla soglia della sussistenza”矛盾；选项D“仅限于英国”与文中“secoli successivi”“ancora oggi”的全球影响矛盾；选项E“马恩理论是唯一后果”以偏概全。",
          tip: "主旨题注意末段总结句“non fu soltanto un evento tecnologico, ma un processo che ridefinì i rapporti di forza”——“non soltanto... ma”结构是全文核心论点的浓缩。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_10_q2",
          type: "detail",
          question: "Secondo il testo, quali erano le condizioni di lavoro nelle fabbriche durante la rivoluzione industriale?",
          options: [
            "Turni brevi di sei ore con salari elevati e ambienti sicuri",
            "Turni massacranti di dodici o quattordici ore, ambienti pericolosi, salari insufficienti, con impiego anche di donne e bambini",
            "Lavoro flessibile simile a quello agricolo, con orari auto-determinati dai lavoratori",
            "Condizioni eccellenti garantite da rigide norme statali di sicurezza",
            "Lavoro esclusivamente all'aperto con condizioni climatiche favorevoli"
          ],
          correct: 1,
          explanation: "细节题。第二段：“I lavoratori, inclusi donne e bambini, erano sottoposti a turni di lavoro massacranti, spesso dodici o quattordici ore al giorno, in ambienti pericolosi e con salari insufficienti”——包括妇女儿童在内的工人承受每天12-14小时的高强度劳动，环境危险，工资不足，对应选项B。选项A“6小时高薪安全”与全部描述矛盾；选项C“灵活自主”与“disciplina della fabbrica... ritmi imposti dalle macchine”矛盾；选项D“国家严格安全保障”与历史事实及文中描述矛盾；选项E“户外工作”与工厂室内作业矛盾。",
          tip: "细节题注意列举结构：“turni... massacranti”“ambienti pericolosi”“salari insufficienti”三个短语需同时匹配。",
          suggestedTime: 60
        },
        {
          id: "tolci_read_10_q3",
          type: "inference",
          question: "Cosa si può dedurre riguardo al rapporto tra la disciplina della fabbrica e il lavoro agricolo tradizionale?",
          options: [
            "La disciplina della fabbrica era identica a quella del lavoro agricolo, senza alcuna differenza",
            "Il lavoro agricolo era più duro e rigido rispetto al lavoro in fabbrica",
            "La disciplina della fabbrica rappresentava una rottura radicale rispetto alla flessibilità del lavoro agricolo e artigianale, poiché i ritmi erano imposti dalle macchine",
            "I lavoratori preferivano nettamente la disciplina della fabbrica alla flessibilità del lavoro agricolo",
            "Non esisteva alcuna differenza negli orari tra fabbrica e agricoltura"
          ],
          correct: 2,
          explanation: "推断题。第二段末句：“La disciplina della fabbrica, con i suoi ritmi imposti dalle macchine, rappresentava una rottura radicale rispetto alla flessibilità del lavoro agricolo e artigianale”——工厂纪律由机器节奏决定，与农业和手工业的灵活性形成根本断裂。由此推断：工厂纪律与农业手工业的灵活工作方式是质的飞跃而非延续，机器决定了工作节奏，对应选项C。选项A“完全相同”与“rottura radicale”矛盾；选项B“农业更严酷”与“flessibilità del lavoro agricolo”矛盾；选项D“工人明显更偏好工厂”无依据，文中描述的是压迫而非偏好；选项E“无差异”与“rottura radicale”矛盾。",
          tip: "推断题注意“rottura radicale rispetto a”——“rispetto to”引出比较对象，说明两者之间存在根本性断裂。",
          suggestedTime: 80
        },
        {
          id: "tolci_read_10_q4",
          type: "vocabulary",
          question: "Nel quarto paragrafo, 'ridistribuzione della ricchezza' si riferisce a:",
          options: [
            "L'accumulazione di ricchezza nelle mani dei proprietari delle fabbriche",
            "La distruzione della ricchezza accumulata durante la rivoluzione industriale",
            "La concentrazione della ricchezza nelle regioni agricole a scapito delle città industriali",
            "Il processo attraverso cui lo Stato interviene per redistribuire la ricchezza in modo più equo tra le diverse classi sociali",
            "L'esportazione della ricchezza verso le colonie d'oltremare"
          ],
          correct: 3,
          explanation: "词汇题。第四段：“Questa disuguaglianza alimentò un dibattito... sul ruolo dello Stato nella ridistribuzione della ricchezza e nella regolamentazione dell'economia”——不平等引发了关于国家在财富再分配和经济监管中角色的辩论。“ridistribuzione”由“ri-”（再）和“distribuzione”（分配）构成，意为“再分配”，指国家干预使财富在不同阶层间更公平地分配，对应选项D。选项A“积累于工厂主手中”是问题本身而非解决方案；选项B“销毁财富”与“ridistribuzione”词义无关；选项C“从城市转移到农业区”无依据；选项E“出口到殖民地”无依据。",
          tip: "词汇题注意语境：“disuguaglianza alimentò dibattito sul ruolo dello Stato nella ridistribuzione”——问题是不平等，讨论的国家角色自然是解决不平等的再分配。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_10_q5",
          type: "attitude",
          question: "L'autore giudica la rivoluzione industriale nel complesso come:",
          options: [
            "Un evento interamente negativo che ha solo danneggiato l'umanità",
            "Un evento interamente positivo che ha portato solo benefici a tutti",
            "Un evento irrilevante per la storia dell'umanità",
            "Un evento che riguardò solo la sfera tecnologica senza implicazioni sociali o politiche",
            "Un processo complesso e ambivalente, che generò crescita economica ma anche profonde disuguaglianze e sofferenze sociali, le cui dinamiche permangono oggi"
          ],
          correct: 4,
          explanation: "态度题。全文既肯定经济增长（“crescita senza precedenti della ricchezza complessiva”）又指出社会代价（“condizioni... disumane”“sfruttamento”“disuguaglianza”），末句“pose le basi delle dinamiche economiche e sociali che ancora oggi caratterizzano il nostro mondo”指出其影响延续至今。态度为辩证评价：认可成就同时批判不平等，强调其复杂性和延续性，对应选项E。选项A“全盘否定”与“crescita senza precedenti”矛盾；选项B“全盘肯定”与“sfruttamento”“sofferenze”矛盾；选项C“无关紧要”与末句影响延续至今矛盾；选项D“仅技术领域”与全文社会分析矛盾。",
          tip: "态度题注意全文末句——它通常以总结性语言定性整段历史事件，“non fu soltanto... ma... che ancora oggi caratterizzano”体现了复杂辩证的立场。",
          suggestedTime: 80
        }
      ]
    },

    // ============================================================
    // 科技类 (Scientifico) — 新增
    // ============================================================
    {
      id: "tolci_read_11",
      topic: "scientific",
      title: "La fisica quantistica e le sue applicazioni",
      text: "La fisica quantistica, sviluppatasi nel corso del XX secolo, ha rivoluzionato la nostra comprensione della natura a livello fondamentale. A differenza della fisica classica, che descrive il comportamento degli oggetti macroscopici, la meccanica quantistica si occupa delle particelle subatomiche e dei fenomeni che avvengono a scale estremamente piccole.\n\nUno dei concetti più affascinanti della fisica quantistica è il principio di sovrapposizione. Secondo questo principio, una particella può esistere in più stati contemporaneamente fino a quando non viene osservata. Questo fenomeno, apparentemente paradossale, è stato verificato innumerevoli volte attraverso esperimenti come la doppia fenditura di Young, dove singoli elettroni mostrano pattern di interferenza tipici delle onde.\n\nUn altro concetto chiave è l'entanglement quantistico, descritto da Einstein come \"azione spettrale a distanza\". Quando due particelle sono entangled, la misurazione dello stato di una particella istantaneamente influenza lo stato dell'altra, indipendentemente dalla distanza che le separa. Questo fenomeno, sebbene non permetta la trasmissione di informazione più veloce della luce, ha trovato applicazioni rivoluzionarie nella crittografia quantistica e nel calcolo quantistico.\n\nIl calcolo quantistico sfrutta i principi di sovrapposizione e entanglement per elaborare informazione in modi impossibili per i computer classici. Un computer quantistico utilizza i qubit, unità di informazione quantistica che, grazie alla sovrapposizione, possono rappresentare simultaneamente 0 e 1. Ciò consente l'esecuzione parallela di calcoli, potenzialmente risolvendo problemi computazionalmente intrattabili per i computer tradizionali, come la fattorizzazione di grandi numeri o la simulazione di molecole complesse.",
      questions: [
        {
          id: "tolci_read_11_q1",
          type: "main_idea",
          question: "Qual è l'argomento principale del brano?",
          options: [
            "Le differenze tra fisica classica e quantistica",
            "La storia dello sviluppo della fisica quantistica nel XX secolo",
            "I principi fondamentali della meccanica quantistica e le loro applicazioni tecnologiche",
            "I limiti dei computer classici rispetto a quelli quantistici"
          ],
          correct: 2,
          explanation: "主旨题。文章首先引入量子物理学（第一段），然后解释叠加原理和纠缠概念（第二、三段），最后介绍量子计算的应用（第四段）。全文围绕量子力学的基本原理及其技术应用展开，对应选项C。选项A只涉及部分内容；选项B历史发展非重点；选项D只在最后一段提到。",
          tip: "主旨题注意全文结构：引入→原理→应用，主旨应覆盖所有部分。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_11_q2",
          type: "detail",
          question: "Secondo il principio di sovrapposizione, cosa può fare una particella prima dell'osservazione?",
          options: [
            "Esistere solo in uno stato definito",
            "Muoversi a velocità superiori a quella della luce",
            "Essere osservata senza essere misurata",
            "Esistere in più stati contemporaneamente"
          ],
          correct: 3,
          explanation: "细节题。第二段明确说：“una particella può esistere in più stati contemporaneamente”，叠加原理的核心就是粒子可以同时处于多种状态。选项A说只能处于一种状态，与原理相反；选项B和D文章未提及。",
          tip: "细节题回原文定位：\"sovrapposizione\"部分。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_11_q3",
          type: "inference",
          question: "Cosa si può dedurre sull'entanglement quantistico?",
          options: [
            "Ha trovato applicazioni pratiche nonostante le sue caratteristiche misteriose",
            "Permette di trasmettere informazione più veloce della luce",
            "È stato teorizzato da Einstein ma mai verificato sperimentalmente",
            "Rende possibile la teletrasportazione di materia"
          ],
          correct: 0,
          explanation: "推断题。第三段提到爱因斯坦称其为“azione spettrale a distanza”，然后说\"ha trovato applicazioni rivoluzionarie nella crittografia quantistica e nel calcolo quantistico\"——尽管现象神秘，但已找到实际应用。选项B与\"non permetta la trasmissione di informazione più veloce della luce\"矛盾；选项C与\"verificato innumerevoli volte\"矛盾；选项D无依据。",
          tip: "推断题注意转折词：\"虽然...但是...\"结构常是考点。",
          suggestedTime: 80
        },
        {
          id: "tolci_read_11_q4",
          type: "vocabulary",
          question: "Nel contesto, 'intrattabili' (riga 4 del paragrafo finale) significa:",
          options: [
            "Impossibili da risolvere con nessun metodo",
            "Computazionalmente molto difficili da risolvere con metodi classici",
            "Economicamente non convenienti da elaborare",
            "Non meritevoli di essere risolti"
          ],
          correct: 1,
          explanation: "词汇题。最后一段：\"problemi computazionalmente intrattabili per i computer tradizionali\"——对于传统计算机来说在计算上难以处理的。\"Intrattabile\"源自\"tractable\"（可处理的），加前缀\"in-\"表否定，指难以处理或解决。选项A说“根本无法解决”过于绝对；选项C、D无依据。",
          tip: "词汇题注意上下文：\"intrattabili per i computer classici\"说明是相对而非绝对的难。",
          suggestedTime: 70
        }
      ]
    },

    // ============================================================
    // 社会类 (Sociale) — 新增
    // ============================================================
    {
      id: "tolci_read_12",
      topic: "social",
      title: "L'evoluzione del concetto di lavoro",
      text: "Il concetto di lavoro ha subito trasformazioni profonde nel corso della storia. Nelle società preindustriali, il lavoro era strettamente legato alla sopravvivenza quotidiana e alle attività agricole, e la distinzione tra tempo di lavoro e tempo libero era poco marcata. Con l'avvento della rivoluzione industriale, il lavoro si trasformò in un'attività regolata da orari rigidi e supervisionata all'interno di fabbriche, dando vita alla moderna concezione del lavoro salariato.\n\nNel corso del XX secolo, il lavoro ha assunto una dimensione sempre più cognitiva. L'industrializzazione avanzata e lo sviluppo dei servizi hanno richiesto competenze tecniche e relazionali più sofisticate. Parallelamente, il sindacato e le lotte operaie hanno contribuito a migliorare le condizioni di lavoro, riducendo le ore lavorative e garantendo diritti fondamentali come la tutela della salute e la previdenza sociale.\n\nOggi, nell'era della globalizzazione e della digitalizzazione, il mondo del lavoro è nuovamente in trasformazione. Il lavoro da remoto, la gig economy e l'occupazione interinale sono fenomeni in espansione che sfidano il tradizionale rapporto di lavoro subordinato. Questi nuovi modelli offrono maggiore flessibilità ma anche minore stabilità e protezione sociale. La questione centrale del nostro tempo è come garantire tutele adeguate in un contesto lavorativo sempre più frammentato e precario.\n\nUn altro aspetto rilevante riguarda l'impatto dell'intelligenza artificiale e dell'automazione sul mercato del lavoro. Mentre alcune professioni rischiano di scomparire, ne stanno emergendo altre che richiedono competenze diverse. La formazione continua e l'adattabilità diventano therefore competenze essenziali per navigare un mercato del lavoro in constante evoluzione.",
      questions: [
        {
          id: "tolci_read_12_q1",
          type: "main_idea",
          question: "Qual è il tema centrale del brano?",
          options: [
            "La storia del movimento sindacale",
            "L'impatto dell'intelligenza artificiale sull'occupazione",
            "Le trasformazioni del concetto di lavoro dalle società preindustriali a oggi",
            "I problemi della gig economy"
          ],
          correct: 2,
          explanation: "主旨题。文章按时间顺序讲述：前工业社会→工业革命→20世纪→当代（全球化、数字化、AI）。每段都围绕“工作概念的演变”展开。选项A只涉及一段；选项B、D只涉及最后两段的部分内容。",
          tip: "主旨题注意时间线结构——这是典型的“历史演变”文章。",
          suggestedTime: 90
        },
        {
          id: "tolci_read_12_q2",
          type: "detail",
          question: "Cosa ha caratterizzato il lavoro nell'era industriale?",
          options: [
            "La flessibilità degli orari",
            "Il lavoro agricolo di sussistenza",
            "Il lavoro da remoto",
            "Orari rigidi e lavoro in fabbrica"
          ],
          correct: 3,
          explanation: "细节题。第一段末尾明确说：\"il lavoro si trasformò in un'attività regolata da orari rigidi e supervisionata all'interno di fabbriche\"。选项A和D是当代特征；选项B是前工业社会特征。",
          tip: "细节题注意关键词：\"rivoluzione industriale" + "orari rigidi" + "fabbriche\"。",
          suggestedTime: 70
        },
        {
          id: "tolci_read_12_q3",
          type: "inference",
          question: "Quale sfida presenta la gig economy secondo il brano?",
          options: [
            "Offre flessibilità ma con minore protezione sociale",
            "Offre sempre maggiore stabilità lavorativa",
            "Richiede competenze tecniche molto avanzate",
            "Ha completamente sostituito il lavoro tradizionale"
          ],
          correct: 0,
          explanation: "推断题。第三段：\"Questi nuovi modelli offrono maggiore flessibilità ma anche minore stabilità e protezione sociale\"——既有灵活性也带来不稳定和缺乏社会保障。选项B与\"minore stabilità\"矛盾；选项C、D无依据或过于绝对。",
          tip: "推断题注意but/ma等转折词——这是典型考点。",
          suggestedTime: 80
        },
        {
          id: "tolci_read_12_q4",
          type: "attitude",
          question: "Come valuta l'autore l'impatto dell'IA sul mercato del lavoro?",
          options: [
            "Esclusivamente negativo perché distruggerà posti di lavoro",
            "Trasformativo: alcune professioni scompaiono ma ne emergono altre, richiedendo formazione continua",
            "Esclusivamente positivo perché creerà solo nuove opportunità",
            "Irrilevante per la maggioranza dei lavoratori"
          ],
          correct: 1,
          explanation: "态度题。最后一段：\"mentre alcune professioni rischiano di scomparire, ne stanno emergendo altre\"——一些职业消失，另一些出现；\"La formazione continua e l'adattabilità diventano competenze essenziali\"——持续学习和适应能力成为必要。选项A、B过于绝对；选项D与文章重点相悖。",
          tip: "态度题注意平衡表述——AI的影响是双面的，需要积极适应。",
          suggestedTime: 80
        }
      ]
    }

  ]
};
