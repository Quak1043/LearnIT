/* ============================================
 * 阅读理解数据 - Italian B2 Reading Comprehension
 * 通过 window.ReadingData 暴露
 * ============================================ */

window.ReadingData = {

  passages: [

    // ====== 1. 社会 - La famiglia italiana in trasformazione ======
    {
      id: "read_01",
      title: "La famiglia italiana in trasformazione",
      topic: "社会",
      level: "B2",
      text: `
La struttura della famiglia italiana ha subito cambiamenti profondi negli ultimi decenni. Fino agli anni Sessanta, il modello predominante era quello della famiglia estesa, in cui più generazioni convivono sotto lo stesso tetto. Oggi, invece, prevale la famiglia nucleare, composta dai soli genitori e dai figli, e sono sempre più numerose le famiglie monogenitoriali e le coppie senza figli.

Un fenomeno particolarmente visibile è l'invecchiamento della popolazione. L'Italia registra uno dei tassi di natalità più bassi d'Europa: ogni donna ha in media 1,2 figli, ben al di sotto della soglia di sostituzione. Le ragioni sono molteplici: la difficoltà di conciliare lavoro e famiglia, soprattutto per le donne, l'incertezza economica e il costo elevato dell'educazione dei figli. Molti giovani rimandano la decisione di avere figli fino a quando la situazione lavorativa non si stabilizza.

Un altro aspetto rilevante è il cosiddetto fenomeno dei "mammoni", ovvero i giovani che continuano a vivere in famiglia ben oltre i trent'anni. Se da un lato questo riflette legami affettivi forti, dall'altro evidenzia problemi strutturali: la disoccupazione giovanile, gli affitti cari e la mancanza di politiche abitative adeguate. Si tratta di un fenomeno prevalentemente italiano, meno diffuso nei paesi del Nord Europa.

Nonostante queste sfide, la famiglia rimane il punto di riferimento centrale per gli italiani. Le riunioni domenicali, le festività passate insieme e il sostegno reciproco tra generazioni testimoniano un legame che, pur evolvendosi, resiste al tempo. Gli anziani, in particolare, svolgono ancora un ruolo fondamentale nella cura dei nipoti e nella trasmissione delle tradizioni familiari.
      `,
      questions: [
        {
          id: "r1q1",
          type: "choice",
          question: "Qual era il modello familiare predominante in Italia fino agli anni Sessanta?",
          options: [
            "La famiglia nucleare",
            "La famiglia estesa",
            "La famiglia monogenitoriale",
            "La coppia senza figli"
          ],
          correct: 1,
          tip: "在第一段中寻找 fino agli anni Sessanta 的描述。"
        },
        {
          id: "r1q2",
          type: "truefalse",
          question: "L'Italia ha uno dei tassi di natalità più alti d'Europa.",
          correct: false,
          correction: "Falso. L'Italia ha uno dei tassi di natalità più bassi d'Europa, con una media di 1,2 figli per donna.",
          tip: "注意 più alti / più bassi 的区别，第二段明确提到 più bassi。"
        },
        {
          id: "r1q3",
          type: "short",
          question: "Spiega brevemente cosa significa il fenomeno dei \“mammoni\”.",
          sampleAnswer: "I \“mammoni\” sono i giovani italiani che continuano a vivere in famiglia ben oltre i trent'anni, a causa della disoccupazione giovanile, degli affitti cari e della mancanza di politiche abitative adeguate.",
          tip: "在第三段寻找定义，整合原因和现象本身。"
        },
        {
          id: "r1q4",
          type: "match",
          question: "Abbina ogni termine alla definizione corretta.",
          items: [
            "Famiglia estesa",
            "Famiglia nucleare",
            "Mammoni",
            "Soglia di sostituzione"
          ],
          matches: [
            "Giovani che restano a casa oltre i 30 anni",
            "Più generazioni convivono sotto lo stesso tetto",
            "Livello di natalità necessario per mantenere la popolazione",
            "Solo genitori e figli"
          ],
          correct: [1, 3, 0, 2],
          tip: "逐项匹配：先确定最明显的，如「mammoni」对应年轻人留家。"
        },
        {
          id: "r1q5",
          type: "choice",
          question: "Quale NON è citato come motivo per cui i giovani italiani restano in famiglia?",
          options: [
            "La disoccupazione giovanile",
            "Gli affitti cari",
            "La mancanza di politiche abitative adeguate",
            "Il desiderio di cura dei genitori anziani"
          ],
          correct: 3,
          tip: "第三段列举了三个原因，第四个选项未在原文出现。"
        }
      ]
    },

    // ====== 2. 文化 - Il Palio di Siena ======
    {
      id: "read_02",
      title: "Il Palio di Siena",
      topic: "文化",
      level: "B2",
      text: `
Il Palio di Siena è una delle manifestazioni storiche più antiche e suggestive d'Italia. Si corre due volte l'anno, il 2 luglio (Palio di Provenzano) e il 16 agosto (Palio dell'Assunta), nella celebre Piazza del Campo, trasformata per l'occasione in un percorso di sabbia. Migliaia di spettatori affollano la piazza e gli spalti, creando un'atmosfera unica.

Le origini del Palio risalgono al Medioevo, quando le contrade senesi organizzavano giochi e competizioni per celebrare eventi religiosi e civici. Oggi le contrade sono diciassette, ciascuna con il proprio stemma, i propri colori e una chiesa di riferimento. Ogni contrada rappresenta una vera e propria "micro-comunità" all'interno della città, con una propria vita sociale, amministrativa e persino assistenziale.

La corsa consiste in tre giri attorno alla piazza, a cavallo, e dura circa novanta secondi. Un particolare curioso: il Palio si vince anche "scosso", cioè se il cavallo taglia il traguardo senza il proprio fantino, caduto durante la gara. La vittoria è dunque del cavallo, non del cavaliere. Questo rende la gara ancora più imprevedibile e appassionante.

Il Palio non è solo una gara sportiva, ma un evento che coinvolge l'intera vita sociale dei senesi. Per mesi prima della corsa, le contrade organizzano cene, prove generali e riunioni strategiche. La settimana del Palio è segnata da rituali antichi: la tratta, la scelta dei barberi, le prove, la sfilza storica in costume e infine la corsa. Vincere il Palio è un sogno per ogni contradaiolo: chi vince porta il "cencio", il drappo dipinto, nella propria contrada, dove verrà esposto con orgoglio per sempre.
      `,
      questions: [
        {
          id: "r2q1",
          type: "choice",
          question: "Quante volte all'anno si corre il Palio di Siena?",
          options: [
            "Una volta, a luglio",
            "Due volte, a luglio e ad agosto",
            "Tre volte, in primavera, estate e autunno",
            "Quattro volte, una per stagione"
          ],
          correct: 1,
          tip: "第一段明确提到日期：2 luglio 和 16 agosto。"
        },
        {
          id: "r2q2",
          type: "truefalse",
          question: "Al Palio di Siena, la vittoria spetta sempre al fantino, non al cavallo.",
          correct: false,
          correction: "Falso. Il Palio si vince anche \“scosso\”: se il cavallo taglia il traguardo senza il fantino caduto, la vittoria è del cavallo.",
          tip: "第三段提到 scosso 这个特殊规则，注意「vittoria del cavallo」。"
        },
        {
          id: "r2q3",
          type: "short",
          question: "Cos'è il \“cencio\” menzionato nell'ultimo paragrafo?",
          sampleAnswer: "Il \“cencio\” è il drappo dipinto che viene assegnato al vincitore del Palio. La contrada vincitrice lo porta con orgoglio e lo espone per sempre.",
          tip: "在最后一段寻找 cencio 的解释，原文有「il drappo dipinto」的同位语。"
        },
        {
          id: "r2q4",
          type: "match",
          question: "Abbina ogni elemento alla sua descrizione.",
          items: [
            "Contrada",
            "Palio di Provenzano",
            "Fantino",
            "Cencio"
          ],
          matches: [
            "Il drappo dipinto assegnato al vincitore",
            "Micro-comunità con stemma, colori e chiesa di riferimento",
            "Il cavaliere che monta il cavallo durante la gara",
            "Il Palio che si corre il 2 luglio"
          ],
          correct: [1, 3, 2, 0],
          tip: "逐项匹配：注意 contrada 是「micro-comunità」，fantino 是骑手。"
        },
        {
          id: "r2q5",
          type: "choice",
          question: "Quante contrade ci sono a Siena oggi?",
          options: ["Dieci", "Quindici", "Diciassette", "Venti"],
          correct: 2,
          tip: "第二段明确给出数字，注意区分意大利语数字。"
        }
      ]
    },

    // ====== 3. 新闻 - Il turismo in Italia dopo la pandemia ======
    {
      id: "read_03",
      title: "Il turismo in Italia dopo la pandemia",
      topic: "新闻",
      level: "B2",
      text: `
L'Italia è da sempre una delle mete turistiche più ambite al mondo. Nel 2019, prima della pandemia, ha registrato oltre 94 milioni di arrivi internazionali, ponendosi al quinto posto tra le nazioni più visitate. Il turismo rappresentava circa il 13% del PIL nazionale, contribuendo in modo significativo all'economia di molte regioni, dalla Sicilia al Trentino-Alto Adige.

L'arrivo della pandemia di COVID-19 nel 2020 ha provocato un crollo drammatico: gli arrivi si sono ridotti di oltre il 60%. Città d'arte come Venezia, Firenze e Roma si sono svuotate, e molti operatori del settore hanno rischiato il fallimento. Il governo ha dovuto varare pacchetti di aiuti per sostenere albergatori, guide turistiche e ristoratori, ma il settore ha impiegato anni a riprendersi.

Nel biennio 2022-2023, il turismo è rinato, ma con caratteristiche nuove. È cresciuto il turismo domestico: gli italiani che scelgono l'Italia per le vacanze sono aumentati del 25%. Si è diffuso il cosiddetto "turismo lento": escursioni a piedi, soggiorni in borghi minori, esperienze enogastronomiche. Sono aumentati anche i turisti americani e del Nord Europa, attratti dal debole euro rispetto al dollaro.

Le sfide restano numerose. Il cosiddetto "overtourism" a Venezia e nelle Cinque Terre minaccia la sostenibilità ambientale e sociale. Le autorità stanno sperimentando sistemi di prenotazione obbligatoria e limiti di accessi giornalieri. L'obiettivo è bilanciare la pressione turistica con la qualità della vita dei residenti, evitando che le città storiche diventino "parchi a tema" privi di abitanti.

Il turismo del futuro dovrà essere più consapevole, distribuito nel tempo e nello spazio, e rispettoso del patrimonio culturale e ambientale. Solo così l'Italia potrà mantenere la sua attrattiva senza distruggere ciò che la rende unica.
      `,
      questions: [
        {
          id: "r3q1",
          type: "choice",
          question: "Quale percentuale del PIL rappresentava il turismo italiano nel 2019?",
          options: ["Circa il 5%", "Circa il 13%", "Circa il 25%", "Circa il 60%"],
          correct: 1,
          tip: "第一段明确给出百分比，注意区分不同数字。"
        },
        {
          id: "r3q2",
          type: "truefalse",
          question: "Nel 2020 gli arrivi internazionali sono aumentati del 60%.",
          correct: false,
          correction: "Falso. Gli arrivi si sono ridotti di oltre il 60% a causa della pandemia, non sono aumentati.",
          tip: "第二段关键词「ridotti」，注意不要看错为「增加」。"
        },
        {
          id: "r3q3",
          type: "short",
          question: "Cos'è il \“turismo lento\” descritto nel testo?",
          sampleAnswer: "Il \“turismo lento\” è un tipo di turismo che comprende escursioni a piedi, soggiorni in borghi minori ed esperienze enogastronomiche, privilegiando ritmi lenti e luoghi meno affollati rispetto alle mete tradizionali.",
          tip: "在第三段寻找定义，列出所有相关活动。"
        },
        {
          id: "r3q4",
          type: "match",
          question: "Abbina ogni località al problema associato nel testo.",
          items: [
            "Venezia",
            "Firenze",
            "Cinque Terre",
            "Borghi minori"
          ],
          matches: [
            "Meta del turismo lento",
            "Overtourism e sostenibilità ambientale",
            "Overtourism e sostenibilità ambientale",
            "Città d'arte svuotata durante la pandemia"
          ],
          correct: [1, 3, 1, 0],
          tip: "注意 Venezia 和 Cinque Terre 都面临 overtourism，Firenze 在第二段被提及为空城。"
        },
        {
          id: "r3q5",
          type: "choice",
          question: "Quale soluzione viene sperimentata contro l'overtourism?",
          options: [
            "Aumentare il numero di turisti ammessi",
            "Sistemi di prenotazione obbligatoria e limiti di accessi",
            "Vietare completamente il turismo straniero",
            "Ridurre i prezzi degli alberghi"
          ],
          correct: 1,
          tip: "第四段提到当局的实验性措施，关键词「prenotazione obbligatoria」。"
        }
      ]
    },

    // ====== 4. 科技 - L'intelligenza artificiale nel mondo del lavoro ======
    {
      id: "read_04",
      title: "L'intelligenza artificiale nel mondo del lavoro",
      topic: "科技",
      level: "B2",
      text: `
L'intelligenza artificiale (IA) sta trasformando rapidamente il mondo del lavoro. Dalle grandi aziende alle piccole imprese, gli strumenti basati sull'apprendimento automatico vengono adottati per automatizzare compiti, analizzare dati e migliorare la produttività. Si stima che entro il 2030, fino al 30% delle attività lavorative potranno essere svolte da macchine, con effetti profondi sull'occupazione e sulle competenze richieste.

I settori più colpiti sono quelli ripetitivi e prevedibili: l'amministrazione, la logistica, il servizio clienti di base. I chatbot conversazionali rispondono alle richieste degli utenti 24 ore su 24, i sistemi di visione artificiale ispezionano le linee di produzione, gli algoritmi ottimizzano i percorsi di consegna. Tuttavia, le professioni che richiedono creatività, empatia e pensiero critico sembrano meno a rischio: medici, insegnanti, artisti e ricercatori mantengono un ruolo centrale.

L'IA solleva anche importanti questioni etiche e sociali. La paura della disoccupazione tecnologica è diffusa, soprattutto tra i lavoratori meno qualificati. Inoltre, gli algoritmi possono riprodurre e amplificare i pregiudizi presenti nei dati di addestramento, discriminando categorie vulnerabili. La trasparenza delle decisioni algoritmiche è un tema centrale nel dibattito europeo: l'UE ha proposto l'AI Act per regolamentare gli usi ad alto rischio.

Per governare questa transizione, molti esperti sottolineano la necessità di investire nella formazione continua. Le competenze digitali, il pensiero critico e la flessibilità diventeranno sempre più importanti. In Italia, il PNRR destina fondi significativi alla digitalizzazione delle scuole e alla riqualificazione dei lavoratori, con l'obiettivo di preparare il paese alle sfide del futuro.

Più che sostituire l'uomo, l'IA potrebbe trasformare il suo ruolo. Le figure più richieste saranno quelle capaci di collaborare con le macchine, integrando l'efficienza algoritmica con l'intuito e la creatività umani. La vera sfida non è fermare il cambiamento, ma governarlo in modo inclusivo ed equo.
      `,
      questions: [
        {
          id: "r4q1",
          type: "choice",
          question: "Secondo il testo, quale percentuale delle attività lavorative potrà essere svolta da macchine entro il 2030?",
          options: ["Fino al 10%", "Fino al 30%", "Fino al 50%", "Fino al 70%"],
          correct: 1,
          tip: "第一段给出预测数字，注意「entro il 2030」。"
        },
        {
          id: "r4q2",
          type: "truefalse",
          question: "Le professioni che richiedono creatività ed empatia sono le più a rischio di essere sostituite dall'IA.",
          correct: false,
          correction: "Falso. Le professioni che richiedono creatività, empatia e pensiero critico sembrano meno a rischio. Sono i lavori ripetitivi e prevedibili i più colpiti.",
          tip: "第二段对比两种工作类型，注意 meno a rischio 的表述。"
        },
        {
          id: "r4q3",
          type: "short",
          question: "Cos'è la \“disoccupazione tecnologica\” e perché preoccupa?",
          sampleAnswer: "La \“disoccupazione tecnologica\” è la perdita di posti di lavoro causata dall'adozione di tecnologie come l'intelligenza artificiale, che sostituiscono i lavoratori umani. Preoccupa soprattutto i lavoratori meno qualificati, i cui compiti ripetitivi sono più facilmente automatizzabili.",
          tip: "结合第三段和第一、二段，定义现象并说明原因。"
        },
        {
          id: "r4q4",
          type: "match",
          question: "Abbina ogni settore all'applicazione dell'IA descritta.",
          items: [
            "Servizio clienti",
            "Produzione",
            "Logistica",
            "Formazione scolastica"
          ],
          matches: [
            "Sistemi di visione artificiale per ispezionare le linee",
            "Chatbot conversazionali 24/7",
            "Finanziamenti del PNRR per la digitalizzazione",
            "Algoritmi per ottimizzare i percorsi di consegna"
          ],
          correct: [1, 0, 3, 2],
          tip: "第二段列出前三个应用，第四段提到 PNRR 资助学校数字化。"
        },
        {
          id: "r4q5",
          type: "choice",
          question: "Quale proposta europea viene menzionata per regolamentare l'IA?",
          options: [
            "Il Digital Single Act",
            "L'AI Act",
            "Il Green Deal europeo",
            "Il Piano Industria 4.0"
          ],
          correct: 1,
          tip: "第三段提到欧盟针对 AI 高风险用途的立法提案。"
        }
      ]
    },

    // ====== 5. 环境 - La gestione dei rifiuti in Italia ======
    {
      id: "read_05",
      title: "La gestione dei rifiuti in Italia",
      topic: "环境",
      level: "B2",
      text: `
La gestione dei rifiuti è una delle sfide ambientali più complesse per l'Italia. Ogni italiano produce in media circa 500 kg di rifiuti urbani all'anno, una cifra superiore alla media europea. La raccolta differenziata, introdotta gradualmente dagli anni Novanta, è oggi obbligatoria in tutto il territorio nazionale, ma i risultati variano moltissimo da regione a regione.

Il Nord Italia è caratterizzato da tassi di raccolta differenziata superiori al 70%, con eccellenze come il Trentino-Alto Adige e il Veneto, dove si supera l'80%. Il Sud, invece, fatica ancora a raggiungere gli obiettivi europei: in alcune zone della Campania e della Sicilia la raccolta differenziata non supera il 30%. Le ragioni sono molteplici: infrastrutture carenti, problemi amministrativi e, in certi casi, la presenza della criminalità organizzata che gestisce illegalmente il ciclo dei rifiuti.

Un problema cronico è quello degli impianti di smaltimento. L'Italia esporta ancora una parte significativa dei propri rifiuti all'estero, soprattutto in Germania e in Austria, per mancanza di inceneritori e impianti di riciclaggio adeguati. Questo comporta costi elevati e un maggior inquinamento legato al trasporto su gomma, oltre a una dipendenza strategica da altri paesi.

Per ridurre la produzione di rifiuti alla fonte, sono state introdotte alcune misure innovative. Il divieto delle buste di plastica monouso, entrato in vigore nel 2021, ha ridotto drasticamente il consumo di plastica. Molti Comuni hanno adottato la tariffazione puntuale, un sistema in cui si paga in base alla quantità effettiva di rifiuti non differenziati prodotti, incentivando così comportamenti più sostenibili.

Il futuro passa per un'economia circolare: ridurre, riutilizzare, riciclare. Investire in ricerca, nella progettazione sostenibile dei prodotti e nella sensibilizzazione dei cittadini è essenziale per costruire un'Italia più verde e più responsabile.
      `,
      questions: [
        {
          id: "r5q1",
          type: "choice",
          question: "Quanti rifiuti urbani produce in media un italiano all'anno?",
          options: ["Circa 200 kg", "Circa 500 kg", "Circa 1.000 kg", "Circa 2.000 kg"],
          correct: 1,
          tip: "第一段给出人均产量数字，注意单位是 kg。"
        },
        {
          id: "r5q2",
          type: "truefalse",
          question: "Il Nord Italia ha tassi di raccolta differenziata inferiori al Sud.",
          correct: false,
          correction: "Falso. È il contrario: il Nord Italia ha tassi superiori al 70% (con eccellenze oltre l'80%), mentre alcune zone del Sud non superano il 30%.",
          tip: "第二段对比南北差异，注意不要颠倒关系。"
        },
        {
          id: "r5q3",
          type: "short",
          question: "Perché l'Italia esporta i propri rifiuti all'estero?",
          sampleAnswer: "L'Italia esporta i propri rifiuti all'estero, soprattutto in Germania e in Austria, per mancanza di inceneritori e impianti di riciclaggio adeguati sul territorio nazionale. Questo comporta costi elevati, maggiore inquinamento dovuto al trasporto e dipendenza strategica da altri paesi.",
          tip: "第三段明确说明原因，整合负面后果。"
        },
        {
          id: "r5q4",
          type: "match",
          question: "Abbina ogni regione/area al rispettivo tasso di raccolta differenziata.",
          items: [
            "Trentino-Alto Adige",
            "Campania (alcune zone)",
            "Veneto",
            "Nord Italia (media)"
          ],
          matches: [
            "Oltre l'80%",
            "Non supera il 30%",
            "Oltre l'80%",
            "Superiore al 70%"
          ],
          correct: [0, 1, 2, 3],
          tip: "第二段给出具体数字和地区对应关系。"
        },
        {
          id: "r5q5",
          type: "choice",
          question: "Cos'è la \“tariffazione puntuale\” descritta nel testo?",
          options: [
            "Una multa per chi non differenzia i rifiuti",
            "Un sistema in cui si paga in base alla quantità di rifiuti non differenziati prodotti",
            "Una tassa fissa annuale sulla raccolta",
            "Un premio per chi ricicla di più"
          ],
          correct: 1,
          tip: "第四段明确说明这是一种按实际产生量付费的制度。"
        }
      ]
    },

    // ====== 6. 健康 - La dieta mediterranea ======
    {
      id: "read_06",
      title: "La dieta mediterranea",
      topic: "健康",
      level: "B2",
      text: `
La dieta mediterranea è considerata uno dei modelli alimentari più sani al mondo. Nel 2010, l'UNESCO l'ha riconosciuta come Patrimonio Culturale Immateriale dell'Umanità, non solo come elenco di alimenti, ma come vero e proprio stile di vita, fondato su conoscenze tradizionali, rituali sociali, festività e pratiche di condivisione.

Le origini scientifiche della dieta mediterranea sono legate al fisiologo americano Ancel Keys, che negli anni Cinquanta si trasferì a Pioppi, in Cilento. Keys aveva notato che gli abitanti del luogo vivevano più a lungo e soffrivano meno di malattie cardiovascolari rispetto agli americani. La sua ricerca, durata decenni e confluita nel celebre "Studio dei Sette Paesi", ha dimostrato i benefici di un'alimentazione basata su olio d'oliva, cereali integrali, legumi, frutta e verdura, pesce e consumo moderato di vino rosso.

I principi della dieta mediterranea sono semplici: consumo abbondante di vegetali, pesce e olio d'oliva; consumo moderato di latticini e uova; consumo limitato di carne rossa, dolci e prodotti ultra-processati. La piramide alimentare mediterranea illustra visivamente queste proporzioni, con alla base i cibi da consumare quotidianamente e al vertice quelli occasionali.

Gli studi scientifici attribuiscono a questa dieta numerosi benefici: riduzione del rischio cardiovascolare, prevenzione del diabete di tipo 2, miglioramento della funzione cognitiva nell'anziano e persino allungamento dell'aspettativa di vita. Si stima che seguirla regolarmente possa prolungare la vita di due-tre anni, riducendo al contempo l'impatto ambientale grazie al basso consumo di carne.

Tuttavia, paradossalmente, gli italiani stessi si stanno allontanando da questo modello. L'industrializzazione alimentare, la vita sedentaria, la globalizzazione dei consumi e i ritmi frenetici hanno diffuso abitudini meno sane, soprattutto tra i giovani. Riscoprire la dieta mediterranea è dunque una sfida culturale oltre che salutistica: non si tratta solo di cosa mangiare, ma di come vivere.
      `,
      questions: [
        {
          id: "r6q1",
          type: "choice",
          question: "In che anno l'UNESCO ha riconosciuto la dieta mediterranea come Patrimonio Culturale Immateriale?",
          options: ["Nel 1990", "Nel 2000", "Nel 2010", "Nel 2020"],
          correct: 2,
          tip: "第一段明确给出年份。"
        },
        {
          id: "r6q2",
          type: "truefalse",
          question: "Ancel Keys era un ricercatore italiano originario del Cilento.",
          correct: false,
          correction: "Falso. Ancel Keys era un fisiologo americano che si trasferì a Pioppi, in Cilento, negli anni Cinquanta per studiare le abitudini alimentari locali.",
          tip: "第二段明确说明他是美国人，注意 American/riferimento geografico。"
        },
        {
          id: "r6q3",
          type: "short",
          question: "Quali sono i principi fondamentali della dieta mediterranea descritti nel testo?",
          sampleAnswer: "I principi fondamentali sono: consumo abbondante di vegetali, pesce e olio d'oliva; consumo moderato di latticini e uova; consumo limitato di carne rossa, dolci e prodotti ultra-processati. Si basa inoltre su uno stile di vita che include rituali sociali e pratiche di condivisione.",
          tip: "在第三段寻找食物金字塔的描述，可补充第一段提到的生活方式层面。"
        },
        {
          id: "r6q4",
          type: "match",
          question: "Abbina ogni alimento alla frequenza di consumo consigliata.",
          items: [
            "Frutta e verdura",
            "Carne rossa",
            "Pesce",
            "Dolci"
          ],
          matches: [
            "Consumo occasionale (al vertice della piramide)",
            "Consumo abbondante e quotidiano (alla base)",
            "Consumo occasionale (al vertice della piramide)",
            "Consumo abbondante"
          ],
          correct: [1, 0, 3, 2],
          tip: "注意 carne rossa 和 dolci 都属于金字塔顶端偶尔食用，frutta e verdura 在底部，pesce 是主要食物。"
        },
        {
          id: "r6q5",
          type: "choice",
          question: "Quale paradosso viene sottolineato nell'ultimo paragrafo?",
          options: [
            "La dieta mediterranea costa troppo per gli italiani",
            "Gli italiani si stanno allontanando dal modello alimentare più sano che li caratterizza",
            "La dieta mediterranea non è adatta ai giovani",
            "L'industria alimentare promuove la dieta mediterranea"
          ],
          correct: 1,
          tip: "最后一段开头用「paradossalmente」，指出意大利人正在远离自己传统的健康饮食模式。"
        }
      ]
    },

    // ====== 7. 教育 - La scuola italiana e le riforme ======
    {
      id: "read_07",
      title: "La scuola italiana e le riforme",
      topic: "教育",
      level: "B2",
      text: `
La scuola italiana ha attraversato numerose riforme negli ultimi decenni, con l'obiettivo di modernizzare il sistema e adeguarlo alle esigenze del XXI secolo. Dal 1969, la scuola dell'obbligo è stata estesa a 10 anni, includendo la scuola secondaria di secondo grado. Oggi, however, l'età dell'obbligo scolastico è stata portata a 18 anni, seguendo le indicazioni europee.

Una delle innovazioni più significative è stata l'introduzione della scuola primaria a tempo pieno, con un monte ore settimanale di 40 ore. Questo ha permesso di offrire attività didattiche più diversificate, laboratori e progetti educativi, ma ha anche creato disparità territoriali: al Nord le famiglie trovano più facilmente posti disponibili rispetto al Sud.

Il sistema degli esami ha subito cambiamenti profondi. L'esame di Stato alla fine della scuola secondaria di secondo grado, abolito nel 1969 e reintrodotto nel 2019, è oggi nuovamente oggetto di dibattito. Le prove Invalsi, test standardizzati somministrati agli studenti di terza media e seconda superiore, mirano a misurare le competenze in italiano, matematica e inglese, ma sono criticate da chi sostiene che favoriscano un'educazione troppo focalizzata sui test.

La formazione degli insegnanti rappresenta un'altra sfida. In Italia, per insegnare nella scuola pubblica è necessario superare un concorso pubblico, ma i tempi sono lunghi e spesso i vincitori devono aspettare anni prima di ottenere una cattedra. Il tirocinio formativo, introdotto di recente, offre agli aspiranti docenti un'esperienza pratica nelle aule, ma molti lo considerano ancora insufficiente.

Le sfide future includono l'integrazione delle tecnologie digitali, la lotta alla dispersione scolastica — ancora alta nel Meridione — e la valorizzazione dell'istruzione professionale. Solo con investimenti adeguati e riforme condivise l'Italia potrà costruire una scuola più equa e competitiva.
      `,
      questions: [
        {
          id: "r7q1",
          type: "choice",
          question: "A che età è stata portata l'età dell'obbligo scolastico in Italia?",
          options: ["A 16 anni", "A 17 anni", "A 18 anni", "A 21 anni"],
          correct: 2,
          tip: "第一段末尾明确提到遵循欧洲指示将义务教育年龄提高到18岁。"
        },
        {
          id: "r7q2",
          type: "truefalse",
          question: "La scuola primaria a tempo pieno ha 40 ore settimanali.",
          correct: true,
          correction: "Vero. Il monte ore settimanale della scuola primaria a tempo pieno è di 40 ore.",
          tip: "第二段明确给出数字 40 ore。"
        },
        {
          id: "r7q3",
          type: "short",
          question: "Quali discipline misurano le prove Invalsi?",
          sampleAnswer: "Le prove Invalsi misurano le competenze degli studenti in italiano, matematica e inglese. Sono test standardizzati somministrati agli studenti di terza media e seconda superiore.",
          tip: "在第三段明确列出三门科目：italiano, matematica, inglese。"
        },
        {
          id: "r7q4",
          type: "match",
          question: "Abbina ogni elemento alla sua descrizione.",
          items: [
            "Obbligo scolastico a 18 anni",
            "Esame di Stato",
            "Prove Invalsi",
            "Concorso pubblico per insegnanti"
          ],
          matches: [
            "Reintrodotto nel 2019 alla fine della scuola superiore",
            "Seguire le indicazioni europee",
            "Test standardizzati per misurare competenze",

            "Necessario per insegnare nella scuola pubblica"
          ],
          correct: [1, 0, 2, 3],
          tip: "注意匹配顺序：obbligo 18 anni 对应欧洲指示，esame di Stato 1969年废除2019年恢复。"
        },
        {
          id: "r7q5",
          type: "choice",
          question: "Dove si registrano i tassi più alti di dispersione scolastica?",
          options: ["Al Nord", "Al Centro", "Al Sud", "Nelle isole"],
          correct: 2,
          tip: "最后一段提到南部地区 dispersione scolastica 仍然很高。"
        }
      ]
    },

    // ====== 8. 经济 - L'economia italiana tra crisi e ripresa ======
    {
      id: "read_08",
      title: "L'economia italiana tra crisi e ripresa",
      topic: "经济",
      level: "B2",
      text: `
L'Italia è la terza economia dell'area euro, ma negli ultimi vent'anni ha registrato una crescita inferiore alla media europea. La crisi finanziaria del 2008 e la successiva crisi del debito pubblico, culminata nel 2011-2012, hanno colpito duramente il paese. Il tasso di disoccupazione ha superato il 12%, con punte oltre il 40% tra i giovani del Meridione.

Le cause della stagnazione economica italiana sono molteplici. La burocrazia eccessiva frena gli investimenti e scoraggia le imprese. Il sistema bancario, storicamente legato alle piccole e medie aziende, ha sofferto di elevati crediti deteriorati. La produttività del lavoro è rimasta stagnante, penalizzata da un mercato del lavoro rigido e da insufficienti investimenti in ricerca e sviluppo.

Tuttavia, negli ultimi anni l'Italia ha mostrato segnali di ripresa. Il PIL è cresciuto costantemente dal 2015 al 2019, trainato dalle esportazioni e dalla domanda interna. Il turismo ha raggiunto numeri record, e settori come la meccanica di precisione, la moda e l'agroalimentare mantengono posizioni competitive a livello mondiale. La disoccupazione è scesa sotto il 10%, sebbene permangano forti differenze territoriali.

Il PNRR (Piano Nazionale di Ripresa e Resilienza), finanziato dall'Unione Europea con circa 200 miliardi di euro, rappresenta un'opportunità storica. I fondi sono destinati a digitalizzazione, transizione ecologica, infrastrutture, istruzione e ricerca. Le riforme previste includono la semplificazione fiscale, la modernizzazione della pubblica amministrazione e una maggiore flessibilità del mercato del lavoro.

Le sfide restano enormi. L'invecchiamento della popolazione peserà sulle finanze pubbliche. La transizione digitale ed ecologica richiederà competenze nuove e investimenti massicci. Senza riforme strutturali efficaci, il rischio è che l'Italia rimanga in una fase di stagnazione secolare, incapace di recuperare il gap con i paesi più avanzati.
      `,
      questions: [
        {
          id: "r8q1",
          type: "choice",
          question: "Qual era il picco del tasso di disoccupazione in Italia dopo la crisi del 2008?",
          options: ["Circa il 5%", "Circa il 12%", "Circa il 20%", "Circa il 25%"],
          correct: 1,
          tip: "第一段明确提到超过12%，应该是这个数字。"
        },
        {
          id: "r8q2",
          type: "truefalse",
          question: "Il PIL italiano è cresciuto costantemente dal 2015 al 2019.",
          correct: true,
          correction: "Vero. Il testo afferma che il PIL è cresciuto costantemente dal 2015 al 2019.",
          tip: "第三段明确说「è cresciuto costantemente dal 2015 al 2019」。"
        },
        {
          id: "r8q3",
          type: "short",
          question: "A quanto ammonta approssimativamente il PNRR italiano?",
          sampleAnswer: "Il PNRR italiano ammonta a circa 200 miliardi di euro, finanziati dall'Unione Europea. I fondi sono destinati a digitalizzazione, transizione ecologica, infrastrutture, istruzione e ricerca.",
          tip: "在第四段明确找到数字 circa 200 miliardi di euro。"
        },
        {
          id: "r8q4",
          type: "match",
          question: "Abbina ogni settore alla sua caratteristica.",
          items: [
            "Meccanica di precisione",
            "Moda",
            "Agrifood",
            "Turismo"
          ],
          matches: [
            "Settori competitivi a livello mondiale",
            "Settori competitivi a livello mondiale",
            "Settori competitivi a livello mondiale",
            "Raggiunto numeri record"
          ],
          correct: [0, 0, 0, 1],
          tip: "第三段指出前三者都保持世界竞争力，旅游业达到创纪录数字。"
        },
        {
          id: "r8q5",
          type: "choice",
          question: "Quale NON è una delle cause della stagnazione economica italiana citate nel testo?",
          options: [
            "La burocrazia eccessiva",
            "La produttività stagnante",
            "L'eccessivo debito pubblico",
            "Gli investimenti insufficienti in ricerca"
          ],
          correct: 2,
          tip: "第二段提到 burocrazia、produttività、ricerca，但 excessive debito 在原文中没有列为根本原因。"
        }
      ]
    },

    // ====== 9. 政治 - Il sistema politico italiano ======
    {
      id: "read_09",
      title: "Il sistema politico italiano",
      topic: "政治",
      level: "B2",
      text: `
L'Italia è una repubblica parlamentare, fondata nel 1946 dopo il referendum che abolì la monarchia. Il Presidente della Repubblica, eletto dal Parlamento in seduta congiunta, rappresenta l'unità nazionale e svolge principalmente funzioni simboliche e di garanzia. Il Presidente del Consiglio dei Ministri è invece il vero capo del governo, responsabile della conduzione della politica nazionale.

Il Parlamento italiano è bicamerale, composto dalla Camera dei Deputati e dal Senato della Repubblica, entrambi eletti direttamente dai cittadini. Questa struttura, unica in Europa per la parità di poteri tra le due camere, ha spesso reso difficile la formazione di governi stabili. La storia repubblicana italiana ha registrato oltre sessanta governi in meno di ottant'anni, con una media di circa un governo ogni quindici mesi.

Il sistema elettorale italiano ha subito numerose modifiche. Dal 1993 al 2020 ha prevalso un sistema misto, con parte dei seggi assegnati con collegi uninominali e parte con metodo proporzionale. Nel 2020 è entrato in vigore un nuovo sistema interamente proporzionale con soglia di sbarramento al 3%, pensato per favorire la stabilità attraverso coalizioni più ampie.

I principali partiti politici italiani si dividono tradizionalmente in due grandi schieramenti: centrosinistra e centrodestra. Negli ultimi anni, tuttavia, il sistema politico è diventato più frammentato, con la crescita di movimenti populistici sia a sinistra che a destra. Questa volatilità elettorale riflette la sfiducia dei cittadini nei confronti delle istituzioni tradizionali e la richiesta di un rinnovamento della classe politica.

Le sfide della democrazia italiana contemporanea includono il rafforzamento della partecipazione civica, la trasparenza delle istituzioni e la capacità di rispondere alle emergenze sociali, economiche e ambientali. Solo attraverso una maggiore efficienza delle istituzioni e una classe politica più responsabile l'Italia potrà affrontare le sfide del futuro.
      `,
      questions: [
        {
          id: "r9q1",
          type: "choice",
          question: "Quanti governi ha avuto l'Italia dalla sua fondazione nel 1946?",
          options: ["Circa 20", "Circa 40", "Oltre 60", "Circa 80"],
          correct: 2,
          tip: "第二段明确提到「oltre sessanta governi」。"
        },
        {
          id: "r9q2",
          type: "truefalse",
          question: "Il Presidente della Repubblica italiana è il vero capo del governo.",
          correct: false,
          correction: "Falso. Il Presidente del Consiglio dei Ministri è il capo del governo. Il Presidente della Repubblica svolge funzioni simboliche e di garanzia.",
          tip: "第一段区分了两个职位：Presidente della Repubblica 是象征性的，Presidente del Consiglio 才是政府首脑。"
        },
        {
          id: "r9q3",
          type: "short",
          question: "Qual è la soglia di sbarramento del nuovo sistema elettorale italiano entrato in vigore nel 2020?",
          sampleAnswer: "La soglia di sbarramento del nuovo sistema elettorale italiano è del 3%. Questo sistema è interamente proporzionale ed è entrato in vigore nel 2020.",
          tip: "在第三段明确找到数字 3%。"
        },
        {
          id: "r9q4",
          type: "match",
          question: "Abbina ogni organo istituzionale alla sua funzione.",
          items: [
            "Presidente della Repubblica",
            "Presidente del Consiglio",
            "Camera dei Deputati",
            "Senato"
          ],
          matches: [
            "Rappresenta l'unità nazionale, funzioni simboliche e di garanzia",
            "Capo del governo, responsabile della conduzione della politica nazionale",
            "Eletta direttamente dai cittadini, potere legislativo",
            "Eletto direttamente dai cittadini, potere legislativo"
          ],
          correct: [0, 1, 2, 2],
          tip: "两个议院权力相同，总统是象征性的，总理是政府首脑。"
        },
        {
          id: "r9q5",
          type: "choice",
          question: "Quale fenomeno politico recente è citato nel testo?",
          options: [
            "La crescita di partiti tradizionali",
            "La volatilità elettorale e i movimenti populistici",
            "L'aumento della partecipazione elettorale",
            "La riduzione dei partiti politici"
          ],
          correct: 1,
          tip: "第四段提到「crescita di movimenti populistici」和「volatilità elettorale」。"
        }
      ]
    },

    // ====== 10. 文学 - Dante Alighieri e la Divina Commedia ======
    {
      id: "read_10",
      title: "Dante Alighieri e la Divina Commedia",
      topic: "文学",
      level: "B2",
      text: `
Dante Alighieri (1265-1321) è considerato il più grande poeta della letteratura italiana e una delle figure fondamentali della cultura occidentale. Nato a Firenze da una famiglia della borghesia mercantile, visse appieno le turbolenze politiche della sua epoca, che lo videro schierato con i Guelfi Bianchi, la fazione papale contro l'imperatore.

L'opera più celebre di Dante è la Divina Commedia, composta nei suoi ultimi anni di vita, tra il 1308 e il 1321. Scritta in volgare fiorentino anziché in latino, l'opera rivoluzionò la letteratura europea, dimostrando che la lingua parlata poteva essere veicolo di alta poesia. La struttura è rigorosa: 100 canti, organizzati in tre cantiche (Inferno, Purgatorio, Paradiso), ciascuna di 33 canti, più un canto introduttivo.

L'Inferno, la prima cantica, descrive il viaggio di Dante attraverso i nove cerchi dell'Inferno, guidato dal poeta latino Virgilio. Ogni cerchio ospita peccatori puniti secondo una giustizia retributiva: il primo cerchio (Limbo) ospita i non battezzati e i virtuosi pagani; gli ultimi sono dedicati ai peccatori più gravi, come i traditori, gelosi e invidiosi. Il Purgatorio raffigura la purificazione delle anime, mentre il Paradiso descrive l'ascesa ai cieli fino alla visione di Dio.

L'opera è densa di significati simbolici e allegorici, ma anche di riferimenti storici e politici. Dante inserisce figure contemporanee, alleati e nemici, destinati a condanne memorabili. La poetica dantesca unisce tradizione medievale e innovazione: il suo uso delle metafore, delle allegorie e della metrica ha influenzato generazioni di scrittori, da Petrarca a Boccaccio, fino ai poeti moderni.

Oggi Dante è celebrato come padre della lingua italiana. Il 25 marzo, anniversario dell'inizio del suo viaggio nell'aldilà, è stato proclamato "Dantedì", giorno dedicato alla letteratura e alla lingua italiana nelle scuole e nelle istituzioni culturali di tutto il mondo.
      `,
      questions: [
        {
          id: "r10q1",
          type: "choice",
          question: "In quale lingua è scritta la Divina Commedia?",
          options: ["In latino", "In volgare fiorentino", "In italiano moderno", "In siciliano"],
          correct: 1,
          tip: "第二段明确说明是用 volgare fiorentino（佛罗伦萨方言）写成。"
        },
        {
          id: "r10q2",
          type: "truefalse",
          question: "La Divina Commedia è composta da 100 canti divisi in tre cantiche.",
          correct: true,
          correction: "Vero. L'opera contiene 100 canti: Inferno, Purgatorio e Paradiso, ciascuno con 33 canti più un canto introduttivo.",
          tip: "第二段结构描述：100 canti，3个cantiche。"
        },
        {
          id: "r10q3",
          type: "short",
          question: "Chi guida Dante nell'Inferno?",
          sampleAnswer: "Dante è guidato dal poeta latino Virgilio durante il viaggio nell'Inferno. Virgilio rappresenta la ragione umana e la saggezza classica.",
          tip: "在第三段明确找到「guidato dal poeta latino Virgilio」。"
        },
        {
          id: "r10q4",
          type: "match",
          question: "Abbina ogni elemento alla sua descrizione.",
          items: [
            "Inferno",
            "Purgatorio",
            "Paradiso",
            "Limbo"
          ],
          matches: [
            "Nove cerchi con le anime dannate",
            "La purificazione delle anime",
            "L'ascesa ai cieli fino alla visione di Dio",
            "Il primo cerchio con i non battezzati e i virtuosi pagani"
          ],
          correct: [0, 1, 2, 3],
          tip: "每个部分对应不同的描述，注意 Limbo 是第一层。"
        },
        {
          id: "r10q5",
          type: "choice",
          question: "Quando si celebra il \“Dantedì\”?",
          options: ["Il 25 marzo", "Il 14 marzo", "Il 21 giugno", "Il 21 dicembre"],
          correct: 0,
          tip: "最后一段明确提到「25 marzo」是纪念日。"
        }
      ]
    },

    // ====== 11. 社会 - L'immigrazione in Italia ======
    {
      id: "read_11",
      title: "L'immigrazione in Italia",
      topic: "社会",
      level: "B2",
      text: `
L'Italia è storicamente un paese di emigrazione, ma negli ultimi decenni è diventata anche una destinazione importante per i flussi migratori provenienti dall'Africa, dal Medio Oriente e dall'Europa dell'Est. Oggi nel paese risiedono legalmente circa 5 milioni di stranieri, pari all'8,5% della popolazione residente, una percentuale in linea con la media europea.

Le ragioni dell'immigrazione sono molteplici: la ricerca di opportunità economiche, la fuga da conflitti e persecuzioni, il ricongiungimento familiare. Molti immigrati trovano lavoro in settori come l'agricoltura, l'edilizia, l'assistenza domiciliare agli anziani e la ristorazione, settori che la popolazione italiana autoctona spesso rifiuta. Questo ha creato una certa dipendenza economica, ma anche tensioni sociali.

La gestione dei flussi migratori è una delle sfide politiche più complesse. L'Italia,地理位置优越，位于地中海中部，成为北非移民的主要目的地。Il dibattito pubblico è spesso polarizzato: da un lato chi sottolinea i rischi dell'immigrazione irregolare e la necessità di controlli alle frontiere, dall'altro chi evidenzia i benefici economici e umanitari dell'accoglienza. Il sistema di accoglienza italiano, basato sui centri di accoglienza e sul programma di distribuzione dei richiedenti asilo nelle regioni, è stato più volte criticato per insufficienza e frammentazione.

L'integrazione degli immigrati rimane una sfida aperta. Molti stranieri ottengono la cittadinanza italiana dopo dieci anni di residenza regolare, ma il percorso è lungo e burocratico. Le seconde generazioni, nate in Italia da genitori stranieri, affrontano spesso difficoltà nell'accesso al lavoro e nell'inserimento sociale, nonostante siano spesso perfettamente integrate culturalmente.

Il futuro dell'immigrazione in Italia dipenderà dalla capacità del paese di costruire politiche efficaci, che bilancino sicurezza, accoglienza e integrazione, valorizzando il contributo degli immigrati al tessuto economico e sociale del paese.
      `,
      questions: [
        {
          id: "r11q1",
          type: "choice",
          question: "Quanti stranieri risiedono oggi legalmente in Italia?",
          options: ["Circa 2 milioni", "Circa 5 milioni", "Circa 10 milioni", "Circa 15 milioni"],
          correct: 1,
          tip: "第一段明确提到约5百万外国居民。"
        },
        {
          id: "r11q2",
          type: "truefalse",
          question: "L'Italia è sempre stata un paese di immigrazione, mai di emigrazione.",
          correct: false,
          correction: "Falso. L'Italia è storicamente un paese di emigrazione, ma negli ultimi decenni è diventata anche destinazione di flussi migratori.",
          tip: "第一段开头说明意大利历来是移民输出国，近年来也成为移民目的地。"
        },
        {
          id: "r11q3",
          type: "short",
          question: "Dopo quanti anni di residenza regolare è possibile ottenere la cittadinanza italiana?",
          sampleAnswer: "È possibile ottenere la cittadinanza italiana dopo dieci anni di residenza regolare. Il percorso è lungo e burocratico.",
          tip: "在第四段明确找到「dieci anni」。"
        },
        {
          id: "r11q4",
          type: "match",
          question: "Abbina ogni settore lavorativo alla sua caratteristica.",
          items: [
            "Agricoltura",
            "Edilizia",
            "Assistenza domiciliare",
            "Ristorazione"
          ],
          matches: [
            "Settori spesso rifiutati dalla popolazione italiana autoctona",
            "Settori spesso rifiutati dalla popolazione italiana autoctona",
            "Settori spesso rifiutati dalla popolazione italiana autoctona",
            "Settori spesso rifiutati dalla popolazione italiana autoctona"
          ],
          correct: [0, 0, 0, 0],
          tip: "第二段说这四个行业都是意大利本地人经常拒绝的行业。"
        },
        {
          id: "r11q5",
          type: "choice",
          question: "Quale problema affrontano le seconde generazioni di immigrati?",
          options: [
            "La difficoltà nel mantenere la lingua d'origine",
            "Le difficoltà nell'accesso al lavoro e nell'inserimento sociale",
            "L'impossibilità di ottenere la cittadinanza",
            "La mancanza di scuole bilingue"
          ],
          correct: 1,
          tip: "第四段提到第二代在融入社会和就业方面面临困难。"
        }
      ]
    },

    // ====== 12. 文化 - Il cinema italiano nel mondo ======
    {
      id: "read_12",
      title: "Il cinema italiano nel mondo",
      topic: "文化",
      level: "B2",
      text: `
Il cinema italiano ha una tradizione prestigiosa ed è riconosciuto in tutto il mondo come uno dei più importanti dell'era del sonoro. Nato alla fine dell'Ottocento, ha raggiunto il suo apice negli anni Cinquanta e Sessanta, periodo in cui ha prodotto capolavori che hanno fatto la storia della settima arte. Registi come Federico Fellini, Michelangelo Antonioni, Luchino Visconti e Pier Paolo Pasolini hanno conferito al cinema italiano un prestigio internazionale indiscusso.

Il Neorealismo, movimento cinematografico nato alla fine della Seconda Guerra Mondiale, ha rappresentato una rivoluzione nel modo di fare cinema. Opere come "Roma città aperta" di Roberto Rossellini (1945) e "Bicycle Thieves" di Vittorio De Sica (1948) hanno abbandonato gli studi cinematografici per le strade, utilizzando attori non professionisti e focalizzandosi sulla vita quotidiana delle classi meno abbienti. Questo approccio ha influenzato registi di tutto il mondo, dal Brasile all'India.

Dopo la golden age, il cinema italiano ha attraversato periodi di crisi, ma ha saputo rinnovarsi. Negli anni Ottanta e Novanta, autori come Giuseppe Tornatore, con "Nuovo Cinema Paradiso" (1988), hanno ottenuto Oscar e riconoscimenti internazionali. Il cinema contemporaneo italiano, pur stentando a replicare i fasti del passato, continua a produrre opere di qualità, spesso sostenute da coproduzioni europee e dalla荧幕配额 di legge.

Oggi l'industria cinematografica italiana affronta sfide importanti. La competizione con le piattaforme streaming, la frammentazione del pubblico e i costi di produzione crescenti rendono difficile il lavoro dei registi indipendenti. Tuttavia, il Ministero della Cultura continua a sostenere il settore attraverso contributi diretti, tax credit e sostegno ai festival cinematografici, primo tra tutti la Mostra Internazionale d'Arte Cinematografica di Venezia, la più antica del mondo.

Il cinema italiano, con la sua capacità di raccontare storie autentiche e profonde, resta un ambasciatore fondamentale della cultura italiana nel mondo, capace di emozionare e far riflettere generazioni di spettatori.
      `,
      questions: [
        {
          id: "r12q1",
          type: "choice",
          question: "Quale movimento cinematografico italiano ha influenzato registi di tutto il mondo?",
          options: ["Il Neorealismo", "Il Futurismo", "Il Verismo", "Lo Spiritualismo"],
          correct: 0,
          tip: "第二段明确提到 Neorealismo，并说明其对世界的影响。"
        },
        {
          id: "r12q2",
          type: "truefalse",
          question: "La Mostra Internazionale d'Arte Cinematografica di Venezia è il festival cinematografico più antico del mondo.",
          correct: true,
          correction: "Vero. Il testo afferma che la Biennale di Venezia è «la più antica del mondo».",
          tip: "第四段明确说明威尼斯电影节是世界上最古老的电影节。"
        },
        {
          id: "r12q3",
          type: "short",
          question: "Chi ha diretto \“Roma città aperta\” e \“Bicycle Thieves\”?",
          sampleAnswer: "\“Roma città aperta\” è stato diretto da Roberto Rossellini nel 1945, mentre \“Bicycle Thieves\” (Ladri di biciclette) è stato diretto da Vittorio De Sica nel 1948. Entrambe sono opere fondamentali del Neorealismo italiano.",
          tip: "在第二段明确列出两部电影的导演：Rossellini 和 De Sica。"
        },
        {
          id: "r12q4",
          type: "match",
          question: "Abbina ogni regista alla sua opera.",
          items: [
            "Federico Fellini",
            "Roberto Rossellini",
            "Vittorio De Sica",
            "Giuseppe Tornatore"
          ],
          matches: [
            "Capolavori degli anni Cinquanta e Sessanta",
            "Roma città aperta",
            "Bicycle Thieves",
            "Nuovo Cinema Paradiso"
          ],
          correct: [0, 1, 2, 3],
          tip: "第一段提到 Fellini，第二段 Rossellini 和 De Sica，第四段 Tornatore。"
        },
        {
          id: "r12q5",
          type: "choice",
          question: "Come sostiene il governo italiano l'industria cinematografica?",
          options: [
            "Solo con contributi diretti",
            "Con tax credit e sostegno ai festival",
            "Solo attraverso le sale cinematografiche",
            "Con le piattaforme streaming"
          ],
          correct: 1,
          tip: "第四段提到三种支持方式：contributi diretti, tax credit, sostegno ai festival。"
        }
      ]
    },

    // ====== 13. 科技 - La transizione energetica in Italia ======
    {
      id: "read_13",
      title: "La transizione energetica in Italia",
      topic: "科技",
      level: "B2",
      text: `
La transizione energetica rappresenta una delle sfide più importanti per l'Italia e per l'intero pianeta. Il paese, storicamente dipendente dalle importazioni di petrolio e gas naturale, sta cercando di accelerare la produzione di energia da fonti rinnovabili, riducendo le emissioni di gas serra e raggiungendo gli obiettivi fissati dall'Unione Europea entro il 2030.

L'Italia possiede un potenziale significativo per le energie rinnovabili. Il sole del Mezzogiorno e le risorse idriche delle Alpi e degli Appennini offrono opportunità importanti. Negli ultimi anni, la capacità installata di pannelli solari e turbine eoliche è cresciuta notevolmente, raggiungendo circa il 40% della produzione elettrica nazionale. Tuttavia, permangono ostacoli burocratici per la costruzione di nuovi impianti, e la rete elettrica nazionale necessita di ammodernamenti per gestire flussi energetici più variabili.

Un settore in rapida crescita è quello delle pompe di calore per il riscaldamento domestico, che sostituiscono le caldaie a gas. Anche la mobilità elettrica sta prendendo piede, con un parco auto elettriche in costante aumento, sebbene l'infrastruttura delle colonnine di ricarica sia ancora insufficiente, soprattutto nel Sud e nelle aree rurali.

Il PNRR destina circa 60 miliardi di euro alla transizione ecologica, una quota significativa del totale ricevuto dall'Europa. Questi fondi sono destinati a finanziare nuovi impianti rinnovabili, l'efficientamento energetico degli edifici pubblici e privati, e la ricerca su tecnologie innovative come l'idrogeno verde e le batterie di nuova generazione.

Le sfide non mancano. Il conflitto in Ucraina ha accelerato la ricerca di indipendenza energetica, ma ha anche causato un aumento dei prezzi dell'energia, penalizzando famiglie e imprese. Il percorso verso la neutralità climatica entro il 2050 richiederà investimenti massicci, riforme strutturali e un cambiamento culturale profondo nel rapporto dei cittadini con l'energia.
      `,
      questions: [
        {
          id: "r13q1",
          type: "choice",
          question: "Quale percentuale della produzione elettrica italiana proviene da fonti rinnovabili?",
          options: ["Circa il 20%", "Circa il 40%", "Circa il 60%", "Circa l'80%"],
          correct: 1,
          tip: "第二段明确提到达到约40%。"
        },
        {
          id: "r13q2",
          type: "truefalse",
          question: "L'Italia è storicamente autosufficiente dal punto di vista energetico.",
          correct: false,
          correction: "Falso. L'Italia è storicamente dipendente dalle importazioni di petrolio e gas naturale.",
          tip: "第一段开头说明意大利历来依赖石油和天然气进口。"
        },
        {
          id: "r13q3",
          type: "short",
          question: "A quanto ammontano i fondi del PNRR destinati alla transizione ecologica?",
          sampleAnswer: "Il PNRR destina circa 60 miliardi di euro alla transizione ecologica. Questi fondi servono per nuovi impianti rinnovabili, l'efficientamento energetico e la ricerca su tecnologie innovative.",
          tip: "第四段明确找到数字 60 miliardi di euro。"
        },
        {
          id: "r13q4",
          type: "match",
          question: "Abbina ogni tecnologia alla sua applicazione.",
          items: [
            "Pannelli solari",
            "Turbine eoliche",
            "Pompe di calore",
            "Idrogeno verde"
          ],
          matches: [
            "Produzione di energia elettrica dal sole",
            "Produzione di energia elettrica dal vento",
            "Riscaldamento domestico",

            "Tecnologia innovativa in fase di ricerca"
          ],
          correct: [0, 1, 2, 3],
          tip: "第二段提到太阳能和风能，第三段提到热泵，第四段提到氢气。"
        },
        {
          id: "r13q5",
          type: "choice",
          question: "Quale evento ha accelerato la ricerca di indipendenza energetica in Italia?",
          options: [
            "La crisi finanziaria del 2008",
            "La pandemia di COVID-19",
            "Il conflitto in Ucraina",
            "Il referendum sulla Brexit"
          ],
          correct: 2,
          tip: "最后一段明确提到乌克兰冲突加速了能源独立研究。"
        }
      ]
    },

    // ====== 14. 环境 - I parchi naturali italiani ======
    {
      id: "read_14",
      title: "I parchi naturali italiani",
      topic: "环境",
      level: "B2",
      text: `
L'Italia è un paese di straordinaria biodiversità, grazie alla sua posizione geografica al centro del Mediterraneo e alla varietà dei suoi ambienti naturali, dalle Alpi agli Appennini, dalle coste marine alle isole. Per proteggere questo patrimonio inestimabile, lo Stato italiano ha istituito nel 1991 un sistema di aree protette, che oggi comprende 25 parchi nazionali, oltre 130 parchi regionali e numerose riserve naturali.

I parchi nazionali italiani coprono circa un milione e mezzo di ettari di territorio, tutelando ecosistemi unici. Il Parco del Gran Sasso e Monti della Laga ospita il più alto numero di specie endemiche della fauna italiana. Il Parco Nazionale del Pollino rappresenta l'area boschiva più estesa dell'Appennino. Le Cinque Terre, pur essendo parco nazionale dal 1999, sono famose anche per i loro sentieri escursionistici e i terrazzamenti coltivati a vite.

La gestione dei parchi non è senza problemi. La burocrazia spesso rallenta gli interventi di conservazione e manutenzione. I conflitti tra esigenze di tutela e sviluppo economico locale sono frequenti: gli allevatori e gli agricoltori che vivono all'interno dei parchi lamentano restrizioni eccessive, mentre gli ambientalisti chiedono tutele più rigorose. Il turismo di massa, specialmente in parchi come quello delle Cinque Terre o di Villa d'Adda, rischia di compromettere gli equilibri ambientali.

Negli ultimi anni, i parchi naturali italiani hanno puntato sull'educazione ambientale e sul turismo sostenibile. Sono nati programmi di osservazione della fauna, itinerari guidati, fattorie didattiche e centri visita. Molti parchi offrono attività per le scuole, coinvolgendo i più giovani nella conoscenza e nel rispetto della natura.

Il futuro dei parchi italiani dipenderà dalla capacità di bilanciare conservazione, sviluppo sostenibile e accessibilità. Solo così questi territori potranno continuare a offrire i loro inestimabili servizi ecosistemici: dalla regolazione del clima alla tutela della biodiversità, dalla protezione del suolo al benessere psicologico dei visitatori.
      `,
      questions: [
        {
          id: "r14q1",
          type: "choice",
      question: "Quanti parchi nazionali ci sono attualmente in Italia?",
          options: ["Circa 10", "Circa 25", "Circa 50", "Circa 100"],
          correct: 1,
          tip: "第一段明确提到 25 parchi nazionali。"
        },
        {
          id: "r14q2",
          type: "truefalse",
          question: "Le Cinque Terre sono diventate parco nazionale nel 1999.",
          correct: true,
          correction: "Vero. Il testo afferma che le Cinque Terre sono parco nazionale dal 1999.",
          tip: "第二段明确给出年份 1999。"
        },
        {
          id: "r14q3",
          type: "short",
          question: "Qual è il parco nazionale italiano con il maggior numero di specie endemiche?",
          sampleAnswer: "Il Parco del Gran Sasso e Monti della Laga ospita il più alto numero di specie endemiche della fauna italiana.",
          tip: "在第二段明确找到 Parco del Gran Sasso e Monti della Laga。"
        },
        {
          id: "r14q4",
          type: "match",
          question: "Abbina ogni parco alla sua caratteristica.",
          items: [
            "Gran Sasso e Monti della Laga",
            "Pollino",
            "Cinque Terre",
            "Villa d'Adda"
          ],
          matches: [
            "Maggior numero di specie endemiche",
            "Area boschiosa più estesa dell'Appennino",
            "Turismo di massa e sentieri escursionistici",
            "Turismo di massa a rischio per l'ambiente"
          ],
          correct: [0, 1, 2, 3],
          tip: "第二段和第三段分别描述每个公园的特点。"
        },
        {
          id: "r14q5",
          type: "choice",
          question: "Quale attività recente promuovono i parchi italiani?",
          options: [
            "La caccia sportiva",
            "Il turismo di massa",
            "L'educazione ambientale e il turismo sostenibile",
            "L'estrazione mineraria"
          ],
          correct: 2,
          tip: "第四段明确提到公园近年来注重教育旅游和可持续旅游。"
        }
      ]
    },

    // ====== 15. 健康 - Lo sport in Italia ======
    {
      id: "read_15",
      title: "Lo sport in Italia",
      topic: "健康",
      level: "B2",
      text: `
Lo sport occupa un posto di rilievo nella cultura italiana, sia come spettacolo che come pratica amatoriale. Il calcio è indubbiamente lo sport più seguito: la Nazionale azzurra, quattro volte campione del mondo (1934, 1938, 1982, 2006), suscita ancora oggi passioni travolgenti. I campionati di Serie A attraggono milioni di telespettatori e i club italiani, come Juventus, Inter e Milan, sono tra i più prestigiosi d'Europa.

Ma l'Italia eccelle anche in altri sport. Nel tennis, campioni come Flavia Pennetta e Jannik Sinner hanno portato trionfi internazionali. Il ciclismo italiano ha una tradizione gloriosa: Eddy Merckx, seppur belge, ha vinto cinque Tour de France correndo per team italiani, mentre Marco Pantani ha conquistato Giro d'Italia e Tour de France nello stesso anno. Gli sport invernali, soprattutto lo sci alpino, vedono l'Italia protagonista con atleti come Alberto Tomba e Sofia Goggia.

La pratica sportiva amatoriale è in crescita, trainata dalla crescente attenzione per la salute e il benessere. Il jogging, il fitness in palestra, il nuoto e il cycling sono tra le attività più diffuse. Le associazioni sportive dilettantistiche organizzano tornei di calcetto, pallavolo e basket per adulti e bambini, promuovendo valori come il lavoro di squadra, il rispetto delle regole e la socializzazione.

Il sistema sportivo italiano si basa sul modello del CONI (Comitato Olimpico Nazionale Italiano), che coordina le attività sportive nazionali e prepara gli atleti per le competizioni internazionali. Il Ministero dello Sport, istituito nel 2018, si occupa invece delle politiche per lo sport a livello nazionale, sostenendo l'impiantistica sportiva e i progetti di inclusione attraverso lo sport.

Le sfide dello sport italiano includono la lotta al doping, la prevenzione degli infortuni e l'accessibilità agli impianti sportivi per tutti i cittadini, indipendentemente dal reddito e dalla zona geografica. Solo con politiche inclusive e investimenti adeguati lo sport potrà continuare a essere un veicolo di salute, integrazione sociale e orgoglio nazionale.
      `,
      questions: [
        {
          id: "r15q1",
          type: "choice",
          question: "Quante volte la Nazionale italiana di calcio ha vinto il campionato del mondo?",
          options: ["Due volte", "Tre volte", "Quattro volte", "Cinque volte"],
          correct: 2,
          tip: "第一段明确列出四个冠军年份：1934, 1938, 1982, 2006。"
        },
        {
          id: "r15q2",
          type: "truefalse",
          question: "Marco Pantani ha vinto sia il Giro d'Italia che il Tour de France nello stesso anno.",
          correct: true,
          correction: "Vero. Il testo afferma che Marco Pantani ha conquistato Giro d'Italia e Tour de France nello stesso anno.",
          tip: "第二段明确提到 Pantani 在同一年赢得环意和环法。"
        },
        {
          id: "r15q3",
          type: "short",
          question: "Quali sono le attività sportive amatoriali più diffuse in Italia secondo il testo?",
          sampleAnswer: "Le attività sportive amatoriali più diffuse sono il jogging, il fitness in palestra, il nuoto e il cycling. Sono inoltre diffuse le attività organizzate dalle associazioni come calcetto, pallavolo e basket.",
          tip: "在第三段明确列出这些活动。"
        },
        {
          id: "r15q4",
          type: "match",
          question: "Abbina ogni atleta allo sport praticato.",
          items: [
            "Flavia Pennetta",
            "Alberto Tomba",
            "Jannik Sinner",
            "Sofia Goggia"
          ],
          matches: [
            "Tennis",
            "Sci alpino",
            "Tennis",
            "Sci alpino"
          ],
          correct: [0, 1, 0, 1],
          tip: "第二段提到每个人：Pennetta 和 Sinner 是网球，Tomba 和 Goggia 是高山滑雪。"
        },
        {
          id: "r15q5",
          type: "choice",
          question: "Quale istituzione si occupa delle politiche sportive a livello nazionale?",
          options: [
            "Il CONI",
            "Il Ministero dello Sport",
            "La Federazione Italiana Giuoco Calcio",
            "Il Comitato Paraolimpico"
          ],
          correct: 1,
          tip: "第四段区分了 CONI（协调）和 Ministry of Sport（政策制定）的职责。"
        }
      ]
    },

    // ====== 16. 科技 - L'intelligenza artificiale =====
    {
      id: "read_16",
      title: "L'intelligenza artificiale: opportunità e sfide",
      topic: "科技",
      level: "B2",
      text: `
L'intelligenza artificiale (IA) è una delle tecnologie più rivoluzionarie del nostro tempo. Negli ultimi anni, i progressi nel campo dell'apprendimento automatico e delle reti neurali hanno permesso alle macchine di compiere attività sempre più complesse, dal riconoscimento vocale alla traduzione automatica, dalla guida autonoma alla diagnosi medica.

Tuttavia, l'IA presenta anche sfide significative. Una delle principali preoccupazioni riguarda l'impatto sul mercato del lavoro: molti esperti temono che l'automazione possa sostituire milioni di posti di lavoro, soprattutto nelle attività ripetitive e routinarie. D'altra parte, alcuni sostengono che l'IA creerà nuove professioni e opportunità che oggi non possiamo nemmeno immaginare.

Un altro tema cruciale è quello dell'etica dell'IA. Come garantire che gli algoritmi siano equi e non discriminatori? Come proteggere la privacy dei dati personali utilizzati per addestrare questi sistemi? Queste sono domande che la società deve affrontare mentre l'IA diventa sempre più pervasiva nella nostra vita quotidiana.

Infine, c'è il dibattito sulla sicurezza dell'IA. Gli esperti sono divisi sulle previsioni riguardo allo sviluppo di un'IA generale, capace di eguagliare o superare l'intelligenza umana in tutti i campi. Alcuni, come il defunto fisico Stephen Hawking, hanno avvertito dei rischi esistenziali di un'IA non controllata, mentre altri ritengono che tali timori siano esagerati.
      `,
      questions: [
        {
          id: "r16q1",
          type: "choice",
          question: "Quale delle seguenti è una delle applicazioni dell'IA menzionate nel testo?",
          options: [
            "Riconoscimento vocale",
            "Costruzione di ponti",
            "Agricoltura tradizionale",
            "Estrazione mineraria"
          ],
          correct: 0,
          tip: "第一段明确提到了 riconoscimento vocale（语音识别）作为IA的应用之一。"
        },
        {
          id: "r16q2",
          type: "truefalse",
          question: "Tutti gli esperti sono d'accordo che l'IA creerà più posti di lavoro di quanti ne distruggerà.",
          correct: false,
          tip: "第二段指出专家们对此问题存在分歧（divisi），有人担忧有人持不同观点。"
        },
        {
          id: "r16q3",
          type: "choice",
          question: "Quale NON è menzionata come sfida dell'IA?",
          options: [
            "Impatto sul lavoro",
            "Etica e discriminazione",
            "Sicurezza nucleare",
            "Privacy dei dati"
          ],
          correct: 2,
          tip: "文章讨论了就业影响、伦理问题和隐私，但没有提到核安全问题。"
        },
        {
          id: "r16q4",
          type: "choice",
          question: "Qual è la posizione di Stephen Hawking riguardo all'IA?",
          options: [
            "Era ottimista sul suo sviluppo",
            "Aveva avvertito dei rischi esistenziali",
            "Non si era interessato alla questione",
            "Era a favore dell'IA generale"
          ],
          correct: 1,
          tip: "第四段提到 Stephen Hawking 警告了非受控AI的存在风险（rischi esistenziali）。"
        }
      ]
    },

    // ====== 17. 环境 - La transizione energetica =====
    {
      id: "read_17",
      title: "La transizione verso le energie rinnovabili",
      topic: "环境",
      level: "B2",
      text: `
La transizione energetica è una delle sfide più importanti del nostro secolo. Il passaggio dalle fonti fossili (petrolio, gas naturale, carbone) alle energie rinnovabili (solare, eolico, idroelettrico) è diventato urgente per contrastare il cambiamento climatico e ridurre l'inquinamento atmosferico.

L'Italia ha fissato obiettivi ambiziosi: raggiungere il 70% di energie rinnovabili nel mix energetico entro il 2030. Negli ultimi anni, il Paese ha visto una crescita significativa degli impianti fotovoltaici, soprattutto nel Meridione, dove l'irradiamento solare è maggiore. Anche il settore eolico ha registrato progressi, con turbine sempre più efficienti e meno impattanti sull'ambiente.

Tuttavia, la transizione non è priva di ostacoli. Uno dei principali problemi è lo stoccaggio dell'energia: il sole non splende sempre e il vento non soffia costantemente, quindi è necessario trovare modi per immagazzinare l'energia in eccesso. Le batterie al litio sono una delle soluzioni, ma la loro produzione richiede materiali rari e ha un impatto ambientale significativo.

Un altro tema controverso è quello dei benefici ambientali. Mentre le energie rinnovabili non producono emissioni durante il funzionamento, il processo di costruzione degli impianti (pannelli, turbine, infrastrutture) genera CO2 e rifiuti. Inoltre, lo smaltimento a fine vita di questi componenti rappresenta una sfida per il futuro.
      `,
      questions: [
        {
          id: "r17q1",
          type: "choice",
          question: "Quale obiettivo ha fissato l'Italia per il 2030?",
          options: [
            "70% di energie rinnovabili",
            "50% di energie rinnovabili",
            "100% di energie rinnovabili",
            "30% di energie rinnovabili"
          ],
          correct: 0,
          tip: "第二段明确提到 obiettivo del 70%。"
        },
        {
          id: "r17q2",
          type: "choice",
          question: "Dove si concentra principalmente lo sviluppo del fotovoltaico in Italia?",
          options: [
            "Nel Meridione",
            "Nel Settentrione",
            "Al Centro",
            "Nelle isole"
          ],
          correct: 0,
          tip: "第二段说nel Meridione（南部），因为那里阳光辐射更强。"
        },
        {
          id: "r17q3",
          type: "truefalse",
          question: "Le energie rinnovabili non hanno alcun impatto ambientale.",
          correct: false,
          tip: "最后一段指出建设和废弃过程仍有环境 Impact。"
        },
        {
          id: "r17q4",
          type: "choice",
          question: "Qual è uno dei principali problemi della transizione energetica?",
          options: [
            "Lo stoccaggio dell'energia",
            "Il costo del petrolio",
            "La mancanza di tecnologia",
            "L'eccesso di vento"
          ],
          correct: 0,
          tip: "第三段开头就提到stoccaggio（储存）作为主要问题。"
        }
      ]
    },

    // ====== 18. 新增：远程办公 (2026-08-25) ======
    {
      id: "read_18",
      title: "Il futuro del lavoro: lo smart working",
      topic: "工作",
      level: "B2",
      text: `
Lo smart working, conosciuto anche come lavoro agile, ha conosciuto una crescita esponenziale negli ultimi anni, accelerata dalla pandemia di COVID-19. Questo modello di lavoro permette ai dipendenti di operare da remoto, sia da casa che da altri luoghi, utilizzando tecnologie digitali per comunicare e collaborare.

I vantaggi dello smart working sono molteplici. In primo luogo, offre una maggiore flessibilità nella gestione del tempo, permettendo di conciliare meglio vita professionale e personale. I dipendenti possono organizzare il proprio orario in base alle esigenze familiari, riducendo lo stress legato agli spostamenti quotidiani. Inoltre, numerosi studi hanno dimostrato che lavorare da casa può aumentare la produttività, grazie alla possibilità di creare un ambiente di lavoro personalizzato e meno distruttivo.

Dal punto di vista aziendale, lo smart working può rappresentare un notevole risparmio sui costi operativi. Le aziende possono ridurre gli spazi fisici necessari, con un conseguente abbattimento delle spese per uffici, luce, riscaldamento e manutenzione. Inoltre, la possibilità di assumere talenti da qualsiasi parte del mondo amplia notevolmente il pool di candidati disponibili.

Tuttavia, lo smart working presenta anche delle sfide significative. Il rischio di isolamento sociale è una delle problematiche più discusse: lavorare da soli può portare a una sensazione di estraneità dal team e alla perdita di quel senso di appartenenza che si costruisce fisicamente in ufficio. Inoltre, la gestione della separazione tra vita privata e lavoro diventa più difficile: senza confini fisici tra ufficio e casa, molti lavoratori faticano a "staccare" dopo l'orario di lavoro.

Un altro aspetto critico riguarda la sicurezza informatica. Lavorando da reti domestiche meno protette rispetto a quelle aziendali, i dati sensibili possono essere esposti a rischi maggiori. Le aziende devono quindi investire in soluzioni tecnologiche sicure e formare i dipendenti sulle best practice per la sicurezza digitale.

In conclusione, lo smart working rappresenta una trasformazione epocale nel mondo del lavoro. Le aziende che sapranno bilanciare i benefici della flessibilità con la gestione delle criticità saranno quelle che riusciranno ad attrarre e trattenere i migliori talenti nel prossimo futuro.
      `,
      questions: [
        {
          id: "r18q1",
          type: "choice",
          question: "Cosa ha accelerato la crescita dello smart working?",
          options: [
            "La pandemia di COVID-19",
            "L'invenzione dello smartphone",
            "La crisi economica",
            "L'adozione del telegiornale"
          ],
          correct: 0,
          tip: "第一段明确提到 'accelerata dalla pandemia di COVID-19'。"
        },
        {
          id: "r18q2",
          type: "truefalse",
          question: "Lo smart working riduce sempre i costi aziendali.",
          correct: false,
          tip: "虽然可以降低某些成本，但需要投资网络安全技术。"
        },
        {
          id: "r18q3",
          type: "choice",
          question: "Qual è uno dei rischi principali dello smart working?",
          options: [
            "L'isolamento sociale",
            "L'eccesso di produttività",
            "La mancanza di internet",
            "L'aumento degli stipendi"
          ],
          correct: 0,
          tip: "第四段提到isolamento sociale作为主要问题之一。"
        },
        {
          id: "r18q4",
          type: "choice",
          question: "Perché la sicurezza informatica è importante nello smart working?",
          options: [
            "Le reti domestiche sono meno protette",
            "I computer aziendali sono più veloci",
            "I dipendenti lavorano meno ore",
            "Il lavoro da casa è illegale"
          ],
          correct: 0,
          tip: "最后一部分提到家庭网络不如公司网络安全的保护。"
        }
      ]
    },

    // ====== 19. 新增：意大利美食 (2026-08-25) ======
    {
      id: "read_19",
      title: "La dieta mediterranea: un patrimonio italiano",
      topic: "文化",
      level: "B2",
      text: `
La dieta mediterranea è molto più di un semplice regime alimentare: rappresenta uno stile di vita che ha radici profonde nella tradizione culinaria dei paesi che si affacciano sul Mar Mediterraneo, in particolare l'Italia, la Grecia e la Spagna. Nel 2010, l'UNESCO ha riconosciuto la dieta mediterranea come patrimonio culturale immateriale dell'umanità.

Le caratteristiche fondamentali di questa dieta sono l'abbondanza di prodotti vegetali: frutta, verdura, legumi, cereali integrali, noci e semi. L'olio d'oliva è la fonte principale di grassi, utilizzato sia per cucinare che per condire. Il consumo di carne, soprattutto rossa, è moderato, mentre il pesce e i frutti di mare hanno un ruolo importante. I latticini, come il formaggio e lo yogurt, sono consumati in quantità moderate.

I benefici per la salute della dieta mediterranea sono stati ampiamente documentati dalla comunità scientifica. Numerosi studi hanno dimostrato che questo regime alimentare riduce il rischio di malattie cardiovascolari, obesità, diabete di tipo 2 e alcuni tipi di cancro. L'elevato consumo di antiossidanti, presenti principalmente nell'olio d'oliva, nella frutta e nella verdura, contribuisce a contrastare l'invecchiamento cellulare e l'infiammazione cronica.

Ma la dieta mediterranea è anche un fenomeno sociale e culturale. I pasti rappresentano un momento di aggregazione familiare e sociale: in Italia, pranzi e cene sono spesso occasioni per stare insieme, condividere esperienze e trasmettere tradizioni alle nuove generazioni. Il ritmo dei pasti è lento, privilegiazione della qualità sulla quantità, e il cibo viene gustato con consapevolezza.

Negli ultimi decenni, tuttavia, la dieta mediterranea tradizionale sta cedendo il passo a modelli alimentari più industrializzati, ricchi di grassi saturi, zuccheri e cibi processati. Questo cambiamento, legato alla globalizzazione e all'urbanizzazione, ha portato a un aumento delle malattie metaboliche anche nei paesi mediterranei. Per contrastare questa tendenza, sono nate numerose iniziative volte a promuovere e tutelare la dieta mediterranea, coinvolgendo scuole, comunità e aziende agricole locali.
      `,
      questions: [
        {
          id: "r19q1",
          type: "choice",
          question: "Cosa ha riconosciuto l'UNESCO nel 2010?",
          options: [
            "La dieta mediterranea come patrimonio culturale",
            "L'olio d'oliva come prodotto alimentare",
            "La cucina italiana come la migliore al mondo",
            "I ristoranti mediterranei"
          ],
          correct: 0,
          tip: "第一段明确提到 UNESCO 承认地中海饮食为人类非物质文化遗产。"
        },
        {
          id: "r19q2",
          type: "choice",
          question: "Qual è la fonte principale di grassi nella dieta mediterranea?",
          options: [
            "L'olio d'oliva",
            "Il burro",
            "La margarina",
            "Il lardo"
          ],
          correct: 0,
          tip: "第二段明确提到 olio d'oliva 是主要的脂肪来源。"
        },
        {
          id: "r19q3",
          type: "truefalse",
          question: "La dieta mediterranea aumenta il rischio di malattie cardiache.",
          correct: false,
          tip: "第三段说这种饮食实际上可以降低心血管疾病的风险。"
        },
        {
          id: "r19q4",
          type: "choice",
          question: "Perché la dieta mediterranea è importante dal punto di vista sociale?",
          options: [
            "I pasti sono momenti di aggregazione familiare",
            "È facile da preparare",
            "È economica",
            "Non richiede ingredienti speciali"
          ],
          correct: 0,
          tip: "第四段提到餐食是家庭和社会聚合的时刻。"
        }
      ]
    },

    // ====== 新增：远程办公的未来 (来源：CELI B2 阅读) ======
    {
      id: "read_20",
      title: "Il futuro del lavoro da remoto",
      topic: "科技与社会",
      level: "B2",
      text: `
Il lavoro da remoto, accelerato dalla pandemia di COVID-19, si è consolidato come una delle trasformazioni più significative del mercato del lavoro contemporaneo. Secondo recenti studi, circa il 40% dei lavoratori italiani ha sperimentato almeno parzialmente questa modalità di lavoro negli ultimi anni.

I vantaggi del lavoro da remoto sono molteplici. In primo luogo, permette una maggiore flessibilità nell'organizzazione del tempo, eliminando i tempi di pendolarismo e permettendo di conciliare meglio vita professionale e familiare. In secondo luogo, le aziende possono ridurre i costi operativi, diminuendo la necessità di spazi fisici ufficiari. In terzo luogo, si riduce l'impatto ambientale legato agli spostamenti quotidiani.

Tuttavia, emergono anche sfide significative. La difficoltà nel separare la sfera lavorativa da quella privata può portare a fenomeni di burnout e sovraccarico di lavoro. La mancanza di interazione fisica può incidere negativamente sul senso di appartenenza all'azienda e sulla socializzazione tra colleghi. Inoltre, non tutti i lavori sono adatti al lavoro da remoto: mansioni che richiedono presenza fisica, teamwork intenso o utilizzo di macchinari specifici non possono essere svolte a distanza.

Il futuro del lavoro sembra orientarsi verso un modello ibrido, che combini giorni in presenza e giorni da remoto. Questo approccio permetterebbe di bilanciare i benefici della flessibilità con la necessità di interazione umana. Le aziende più innovative stanno già sperimentando questa formula, cercando di creare culture aziendali inclusive che valorizzino sia il lavoro individuale che la collaborazione team-based.
      `,
      questions: [
        {
          id: "r20q1",
          type: "choice",
          question: "Quale percentuale di lavoratori italiani ha sperimentato il lavoro da remoto?",
          options: ["Circa il 20%", "Circa il 40%", "Circa il 60%", "Circa l'80%"],
          correct: 1,
          tip: "第一段明确提到 'circa il 40%'。"
        },
        {
          id: "r20q2",
          type: "choice",
          question: "Qual è uno dei vantaggi del lavoro da remoto per le aziende?",
          options: ["Aumentare i dipendenti", "Ridurre i costi operativi", "Aumentare gli orari di lavoro", "Migliorare la produttività sempre"],
          correct: 1,
          tip: "第二段提到 'le aziende possono ridurre i costi operativi'。"
        },
        {
          id: "r20q3",
          type: "truefalse",
          question: "Il lavoro da remoto è adatto a tutti i tipi di lavoro.",
          correct: false,
          tip: "第三段明确说 'non tutti i lavori sono adatti al lavoro da remoto'，并列举了不适用的例子。"
        },
        {
          id: "r20q4",
          type: "short",
          question: "Verso quale modello di lavoro si sta orientando il futuro?",
          answer: "Un modello ibrido",
          tip: "最后一段说 'Il futuro del lavoro sembra orientarsi verso un modello ibrido'。"
        }
      ]
    },

    // ====== 新增：意大利艺术史 ======
    {
      id: "read_21",
      title: "Il Rinascimento italiano",
      topic: "文化与历史",
      level: "B2",
      text: `
Il Rinascimento è un periodo storico-culturale che ha avuto origine in Italia nel XIV secolo e si è diffuso in tutta Europa nei secoli successivi. Il termine, che significa 'rinascita', indica il rinnovamento dell'interesse per la classicità greca e romana.

Le origini del Rinascimento si possono individuare nella Firenze del Quattrocento, dove ricchi banchieri e mercanti patroni delle arti finanziarono un fiorire di capolavori senza precedenti. La famiglia Medici divenne il simbolo di questo mecenatismo, sostenendo artisti come Brunelleschi, Donatello, Botticelli e Leonardo da Vinci.

Le caratteristiche fondamentali dell'arte rinascimentale includono la prospettiva lineare, che permetteva di rappresentare la profondità spaziale su una superficie bidimensionale, e l'attenzione all'anatomia umana, studiata attraverso la dissezione dei cadaveri. Gli artisti cercavano di rappresentare la bellezza ideale, basandosi su proporzioni matematiche e sullo studio della natura.

In architettura, Brunelleschi realizzò la cupola di Santa Maria del Fiore a Firenze, un'impresa ingegneristica straordinaria che dimostrò la capacità di combinare tradizione classica e innovazione tecnica. Leon Battista Alberti scrisse il trattato 'De re aedificatoria', considerato il primo testo moderno di architettura.

Il Rinascimento ha segnato una svolta fondamentale nella storia della cultura occidentale, gettando le basi per lo sviluppo dell'arte e del pensiero moderni. Il suo spirito di好奇 e ricerca continua a ispirare l'umanità fino ai giorni nostri.
      `,
      questions: [
        {
          id: "r21q1",
          type: "choice",
          question: "Dove ha avuto origine il Rinascimento?",
          options: ["A Roma", "A Firenze", "A Venezia", "A Milano"],
          correct: 1,
          tip: "第二段明确说 'Le origini del Rinascimento si possono individuare nella Firenze del Quattrocento'。"
        },
        {
          id: "r21q2",
          type: "choice",
          question: "Chi erano i principali patroni delle arti a Firenze?",
          options: ["I Borgia", "I Medici", "I Sforza", "I Gonzaga"],
          correct: 1,
          tip: "第二段提到 'La famiglia Medici divenne il simbolo di questo mecenatismo'。"
        },
        {
          id: "r21q3",
          type: "truefalse",
          question: "Brunelleschi realizzò la cupola di Santa Maria del Fiore.",
          correct: true,
          tip: "第四段明确说 'Brunelleschi realizzò la cupola di Santa Maria del Fiore a Firenze'。"
        },
        {
          id: "r21q4",
          type: "choice",
          question: "Qual è una caratteristica fondamentale dell'arte rinascimentale?",
          options: ["L'astrazione", "La prospettiva lineare", "Il surrealismo", "L'arte concettuale"],
          correct: 1,
          tip: "第三段说 'Le caratteristiche fondamentali dell'arte rinascimentale includono la prospettiva lineare'。"
        }
      ]
    },

    // ====== 22. 社会 - Il lavoro da remoto ======
    {
      id: "read_22",
      title: "Il lavoro da remoto: opportunità e sfide",
      topic: "社会",
      level: "B2",
      text: `
Il lavoro da remoto, o smart working, ha conosciuto una crescita esponenziale negli ultimi anni, accelerata dalla pandemia di COVID-19. In Italia, secondo i dati dell'INAIL, nel 2023 oltre 5 milioni di lavoratori hanno adottato almeno parzialmente questa modalità di lavoro.

I vantaggi del lavoro da remoto sono molteplici. Prima di tutto, si riducono i tempi e i costi di trasporto, permettendo ai lavoratori di recuperare tempo prezioso. Inoltre, molti studi evidenziano un aumento della produttività e una maggiore flessibilità nella gestione del tempo. I dipendenti possono organizzare il proprio orario in base alle esigenze personali, conciliando meglio lavoro e famiglia.

Tuttavia, esistono anche delle criticità. Il rischio di isolamento sociale è elevato: senza la presenza fisica dei colleghi, molti lavoratori riportano sentimenti di solitudine e difficoltà nel costruire relazioni professionali. Un altro problema riguarda la definizione dei confini tra vita privata e lavorativa: senza una chiara separazione, il rischio di burnout è maggiore.

Dal punto di vista normativo, in Italia lo smart working è regolato dalla Legge 81/2017, che prevede un accordo scritto tra datore di lavoro e dipendente e garantisce il diritto alla disconnessione. Le aziende più innovative stanno investendo in strumenti digitali e formazione per gestire al meglio questa transizione.

Il futuro del lavoro sembra orientarsi verso un modello ibrido, che combina giorni in ufficio e giorni da casa. Questa soluzione permette di bilanciare i benefici della flessibilità con la necessità di socializzazione e collaborazione che solo il contatto fisico può garantire.
      `,
      questions: [
        {
          id: "r22q1",
          type: "choice",
          question: "Quanti lavoratori italiani hanno adottato lo smart working nel 2023?",
          options: ["3 milioni", "5 milioni", "8 milioni", "10 milioni"],
          correct: 1,
          tip: "第一段明确说 'oltre 5 milioni di lavoratori'。"
        },
        {
          id: "r22q2",
          type: "choice",
          question: "Qual è uno dei principali vantaggi del lavoro da remoto?",
          options: ["L'aumento dello stress", "La riduzione dei costi di trasporto", "La diminuzione della produttività", "L'isolamento totale"],
          correct: 1,
          tip: "第二段提到 'si riducono i tempi e i costi di trasporto'。"
        },
        {
          id: "r22q3",
          type: "truefalse",
          question: "Il lavoro da remoto elimina completamente il rischio di burnout.",
          correct: false,
          tip: "第三段说 'il rischio di burnout è maggiore'，即倦怠风险更高。"
        },
        {
          id: "r22q4",
          type: "choice",
          question: "Cosa prevede la Legge 81/2017 sullo smart working?",
          options: ["L'obbligo di lavorare da casa", "Il diritto alla disconnessione", "Lo stipendio ridotto", "La totale libertà di orario"],
          correct: 1,
          tip: "第四段明确说 'garantisce il diritto alla disconnessione'。"
        },
        {
          id: "r22q5",
          type: "choice",
          question: "Verso quale modello di lavoro si orienta il futuro?",
          options: ["Solo da ufficio", "Solo da casa", "Un modello ibrido", "A turni"],
          correct: 2,
          tip: "最后一段说 'Il futuro del lavoro sembra orientarsi verso un modello ibrido'。"
        }
      ]
    },

    // ====== 23. 科技 - L'intelligenza artificiale nella vita quotidiana ======
    {
      id: "read_23",
      title: "L'intelligenza artificiale nella vita quotidiana",
      topic: "科技",
      level: "B2",
      text: `
L'intelligenza artificiale (IA) sta trasformando profondamente il nostro modo di vivere, lavorare e comunicare. Dagli assistenti vocali agli algoritmi di raccomandazione, l'IA è ormai presente in molti aspetti della vita quotidiana.

I sistemi di riconoscimento vocale, come Siri, Alexa e Google Assistant, utilizzano l'IA per comprendere e rispondere alle nostre richieste. Questi assistenti possono riprodurre musica, impostare promemoria, cercare informazioni e persino controllare i dispositivi domestici intelligenti. La tecnologia del riconoscimento vocale ha fatto passi da gigante negli ultimi anni, raggiungendo livelli di accuratezza paragonabili a quelli umani.

Nel campo dell'e-commerce, gli algoritmi di raccomandazione analizzano le nostre abitudini di acquisto e navigazione per suggerirci prodotti personalizzati. piattaforme come Amazon e Netflix utilizzano sistemi di machine learning per offrire un'esperienza sempre più tailored alle preferenze individuali. Questo approccio migliora la soddisfazione del cliente ma solleva anche interrogativi sulla privacy e sulla bolla informativa.

L'IA sta rivoluzionando anche il settore sanitario. Gli algoritmi di diagnostica per immagini possono ora identificare patologie come il cancro con una precisione superiore a quella dei medici umani. I robot chirurgici assistono i chirurghi in operazioni complesse, garantendo maggiore precisione e tempi di recupero più brevi. Tuttavia, la questione della responsabilità in caso di errori rimane aperta.

Sul piano etico, l'utilizzo dell'IA pone sfide significative. La questione della bias algoritmica, ovvero la possibilità che i sistemi automatizzati perpetuino discriminazioni esistenti, è al centro del dibattito pubblico. Inoltre, l'automazione crescente solleva timori sulla sostituzione dei lavoratori umani in molti settori.

Nonostante le sfide, l'IA offre opportunità senza precedenti per migliorare la qualità della vita e risolvere problemi complessi come il cambiamento climatico e le malattie incurabili. La chiave sta nel sviluppare questa tecnologia in modo responsabile e inclusivo.
      `,
      questions: [
        {
          id: "r23q1",
          type: "choice",
          question: "Quale delle seguenti è una applicazione dell'IA nella vita quotidiana?",
          options: ["Il riconoscimento vocale", "La cucina tradizionale", "La navigazione cartacea", "La posta tradizionale"],
          correct: 0,
          tip: "第一段明确提到assistenti vocali是IA的应用。"
        },
        {
          id: "r23q2",
          type: "truefalse",
          question: "Gli algoritmi di raccomandazione sono utilizzati solo nel settore sanitario.",
          correct: false,
          correction: "Falso. Gli algoritmi di raccomandazione sono utilizzati soprattutto nell'e-commerce, come Amazon e Netflix.",
          tip: "第二段明确说在电子商务领域使用。"
        },
        {
          id: "r23q3",
          type: "choice",
          question: "Quale settore viene citato come esempio di rivoluzione dell'IA?",
          options: ["L'agricoltura", "La sanità", "Il turismo", "Lo sport"],
          correct: 1,
          tip: "第三段开头说 L'IA sta rivoluzionando anche il settore sanitario。"
        },
        {
          id: "r23q4",
          type: "choice",
          question: "Cos'è la 'bias algoritmica'?",
          options: ["Un errore di programmazione", "La possibilità che l'IA perpetui discriminazioni", "Un tipo di virus informatico", "Una tecnica di ottimizzazione"],
          correct: 1,
          tip: "第四段定义了这个概念：系统可能延续现有的歧视。"
        },
        {
          id: "r23q5",
          type: "short",
          question: "Quali sono le opportunità offerte dall'IA secondo il testo?",
          sampleAnswer: "L'IA offre opportunità per migliorare la qualità della vita e risolvere problemi complessi come il cambiamento climatico e le malattie incurabili.",
          tip: "最后一段总结了IA的机会。"
        }
      ]
    },

    // ====== 24. 环境 - La sostenibilità ambientale in Italia ======
    {
      id: "read_24",
      title: "La sostenibilità ambientale in Italia",
      topic: "环境",
      level: "B2",
      text: `
L'Italia sta affrontando la sfida della sostenibilità ambientale con sempre maggiore impegno. Il Paese, tradizionalmente legato all'agricoltura e all'artigianato, sta transitioning verso un modello di sviluppo più rispettoso dell'ecosistema.

Uno dei settori in maggiore crescita è quello delle energie rinnovabili. L'Italia ha investito significativamente nel solare e nell'eolico, raggiungendo obiettivi ambiziosi fissati dall'Unione Europea. Le regioni del Sud, in particolare la Puglia, la Calabria e la Sicilia, si sono affermate come poli principali della produzione di energia solare. Tuttavia, il problema dell'intermittenza - il fatto che il sole non splenda sempre e il vento non soffi costantemente - rimane una sfida tecnica da risolvere.

La mobilità sostenibile è un altro ambito in rapida evoluzione. Le città italiane, storicamente caratterizzate da centri storici stretti e trafficati, stanno sperimentando nuove soluzioni. Milano, Bologna e Roma hanno introdotto zone a traffico limitato e servizi di bike sharing. L'elettrificazione del parco auto procede lentamente, ostacolata dalla mancanza di infrastrutture di ricarica adeguate.

L'economia circolare rappresenta un paradigma alternativo al modello lineare di produzione e consumo. In Italia, il riciclaggio ha raggiunto tassi elevati per alcuni materiali come vetro e carta, ma rimane indietro per la plastica. Il concetto di "rifiuto zero" guida l'azione di alcune comunità all'avanguardia, come quelle della regione Emilia-Romagna.

Sul piano legislativo, l'Italia ha adottato il Piano Nazionale Integrato per l'Energia e il Clima (PNIEC), che fissa obiettivi vincolanti per la riduzione delle emissioni entro il 2030. La transizione ecologica richiede tuttavia investimenti massicci e un cambiamento culturale profondo. Il futuro del Paese dipende dalla capacità di coniugare crescita economica e tutela dell'ambiente.
      `,
      questions: [
        {
          id: "r24q1",
          type: "choice",
          question: "Quali regioni italiane sono citate come poli principali dell'energia solare?",
          options: ["Lombardia e Veneto", "Puglia, Calabria e Sicilia", "Toscana e Lazio", "Piemonte e Liguria"],
          correct: 1,
          tip: "第二段明确提到Puglia, Calabria e Sicilia。"
        },
        {
          id: "r24q2",
          type: "truefalse",
          question: "Il problema dell'intermittenza delle energie rinnovabili è già completamente risolto.",
          correct: false,
          correction: "Falso. Il testo afferma che il problema dell'intermittenza rimane una sfida tecnica da risolvere.",
          tip: "第二段结尾说 rimane una sfida tecnica。"
        },
        {
          id: "r24q3",
          type: "choice",
          question: "Quale problema ostacola l'elettrificazione del parco auto in Italia?",
          options: ["Il costo delle auto elettriche", "La mancanza di infrastrutture di ricarica", "Il divieto governativo", "La resistenza dei cittadini"],
          correct: 1,
          tip: "第三段说ostacolata dalla mancanza di infrastrutture。"
        },
        {
          id: "r24q4",
          type: "choice",
          question: "Cosa rappresenta l'economia circolare?",
          options: ["Un modello di produzione e consumo lineare", "Un paradigma alternativo al modello lineare", "Un tipo di energia", "Un partito politico"],
          correct: 1,
          tip: "第四段说 rappresenta un paradigma alternativo al modello lineare。"
        },
        {
          id: "r24q5",
          type: "choice",
          question: "Come si chiama il piano italiano per l'energia e il clima?",
          options: ["PNIEC", "PNR", "Piano Kyoto", "Agenda 2030"],
          correct: 0,
          tip: "最后一段给出全称：Piano Nazionale Integrato per l'Energia e il Clima (PNIEC)。"
        }
      ]
    },

    // ====== 25. 文化 - Il Carnevale di Venezia ======
    {
      id: "read_25",
      title: "Il Carnevale di Venezia",
      topic: "文化",
      level: "B2",
      text: `
Il Carnevale di Venezia è uno degli eventi più affascinanti e conosciuti al mondo. Questa festa tradizionale, che si svolge ogni anno nelle settimane precedenti la Quaresima, attira milioni di visitatori da ogni angolo del pianeta.

Le origini del Carnevale veneziano risalgono al Medioevo. Si narra che nel 1162 il Doge Vitale Michiele II celebrò la vittoria contro Patriarca di Aquileia con una grande festa popolare. Da allora, la tradizione si è evoluta e consolidata, raggiungendo il suo apice nel Settecento, quando Venezia era una delle più ricche e potenti repubbliche marinare d'Europa.

Il simbolo indiscusso del Carnevale è la maschera. Lecalli e i campielli della città si riempiono di personaggi eleganti e misteriosi, vestiti con costumi elaborati e traditional. Le maschere più famose sono la Bauta, con il suo naso pronunciato e il mento sporgente, la Moretta, una maschera ovale nera portata esclusivamente dalle donne, e il Dottore della Peste, riconoscibile per il lungo becco che simboleggia gli antichi medici.

Il momento più atteso è il "Volo dell'Angelo", che si tiene in Piazza San Marco. Un tempo, il protagonista era un prigioniero condannato che, se riusciva a volare sancho dalla torre dell'orologio fino a una corda tesa sulla piazza, guadagnava la libertà. Oggi, la tradizione è stata rivisitata: una persona vestita da angelo scende dalla torre del Campanile, simbolizzando l'inizio ufficiale delle festività.

Il Carnevale di Venezia non è solo spettacolo: è anche un'occasione per riflettere sulla storia e sulla cultura di una città unica al mondo. In un'epoca in cui le identità locali sono sempre più minacciate dalla globalizzazione, questa festa rappresenta un prezioso custode delle tradizioni veneziane.
      `,
      questions: [
        {
          id: "r25q1",
          type: "choice",
          question: "Quando si svolge il Carnevale di Venezia?",
          options: ["In estate", "Nelle settimane precedenti la Quaresima", "A Natale", "In primavera"],
          correct: 1,
          tip: "第一段说 nelle settimane precedenti la Quaresima。"
        },
        {
          id: "r25q2",
          type: "truefalse",
          question: "Il Carnevale di Venezia ha origini moderne.",
          correct: false,
          correction: "Falso. Le origini risalgono al Medioevo, specifically nel 1162.",
          tip: "第二段说 risalgono al Medioevo。"
        },
        {
          id: "r25q3",
          type: "choice",
          question: "Quale maschera era portata esclusivamente dalle donne?",
          options: ["La Bauta", "La Moretta", "Il Dottore della Peste", "Il Arlecchino"],
          correct: 1,
          tip: "第三段明确说 Moretta 是女性专用：portata esclusivamente dalle donne。"
        },
        {
          id: "r25q4",
          type: "choice",
          question: "Cosa simboleggia il 'Volo dell'Angelo'?",
          options: ["La fine del Carnevale", "L'inizio ufficiale delle festività", "La morte del Doge", "Una tradizione religiosa"],
          correct: 1,
          tip: "第四段说 simbolizzando l'inizio ufficiale delle festività。"
        },
        {
          id: "r25q5",
          type: "short",
          question: "Perché il Carnevale di Venezia è importante secondo il testo?",
          sampleAnswer: "È un'occasione per riflettere sulla storia e sulla cultura di una città unica al mondo, e rappresenta un custode delle tradizioni veneziane in un'epoca di globalizzazione.",
          tip: "最后一段总结了嘉年华的文化意义。"
        }
      ]
    },

    // ====== 26. 经济 - L'economia italiana nell'era globale ======
    {
      id: "read_26",
      title: "L'economia italiana nell'era globale",
      topic: "经济",
      level: "B2",
      text: `
L'Italia, la terza economia dell'Eurozona, affronta sfide complesse nell'attuale contesto di globalizzazione. Il Paese, caratterizzato da un tessuto produttivo fatto principalmente di piccole e medie imprese (PMI), deve confrontarsi con concorrenza sempre più agguerrita.

Uno dei punti di forza dell'economia italiana è il settore manifatturiero di alta gamma. Il Made in Italy, sinonimo di qualità e design, continua a essere apprezzato nei mercati internazionali. Settori come la moda, l'arredamento, l'agroalimentare e la meccanica rappresentano eccellenze riconosciute a livello globale. Il brand "Italian Style" è un asset strategico che nessun altro Paese può replicare facilmente.

Tuttavia, l'economia italiana presenta fragilità strutturali. La produttività è stagnante da decenni, a causa di un mercato del lavoro rigido e di un sistema burocratico inefficiente. Il debito pubblico, tra i più elevati al mondo in rapporto al PIL, limita la capacità di investimento dello Stato. Inoltre, il divario economico tra Nord e Sud resta ingenerato, con le regioni settentrionali che contribuiscono in modo sproporzionato alla ricchezza nazionale.

La digitalizzazione rappresenta sia una sfida che un'opportunità. Le PMI italiane sono state lente nell'adottare tecnologie avanzate, ma la pandemia ha accelerato la transformation digitale di molte aziende. L'e-commerce, lo smart working e i servizi cloud sono diventati strumenti essenziali per la sopravvivenza di molte imprese.

Il turismo rimane un pilastro dell'economia italiana, contribuendo per circa il 10% al PIL. L'Italia è la quinta destinazione turistica al mondo, con città d'arte come Roma, Firenze e Venezia che attraggono milioni di visitatori annuali. Il turismo sostenibile e di qualità è una frontiera da sviluppare per valorizzare anche destinazioni meno conosciute.

Le prospettive future dipendono dalla capacità di riformare il sistema Paese, investire in innovazione e formazione, e rafforzare la coesione sociale. Solo così l'Italia potrà mantenere il suo ruolo di protagonista nell'economia mondiale.
      `,
      questions: [
        {
          id: "r26q1",
          type: "choice",
          question: "Quale settore rappresenta un punto di forza dell'economia italiana?",
          options: ["L'industria pesante", "Il settore manifatturiero di alta gamma", "Il settore finanziario", "L'industria automobilistica"],
          correct: 1,
          tip: "第二段开头说 punto di forza è il settore manifatturiero di alta gamma。"
        },
        {
          id: "r26q2",
          type: "truefalse",
          question: "Il debito pubblico italiano è tra i più bassi al mondo.",
          correct: false,
          correction: "Falso. Il debito pubblico italiano è tra i più elevati al mondo in rapporto al PIL.",
          tip: "第三段明确说 tra i più elevati al mondo。"
        },
        {
          id: "r26q3",
          type: "choice",
          question: "Cosa ha accelerato la digitalizzazione delle PMI italiane?",
          options: ["Gli incentivi governativi", "La pandemia", "L'ingresso nell'euro", "La concorrenza asiatica"],
          correct: 1,
          tip: "第四段说 la pandemia ha accelerato la transformation digitale。"
        },
        {
          id: "r26q4",
          type: "choice",
          question: "Qual è il contributo del turismo al PIL italiano?",
          options: ["Circa il 5%", "Circa il 10%", "Circa il 20%", "Circa il 3%"],
          correct: 1,
          tip: "第五段明确说 contribuendo per circa il 10% al PIL。"
        },
        {
          id: "r26q5",
          type: "choice",
          question: "Quale sfida strutturale affligge l'economia italiana?",
          options: ["La scarsità di manodopera", "La produttività stagnante", "L'eccesso di export", "La sovrapproduzione"],
          correct: 1,
          tip: "第三段说 La produttività è stagnante da decenni。"
        }
      ]
    },

    // ====== 27. 社会 - L'immigrazione in Italia ======
    {
      id: "read_27",
      title: "L'immigrazione in Italia",
      topic: "社会",
      level: "B2",
      text: `
L'Italia, storicamente terra di emigrazione, è diventata nel corso del XX secolo un importante paese di immigrazione. Oggi, il Paese affronta le sfide dell'integrazione in un contesto europeo complesso.

I flussi migratori verso l'Italia hanno conosciuto diverse fasi. Negli anni Settanta e Ottanta, l'arrivo di lavoratori provenienti principalmente dal Marocco, dal Senegal e dalle Filippine ha segnato l'inizio di una nuova era. Successivamente, i flussi si sono diversificati, con provenienze che includono l'Albania, la Romania, l'Ucraina e, più recentemente, paesi dell'Africa subsahariana.

Il tema dell'immigrazione è al centro del dibattito pubblico italiano. Da un lato, si sottolinea il contributo fondamentale degli immigrati all'economia nazionale, soprattutto in settori come l'agricoltura, l'edilizia e l'assistenza agli anziani. Dall'altro, persistono preoccupazioni regarding la sicurezza, l'integrazione culturale e la pressione sui servizi pubblici.

L'Unione Europea ha un ruolo cruciale nella gestione dei flussi migratori. Gli accordi di Dublino, che assegnano al primo paese di arrivo la responsabilità dell'esame della domanda d'asilo, hanno creato situazioni di forte pressione sui paesi come l'Italia, situati alle frontiere meridionali dell'Europa. La riforma del sistema europeo di asilo è oggetto di negoziati interminabili.

Sul piano dell'integrazione, l'Italia ha introdotto misure come lo ius soli temperato, che riconosce la cittadinanza ai figli di immigrati nati in Italia dopo dieci anni di residenza dei genitori. Tuttavia, il percorso verso una società veramente inclusiva resta lungo. La discriminazione nel mercato del lavoro, le difficoltà nell'accesso all'alloggio e la burocrazia rappresentano ostacoli quotidiani per molti immigrati.

L'immigrazione, fenomeno globale destinato a crescere per ragioni demografiche ed economiche, richiede risposte europee coordinate e politiche nazionali efficaci. Solo attraverso l'integrazione riuscita l'Italia potrà affrontare le sfide del futuro, a partire dal problema delle pensioni e del ricambio generazionale.
      `,
      questions: [
        {
          id: "r27q1",
          type: "choice",
          question: "Negli anni Settanta e Ottanta, da quali paesi provenivano principalmente i lavoratori immigrati in Italia?",
          options: ["Francia e Germania", "Marocco, Senegal e Filippine", "Brasile e Argentina", "Cina e India"],
          correct: 1,
          tip: "第二段明确说 Marocco, Senegal e Filippine。"
        },
        {
          id: "r27q2",
          type: "truefalse",
          question: "Gli immigrati contribuiscono solo marginalmente all'economia italiana.",
          correct: false,
          correction: "Falso. Il testo sottolinea il contributo fondamentale degli immigrati in settori come agricoltura, edilizia e assistenza agli anziani.",
          tip: "第三段说 contributo fondamentale degli immigrati all'economia nazionale。"
        },
        {
          id: "r27q3",
          type: "choice",
          question: "Cosa stabiliscono gli accordi di Dublino?",
          options: ["La distribuzione equa dei migranti", "Il primo paese di arrivo è responsabile dell'esame della domanda d'asilo", "L'obbligo di espulsione", "La chiusura delle frontiere"],
          correct: 1,
          tip: "第四段说 assegnano al primo paese di arrivo la responsabilità。"
        },
        {
          id: "r27q4",
          type: "choice",
          question: "Cos'è lo 'ius soli temperato'?",
          options: ["Un tipo di tassa", "Una misura che riconosce la cittadinanza ai figli di immigrati", "Un accordo di lavoro", "Un permesso di soggiorno speciale"],
          correct: 1,
          tip: "第五段说 riconosce la cittadinanza ai figli di immigrati nati in Italia。"
        },
        {
          id: "r27q5",
          type: "choice",
          question: "Quale problema strutturale italiano l'immigrazione può aiutare a risolvere?",
          options: ["La disoccupazione giovanile", "Il problema delle pensioni e del ricambio generazionale", "Il debito pubblico", "La burocrazia"],
          correct: 1,
          tip: "最后一段说 a partire dal problema delle pensioni e del ricambio generazionale。"
        }
      ]
    }

  ]

};
