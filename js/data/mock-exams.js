/* ============================================
 * B2 模拟考试数据
 * ============================================ */

window.MockExamData = {
  exams: [
    {
      id: "cils_b2_1",
      type: "CILS",
      level: "B2",
      title: "CILS B2 模拟考试 1",
      duration: 150,
      sections: [
        {
          id: "listening",
          name: "Ascolto",
          nameCn: "听力",
          duration: 30,
          instructions: "Ascolta i brani e rispondi alle domande. Ogni brano sarà riprodotto una volta.",
          playOnce: true,
          passages: [
            {
              id: "cils_list_01",
              transcript: "Buongiorno a tutti. Oggi vi parliamo di un nuovo museo che aprirà tra un mese a Firenze. Il museo, chiamato 'Museo della Scienza', si trova in Piazza della Signoria e sarà aperto tutti i giorni dalle 9 alle 19. L'ingresso costerà 12 euro per gli adulti e 6 euro per i ragazzi sotto i 18 anni. Gli studenti universitari pagheranno 8 euro. Il museo avrà cinque piani, con esposizioni interattive sulla fisica, la chimica e la biologia. Ci sarà anche un laboratorio dove i visitatori potranno fare esperimenti.",
              questions: [
                {id: "cils_l_01", type: "choice", question: "Quando aprirà il museo?", options: ["Tra una settimana", "Tra un mese", "Tra sei mesi", "L'anno prossimo"], correct: 1, tip: "注意时间表达的准确性。"},
                {id: "cils_l_02", type: "choice", question: "Quanto costa l'ingresso per uno studente universitario?", options: ["6 euro", "8 euro", "12 euro", "Gratuito"], correct: 1, tip: "区分不同人群的票价。"},
                {id: "cils_l_03", type: "choice", question: "Quanti piani avrà il museo?", options: ["Tre", "Quattro", "Cinque", "Sei"], correct: 2, tip: "数字细节需要准确记忆。"}
              ]
            },
            {
              id: "cils_list_02",
              transcript: "Signore e signori, vi informiamo che il treno delle 14:30 per Roma Termini avrà un ritardo di 45 minuti a causa di un guasto tecnico. Ci scusiamo per il disagio. I passeggeri che hanno una prenotazione possono richiedere un rimborso presso l'ufficio informazioni. Il prossimo treno per Roma partirà alle 15:15 dal binario 7.",
              questions: [
                {id: "cils_l_04", type: "choice", question: "Perché il treno è in ritardo?", options: ["Per uno sciopero", "Per un guasto tecnico", "Per il maltempo", "Per un incidente"], correct: 1, tip: "抓住关键词 guasto tecnico。"},
                {id: "cils_l_05", type: "choice", question: "Dove possono richiedere il rimborso i passeggeri?", options: ["Al binario", "All'uscita", "All'ufficio informazioni", "On-line"], correct: 2, tip: "注意地点信息。"}
              ]
            }
          ]
        },
        {
          id: "reading",
          name: "Comprensione della lettura",
          nameCn: "阅读理解",
          duration: 40,
          passages: [
            {
              id: "cils_read_01",
              title: "L'italiano nel mondo",
              text: "L'italiano è una lingua parlata da circa 68 milioni di persone nel mondo, di cui circa 58 milioni come lingua madre. È la lingua ufficiale in Italia, Svizzera, San Marino e Vaticano. Inoltre, è una delle lingue ufficiali dell'Unione Europea.\n\nNegli ultimi anni, l'interesse per l'italiano è cresciuto notevolmente in molti paesi. Secondo i dati del Ministero degli Esteri, oltre un milione di studenti stranieri studiano l'italiano ogni anno. Le ragioni sono diverse: alcuni lo studiano per motivi culturali, altri per motivi professionali.\n\nL'italiano è considerato una lingua importante nel mondo dell'arte, della moda e della cucina. Molte parole italiane sono utilizzate in altre lingue, come 'pizza', 'caffè', 'opera'.",
              questions: [
                {id: "cils_r_01", type: "choice", question: "Quante persone parlano italiano come lingua madre?", options: ["Circa 58 milioni", "Circa 68 milioni", "Oltre un milione", "58 milioni"], correct: 0, tip: "区分总数和母语使用者。"},
                {id: "cils_r_02", type: "truefalse", question: "L'italiano è lingua ufficiale in quattro paesi.", correct: true, correction: "", tip: "注意官方语言数量的准确性。"},
                {id: "cils_r_03", type: "choice", question: "Perché molti stranieri studiano l'italiano?", options: ["Solo per motivi culturali", "Solo per motivi professionali", "Per motivi culturali o professionali", "Solo per interesse personale"], correct: 2, tip: "注意并列关系的完整性。"}
              ]
            }
          ]
        },
        {
          id: "grammar",
          name: "Analisi delle strutture di comunicazione",
          nameCn: "语法结构",
          duration: 30,
          questions: [
            {id: "cils_g_01", type: "choice", question: "Se ___ il meteo, uscirei.", options: ["fa", "fa'", "fosse", "farà"], correct: 2, explanation: "条件句中使用虚拟式过去时。", tip: "注意条件句中的虚拟式用法。"},
            {id: "cils_g_02", type: "choice", question: "Ho detto che ___ domani.", options: ["vengo", "verrò", "verrei", "verrà"], correct: 1, explanation: "间接陈述句中用直陈式将来时。", tip: "区分直接引语和间接引语的时态。"},
            {id: "cils_g_03", type: "choice", question: "Nonostante ___ molto, non è riuscito.", options: ["ha studiato", "avesse studiato", "studiava", "studiasse"], correct: 1, explanation: "尽管句中使用虚拟式过去时。", tip: "注意非直陈式连词后的虚拟式。"},
            {id: "cils_g_04", type: "choice", question: "Il libro ___ ho letto era interessante.", options: ["che", "cui", "quale", "quello"], correct: 1, explanation: "前置词+关系代词 cui。", tip: "掌握关系代词的用法。"},
            {id: "cils_g_05", type: "choice", question: "Sarebbe meglio ___ a piedi.", options: ["andare", "andiamo", "andassi", "andato"], correct: 0, explanation: "条件句中用动词不定式。", tip: "注意条件句中不定式的使用。"}
          ]
        },
        {
          id: "writing",
          name: "Produzione scritta",
          nameCn: "写作",
          duration: 40,
          tasks: [
            {
              id: "cils_w_01",
              type: "letter",
              title: "Lettera formale",
              description: "Scrivi una lettera formale di circa 150 parole al direttore di un museo per proporre una mostra temporanea sul tema dell'arte contemporanea italiana.",
              requirements: ["Saluto formale", "Presentazione della proposta", "Motivazione", "Chiusura formale"],
              wordCount: 150
            },
            {
              id: "cils_w_02",
              type: "essay",
              title: "Tema argomentativo",
              description: "Scrivi un tema di circa 200 parole sul seguente argomento: 'Il ruolo della tecnologia nell'istruzione.'",
              requirements: ["Introduzione con tesi", "Argomentazione", "Esempi", "Conclusione"],
              wordCount: 200
            }
          ]
        },
        {
          id: "speaking",
          name: "Produzione orale",
          nameCn: "口语",
          duration: 15,
          tasks: [
            {
              id: "cils_s_01",
              type: " monologue",
              title: "Monologo guidato",
              description: "Descrivi la tua città ideale e spiega perché vorresti viverci.",
              duration: 2
            },
            {
              id: "cils_s_02",
              type: "roleplay",
              title: "Situazione comunicativa",
              description: "Sei in un negozio e vuoi restituire un prodotto difettoso. Spiega il problema al venditore.",
              duration: 3
            }
          ]
        }
      ]
    },
    {
      id: "celi_b2_1",
      type: "CELI",
      level: "B2",
      title: "CELI B2 模拟考试 1",
      duration: 150,
      sections: [
        {
          id: "listening",
          name: "Ascolto",
          nameCn: "听力",
          duration: 30,
          passages: [
            {
              id: "celi_list_01",
              transcript: "Benvenuti al corso di cucina italiana. Oggi prepariamo la pasta carbonara. Gli ingredienti sono: 400 grammi di spaghetti, 200 grammi di guanciale, 4 uova, pecorino romano, pepe nero e sale. Prima di tutto, tagliate il guanciale a strisce e friggetelo in una padella until it becomes crispy. Nel frattempo, cuocete la pasta in acqua salata. Sbattete le uova con il pecorino in una ciotola. Quando la pasta è cotta, scolatela e versatela nella padella con il guanciale. Togliete dal fuoco e aggiungete le uova, mescolando rapidamente.",
              questions: [
                {id: "celi_l_01", type: "choice", question: "Quanti grammi di spaghetti servono?", options: ["200 g", "300 g", "400 g", "500 g"], correct: 2, tip: "注意食材分量的准确性。"},
                {id: "celi_l_02", type: "choice", question: "Cosa si fa prima di cuocere la pasta?", options: ["Si prepara il sugo", "Si frigge il guanciale", "Si sbattono le uova", "Si taglia la pasta"], correct: 1, tip: "注意烹饪步骤的顺序。"}
              ]
            }
          ]
        },
        {
          id: "reading",
          name: "Lettura",
          nameCn: "阅读",
          duration: 40,
          passages: [
            {
              id: "celi_read_01",
              title: "Il risparmio energetico",
              text: "Il risparmio energetico è diventato un tema sempre più importante nella società moderna. Con l'aumento dei costi dell'energia e la crescente consapevolezza ambientale, sempre più persone cercano modi per ridurre i consumi.\n\nEsistono many modi semplici per risparmiare energia nella vita quotidiana. Ad esempio, si può abbassare il riscaldamento di un grado, spegnere le luci quando si esce da una stanza, usare lampadine a basso consumo e preferire la doccia al bagno.\n\nAnche le istituzioni pubbliche stanno promuovendo il risparmio energetico. Molti comuni offrono incentivi per l'installazione di pannelli solari e hanno introdotto norme più severe per l'isolamento termico degli edifici.",
              questions: [
                {id: "celi_r_01", type: "choice", question: "Perché il risparmio energetico è importante?", options: ["Solo per risparmiare soldi", "Per costi e ambiente", "Solo per ragioni ambientali", "Per legge"], correct: 1, tip: "注意双重原因。"},
                {id: "celi_r_02", type: "choice", question: "Cosa possono fare i comuni?", options: ["Solo offrire incentivi", "Solo introdurre norme", "Incentivi e norme", "Niente"], correct: 2, tip: "注意并列措施。"}
              ]
            }
          ]
        },
        {
          id: "grammar",
          name: "Grammatica e lessico",
          nameCn: "语法与词汇",
          duration: 30,
          questions: [
            {id: "celi_g_01", type: "choice", question: "Prima di ___ , chiamami.", options: ["partire", "partito", "partendo", "parta"], correct: 0, explanation: "介词 prima di 后接动词不定式。", tip: "记住固定搭配。"},
            {id: "celi_g_02", type: "choice", question: "È probabile che ___ presto.", options: ["viene", "verrà", "verrebbe", "venisse"], correct: 1, explanation: "表示可能的从句用直陈式。", tip: "区分可能性和虚拟式。"},
            {id: "celi_g_03", type: "choice", question: "Il film mi è ___ molto.", options: ["piaciuto", "piaciuta", "piaciuti", "piaciute"], correct: 1, explanation: "阳性单数名词用阴性形容词配合。", tip: "注意性数配合。"}
          ]
        },
        {
          id: "writing",
          name: "Scrittura",
          nameCn: "写作",
          duration: 40,
          tasks: [
            {
              id: "celi_w_01",
              type: "email",
              title: "Email informale",
              description: "Scrivi un'email di circa 150 parole a un amico per descrivere le tue vacanze estive.",
              wordCount: 150
            }
          ]
        },
        {
          id: "speaking",
          name: "Orale",
          nameCn: "口语",
          duration: 15,
          tasks: [
            {
              id: "celi_s_01",
              type: "conversation",
              title: "Conversazione guidata",
              description: "Parlare del proprio lavoro o studio e dei progetti futuri.",
              duration: 3
            }
          ]
        }
      ]
    },
    {
      id: "plida_b2_1",
      type: "PLIDA",
      level: "B2",
      title: "PLIDA B2 模拟考试 1",
      duration: 150,
      sections: [
        {
          id: "listening",
          name: "Ascolto e comprensione",
          nameCn: "听力理解",
          duration: 30,
          passages: [
            {
              id: "plida_list_01",
              transcript: "Comunicazione di servizio per tutti i passeggeri in partenza dal volo AZ1234 per Milano Linate. Il volo è in ritardo di due ore a causa delle condizioni meteorologiche avverse. Il nuovo orario di partenza è previsto per le ore 16:30. Vi invitiamo a recarvi al bancone della compagnia aerea per la registrazione.",
              questions: [
                {id: "plida_l_01", type: "choice", question: "Perché il volo è in ritardo?", options: ["Per un guasto", "Per il maltempo", "Per uno sciopero", "Per sovraccarico"], correct: 1, tip: "抓住关键词 condizioni meteorologiche。"},
                {id: "plida_l_02", type: "choice", question: "A che ora partirà il volo?", options: ["Alle 14:30", "Alle 16:30", "Alle 18:30", "Non partirà oggi"], correct: 1, tip: "注意新时间。"}
              ]
            }
          ]
        },
        {
          id: "reading",
          name: "Lettura e comprensione",
          nameCn: "阅读理解",
          duration: 40,
          passages: [
            {
              id: "plida_read_01",
              title: "La cultura del caffè in Italia",
              text: "Il caffè è una bevanda fondamentale nella vita quotidiana degli italiani. In Italia si beve caffè principalmente al bar, dove il espresso è la bevanda più richiesta. La pausa caffè è un momento di socializzazione importante.\n\nOgni regione ha le sue tradizioni. A Napoli, ad esempio, si prepara il caffè con la moka, una caffettiera tipica. A Roma, invece, si preferisce il caffè al bancone, bevuto in piedi rapidamente. Il cappuccino si beve principalmente la mattina, mai dopo pranzo.",
              questions: [
                {id: "plida_r_01", type: "choice", question: "Dove bevono caffè gli italiani?", options: ["A casa", "Al bar", "In ufficio", "Ovunque"], correct: 1, tip: "注意主要地点。"},
                {id: "plida_r_02", type: "choice", question: "Quando si beve il cappuccino?", options: ["Dopo pranzo", "Solo la sera", "La mattina", "Mai"], correct: 2, tip: "注意时间限制。"}
              ]
            }
          ]
        },
        {
          id: "grammar",
          name: "Strutture linguistiche",
          nameCn: "语言结构",
          duration: 30,
          questions: [
            {id: "plida_g_01", type: "choice", question: "Fammi ___ che hai ricevuto il messaggio.", options: ["sapere", "sapendo", "saper", "saputo"], correct: 0, explanation: "使役动词后接动词不定式。", tip: "记住固定用法。"},
            {id: "plida_g_02", type: "choice", question: "___ , uscirei.", options: ["Se piove", "Se piovesse", "Se piovesse", "Se piovuto"], correct: 1, explanation: "条件句中使用虚拟式过去时。", tip: "区分真实条件和假设。"}
          ]
        },
        {
          id: "writing",
          name: "Produzione scritta",
          nameCn: "写作",
          duration: 40,
          tasks: [
            {
              id: "plida_w_01",
              type: "letter",
              title: "Lettera",
              description: "Scrivi una lettera di 150-180 parole per candidarti a un corso di lingua italiana all'estero.",
              wordCount: 165
            }
          ]
        },
        {
          id: "speaking",
          name: "Produzione orale",
          nameCn: "口语",
          duration: 15,
          tasks: [
            {
              id: "plida_s_01",
              title: "Esposizione",
              description: "Presentazione di un argomento di attualità a scelta.",
              duration: 2
            }
          ]
        }
      ]
    }
  ]
};

window.MockExamData = window.MockExamData || {};
