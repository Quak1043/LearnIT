/* ============================================
 * 语法专项练习数据 - Italian B2 Grammar Practice
 * 通过 window.GrammarData 暴露
 * ============================================ */

window.GrammarData = {

  // ====== 语法分类树 ======
  categories: [
    {
      id: "congiuntivo",
      name: "虚拟式",
      nameIt: "Congiuntivo",
      icon: "🎭",
      description: "虚拟式现在时、未完成时、过去时与愈过去时，用于表达主观态度、意见、情感、怀疑与假设。",
      questionCount: 37
    },
    {
      id: "passato_remoto",
      name: "远过去时",
      nameIt: "Passato remoto",
      icon: "📜",
      description: "远过去时表示在遥远的过去已完成的事件，常用于叙事、传记与历史叙述。",
      questionCount: 20
    },
    {
      id: "periodo_ipotetico",
      name: "条件句",
      nameIt: "Periodo ipotetico",
      icon: "🔀",
      description: "条件句三型：现实型（reale）、可能型（possibile）、非现实型（irreale），涉及时态搭配。",
      questionCount: 20
    },
    {
      id: "pronomi_combinati",
      name: "代词组合",
      nameIt: "Pronomi combinati",
      icon: "🔗",
      description: "间接宾语代词与直接宾语代词（lo/la/li/le/ne）的组合形式，如 me lo, glielo, ce li 等。",
      questionCount: 20
    },
    {
      id: "forma_passiva",
      name: "被动语态",
      nameIt: "Forma passiva",
      icon: "🔄",
      description: "被动语态（essere/venire + 过去分词）、andare 表义务、si passivante 与 si riflessivo。",
      questionCount: 20
    },
    {
      id: "discorso_indiretto",
      name: "间接引语",
      nameIt: "Discorso indiretto",
      icon: "💬",
      description: "直接引语转间接引语：时态呼应（consecutio temporum）、人称与时间副词转换、疑问与命令句。",
      questionCount: 20
    },
    {
      id: "imperativo",
      name: "命令式",
      nameIt: "Imperativo",
      icon: "📣",
      description: "tu/Lei/noi/voi/Loro 命令式、否定命令式、与代词连用（dillo, glielo dia 等）。",
      questionCount: 20
    },
    {
      id: "trapassato",
      name: "过去完成时",
      nameIt: "Trapassato prossimo",
      icon: "⏳",
      description: "近愈过去时（trapassato prossimo）表示在另一过去动作之前已完成的动作。",
      questionCount: 20
    }
  ],

  // ====== 每个分类下的题目 ======
  questions: {

    // ---------- 虚拟式 Congiuntivo ----------
    congiuntivo: [
      {
        id: "cg_1",
        category: "congiuntivo",
        type: "fill",
        question: "Penso che lui ___ intelligente. (essere)",
        correct: "sia",
        explanation: "主句 penso（现在时）表观点，从句用虚拟式现在时。essere 第三人称单数虚拟式现在时为 sia。",
        grammarPoint: "congiuntivo_presente",
        tip: "主句现在时表观点/判断（penso, credo, immagino），从句用 congiuntivo presente。"
      },
      {
        id: "cg_2",
        category: "congiuntivo",
        type: "fill",
        question: "Spero che loro ___ presto. (arrivare)",
        correct: "arrivino",
        explanation: "sperare 表希望，后接 che 引导从句用虚拟式。arrivare 第三人称复数虚拟式现在时为 arrivino（-are 动词词尾 -i, -i, -i, -iamo, -iate, -ino）。",
        grammarPoint: "congiuntivo_presente",
        tip: "sperare, desiderare, volere 后的 che 从句用 congiuntivo presente。"
      },
      {
        id: "cg_3",
        category: "congiuntivo",
        type: "choice",
        question: "Benché ___, usciamo lo stesso. (piovere)",
        options: ["piove", "piova", "pioverà", "piovesse"],
        correct: 1,
        explanation: "benché（虽然）后用虚拟式。表示现在的情况用虚拟式现在时 piova；若表过去或非现实可用 piovesse。此处指当下情况，选 piova。",
        grammarPoint: "congiuntivo_presente",
        tip: "benché, sebbene, nonostante 总是接 congiuntivo；表当下用 presente，表过去/假设用 imperfetto。"
      },
      {
        id: "cg_4",
        category: "congiuntivo",
        type: "fill",
        question: "È necessario che tu ___ di più. (studiare)",
        correct: "studi",
        explanation: "è necessario che 为无人称句，触发虚拟式。studiare 第二人称单数虚拟式现在时为 studi。",
        grammarPoint: "congiuntivo_presente",
        tip: "无人称句 è necessario / è importante / è probabile che + congiuntivo presente。"
      },
      {
        id: "cg_5",
        category: "congiuntivo",
        type: "choice",
        question: "Credevo che Maria ___ a casa. (essere)",
        options: ["è", "sia", "fosse", "sarà"],
        correct: 2,
        explanation: "credevo 为过去时，按 consecutio temporum 从句需用虚拟式未完成时。essere 第三人称单数虚拟式未完成时为 fosse。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "主句为过去时（credevo, pensavo, ho detto），从句同时或之后的动作用 congiuntivo imperfetto。"
      },
      {
        id: "cg_6",
        category: "congiuntivo",
        type: "fill",
        question: "Se ___ tempo, viaggerei in Italia. (avere)",
        correct: "avessi",
        explanation: "非现实条件句（irreale）：se + 虚拟式未完成时 + 条件式现在时。avere 第一人称单数虚拟式未完成时为 avessi。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "irreale presente: se + congiuntivo imperfetto + condizionale presente。"
      },
      {
        id: "cg_7",
        category: "congiuntivo",
        type: "fill",
        question: "È probabile che loro ___ domani. (partire)",
        correct: "partano",
        explanation: "è probabile che 触发虚拟式。partire 第三人称复数虚拟式现在时为 partano（-ire 词尾 -a, -a, -a, -iamo, -iate, -ano）。",
        grammarPoint: "congiuntivo_presente",
        tip: "-ire 动词 congiuntivo presente 词尾为 -isca/-a 等两组；partire 属 -a 组：parta, partano。"
      },
      {
        id: "cg_8",
        category: "congiuntivo",
        type: "choice",
        question: "Ho paura che lui non ___ alla festa. (venire)",
        options: ["viene", "venga", "venisse", "verrà"],
        correct: 1,
        explanation: "ho paura che 表担忧，触发虚拟式现在时（当下担忧）。venire 第三人称单数虚拟式现在时为 venga。",
        grammarPoint: "congiuntivo_presente",
        tip: "表情感动词（temere, avere paura, essere felice, dispiacere）后用 congiuntivo。"
      },
      {
        id: "cg_9",
        category: "congiuntivo",
        type: "fill",
        question: "Prima che tu ___, aspettami. (partire)",
        correct: "parta",
        explanation: "prima che（之前）后用虚拟式现在时。partire 第三人称单数虚拟式现在时为 parta。",
        grammarPoint: "congiuntivo_presente",
        tip: "prima che, senza che, affinché, sebbene, benché 后接 congiuntivo presente。"
      },
      {
        id: "cg_10",
        category: "congiuntivo",
        type: "choice",
        question: "Senza che nessuno ___, me ne sono andato. (sapere)",
        options: ["sapeva", "sappia", "seppe", "sapesse"],
        correct: 1,
        explanation: "senza che（没有...就）后用虚拟式。sapere 第三人称单数虚拟式现在时为 sappia。",
        grammarPoint: "congiuntivo_presente",
        tip: "senza che, prima che, affinché 后用 congiuntivo presente。"
      },
      {
        id: "cg_11",
        category: "congiuntivo",
        type: "fill",
        question: "È meglio che voi ___ subito. (andare)",
        correct: "andiate",
        explanation: "è meglio che 为无人称句，触发虚拟式。andare 第二人称复数虚拟式现在时为 andiate。",
        grammarPoint: "congiuntivo_presente",
        tip: "è meglio, è necessario, è importante, è probabile 后接 che + congiuntivo。"
      },
      {
        id: "cg_12",
        category: "congiuntivo",
        type: "choice",
        question: "Chiunque ___ , sarà il benvenuto. (venire)",
        options: ["viene", "venga", "verrà", "venisse"],
        correct: 1,
        explanation: "chiunque（无论谁）后用虚拟式现在时。venire 第三人称单数虚拟式现在时为 venga。",
        grammarPoint: "congiuntivo_presente",
        tip: "chiunque, qualunque, dovunque 后接 congiuntivo presente。"
      },
      {
        id: "cg_13",
        category: "congiuntivo",
        type: "fill",
        question: "Voglio che tu ___ il regalo. (aprire)",
        correct: "apra",
        explanation: "volere che 表意愿，触发虚拟式。aprire 第三人称单数虚拟式现在时为 apra。",
        grammarPoint: "congiuntivo_presente",
        tip: "volere che, desiderare che, preferire che 后接 congiuntivo。"
      },
      {
        id: "cg_14",
        category: "congiuntivo",
        type: "choice",
        question: "Benché non ___ niente, ha accusato tutti. (sapere)",
        options: ["sapevo", "sappia", "seppe", "sapesse"],
        correct: 3,
        explanation: "benché 表「虽然」，后用虚拟式。指过去非现实情况用虚拟式未完成时 sapesse。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "benché + congiuntivo imperfetto 表过去非真实情况；presente 表现在。"
      },
      {
        id: "cg_15",
        category: "congiuntivo",
        type: "fill",
        question: "Se io ___ ricco, comprerei una villa. (essere)",
        correct: "fossi",
        explanation: "非现实条件句。essere 第一人称单数虚拟式未完成时为 fossi。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "irreale presente: se + congiuntivo imperfetto + condizionale presente。"
      },
      {
        id: "cg_16",
        category: "congiuntivo",
        type: "choice",
        question: "Sebbene ___ male, è andato a lavorare. (stare)",
        options: ["stava", "stia", "stesse", "starà"],
        correct: 2,
        explanation: "sebbene（虽然）后用虚拟式未完成时，表过去持续的状态。stare 虚拟式未完成时为 stesse。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "sebbene, benché + congiuntivo imperfetto 表过去持续的状态。"
      },
      {
        id: "cg_17",
        category: "congiuntivo",
        type: "fill",
        question: "Credevo che loro ___ il treno. (prendere)",
        correct: "prendessero",
        explanation: "主句过去时，从句用虚拟式未完成时。prendere 第三人称复数虚拟式未完成时为 prendessero。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "主句过去时（credevo, pensavo, speravo），从句同时动作用 congiuntivo imperfetto。"
      },
      {
        id: "cg_18",
        category: "congiuntivo",
        type: "choice",
        question: "Se tu ___ attento, non avresti sbagliato. (essere)",
        options: ["eri", "fossi", "saresti stato", "stavi"],
        correct: 1,
        explanation: "非现实过去条件句。essere 第二人称单数虚拟式未完成时为 fossi。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "irreale passato: se + congiuntivo imperfetto + condizionale passato。"
      },
      {
        id: "cg_19",
        category: "congiuntivo",
        type: "fill",
        question: "Speravo che voi ___ alla mia festa. (venire)",
        correct: "veniste",
        explanation: "主句过去时，从句用虚拟式未完成时。venire 第二人称复数虚拟式未完成时为 veniste。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "speravo, credevo, pensavo 后从句用 congiuntivo imperfetto。"
      },
      {
        id: "cg_20",
        category: "congiuntivo",
        type: "choice",
        question: "Quantunque ___ , non riuscì a finire. (lavorare)",
        options: ["lavorava", "lavorasse", "lavori", "lavorerà"],
        correct: 1,
        explanation: "quantunque（尽管，虽然）+ congiuntivo imperfetto，表过去未能实现。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "quantunque, comunque + congiuntivo imperfetto 表过去非现实。"
      },
      // ---------- 新增题目 (2026-08-25) ----------
      {
        id: "cg_21",
        category: "congiuntivo",
        type: "choice",
        question: "Prima che tu ___ , aspettami. (partire)",
        options: ["parti", "parta", "partisse", "partirai"],
        correct: 1,
        explanation: "prima che（不等…）后接虚拟式现在时。partire 第一人称单数虚拟式现在时为 parta。",
        grammarPoint: "congiuntivo_presente",
        tip: "prima che, affinché, senza che, dopo che + congiuntivo。"
      },
      {
        id: "cg_22",
        category: "congiuntivo",
        type: "choice",
        question: "Sembra che lui ___ malato. (essere)",
        options: ["è", "sia", "era", "fosse"],
        correct: 1,
        explanation: "sembra che（似乎…）表不确定的事实，后接虚拟式。主句现在时，从句用虚拟式现在时。",
        grammarPoint: "congiuntivo_presente",
        tip: "sembrare che, apparire che + congiuntivo，表观感而非事实。"
      },
      {
        id: "cg_23",
        category: "congiuntivo",
        type: "choice",
        question: "Bisogna che tutti ___ in orario. (arrivare)",
        options: ["arrivano", "arrivino", "arrivassero", "arriveranno"],
        correct: 1,
        explanation: "bisogna che（需要…）后接虚拟式。arrivare 第三人称复数虚拟式现在时为 arrivino。",
        grammarPoint: "congiuntivo_presente",
        tip: "bisognare che, occorrere che, essere necessario che + congiuntivo。"
      },
      {
        id: "cg_24",
        category: "congiuntivo",
        type: "choice",
        question: "Benché ___ , uscì lo stesso. (piovere)",
        options: ["piovesse", "fosse piovuto", "pioveva", "piove"],
        correct: 0,
        explanation: "benché（虽然，尽管）+ congiuntivo imperfetto，表过去让步。piovere 虚拟式未完成时为 piovesse。注意：benché 不与 semplice 结合使用。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "benché, sebbene, quantunque + congiuntivo imperfetto。"
      },
      {
        id: "cg_25",
        category: "congiuntivo",
        type: "choice",
        question: "Se ___ tempo, verrei. (avere)",
        options: ["avessi", "avrei", "avevo", "abbia"],
        correct: 0,
        explanation: "Se + congiuntivo imperfetto + condizionale presente，表非现实/不可能的条件。avessi 是 avere 的虚拟式未完成时。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "Se + congiuntivo imperfetto → 非现实条件句，表不可能或不太可能的情况。"
      },
      {
        id: "cg_26",
        category: "congiuntivo",
        type: "choice",
        question: "Bisogna che tu ___ subito dal medico. (andare)",
        options: ["vai", "vada", "andavi", "andrai"],
        correct: 1,
        explanation: "bisogna che 是无人称句，后接虚拟式现在时。andare 第三人称单数虚拟式现在时为 vada。",
        grammarPoint: "congiuntivo_presente",
        tip: "bisogna, occorre, è necessario 等无人称表达 + che + congiuntivo presente。"
      },
      {
        id: "cg_27",
        category: "congiuntivo",
        type: "fill",
        question: "Non è che io non lo ___ , ma non ho tempo. (capire)",
        correct: "capisca",
        explanation: "Non è che + congiuntivo 是一种婉转否定结构。capire 第三人称单数虚拟式现在时为 capisca。",
        grammarPoint: "congiuntivo_presente",
        tip: "Non è che... non + congiuntivo 表婉转否定，类似于英语 It's not that...。"
      },
      {
        id: "cg_28",
        category: "congiuntivo",
        type: "choice",
        question: "Senza che tu lo ___, lo sapevo già. (sapere)",
        options: ["sapevi", "sapessi", "sapesti", "sai"],
        correct: 1,
        explanation: "senza che + congiuntivo 表「没有...就...」。虚拟式未完成时表同时的假设/非现实。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "senza che + congiuntivo imperfetto 表示与主句动作同时发生但未发生的情况。"
      },
      {
        id: "cg_29",
        category: "congiuntivo",
        type: "fill",
        question: "Chiunque ___ , non aprire la porta. (suonare)",
        correct: "suoni",
        explanation: "chiunque（无论谁）后用虚拟式现在时。suonare 第三人称单数虚拟式现在时为 suoni。",
        grammarPoint: "congiuntivo_presente",
        tip: "chiunque, dovunque, comunque, qualunque 后用 congiuntivo presente。"
      },
      {
        id: "cg_30",
        category: "congiuntivo",
        type: "choice",
        question: "Avrei voluto che lui ___ più attento. (essere)",
        options: ["è", "fosse", "sia", "era"],
        correct: 1,
        explanation: "avrei voluto（过去式希望）后接虚拟式未完成时，表与现在事实相反的愿望。essere 虚拟式未完成时为 fosse。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "volere/bisognare 的过去式 + congiuntivo imperfetto，表与现在相反的愿望。"
      },
      {
        id: "cg_31",
        category: "congiuntivo",
        type: "fill",
        question: "Credevo che loro ____ già partiti quando sono arrivato.",
        correct: "fossero",
        explanation: "主句 Credevo 是过去时，从句动作在之前发生，需要用虚拟式愈过去时。essere 的虚拟式愈过去时复数第三人称为 fossero。",
        grammarPoint: "trapassato_prossimo",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_32",
        category: "congiuntivo",
        type: "fill",
        question: "Se ____ tempo, ti avrei aiutato.",
        correct: "avessi",
        explanation: "非现实过去条件句：se 从句用虚拟式愈过去时 avessi，主句用条件式过去时 avrei。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_33",
        category: "congiuntivo",
        type: "fill",
        question: "Non pensavo che Maria ____ già letto quel libro.",
        correct: "avesse",
        explanation: "主句为过去时，从句动作在之前完成，用虚拟式愈过去时。avere 第三人称单数为 avesse。",
        grammarPoint: "trapassato_prossimo",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_34",
        category: "congiuntivo",
        type: "fill",
        question: "Speravo che voi ____ venire alla mia festa.",
        correct: "foste",
        explanation: "主句 Speravo 为过去时，从句用虚拟式愈过去时。复数第二人称用 foste。",
        grammarPoint: "trapassato_prossimo",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_35",
        category: "congiuntivo",
        type: "fill",
        question: "Se non ____ piovuto, saremmo andati al mare.",
        correct: "fosse",
        explanation: "非现实过去条件句，se 从句用虚拟式愈过去时。天气动词 piovere 用 essere：fosse piovuto。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_36",
        category: "congiuntivo",
        type: "fill",
        question: "Mi sembrava strano che lui non ____ risposto al mio messaggio.",
        correct: "avesse",
        explanation: "主句过去时 + 从句动作在其之前，用虚拟式愈过去时。rispondere 用 avere：avesse risposto。",
        grammarPoint: "trapassato_prossimo",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      },
      {
        id: "cg_37",
        category: "congiuntivo",
        type: "fill",
        question: "Benché ____ già mangiato, aveva ancora fame.",
        correct: "avesse",
        explanation: "benché 引导让步从句，必须用虚拟式；过去语境用虚拟式愈过去时 avesse mangiato。",
        grammarPoint: "congiuntivo_trapassato",
        tip: "虚拟式愈过去时与过去条件句属 B2 高频考点，注意主句时态与从句时态的呼应。"
      }
    ],

    // ---------- 远过去时 Passato remoto ----------
    passato_remoto: [
      {
        id: "pr_1",
        category: "passato_remoto",
        type: "choice",
        question: "Dante ___ la Divina Commedia. (scrivere)",
        options: ["scriveva", "ha scritto", "scrisse", "scrive"],
        correct: 2,
        explanation: "历史/文学事件用远过去时。scrivere 远过去时第三人称单数不规则形式为 scrisse。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "-ere 动词常不规则：scrivere→scrissi, scrisse, scrissero；vedere→vidi, vide。"
      },
      {
        id: "pr_2",
        category: "passato_remoto",
        type: "fill",
        question: "Nel 1492, Colombo ___ l'America. (scoprire)",
        correct: "scoprì",
        explanation: "scoprire 远过去时第三人称单数为 scoprì（带重音区分 -isc- 类型）。完整变位：scoprii, scopristi, scoprì, scoprimmo, scopriste, scoprirono。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-ire 正常变位：-ii, -isti, -ì, -immo, -iste, -irono。注意第三人称单数带重音。"
      },
      {
        id: "pr_3",
        category: "passato_remoto",
        type: "choice",
        question: "Mio nonno ___ nel 1930. (nascere)",
        options: ["nasceva", "è nato", "nacque", "nasce"],
        correct: 2,
        explanation: "出生年份在叙事中用远过去时。nascere 第三人称单数远过去时不规则为 nacque。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "nascere→nacqui, nacque, nacquero；morire→mori, morì, morirono；vivere→visse, vissero。"
      },
      {
        id: "pr_4",
        category: "passato_remoto",
        type: "fill",
        question: "La Seconda Guerra Mondiale ___ nel 1945. (finire)",
        correct: "finì",
        explanation: "finire 远过去时第三人称单数为 finì（带重音）。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-ire 词尾：-ii, -isti, -ì, -immo, -iste, -irono。重音落在最后第二音节时写重音。"
      },
      {
        id: "pr_5",
        category: "passato_remoto",
        type: "choice",
        question: "Leonardo da Vinci ___ la Gioconda. (dipingere)",
        options: ["dipingeva", "ha dipinto", "dipinse", "dipinge"],
        correct: 2,
        explanation: "dipingere 远过去时第三人称单数不规则为 dipinse。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "-ngere 动词常 -inse/-insi 形式：dipingere→dipinsi, dipinse；vincere→vinsi, vinse；piangere→piansi, pianse。"
      },
      {
        id: "pr_6",
        category: "passato_remoto",
        type: "fill",
        question: "I Romani ___ molti acquedotti. (costruire)",
        correct: "costruirono",
        explanation: "costruire 远过去时第三人称复数为 costruirono。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-ire 第三人称复数远过去时词尾为 -irono。"
      },
      {
        id: "pr_7",
        category: "passato_remoto",
        type: "choice",
        question: "Galileo ___ le stelle con il telescopio. (osservare)",
        options: ["osservava", "ha osservato", "osservò", "osserva"],
        correct: 2,
        explanation: "osservare 远过去时第三人称单数为 osservò（带重音）。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-are 词尾：-ai, -asti, -ò, -ammo, -aste, -arono。第三人称单数带重音。"
      },
      {
        id: "pr_8",
        category: "passato_remoto",
        type: "fill",
        question: "Nonno ___ dieci anni fa. (morire)",
        correct: "morì",
        explanation: "morire 远过去时第三人称单数为 morì（不规则但常用）。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "morire→mori/morì 在第三人称单数和复数常带重音；北方口语中多用 è morto，文学中用 morì。"
      },
      {
        id: "pr_9",
        category: "passato_remoto",
        type: "choice",
        question: "I Romani ___ l'Impero. (cadere)",
        options: ["cadeva", "cadde", "è caduto", "caddero"],
        correct: 1,
        explanation: "历史事件用远过去时。cadere 远过去时第三人称单数为 cadde。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "cadere→caddi, cadde, caddtero；类似动词：stare→stette, ridere→rise。"
      },
      {
        id: "pr_10",
        category: "passato_remoto",
        type: "fill",
        question: "Dante ___ nel 1321. (morire)",
        correct: "morì",
        explanation: "历史人物死亡用远过去时。morire 远过去时第三人称单数为 morì。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "著名历史人物的生卒年用远过去时：morì, nacque 等。"
      },
      {
        id: "pr_11",
        category: "passato_remoto",
        type: "choice",
        question: "Michelangelo ___ la Cappella Sistina. (dipingere)",
        options: ["dipinse", "dipinge", "ha dipinto", "dipiniva"],
        correct: 0,
        explanation: "dipingere 远过去时第三人称单数为 dipinse。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "-ngere 动词：dipingere→dipinsi, dipinse；vincere→vinsi, vinse。"
      },
      {
        id: "pr_12",
        category: "passato_remoto",
        type: "fill",
        question: "Il professore ___ la lezione. (finire)",
        correct: "finì",
        explanation: "finire 远过去时第三人称单数为 finì。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-ire 动词远过去时：-ii, -isti, -ì, -immo, -iste, -irono。"
      },
      {
        id: "pr_13",
        category: "passato_remoto",
        type: "choice",
        question: "Marco ___ una lettera alla moglie. (scrivere)",
        options: ["scriveva", "ha scritto", "scrisse", "scriverà"],
        correct: 2,
        explanation: "叙事中特定事件用远过去时。scrivere 远过去时第三人称单数为 scrisse。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "scrivere→scrissi, scrisse, scrissero。"
      },
      {
        id: "pr_14",
        category: "passato_remoto",
        type: "fill",
        question: "Noi ___ il treno delle 8. (prendere)",
        correct: "prendemmo",
        explanation: "prendere 第一人称复数远过去时为 prendemmo。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "prendere→presi, prendesti, prese, prendemmo, prendeste, presero。"
      },
      {
        id: "pr_15",
        category: "passato_remoto",
        type: "choice",
        question: "Il film ___ alle 10. (cominciare)",
        options: ["cominciava", "ha cominciato", "cominciò", "comincia"],
        correct: 2,
        explanation: "叙事中特定时刻用远过去时。cominciare 远过去时第三人称单数为 cominciò。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-are 动词远过去时：-ai, -asti, -ò, -ammo, -aste, -arono。"
      },
      {
        id: "pr_16",
        category: "passato_remoto",
        type: "fill",
        question: "Loro ___ la verità. (sapere)",
        correct: "seppero",
        explanation: "sapere 远过去时第三人称复数为 seppero。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "sapere→seppi, seppe, seppero。注意与 sapere 直陈式现在时区分。"
      },
      {
        id: "pr_17",
        category: "passato_remoto",
        type: "choice",
        question: "La guerra ___ nel 1918. (finire)",
        options: ["finiva", "è finita", "finì", "finirebbe"],
        correct: 2,
        explanation: "历史年份用远过去时。finire 远过去时第三人称单数为 finì。",
        grammarPoint: "passato_remoto_regolare",
        tip: "历史事件+年份用 passato remoto。"
      },
      {
        id: "pr_18",
        category: "passato_remoto",
        type: "fill",
        question: "L'imperatore ___ molte battaglie. (vincere)",
        correct: "vinse",
        explanation: "vincere 远过去时第三人称单数为 vinse（不规则）。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "vincere→vinsi, vinse, finsero。注意与 vincere 现在时区分。"
      },
      {
        id: "pr_19",
        category: "passato_remoto",
        type: "choice",
        question: "Lei ___ tre lingue. (imparare)",
        options: ["imparava", "ha imparato", "imparò", "impara"],
        correct: 2,
        explanation: "imparare 远过去时第三人称单数为 imparò（带重音）。",
        grammarPoint: "passato_remoto_regolare",
        tip: "-are 远过去时：imparai, imparasti, imparò, impparammo, imparaste, impararono。"
      },
      {
        id: "pr_20",
        category: "passato_remoto",
        type: "fill",
        question: "Io ___ una decisione importante. (prendere)",
        correct: "presi",
        explanation: "prendere 第一人称单数远过去时为 presi。",
        grammarPoint: "passato_remoto_irregolare",
        tip: "prendere→presi, prendesti, prese, prendemmo, prendeste, presero。"
      }
    ],

    // ---------- 条件句 Periodo ipotetico ----------
    periodo_ipotetico: [
      {
        id: "pi_1",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___, prendo l'ombrello. (piovere)",
        options: ["piove", "pioverà", "piovesse", "pioggia"],
        correct: 0,
        explanation: "现实型条件句（reale）：se + 直陈式现在时，主句直陈式现在时/将来时。表普遍事实或可预期结果。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "reale: se + indicativo presente → indicativo presente/futuro。结果几乎必然发生。"
      },
      {
        id: "pi_2",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ soldi, comprerei una macchina. (avere)",
        correct: "avessi",
        explanation: "非现实型条件句（irreale presente）：se + 虚拟式未完成时 + 条件式现在时。avere 第一人称单数虚拟式未完成时为 avessi。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "irreale presente: se + congiuntivo imperfetto + condizionale presente。表现在不可能实现。"
      },
      {
        id: "pi_3",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ di più, avrei passato l'esame. (studiare)",
        correct: "avessi studiato",
        explanation: "非现实过去条件句（irreale passato）：se + 虚拟式愈过去时 + 条件式过去时。studiare 用 avere 作助动词，愈过去时为 avessi studiato。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "irreale passato: se + congiuntivo trapassato + condizionale passato。表过去未实现。"
      },
      {
        id: "pi_4",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ bel tempo domani, andremo al mare. (fare)",
        options: ["fa", "farà", "facesse", "faccia"],
        correct: 1,
        explanation: "现实型条件句未来型：se + 直陈式将来时 + 直陈式将来时。表未来可能发生的情况。farà 为 fare 将来时第三人称单数。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "reale futura: se + indicativo futuro + indicativo futuro。表未来现实假设。"
      },
      {
        id: "pi_5",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ volare, andrei in Italia subito. (potere)",
        correct: "potessi",
        explanation: "非现实型条件句。potere 第一人称单数虚拟式未完成时为 potessi。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "modal verb 在 congiuntivo imperfetto 中变位：potere→potessi, potesse；volere→volessi；dovere→dovessi。"
      },
      {
        id: "pi_6",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se lui ___ ieri, gli avrei risposto. (chiamare)",
        correct: "avesse chiamato",
        explanation: "非现实过去条件句。chiamare 用 avere，虚拟式愈过去时为 avesse chiamato。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "irreale passato 表过去未发生的事：se + trapassato congiuntivo。"
      },
      {
        id: "pi_7",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ ricco, viaggerei per il mondo. (essere)",
        options: ["sono", "fossi", "sarò", "fui"],
        correct: 1,
        explanation: "非现实现在条件句。essere 第一人称单数虚拟式未完成时为 fossi。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "essere 在 congiuntivo imperfetto：fossi, fossi, fosse, fossimo, foste, fossero。"
      },
      {
        id: "pi_8",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ troppo, stai male. (mangiare)",
        correct: "mangi",
        explanation: "现实型条件句表普遍事实：se + 直陈式现在时 + 直陈式现在时。mangiare 第二人称单数直陈式现在时为 mangi。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "reale 也可表普遍真理：se mangi troppo, stai male。两边都是 presente indicativo。"
      },
      {
        id: "pi_9",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ il treno, aspetterò il prossimo. (perdere)",
        options: ["perdi", "perderai", "perdessi", "perda"],
        correct: 1,
        explanation: "现实型条件句未来可能：se + 直陈式将来时 + 直陈式将来时。perdere 将来时为 perderai。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "reale futura: se + indicativo futuro + indicativo futuro。"
      },
      {
        id: "pi_10",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ il sole, andremo al parco. (splendere)",
        correct: "splenderà",
        explanation: "现实型条件句未来可能：se + 直陈式将来时。splendere 将来时为 splenderà。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "表未来可能：se + futuro + futuro。"
      },
      {
        id: "pi_11",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ di più, saresti più forte. (allenarsi)",
        options: ["ti allenavi", "ti alleneresti", "ti allenassi", "ti sei allenato"],
        correct: 2,
        explanation: "非现实过去条件句：se + 虚拟式愈过去时 + 条件式过去时。allenarsi 用 essere，愈过去时为 ti allenassi。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "irreale passato: se + congiuntivo trapassato + condizionale passato。"
      },
      {
        id: "pi_12",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se io ___ studiare, avrei trovato lavoro. (volere)",
        correct: "avessi voluto",
        explanation: "非现实过去条件句。volere 用 avere，虚拟式愈过去时为 avessi voluto。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "irreale passato: se + trapassato congiuntivo + condizionale passato。"
      },
      {
        id: "pi_13",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ la macchina, non saresti in ritardo. (prendere)",
        options: ["prendevi", "prendesti", "avessi preso", "hai preso"],
        correct: 2,
        explanation: "非现实过去条件句。prendere 用 avere，虚拟式愈过去时为 avessi preso。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "se + congiuntivo trapassato + condizionale passato。"
      },
      {
        id: "pi_14",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ attento, capiresti. (stare)",
        correct: "stai",
        explanation: "现实型条件句：se + 直陈式现在时。stare 第二人称单数现在时为 stai。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "reale presente: se + presente indicativo。"
      },
      {
        id: "pi_15",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ la pasta, prepariamo il sugo. (cuocere)",
        options: ["cuoci", "cuci", "cuocessi", "cuocerai"],
        correct: 0,
        explanation: "现实型条件句现在：se + 直陈式现在时。cuocere 直陈式现在时第二人称单数为 cuoci。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "cuocere 直陈式现在时特殊：cuocio, cuoci, cuoce。"
      },
      {
        id: "pi_16",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ in tempo, avresti vinto. (arrivare)",
        correct: "fossi arrivato",
        explanation: "非现实过去条件句。arrivare 用 essere，虚拟式愈过去时为 fossi arrivato。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "arrivare, partire, uscire 等用 essere：fossi + participio。"
      },
      {
        id: "pi_17",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ fame, mangia qualcosa. (avere)",
        options: ["hai", "avrai", "avessi", "abbi"],
        correct: 0,
        explanation: "现实型条件句表现实情况：se + 直陈式现在时。avere 直陈式现在时第二人称单数为 hai。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "现实型条件句两边都用直陈式：se hai fame, mangia。"
      },
      {
        id: "pi_18",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se ___ tardi, chiamami. (essere)",
        correct: "sei",
        explanation: "现实型条件句：se + 直陈式现在时。essere 第二人称单数现在时为 sei。",
        grammarPoint: "periodo_ipotetico_reale",
        tip: "现实型条件句可用于日常建议。"
      },
      {
        id: "pi_19",
        category: "periodo_ipotetico",
        type: "choice",
        question: "Se ___ il biglietto, potresti entrare. (avere)",
        options: ["avrai", "avessi", "avresti", "hai"],
        correct: 2,
        explanation: "非现实现在条件句表与现在事实相反。avresti 是 avere 条件式现在时。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "条件式现在时表与现在相反的结果：avresti, saresti 等。"
      },
      {
        id: "pi_20",
        category: "periodo_ipotetico",
        type: "fill",
        question: "Se mi ___ aiuto, finirei prima. (dare)",
        correct: "desse",
        explanation: "非现实现在条件句。dare 虚拟式未完成时第三人称单数为 desse。",
        grammarPoint: "periodo_ipotetico_irreale",
        tip: "dare 虚拟式未完成时：dessi, dessi, desse, dessimo, deste, dessero。"
      }
    ],

    // ---------- 代词组合 Pronomi combinati ----------
    pronomi_combinati: [
      {
        id: "pc_1",
        category: "pronomi_combinati",
        type: "choice",
        question: "Piero porta i fiori a Maria. → Piero ___ porta.",
        options: ["li", "gliele", "le", "glieli"],
        correct: 3,
        explanation: "i fiori = li（阳性复数直接宾语），a Maria = le（间接宾语）。组合时 le 变为 glie-，结果为 glieli。",
        grammarPoint: "pronomi_combinati",
        tip: "间宾 + 直宾组合：mi/ti/gli(le)/ci/vi/si + lo/la/li/le/ne → me lo, te lo, glielo, glieli, gliene 等。"
      },
      {
        id: "pc_2",
        category: "pronomi_combinati",
        type: "fill",
        question: "Devi dare il libro al professore. → Devi ___ dare.",
        correct: "glielo",
        explanation: "il libro = lo（阳性单数），al professore = gli（间接宾语）。组合为 glielo。",
        grammarPoint: "pronomi_combinati",
        tip: "gli + lo/la/li/le → glielo, gliela, glieli, gliele。a lui/a lei 都用 gli- 形式。"
      },
      {
        id: "pc_3",
        category: "pronomi_combinati",
        type: "fill",
        question: "Ci hanno detto la verità. → Ce ___ detta.",
        correct: "l'hanno",
        explanation: "ci → ce（组合前变形），la → l'（元音前省音）。结构：ce l' + hanno + detta（过去分词与直接宾语 la verità 性数一致）。",
        grammarPoint: "pronomi_combinati",
        tip: "组合代词放在助动词前；过去分词与直接宾语性数一致：la verità → detta。"
      },
      {
        id: "pc_4",
        category: "pronomi_combinati",
        type: "fill",
        question: "Marco mi regala un libro. → Marco ___ regala.",
        correct: "me lo",
        explanation: "mi → me（组合前变形），un libro → lo。组合为 me lo。",
        grammarPoint: "pronomi_combinati",
        tip: "mi, ti, ci, vi, si 在组合代词中变为 me, te, ce, ve, se（双写元音）。"
      },
      {
        id: "pc_5",
        category: "pronomi_combinati",
        type: "choice",
        question: "Mi hai prestato la penna. → Me ___ prestata.",
        options: ["l'hai", "hai", "la hai", "ti l'hai"],
        correct: 0,
        explanation: "mi → me，la → l'（元音前省音）。完整：Me l'hai prestata。",
        grammarPoint: "pronomi_combinati",
        tip: "直接宾语 la 在元音前可省音为 l'：me l'hai, te l'ho, gliel'ha。"
      },
      {
        id: "pc_6",
        category: "pronomi_combinati",
        type: "fill",
        question: "Porto una torta ai bambini. → ___ porto.",
        correct: "Gliela",
        explanation: "una torta = la，ai bambini = gli（现代意大利语中 a loro 也可用 gli）。组合为 gliela。句首大写：Gliela。",
        grammarPoint: "pronomi_combinati",
        tip: "现代意大利语 gli 代替 loro 用于间接宾语，可参与组合：a loro → gli。"
      },
      {
        id: "pc_7",
        category: "pronomi_combinati",
        type: "choice",
        question: "Voglio comprare del pane. → ___ comprare.",
        options: ["Ne voglio", "Voglio ne", "Lo voglio", "Ne mi voglio"],
        correct: 0,
        explanation: "del pane → ne（部分数量代词）。modal verb 结构中，代词可在变位动词前（ne voglio comprare）或附在不定式后（voglio comprarne）。",
        grammarPoint: "pronomi_combinati",
        tip: "modal verb + infinito：代词可放变位动词前（弱音形式）或附着不定式后（强音形式）。"
      },
      {
        id: "pc_8",
        category: "pronomi_combinati",
        type: "fill",
        question: "Ho dato le chiavi a Paolo. → Gliele ___ date.",
        correct: "ho",
        explanation: "le chiavi = le，a Paolo = gli。组合为 gliele。完成时结构：glie-le ho date（过去分词 date 与 le chiavi 阴性复数一致）。",
        grammarPoint: "pronomi_combinati",
        tip: "组合代词 + essere/avere + participio：代词在助动词前；过去分词与直接宾语性数一致。"
      },
      {
        id: "pc_9",
        category: "pronomi_combinati",
        type: "choice",
        question: "Do il libro a lui. → ___ do.",
        options: ["Glielo", "Gliela", "Glieli", "Gliele"],
        correct: 0,
        explanation: "il libro = lo，a lui = gli。组合为 glielo。句首大写：Glielo。",
        grammarPoint: "pronomi_combinati",
        tip: "gli + lo = glielo；句首大写。"
      },
      {
        id: "pc_10",
        category: "pronomi_combinati",
        type: "fill",
        question: "Racconto una storia ai bambini. → ___ racconto.",
        correct: "Gliela",
        explanation: "una storia = la，ai bambini = gli。组合为 gliela。",
        grammarPoint: "pronomi_combinati",
        tip: "gli + la = gliela；名词可省略性数标记。"
      },
      {
        id: "pc_11",
        category: "pronomi_combinati",
        type: "choice",
        question: "Hai dato i soldi a Maria? → ___ hai dati?",
        options: ["Gliele", "Glieli", "Le li", "Glielo"],
        correct: 1,
        explanation: "i soldi = li，a Maria = gli。组合为 glieli。",
        grammarPoint: "pronomi_combinati",
        tip: "gli + li = glieli；注意与阴性区分 gliele。"
      },
      {
        id: "pc_12",
        category: "pronomi_combinati",
        type: "fill",
        question: "Voglio mostrare le foto agli amici. → ___ voglio mostrare.",
        correct: "Gliele",
        explanation: "le foto = le，agli amici = gli。组合为 gliele。",
        grammarPoint: "pronomi_combinati",
        tip: "modal verb + infinito：代词可在动词前或附着不定式后。"
      },
      {
        id: "pc_13",
        category: "pronomi_combinati",
        type: "choice",
        question: "Devo dire la verità a tutti. → Devo ___ dire.",
        options: ["gliela", "glielo", "glieli", "gliene"],
        correct: 0,
        explanation: "la verità = la，a tutti = gli。组合为 gliela。",
        grammarPoint: "pronomi_combinati",
        tip: "glie- 形式不因直接宾语在元音前省音。"
      },
      {
        id: "pc_14",
        category: "pronomi_combinati",
        type: "fill",
        question: "L'ho vista ieri. → ___ ho vista ieri.",
        correct: "L'ho",
        explanation: "la → l'，元音前省音。l'ho 即 l' + ho。",
        grammarPoint: "pronomi_combinati",
        tip: "la 在元音前可省音为 l'：l'ho, l'ho vista。"
      },
      {
        id: "pc_15",
        category: "pronomi_combinati",
        type: "choice",
        question: "Vogliono del vino. → ___ vogliono.",
        options: ["Ne vogliono", "Vogliono ne", "Lo vogliono", "Gli vogliono"],
        correct: 0,
        explanation: "del vino = ne。部分数量代词 ne 在 modal verb 前。",
        grammarPoint: "pronomi_combinati",
        tip: "ne = 部分数量代词；位置在变位动词前或附着不定式后。"
      },
      {
        id: "pc_16",
        category: "pronomi_combinati",
        type: "fill",
        question: "Ho comprato tre mele. → ___ ho comprate.",
        correct: "Ne",
        explanation: "tre mele = ne。ne 在助动词前。",
        grammarPoint: "pronomi_combinati",
        tip: "ne 表示「其中一些」：ne ho comprate, ne ho mangiate。"
      },
      {
        id: "pc_17",
        category: "pronomi_combinati",
        type: "choice",
        question: "Puoi darmi il libro? → ___ puoi dare?",
        options: ["Me lo", "Lo me", "Me li", "Ti lo"],
        correct: 0,
        explanation: "mi → me，il libro = lo。组合为 me lo。",
        grammarPoint: "pronomi_combinati",
        tip: "mi, ti, ci, vi, si 在组合中变为 me, te, ce, ve, se。"
      },
      {
        id: "pc_18",
        category: "pronomi_combinati",
        type: "fill",
        question: "Ci hanno invitato alla festa. → ___ hanno invitato.",
        correct: "Ci",
        explanation: "ci（间接宾语我们）组合形式不变。Ci hanno 即 ci + hanno。",
        grammarPoint: "pronomi_combinati",
        tip: "ci, vi, si 在组合中不变（双写元音仅用于 ci/vi+lo/la 等）。"
      },
      {
        id: "pc_19",
        category: "pronomi_combinati",
        type: "choice",
        question: "Lui ha preso i libri. → Lui ___ presi.",
        options: ["li ha", "glieli ha", "ha li", "li son"],
        correct: 0,
        explanation: "i libri = li，单独直接宾语代词即可，无需组合。",
        grammarPoint: "pronomi_combinati",
        tip: "仅有直接宾语时用 lo/la/li/le，无需组合。"
      },
      {
        id: "pc_20",
        category: "pronomi_combinati",
        type: "fill",
        question: "Scrivo una lettera a te. → ___ scrivo.",
        correct: "Ti",
        explanation: "a te = ti。间接宾语代词单独使用。",
        grammarPoint: "pronomi_combinati",
        tip: "仅有间接宾语时用 mi/ti/gli/le/ci/vi/si。"
      }
    ],

    // ---------- 被动语态 Forma passiva ----------
    forma_passiva: [
      {
        id: "fp_1",
        category: "forma_passiva",
        type: "choice",
        question: "Il libro ___ da Dante. (scrivere)",
        options: ["è scritto", "fu scritto", "scriveva", "ha scritto"],
        correct: 1,
        explanation: "被动语态 = essere/venire + 过去分词。历史事件用远过去时被动：fu scritto（essere 远过去时 + scritto）。",
        grammarPoint: "forma_passiva",
        tip: "essere 远过去时：fui, fosti, fu, fummo, foste, furono。+ participio 性数一致。"
      },
      {
        id: "fp_2",
        category: "forma_passiva",
        type: "fill",
        question: "La pizza ___ dai ragazzi. (mangiare)",
        correct: "viene mangiata",
        explanation: "venire + 过去分词表被动（更正式，常用于现在/未完成）。la pizza 阴性单数 → mangiata。",
        grammarPoint: "forma_passiva",
        tip: "venire + participio 表被动更正式，常限于简单时态（presente, imperfetto, futuro）。"
      },
      {
        id: "fp_3",
        category: "forma_passiva",
        type: "choice",
        question: "In Italia ___ italiano. (parlare)",
        options: ["si parla", "si parlando", "parla", "è parlato"],
        correct: 0,
        explanation: "si passivante 用 si + 第三人称动词表被动含义，常用于泛指。italiano 单数 → si parla。",
        grammarPoint: "si_passivante",
        tip: "si passivante：si + verbo (3a persona) 主语在动词后；动词与真正主语性数一致。"
      },
      {
        id: "fp_4",
        category: "forma_passiva",
        type: "fill",
        question: "La casa ___ nel 1990. (costruire)",
        correct: "è stata costruita",
        explanation: "被动近过去时 = essere 近过去时 + 过去分词。la casa 阴性单数 → è stata + costruita。",
        grammarPoint: "forma_passiva",
        tip: "近过去时被动：è stato/è stata + participio（与主语性数一致）。"
      },
      {
        id: "fp_5",
        category: "forma_passiva",
        type: "choice",
        question: "I documenti ___ dal direttore. (firmare)",
        options: ["vengono firmati", "firmato", "si firma", "stanno firmato"],
        correct: 0,
        explanation: "venire 现在时被动。i documenti 阳性复数 → vengono + firmati。",
        grammarPoint: "forma_passiva",
        tip: "venire presente：vengo, vieni, viene, veniamo, venite, vengono。+ participio 性数一致。"
      },
      {
        id: "fp_6",
        category: "forma_passiva",
        type: "fill",
        question: "Il quadro ___ a un milione di euro. (vendere)",
        correct: "è stato venduto",
        explanation: "被动近过去时。il quadro 阳性单数 → è stato + venduto。",
        grammarPoint: "forma_passiva",
        tip: "阳性单数被动近过去时：è stato + participio 阳性单数。"
      },
      {
        id: "fp_7",
        category: "forma_passiva",
        type: "fill",
        question: "Queste scarpe ___ a mano. (lavare) — 使用 andare 表义务",
        correct: "vanno lavate",
        explanation: "andare + 过去分词表必要性/义务（即「必须被...」）。queste scarpe 阴性复数 → vanno + lavate。",
        grammarPoint: "forma_passiva",
        tip: "andare + participio = 表「应该/必须被...」。等同于 devono essere + participio。"
      },
      {
        id: "fp_8",
        category: "forma_passiva",
        type: "fill",
        question: "La lettera ___ ieri. (inviare)",
        correct: "è stata inviata",
        explanation: "被动近过去时。la lettera 阴性单数 → è stata + inviata。",
        grammarPoint: "forma_passiva",
        tip: "阴性单数被动近过去时：è stata + participio 阴性单数。"
      },
      {
        id: "fp_9",
        category: "forma_passiva",
        type: "choice",
        question: "Il problema ___ dal governo. (risolvere)",
        options: ["è risolto", "viene risolto", "sarà risolto", "risolve"],
        correct: 0,
        explanation: "被动近过去时。il problema 阳性单数 → è risolto。",
        grammarPoint: "forma_passiva",
        tip: "essere + participio 构成被动；过去分词与主语性数一致。"
      },
      {
        id: "fp_10",
        category: "forma_passiva",
        type: "fill",
        question: "La porta ___ dal vento. (aprire)",
        correct: "fu aperta",
        explanation: "被动远过去时。la porta 阴性单数 → fu + aperta。",
        grammarPoint: "forma_passiva",
        tip: "远过去时被动：essere 远过去时 + participio。"
      },
      {
        id: "fp_11",
        category: "forma_passiva",
        type: "choice",
        question: "Il museo ___ tutti i giorni. (visitare)",
        options: ["si visita", "si visitare", "visita", "è visitato"],
        correct: 0,
        explanation: "si passivante 表被动。il museo 单数 → si visita。",
        grammarPoint: "si_passivante",
        tip: "si passivante：si + 第三人称动词，主语在动词后。"
      },
      {
        id: "fp_12",
        category: "forma_passiva",
        type: "fill",
        question: "I documenti ___ in ufficio. (firmare) — 使用 si passivante",
        correct: "si firmano",
        explanation: "si passivante。i documenti 阳性复数 → si firmano。",
        grammarPoint: "si_passivante",
        tip: "复数主语配复数动词：si firmano, si leggono。"
      },
      {
        id: "fp_13",
        category: "forma_passiva",
        type: "choice",
        question: "Questo libro ___ a scuola. (leggere)",
        options: ["si legge", "si leggere", "legge", "è letto"],
        correct: 0,
        explanation: "si passivante 表泛指。questo libro 单数 → si legge。",
        grammarPoint: "si_passivante",
        tip: "si passivante 用于规则、说明、常识等。"
      },
      {
        id: "fp_14",
        category: "forma_passiva",
        type: "fill",
        question: "Le medicine ___ dal dottore. (prescrivere)",
        correct: "sono prescritte",
        explanation: "被动近过去时。le medicine 阴性复数 → sono + prescritte。",
        grammarPoint: "forma_passiva",
        tip: "阴性复数过去分词：prescritte, vendute, aperte。"
      },
      {
        id: "fp_15",
        category: "forma_passiva",
        type: "choice",
        question: "Il pranzo ___ dalla mamma. (cucinare)",
        options: ["viene cucinato", "cucinato", "è cucinare", "cucina"],
        correct: 0,
        explanation: "venire + 过去分词表被动，更正式。il pranzo 阳性单数 → viene cucinato。",
        grammarPoint: "forma_passiva",
        tip: "venire + participio 用于简单时态；essere 可用于所有时态。"
      },
      {
        id: "fp_16",
        category: "forma_passiva",
        type: "fill",
        question: "Gli studenti ___ dal professore. (interrogare)",
        correct: "saranno interrogati",
        explanation: "被动将来时。gli studenti 阳性复数 → saranno + interrogati。",
        grammarPoint: "forma_passiva",
        tip: "将来时被动：sarà/saranno + participio。"
      },
      {
        id: "fp_17",
        category: "forma_passiva",
        type: "choice",
        question: "Le scarpe ___ a mano. (lavare)",
        options: ["vanno lavate", "sono lavate", "vengono lavate", "lavano"],
        correct: 0,
        explanation: "andare + 过去分词表义务。le scarpe 阴性复数 → vanno + lavate。",
        grammarPoint: "forma_passiva",
        tip: "andare + participio = 必须/应该被...：vanno lavate = devono essere lavate。"
      },
      {
        id: "fp_18",
        category: "forma_passiva",
        type: "fill",
        question: "Il ponte ___ nel 1990. (costruire)",
        correct: "fu costruito",
        explanation: "被动远过去时。il ponte 阳性单数 → fu + costruito。",
        grammarPoint: "forma_passiva",
        tip: "远过去时被动：fu/furono + participio。"
      },
      {
        id: "fp_19",
        category: "forma_passiva",
        type: "choice",
        question: "In questa città ___ molto. (lavorare)",
        options: ["si lavora", "si lavorare", "lavora", "è lavorato"],
        correct: 0,
        explanation: "si passivante 表泛指/习惯。in questa città 地点状语，主语省略。",
        grammarPoint: "si_passivante",
        tip: "si passivante 可省略主语，表一般陈述。"
      },
      {
        id: "fp_20",
        category: "forma_passiva",
        type: "fill",
        question: "Le pareti ___ di bianco. (dipingere)",
        correct: "sono state dipinte",
        explanation: "被动近过去时。le pareti 阴性复数 → sono state + dipinte。",
        grammarPoint: "forma_passiva",
        tip: "阴性复数过去分词：dipinte, scritte, costruite。"
      }
    ],

    // ---------- 间接引语 Discorso indiretto ----------
    discorso_indiretto: [
      {
        id: "di_1",
        category: "discorso_indiretto",
        type: "fill",
        question: "Marco dice: \“Vado a casa.\” → Marco dice che ___ a casa.",
        correct: "va",
        explanation: "主句为现在时（dice），从句时态不变：vado → va；第一/二人称代词要转换为第三人称。",
        grammarPoint: "discorso_indiretto_presente",
        tip: "主句现在时（dice, dice che）：从句时态保持不变，仅人称转换。"
      },
      {
        id: "di_2",
        category: "discorso_indiretto",
        type: "choice",
        question: "Maria ha detto: \“Ho mangiato.\” → Maria ha detto che ___ mangiato.",
        options: ["ha", "aveva", "ho", "avevo"],
        correct: 1,
        explanation: "主句过去时（ha detto），从句近过去时 → 愈过去时：ho mangiato → aveva mangiato。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "主句过去时：passato prossimo → trapassato prossimo；presente → imperfetto。"
      },
      {
        id: "di_3",
        category: "discorso_indiretto",
        type: "fill",
        question: "Lui dice: \“Studia!\” → Lui dice di ___.",
        correct: "studiare",
        explanation: "直接命令式转间接引语时用 di + 不定式。studia（命令）→ di studiare。",
        grammarPoint: "discorso_indiretto_imperativo",
        tip: "命令式 → di + infinito（肯定）；non + di + infinito（否定）。"
      },
      {
        id: "di_4",
        category: "discorso_indiretto",
        type: "choice",
        question: "Lei ha chiesto: \“Dove vai?\” → Lei ha chiesto dove ___.",
        options: ["vai", "andavi", "vado", "andrai"],
        correct: 1,
        explanation: "主句过去时，从句现在时 → 未完成时：vai → andavi。特殊疑问句用疑问词（dove）引导。",
        grammarPoint: "discorso_indiretto_domanda",
        tip: "直接疑问句 → 间接疑问句：用疑问词（dove, quando, come）引导，时态遵循 consecutio temporum。"
      },
      {
        id: "di_5",
        category: "discorso_indiretto",
        type: "fill",
        question: "Ho detto: \“Partirò domani.\” → Ho detto che ___ partito il giorno dopo.",
        correct: "sarei",
        explanation: "主句过去时，从句将来时 → 条件式过去时（前将来）：partirò → sarei partito；时间副词 domani → il giorno dopo。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "主句过去时：futuro → condizionale passato；时间/地点副词也变化（domani→il giorno dopo, oggi→quel giorno）。"
      },
      {
        id: "di_6",
        category: "discorso_indiretto",
        type: "choice",
        question: "Mi ha domandato: \“Hai tempo?\” → Mi ha domandato se ___ tempo.",
        options: ["ho", "avevo", "hai", "abbia"],
        correct: 1,
        explanation: "是非疑问句用 se 引导；主句过去时，现在时 → 未完成时：hai → avevo。",
        grammarPoint: "discorso_indiretto_domanda",
        tip: "Sì/No 问句 → se + 间接引语；时态按 consecutio temporum 调整。"
      },
      {
        id: "di_7",
        category: "discorso_indiretto",
        type: "fill",
        question: "Lui dice: \“Non posso venire.\” → Lui dice che non ___ venire.",
        correct: "può",
        explanation: "主句现在时（dice），从句时态不变：posso → può；人称转换。",
        grammarPoint: "discorso_indiretto_presente",
        tip: "主句现在时：从句时态不变，仅人称和指示词转换。"
      },
      {
        id: "di_8",
        category: "discorso_indiretto",
        type: "choice",
        question: "Hanno detto: \“Eravamo stanchi.\” → Hanno detto che ___ stanchi.",
        options: ["eravamo", "erano", "sono", "sono stati"],
        correct: 1,
        explanation: "主句过去时，未完成时保持未完成时但人称转换：eravamo → erano（第三人称复数）。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "imperfetto 在间接引语中通常保持 imperfetto；人称按主语转换。"
      },
      {
        id: "di_9",
        category: "discorso_indiretto",
        type: "fill",
        question: "Mario ha detto: \“Vado al cinema.\” → Mario ha detto che ___ al cinema.",
        correct: "andava",
        explanation: "主句过去时（ha detto），从句现在时 → 未完成时：vado → andava。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "presente → imperfetto in passato：vado → andava。"
      },
      {
        id: "di_10",
        category: "discorso_indiretto",
        type: "choice",
        question: "Lei ha chiesto: \“Che ore sono?\” → Lei ha chiesto che ore ___. ",
        options: ["sono", "erano", "furono", "saranno"],
        correct: 1,
        explanation: "主句过去时，特殊疑问句时态后移：sono → erano。",
        grammarPoint: "discorso_indiretto_domanda",
        tip: "间接疑问句：时态按 consecutio temporum 调整。"
      },
      {
        id: "di_11",
        category: "discorso_indiretto",
        type: "fill",
        question: "Ha detto: \“Tornerò domani.\” → Ha detto che ___ tornato il giorno dopo.",
        correct: "sarebbe",
        explanation: "主句过去时，将来回 → 条件式过去时：tornerò → sarebbe tornato。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "futuro → condizionale passato in passato。"
      },
      {
        id: "di_12",
        category: "discorso_indiretto",
        type: "choice",
        question: "Mi ha chiesto: \“Perché piangi?\” → Mi ha chiesto perché ___. ",
        options: ["piangevo", "piange", "piangerò", "pianga"],
        correct: 0,
        explanation: "主句过去时，piangi → piangevo（未完成时）。",
        grammarPoint: "discorso_indiretto_domanda",
        tip: "特殊疑问句保留疑问词，时态后移。"
      },
      {
        id: "di_13",
        category: "discorso_indiretto",
        type: "fill",
        question: "Lui dice: \“Non ho fame.\” → Lui dice che non ___ fame.",
        correct: "ha",
        explanation: "主句现在时，从句时态不变：ho → ha；人称转换。",
        grammarPoint: "discorso_indiretto_presente",
        tip: "主句现在时：从句时态不变，仅人称转换。"
      },
      {
        id: "di_14",
        category: "discorso_indiretto",
        type: "choice",
        question: "Ho saputo: \“Lui è partito.\” → Ho saputo che ___. ",
        options: ["è partito", "era partito", "era", "fu partito"],
        correct: 1,
        explanation: "主句过去时，passato prossimo → trapassato prossimo：è partito → era partito。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "passato prossimo → trapassato prossimo。"
      },
      {
        id: "di_15",
        category: "discorso_indiretto",
        type: "fill",
        question: "Ha gridato: \“Aiuto!\” → Ha gridato di ___. ",
        correct: "aiutare",
        explanation: "直接命令式转间接用 di + 不定式。aiuto → di aiutare。",
        grammarPoint: "discorso_indiretto_imperativo",
        tip: "命令式 → di + infinito（肯定）；non di + infinito（否定）。"
      },
      {
        id: "di_16",
        category: "discorso_indiretto",
        type: "choice",
        question: "Hai chiesto: \“Vieni con me?\” → Hai chiesto se ___ con te.",
        options: ["vieni", "venivi", "verrai", "venissi"],
        correct: 1,
        explanation: "主句过去时，现在时 → 未完成时：vieni → venivi。",
        grammarPoint: "discorso_indiretto_domanda",
        tip: "se + 从句；时态后移。"
      },
      {
        id: "di_17",
        category: "discorso_indiretto",
        type: "fill",
        question: "Dice: \“Ieri ero al mare.\” → Dice che ieri ___ al mare.",
        correct: "era",
        explanation: "主句现在时，imperfetto → imperfetto（时态不变），人称转换：ero → era。",
        grammarPoint: "discorso_indiretto_presente",
        tip: "主句现在时：imperfetto 保持 imperfetto，仅人称变。"
      },
      {
        id: "di_18",
        category: "discorso_indiretto",
        type: "choice",
        question: "Lei ha risposto: \“Non lo so.\” → Lei ha risposto che non lo ___. ",
        options: ["sa", "sapeva", "sape", "saperà"],
        correct: 0,
        explanation: "主句过去时，但 so（知道）表状态保持现在时：non lo sa。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "部分动词（sapere, conoscere）表状态时可用 presente。"
      },
      {
        id: "di_19",
        category: "discorso_indiretto",
        type: "fill",
        question: "Ha promesso: \“Ti aiuterò.\” → Ha promesso che ti ___.",
        correct: "avrebbe aiutato",
        explanation: "主句过去时，将来回 → 条件式过去时：ti aiuterò → ti avrebbe aiutato。",
        grammarPoint: "discorso_indiretto_passato",
        tip: "futuro → condizionale passato：aiuterò → avrebbe aiutato。"
      },
      {
        id: "di_20",
        category: "discorso_indiretto",
        type: "choice",
        question: "Hanno urlato: \“Non fate rumore!\” → Hanno urlato di non ___ rumore.",
        options: ["fare", "fatto", "faceva", "fareste"],
        correct: 0,
        explanation: "否定命令式转间接：non + 命令式 → di non + infinito。",
        grammarPoint: "discorso_indiretto_imperativo",
        tip: "否定命令：di non + infinito。"
      }
    ],

    // ---------- 命令式 Imperativo ----------
    imperativo: [
      {
        id: "im_1",
        category: "imperativo",
        type: "fill",
        question: "(Tu) ___ qui! (venire)",
        correct: "vieni",
        explanation: "tu 命令式。venire 的 tu 命令式为 vieni（不规则，来自虚拟式现在时词根）。",
        grammarPoint: "imperativo",
        tip: "venire 命令式：vieni, venga, veniamo, venite, vengano。tu 形式与 presente indicativo 同形。"
      },
      {
        id: "im_2",
        category: "imperativo",
        type: "choice",
        question: "(Lei) ___ pure! (entrare)",
        options: ["entra", "entri", "entrare", "entrate"],
        correct: 1,
        explanation: "Lei（正式单数）命令式用虚拟式现在时第三人称单数：entri。",
        grammarPoint: "imperativo",
        tip: "Lei/Loro 命令式 = congiuntivo presente 3a persona：entri, entrino。"
      },
      {
        id: "im_3",
        category: "imperativo",
        type: "fill",
        question: "(Noi) ___ presto! (andare)",
        correct: "andiamo",
        explanation: "noi 命令式 = 直陈式现在时第一人称复数：andiamo。",
        grammarPoint: "imperativo",
        tip: "noi 命令式与 indicativo presente noi 同形：andiamo, mangiamo, parliamo。"
      },
      {
        id: "im_4",
        category: "imperativo",
        type: "choice",
        question: "(Voi) ___ il libro! (leggere)",
        options: ["leggete", "leggere", "leggi", "leggono"],
        correct: 0,
        explanation: "voi 命令式 = 直陈式现在时第二人称复数：leggete。",
        grammarPoint: "imperativo",
        tip: "voi 命令式与 indicativo presente voi 同形：leggete, mangiate, parlate。"
      },
      {
        id: "im_5",
        category: "imperativo",
        type: "fill",
        question: "(Tu) non ___ rumore! (fare)",
        correct: "fare",
        explanation: "tu 否定命令式用 infinito（不定式）：non fare。注意：肯定命令式是 fa'，否定式用 non + infinito。",
        grammarPoint: "imperativo_negativo",
        tip: "tu 否定命令式 = non + infinito。其他人物（Lei, noi, voi）否定命令式 = non + 命令式。"
      },
      {
        id: "im_6",
        category: "imperativo",
        type: "fill",
        question: "(Tu) ___ la porta! (chiudere)",
        correct: "chiudi",
        explanation: "tu 命令式 = 直陈式现在时第二人称单数（多数动词）：chiudi。",
        grammarPoint: "imperativo",
        tip: "tu 命令式 = presente indicativo tu（仅 5 个动词例外：avere, essere, sapere, stare, dire 及 -are 部分缩略如 andare→va'）。"
      },
      {
        id: "im_7",
        category: "imperativo",
        type: "choice",
        question: "(Lei) ___ attenzione! (fare)",
        options: ["faccia", "fa", "fare", "fai"],
        correct: 0,
        explanation: "Lei 命令式 = congiuntivo presente 3a persona singolare。fare → faccia。",
        grammarPoint: "imperativo",
        tip: "fare 命令式：fa' (tu), faccia (Lei), facciamo (noi), fate (voi), facciano (Loro)。"
      },
      {
        id: "im_8",
        category: "imperativo",
        type: "fill",
        question: "(Tu) ___ a Maria! (dirlo) — 句首大写",
        correct: "Dillo",
        explanation: "tu 命令式 + 直接宾语代词 lo 附着在动词后：di' + lo = dillo。di' 是 dire 的 tu 命令式（省音形式）。句首大写为 Dillo。",
        grammarPoint: "imperativo_pronomi",
        tip: "命令式 + 代词：肯定式附着在动词后（dillo, fammi, diamolo）；否定式可在前或后（non lo dire/non dirlo）。"
      },
      {
        id: "im_9",
        category: "imperativo",
        type: "choice",
        question: "(Lei) ___ il libro! (leggere)",
        options: ["leggi", "legga", "leggere", "leggete"],
        correct: 1,
        explanation: "Lei 命令式 = congiuntivo presente 3a persona singolare。leggere → legga。",
        grammarPoint: "imperativo",
        tip: "Lei 命令式：legga, legga, legga, leggiamo, leggiate, leggano。"
      },
      {
        id: "im_10",
        category: "imperativo",
        type: "fill",
        question: "(Voi) ___ in fretta! (andare)",
        correct: "andate",
        explanation: "voi 命令式 = 直陈式现在时第二人称复数：andate。",
        grammarPoint: "imperativo",
        tip: "voi 命令式与 indicativo presente voi 同形：andate, mangiate, partite。"
      },
      {
        id: "im_11",
        category: "imperativo",
        type: "choice",
        question: "(Noi) ___ il problema! (risolvere)",
        options: ["risolviamo", "risolvere", "risolve", "risolvono"],
        correct: 0,
        explanation: "noi 命令式 = 直陈式现在时第一人称复数：risolviamo。",
        grammarPoint: "imperativo",
        tip: "noi 命令式：parliamo, mangiamo, risolviamo。"
      },
      {
        id: "im_12",
        category: "imperativo",
        type: "fill",
        question: "(Tu) non ___ tardi! (arrivare)",
        correct: "arrivare",
        explanation: "tu 否定命令式：non + infinito。arrivare 不定式。",
        grammarPoint: "imperativo_negativo",
        tip: "tu 否定命令式 = non + infinito。"
      },
      {
        id: "im_13",
        category: "imperativo",
        type: "choice",
        question: "(Lei) non ___ rumore! (fare)",
        options: ["fare", "fa", "faccia", "facendo"],
        correct: 2,
        explanation: "Lei 否定命令式：non + 命令式。fare → faccia。",
        grammarPoint: "imperativo_negativo",
        tip: "Lei 否定命令式：non + congiuntivo presente。"
      },
      {
        id: "im_14",
        category: "imperativo",
        type: "fill",
        question: "(Voi) non ___ in ufficio! (fumare)",
        correct: "fumate",
        explanation: "voi 否定命令式：non + 命令式。fumare → fumate。",
        grammarPoint: "imperativo_negativo",
        tip: "voi 否定命令式：non + 命令式（与肯定式同形）。"
      },
      {
        id: "im_15",
        category: "imperativo",
        type: "choice",
        question: "(Tu) ___ il pranzo! (cuocere)",
        options: ["cuoci", "cuocere", "cuocendo", "cuocesti"],
        correct: 0,
        explanation: "tu 命令式多数与 presente indicativo 同形。cuocere → cuoci。",
        grammarPoint: "imperativo",
        tip: "cuocere 命令式不规则：cuocio, cuoci, cuoce。"
      },
      {
        id: "im_16",
        category: "imperativo",
        type: "fill",
        question: "(Lei) ___attenzione al traffico! (fare)",
        correct: "Faccia",
        explanation: "Lei 命令式 = congiuntivo presente 3a persona。fare → faccia。句首大写：Faccia。",
        grammarPoint: "imperativo",
        tip: "Lei 命令式与 congiuntivo presente 同形。"
      },
      {
        id: "im_17",
        category: "imperativo",
        type: "choice",
        question: "(Tu) ___ presto! (essere)",
        options: ["essere", "sei", "sii", "sei stato"],
        correct: 2,
        explanation: "essere tu 命令式不规则为 sii。",
        grammarPoint: "imperativo",
        tip: "essere tu 命令式特殊：sii；其他：sii, sia, siamo, siate, siano。"
      },
      {
        id: "im_18",
        category: "imperativo",
        type: "fill",
        question: "(Tu) ___ pazzo! (diventare)",
        correct: "diventa",
        explanation: "tu 命令式 = 直陈式现在时第二人称单数。diventare → diventa。",
        grammarPoint: "imperativo",
        tip: "多数动词 tu 命令式 = presente indicativo tu。"
      },
      {
        id: "im_19",
        category: "imperativo",
        type: "choice",
        question: "(Loro) ___ il modulo! (compilare)",
        options: ["compilate", "compilino", "compilare", "compila"],
        correct: 1,
        explanation: "Loro 命令式 = congiuntivo presente 3a persona plurale。compilare → compilino。",
        grammarPoint: "imperativo",
        tip: "Loro 命令式：compilino, mangino, leggano。"
      },
      {
        id: "im_20",
        category: "imperativo",
        type: "fill",
        question: "(Noi) ___ insieme! (lavorare)",
        correct: "lavoriamo",
        explanation: "noi 命令式 = 直陈式现在时第一人称复数。lavorare → lavoriamo。",
        grammarPoint: "imperativo",
        tip: "noi 命令式与 indicativo presente noi 同形。"
      }
    ],

    // ---------- 过去完成时 Trapassato prossimo ----------
    trapassato: [
      {
        id: "tp_1",
        category: "trapassato",
        type: "fill",
        question: "Quando sono arrivato, il treno già ___. (partire)",
        correct: "era partito",
        explanation: "近愈过去时表示在过去某时间点之前已完成的动作。partire 用 essere 作助动词：era partito。",
        grammarPoint: "trapassato_prossimo",
        tip: "trapassato prossimo = imperfetto di essere/avere + participio。"
      },
      {
        id: "tp_2",
        category: "trapassato",
        type: "choice",
        question: "Ho mangiato dopo che ___ i compiti. (finire)",
        options: ["ho finito", "avevo finito", "finito", "avevo"],
        correct: 1,
        explanation: "finire 用 avere 作助动词：avevo + finito。表「在另一过去动作之前完成的动作」。",
        grammarPoint: "trapassato_prossimo",
        tip: "多数及物动词用 avere 作助动词：avevo/avevi/aveva + participio。"
      },
      {
        id: "tp_3",
        category: "trapassato",
        type: "fill",
        question: "Maria ___ molto prima dell'esame. (studiare)",
        correct: "aveva studiato",
        explanation: "studiare 用 avere：aveva + studiato。",
        grammarPoint: "trapassato_prossimo",
        tip: "trapassato prossimo 用于「过去的过去」：在过去另一动作之前完成的动作。"
      },
      {
        id: "tp_4",
        category: "trapassato",
        type: "choice",
        question: "Quando ho chiamato, lui già ___. (uscire)",
        options: ["è uscito", "usciva", "era uscito", "ha uscito"],
        correct: 2,
        explanation: "uscire 用 essere：era + uscito。",
        grammarPoint: "trapassato_prossimo",
        tip: "不及物运动动词（andare, venire, uscire, entrare, partire 等）用 essere。"
      },
      {
        id: "tp_5",
        category: "trapassato",
        type: "fill",
        question: "Non ___ mai visto quel film prima di ieri. (io/vedere)",
        correct: "avevo",
        explanation: "vedere 用 avere：avevo + visto。完整结构：non avevo mai visto。",
        grammarPoint: "trapassato_prossimo",
        tip: "non... mai 在 trapassato 中表「过去某时点前从未发生过」。"
      },
      {
        id: "tp_6",
        category: "trapassato",
        type: "fill",
        question: "Dopo che Maria ___ la casa, siamo usciti. (pulire)",
        correct: "aveva pulito",
        explanation: "dopo che + trapassato prossimo 表先发生的动作。pulire 用 avere：aveva + pulito。",
        grammarPoint: "trapassato_prossimo",
        tip: "dopo che 后常用 trapassato prossimo 表「之后」动作之前的完成。"
      },
      {
        id: "tp_7",
        category: "trapassato",
        type: "fill",
        question: "Avevamo ___ prima di andare al cinema. (mangiare)",
        correct: "mangiato",
        explanation: "mangiare 用 avere：avevamo + mangiato。仅需填过去分词。",
        grammarPoint: "trapassato_prossimo",
        tip: "trapassato prossimo = avevo/ero + participio；过去分词与主语性数一致（essere 助动词时）。"
      },
      {
        id: "tp_8",
        category: "trapassato",
        type: "choice",
        question: "Quando sono arrivato a casa, i bambini già ___. (addormentarsi)",
        options: ["si sono addormentati", "si addormentavano", "si erano addormentati", "avevano addormentati"],
        correct: 2,
        explanation: "addormentarsi 用 essere，反身代词 si 保留：si erano + addormentati（阳性复数）。",
        grammarPoint: "trapassato_prossimo",
        tip: "反身动词用 essere，过去分词与主语性数一致；si 在助动词前。"
      },
      {
        id: "tp_9",
        category: "trapassato",
        type: "fill",
        question: "Prima di telefonarti, ___ già mangiato. (io/avere)",
        correct: "avevo",
        explanation: "prima di + trapassato 表「之前已完成」。avere 愈过去时第一人称单数：avevo。",
        grammarPoint: "trapassato_prossimo",
        tip: "prima di 后接 trapassato 表「在...之前已完成」。"
      },
      {
        id: "tp_10",
        category: "trapassato",
        type: "choice",
        question: "Dopo che ___ la valigia, sono partito. (fare)",
        options: ["faceva", "fece", "aveva fatto", "ha fatto"],
        correct: 2,
        explanation: "dopo che + trapassato 表「之后」动作之前的完成。avere → aveva fatto。",
        grammarPoint: "trapassato_prossimo",
        tip: "dopo che + trapassato = 先发生的动作。"
      },
      {
        id: "tp_11",
        category: "trapassato",
        type: "fill",
        question: "Quando l'ho incontrata, lei già ___. (partire)",
        correct: "era partita",
        explanation: "partire 用 essere，愈过去时：era + partita（阴性单数）。",
        grammarPoint: "trapassato_prossimo",
        tip: "阴性单数过去分词：partita, uscita, arrivata。"
      },
      {
        id: "tp_12",
        category: "trapassato",
        type: "choice",
        question: "Non ___ mai visto un film così bello. (io/vedere)",
        options: ["ho visto", "avevo visto", "vedevo", "vedevo mai"],
        correct: 1,
        explanation: "non... mai + trapassato 表「过去某时前从未」。vedere → avevo visto。",
        grammarPoint: "trapassato_prossimo",
        tip: "non + trapassato + mai = 之前从未。"
      },
      {
        id: "tp_13",
        category: "trapassato",
        type: "fill",
        question: "Appena ___ , ho cominciato a lavorare. (arrivare)",
        correct: "era",
        explanation: "appena + trapassato 表「一...就」。arrivare 用 essere：era。",
        grammarPoint: "trapassato_prossimo",
        tip: "appena + trapassato = 一...就...（过去）。"
      },
      {
        id: "tp_14",
        category: "trapassato",
        type: "choice",
        question: "Quando siamo usciti, ___ già piovuto. (avere)",
        options: ["aveva", "ha", "ebbe", "aveva avuto"],
        correct: 0,
        explanation: "天气动词用 avere。piovere → aveva piovuto。",
        grammarPoint: "trapassato_prossimo",
        tip: "天气动词（piovere, nevicare）可用 avere。"
      },
      {
        id: "tp_15",
        category: "trapassato",
        type: "fill",
        question: "Loro ___ in ufficio prima di me. (arrivare)",
        correct: "erano arrivati",
        explanation: "arrivare 用 essere，愈过去时：erano + arrivati（阳性复数）。",
        grammarPoint: "trapassato_prossimo",
        tip: "阳性复数过去分词：arrivati, partiti, usciti。"
      },
      {
        id: "tp_16",
        category: "trapassato",
        type: "choice",
        question: "Prima che tu ___, avevo finito tutto. (arrivare)",
        options: ["arrivavi", "arrivassi", "arrivasti", "sarai arrivato"],
        correct: 1,
        explanation: "prima che（在…之前）后必须用虚拟式。arrivare 虚拟式未完成时第二人称单数为 arrivassi。",
        grammarPoint: "congiuntivo_imperfetto",
        tip: "prima che + congiuntivo（虚拟式常用未完成时）。"
      },
      {
        id: "tp_17",
        category: "trapassato",
        type: "fill",
        question: "Noi ___ la casa prima dell'inverno. (vendere)",
        correct: "avevamo venduto",
        explanation: "vendere 用 avere：第一人称复数愈过去时为 avevamo venduto。",
        grammarPoint: "trapassato_prossimo",
        tip: "avevamo, avevate + participio。"
      },
      {
        id: "tp_18",
        category: "trapassato",
        type: "choice",
        question: "Quando ho aperto la porta, il gatto ___. (scappare)",
        options: ["scappava", "è scappato", "era scappato", "fuggiva"],
        correct: 2,
        explanation: "scappare 用 essere，愈过去时：era + scappato。",
        grammarPoint: "trapassato_prossimo",
        tip: "scappare, fuggire 用 essere。"
      },
      {
        id: "tp_19",
        category: "trapassato",
        type: "fill",
        question: "Lei ___ il dottore prima di chiamare l'ambulanza. ( vedere)",
        correct: "aveva visto",
        explanation: "vedere 用 avere：aveva + visto。",
        grammarPoint: "trapassato_prossimo",
        tip: "vedere, sentire, capire 用 avere。"
      },
      {
        id: "tp_20",
        category: "trapassato",
        type: "choice",
        question: "Quando siamo andati al cinema, il film ___. (cominciare)",
        options: ["cominciava", "ha cominciato", "era cominciato", "cominciava già"],
        correct: 2,
        explanation: "era cominciato 表「已经开始」（过去完成）。",
        grammarPoint: "trapassato_prossimo",
        tip: "era cominciato = 已经开始了。"
      }
    ]

  },

  // ====== 语法详解页内容 ======
  explanations: {

    congiuntivo_presente: {
      title: "虚拟式现在时 (Congiuntivo presente)",
      content: `
        <p><strong>虚拟式现在时</strong>用于表达主观态度、意见、情感、怀疑、可能性或意愿。它通常出现在由 <em>che</em> 引导的从句中，主句动词表达主观判断。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>-are 动词</strong>：词尾 -i, -i, -i, -iamo, -iate, -ino（如 parlare → parli, parli, parli, parliamo, parliate, parlino）</li>
          <li><strong>-ere 动词</strong>：词尾 -a, -a, -a, -iamo, -iate, -ano（如 credere → creda, creda, creda, crediamo, crediate, credano）</li>
          <li><strong>-ire 动词（-isc- 型）</strong>：词尾 -isca, -isca, -isca, -iamo, -iate, -iscano（如 capire → capisca, capiamo, capiate, capiscano）</li>
          <li><strong>-ire 动词（正常型）</strong>：词尾 -a, -a, -a, -iamo, -iate, -ano（如 partire → parta, partiamo, partiate, partano）</li>
        </ul>
        <h4>触发虚拟式的主要情况</h4>
        <ul>
          <li>表意见/判断：<em>penso che, credo che, mi sembra che</em></li>
          <li>表情感：<em>sono felice che, mi dispiace che, ho paura che</em></li>
          <li>表意愿：<em>voglio che, desidero che, spero che</em></li>
          <li>表怀疑：<em>non so se, dubito che</em></li>
          <li>无人称句：<em>è necessario che, è importante che, è probabile che</em></li>
          <li>连词：<em>benché, sebbene, nonostante, affinché, prima che, senza che</em></li>
        </ul>
        <h4>例句</h4>
        <p><em>Credo che lui <strong>sia</strong> onesto.</em>（我相信他是诚实的。）</p>
        <p><em>È importante che voi <strong>studiaste</strong> ogni giorno.</em>（重要的是你们每天都学习。）</p>
        <p><em>Benché <strong>piova</strong>, usciamo.</em>（虽然下雨，我们还是出门。）</p>
      `,
      examples: [
        "Penso che Maria sia intelligente.",
        "Spero che loro arrivino presto.",
        "È necessario che tu studi di più.",
        "Benché piova, usciamo lo stesso.",
        "Voglio che voi facciate attenzione."
      ],
      notes: [
        "虚拟式现在时表示与主句现在时或将来时同时发生的动作。",
        "若主句为过去时（credevo, ho pensato），从句需用虚拟式未完成时（consecutio temporum）。",
        "疑问/否定疑问后常用虚拟式：non so se lui venga.",
        "部分动词后用直陈式：sapere, vedere, sentire 等表确定事实的动词。"
      ]
    },

    congiuntivo_imperfetto: {
      title: "虚拟式未完成时 (Congiuntivo imperfetto)",
      content: `
        <p><strong>虚拟式未完成时</strong>主要用于两种情况：(1) 主句为过去时时的时态呼应；(2) 非现实条件句（periodo ipotetico dell'irreale）。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>-are 动词</strong>：词尾 -assi, -assi, -asse, -assimo, -aste, -assero（parlare → parlassi, parlasse, parlassero）</li>
          <li><strong>-ere 动词</strong>：词尾 -essi, -essi, -esse, -essimo, -este, -essero（credere → credessi, credesse, credessero）</li>
          <li><strong>-ire 动词</strong>：词尾 -issi, -issi, -isse, -issimo, -iste, -issero（partire → partissi, partisse, partissero）</li>
          <li><strong>不规则</strong>：essere → fossi, fossi, fosse, fossimo, foste, fossero；dare → dessi；stare → stassi；bere → bevessi</li>
        </ul>
        <h4>主要用法</h4>
        <ul>
          <li><strong>时态呼应</strong>：主句为过去时（passato prossimo, imperfetto, passato remoto），从句同时或之后的动作用 congiuntivo imperfetto。</li>
          <li><strong>非现实条件句</strong>：se + congiuntivo imperfetto + condizionale presente（现在不可能）。</li>
          <li><strong>非现实愿望</strong>：magari fossi ricco!（要是我有钱就好了！）</li>
        </ul>
        <h4>例句</h4>
        <p><em>Credevo che tu <strong>fossi</strong> a casa.</em>（我以为你在家。）</p>
        <p><em>Se <strong>avessi</strong> tempo, viaggerei.</em>（如果我有时间，我会去旅行。）</p>
        <p><em>Speravo che voi <strong>veniste</strong> alla festa.</em>（我希望你们来参加聚会。）</p>
      `,
      examples: [
        "Credevo che Maria fosse a casa.",
        "Se avessi soldi, comprerei una macchina.",
        "Speravo che voi veniste alla festa.",
        "Pensavo che lui partisse ieri.",
        "Magari fossi giovane come te!"
      ],
      notes: [
        "主句过去时，从句同时或之后 → congiuntivo imperfetto。",
        "主句过去时，从句之前完成 → congiuntivo trapassato。",
        "essere 的虚拟式未完成时是不规则的：fossi, fossi, fosse, fossimo, foste, fossero。",
        "在 periodo ipotetico dell'irreale 中，se 从句用 congiuntivo imperfetto（现在不可能）或 trapassato（过去不可能）。"
      ]
    },


    congiuntivo_trapassato: {
      title: "虚拟式愈过去时 (Congiuntivo trapassato)",
      content: `
        <p><strong>虚拟式愈过去时</strong>表示在主句过去时之前已完成的动作，或在非现实过去条件句中使用。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>avere 动词</strong>：avessi avuto, avessi mangiato, avesse studiato</li>
          <li><strong>essere 助动词</strong>：fossi stato/a, fosse partito/a, fossimo andati/e</li>
        </ul>
        <h4>主要用法</h4>
        <ul>
          <li>时态呼应：主句过去时，从句在主句动作之前完成。</li>
          <li>非现实过去条件句：se + congiuntivo trapassato + condizionale passato。</li>
        </ul>
        <h4>例句</h4>
        <p><em>Pensavo che lui <strong>avesse già mangiato</strong>.</em>（我以为他已经吃过了。）</p>
        <p><em>Se <strong>avessi studiato</strong>, avrei passato l'esame.</em>（要是我学了，就通过考试了。）</p>
      `,
      examples: [
        "Pensavo che lui avesse già mangiato.",
        "Se avessi studiato, avrei passato l'esame.",
        "Credevo che Maria fosse partita ieri.",
        "Speravo che aveste finito i compiti."
      ],
      notes: [
        "助动词选择与近过去时相同：及物动词用 avere，运动/状态/反身动词用 essere。",
        "在 periodo ipotetico 中：se + trapassato congiuntivo + condizionale passato = 过去不可能。",
        "常与 già, mai 等副词连用表「已经/从未」在过去的过去。"
      ]
    },

    passato_remoto_regolare: {
      title: "远过去时（规则变位） Passato remoto regolare",
      content: `
        <p><strong>远过去时</strong>表示在遥远的过去已完成的事件，常用于叙事、传记、历史叙述。在意大利南部也常用于日常口语替代近过去时。</p>
        <h4>规则变位</h4>
        <ul>
          <li><strong>-are</strong>：parlai, parlasti, parlò, parlammo, parlaste, parlarono</li>
          <li><strong>-ere</strong>：credei, credesti, credé, credemmo, credeste, crederono（部分 -etti 型：vendetti/ vendei）</li>
          <li><strong>-ire</strong>：partii, partisti, partì, partimmo, partiste, partirono</li>
        </ul>
        <h4>主要用法</h4>
        <ul>
          <li>历史叙事与文学作品。</li>
          <li>发生在遥远过去且与现在无联系的事件。</li>
          <li>南方方言区口语中替代 passato prossimo。</li>
        </ul>
        <h4>例句</h4>
        <p><em>Nel 1492 Colombo <strong>scoprì</strong> l'America.</em>（1492 年哥伦布发现了美洲。）</p>
        <p><em>La guerra <strong>finì</strong> nel 1945.</em>（战争于 1945 年结束。）</p>
      `,
      examples: [
        "Nel 1492 Colombo scoprì l'America.",
        "La guerra finì nel 1945.",
        "I Romani costruirono molti acquedotti.",
        "Galileo osservò le stelle."
      ],
      notes: [
        "第三人称单数词尾带重音：parlò, credé, partì（区分名词如 il partito）。",
        "-ere 动词有两套变位：-ei/-é/-erono 或 -etti/-ette/-ettero（如 vendetti 或 vendei）。",
        "北方口语中多用 passato prossimo 替代 passato remoto；南方则相反。",
        "与近过去时区别：passato remoto 与现在无时间联系，passato prossimo 影响现在。"
      ]
    },

    passato_remoto_irregolare: {
      title: "远过去时（不规则变位） Passato remoto irregolare",
      content: `
        <p>许多常用 <strong>-ere</strong> 动词的远过去时变位不规则，但大多遵循几种模式。</p>
        <h4>常见不规则模式</h4>
        <ul>
          <li><strong>-si- 型</strong>：prendere → presi, prese, presero；mettere → misi, mise, misero；scrivere → scrissi, scrisse, scrissero</li>
          <li><strong>-ssi- 型</strong>：credere → credetti, credette；ripetere → ripetei/ ripetetti</li>
          <li><strong>-nque/-nse 型</strong>：vinse, pinse, vinsero；nacque, nacquero；dipinse, dipinsero</li>
          <li><strong>特殊</strong>：essere → fui, fosti, fu, fummo, foste, furono；avere → ebbi, ebbe, ebbero；venire → venni, venne, vennero；dare → diedi/detti, diede；dire → dissi, disse</li>
        </ul>
        <h4>例句</h4>
        <p><em>Dante <strong>scrisse</strong> la Divina Commedia.</em>（但丁写了《神曲》。）</p>
        <p><em>Nonno <strong>nacque</strong> nel 1930.</em>（爷爷 1930 年出生。）</p>
        <p><em>Leonardo <strong>dipinse</strong> la Gioconda.</em>（达·芬奇画了《蒙娜丽莎》。）</p>
      `,
      examples: [
        "Dante scrisse la Divina Commedia.",
        "Nonno nacque nel 1930.",
        "Leonardo dipinse la Gioconda.",
        "Nonno morì dieci anni fa."
      ],
      notes: [
        "第一人称单数和第三人称复数常共享词根：scrissi/scrissi→ scrisse/scrissero。",
        "essere, avere, venire, dare, dire, stare 等高频动词完全不规则，需单独记忆。",
        "nascere, morire, vivere, piacere 这组动词远过去时不规则但常用。",
        "在文学作品中常见，口语中可用近过去时替代。"
      ]
    },

    periodo_ipotetico_reale: {
      title: "现实条件句 (Periodo ipotetico della realtà)",
      content: `
        <p><strong>现实条件句</strong>表条件可实现、结果会发生。时态搭配：</p>
        <ul>
          <li><strong>现在事实</strong>：se + indicativo presente + indicativo presente<br><em>Se piove, prendo l'ombrello.</em>（如果下雨，我拿伞。）</li>
          <li><strong>未来可能</strong>：se + indicativo futuro + indicativo futuro<br><em>Se farà bel tempo, andremo al mare.</em>（如果天气好，我们就去海边。）</li>
          <li><strong>未来可能（口语）</strong>：se + indicativo presente + futuro<br><em>Se piove, non uscirò.</em>（如果下雨，我就不出去。）</li>
        </ul>
        <h4>要点</h4>
        <ul>
          <li>se 从句可用直陈式现在时或将来时。</li>
          <li>主句可用直陈式现在时（事实）或将来时（未来）。</li>
          <li>表普遍真理或可预期结果。</li>
        </ul>
      `,
      examples: [
        "Se piove, prendo l'ombrello.",
        "Se farà bel tempo, andremo al mare.",
        "Se mangi troppo, stai male.",
        "Se studi, passi l'esame."
      ],
      notes: [
        "现实型两边都用直陈式：不用 congiuntivo。",
        "口语中常 se + presente + futuro，规范写作中 se + futuro + futuro 更正式。",
        "与 irreale 区别：reale 表示条件可实现；irreale 表示条件现在或过去不可能实现。"
      ]
    },

    periodo_ipotetico_irreale: {
      title: "非现实条件句 (Periodo ipotetico dell'irrealtà)",
      content: `
        <p><strong>非现实条件句</strong>表条件不可能或未实现。分两类：</p>
        <h4>1. 现在不可能（Irreale presente）</h4>
        <p>se + <strong>congiuntivo imperfetto</strong> + condizionale presente</p>
        <p><em>Se <strong>avessi</strong> soldi, comprerei una macchina.</em>（如果我现在有钱，我会买车。—— 实际没钱）</p>
        <p><em>Se <strong>fossi</strong> ricco, viaggerei per il mondo.</em>（如果我有钱，我会环游世界。）</p>

        <h4>2. 过去未实现（Irreale passato）</h4>
        <p>se + <strong>congiuntivo trapassato</strong> + condizionale passato</p>
        <p><em>Se <strong>avessi studiato</strong>, avrei passato l'esame.</em>（要是当时我学了，就能通过考试了。—— 实际没学）</p>
        <p><em>Se lui <strong>avesse chiamato</strong> ieri, gli avrei risposto.</em>（要是他昨天打电话，我就会回他了。）</p>

        <h4>主句替代形式</h4>
        <ul>
          <li>主句可用 condizionale presente/passato 或 indicativo imperfetto/trapassato。</li>
          <li>口语中可用 indicativo imperfetto 替代 condizionale：se avevo tempo, partivo.</li>
        </ul>
      `,
      examples: [
        "Se avessi soldi, comprerei una macchina.",
        "Se fossi ricco, viaggerei per il mondo.",
        "Se avessi studiato, avrei passato l'esame.",
        "Se lui avesse chiamato ieri, gli avrei risposto.",
        "Se potessi volare, andrei in Italia subito."
      ],
      notes: [
        "se 从句必须用 congiuntivo（imperfetto 或 trapassato），不用直陈式。",
        "主句用 condizionale presente（现在不可能）或 condizionale passato（过去未实现）。",
        "essere 在 congiuntivo imperfetto 不规则：fossi, fossi, fosse, fossimo, foste, fossero。",
        "modal verb 在 congiuntivo imperfetto：potere→potessi；volere→volessi；dovere→dovessi。"
      ]
    },

    pronomi_combinati: {
      title: "代词组合 (Pronomi combinati)",
      content: `
        <p><strong>代词组合</strong>指间接宾语代词（mi, ti, gli, le, ci, vi, si）与直接宾语代词（lo, la, li, le, ne）的结合使用。</p>
        <h4>组合规则</h4>
        <ul>
          <li>间宾 mi/ti/ci/vi/si → me/te/ce/ve/se（元音变双写：mi→me, ti→te, ci→ce, vi→ve, si→se）</li>
          <li>间宾 gli/le → glie-（合二为一，与直接宾词相连）</li>
          <li>组合形式：me lo, me la, me li, me le, me ne / te lo, glielo, ce lo, ve lo, se lo 等</li>
        </ul>
        <h4>位置</h4>
        <ul>
          <li>变位动词前（弱音形式）：<em>Marco me lo regala.</em></li>
          <li>不定式后（附着）：<em>Marco vuole regalarmelo.</em></li>
          <li>命令式后（肯定）：<em>Regalamelo!</em></li>
          <li>gerundio 后：<em>Regalandomelo, mi ha sorpreso.</em></li>
        </ul>
        <h4>完成时中的过去分词</h4>
        <p>组合代词 + avere/essere + 过去分词，过去分词与<strong>直接宾语</strong>性数一致：</p>
        <p><em>Ce l'hanno <strong>detta</strong>.</em>（la verità → detta，阴性单数）</p>
        <p><em>Gliele ho <strong>date</strong>.</em>（le chiavi → date，阴性复数）</p>
      `,
      examples: [
        "Piero glieli porta. (i fiori a Maria)",
        "Devi glielo dare. (il libro al professore)",
        "Ce l'hanno detta. (la verità a noi)",
        "Marco me lo regala. (un libro a me)",
        "Gliela porto. (una torta ai bambini)",
        "Ne voglio comprare. (del pane)"
      ],
      notes: [
        "glie- 永远重读，与所有直接宾语代词连写：glielo, gliela, glieli, gliele, gliene。",
        "modern Italian 中 gli 也可指 a loro：Glielo do io (a loro)。",
        "modal verb 结构中两种位置都正确：ne voglio comprare = voglio comprarne。",
        "完成时中过去分词与直接宾语性数一致，与间接宾语无关。",
        "否定命令式中代词可在 non 后或动词后：non me lo dire / non dirlo。"
      ]
    },

    forma_passiva: {
      title: "被动语态 (Forma passiva)",
      content: `
        <p><strong>被动语态</strong>在意大利语中有多种表达形式。</p>
        <h4>1. essere + participio</h4>
        <p>最常用，可用于所有时态（简单时态和复合时态）。</p>
        <p><em>Il libro <strong>è scritto</strong> da Dante.</em>（书是由但丁写的。）</p>
        <p><em>La casa <strong>è stata costruita</strong> nel 1990.</em>（房子建于 1990 年。）</p>

        <h4>2. venire + participio</h4>
        <p>更正式，仅用于简单时态（presente, imperfetto, futuro, congiuntivo）。</p>
        <p><em>La pizza <strong>viene mangiata</strong> dai ragazzi.</em>（披萨被孩子们吃了。）</p>
        <p><em>I documenti <strong>vengono firmati</strong> dal direttore.</em>（文件由经理签署。）</p>

        <h4>3. andare + participio</h4>
        <p>表"应该/必须被..."，含义务意味。</p>
        <p><em>Queste scarpe <strong>vanno lavate</strong> a mano.</em>（这双鞋必须手洗。）</p>

        <h4>4. si passivante</h4>
        <p>用 si + 第三人称动词表被动，常用于泛指。</p>
        <p><em>In Italia <strong>si parla</strong> italiano.</em>（在意大利说意大利语。）</p>
        <p><em>Si <strong>vendono</strong> frutta e verdure.</em>（出售水果和蔬菜。）</p>

        <h4>变位要点</h4>
        <p>过去分词与主语性数一致：scritto/scritta/scritti/scritte。</p>
      `,
      examples: [
        "Il libro fu scritto da Dante.",
        "La pizza viene mangiata dai ragazzi.",
        "La casa è stata costruita nel 1990.",
        "Queste scarpe vanno lavate a mano.",
        "In Italia si parla italiano."
      ],
      notes: [
        "essere + participio 可用于所有时态；venire 仅用于简单时态。",
        "si passivante 的动词与真正主语性数一致：si parla italiano / si vendono mele。",
        "andare + participio 表义务，等同于「devono essere + participio」。",
        "施动者（da + 名词）常省略，特别在泛指语境中。",
        "反身/中间意义（si riflessivo）与被动（si passivante）形式相同，需根据上下文区分。"
      ]
    },

    si_passivante: {
      title: "si passivante 与 si riflessivo",
      content: `
        <p><strong>si passivante</strong>用 si + 动词第三人称表被动意义，常用于泛指主语或客观陈述。</p>
        <h4>变位规则</h4>
        <p>动词与<strong>真正主语</strong>（动词后名词）性数一致：</p>
        <ul>
          <li>单数主语：<em>si parla italiano</em>（说意大利语）</li>
          <li>复数主语：<em>si vendono mele</em>（出售苹果）</li>
          <li>复合时态：si è parlato / si sono venduti</li>
        </ul>
        <h4>si passivante vs si riflessivo</h4>
        <ul>
          <li><strong>si passivante</strong>：主语为受事者（被出售、被使用）。<em>Si vendono mele.</em></li>
          <li><strong>si riflessivo</strong>：主语为施事者（自己做）。<em>Maria si lava.</em></li>
        </ul>
        <h4>si passivante 用途</h4>
        <ul>
          <li>泛指/无确定主语：in Italia si parla italiano</li>
          <li>说明、规则、菜谱：si aggiunge il sale</li>
          <li>广告、公告：si vendono biglietti</li>
        </ul>
      `,
      examples: [
        "In Italia si parla italiano.",
        "Si vendono mele fresche.",
        "Si richiede la prenotazione.",
        "Qui si lavora bene.",
        "Si è molto discusso del problema."
      ],
      notes: [
        "动词与真正主语性数一致，不与 si 一致。",
        "复合时态中：si è + participio（单数）/ si sono + participio（复数）。",
        "区分 si passivante 与 si riflessivo 需看主语是受事还是施事。",
        "si passivante 常省略施动者，强调动作本身。"
      ]
    },

    discorso_indiretto_presente: {
      title: "间接引语（主句现在时）",
      content: `
        <p>当<strong>主句为现在时</strong>（dice, dice che, scrive che）时，间接引语的时态<strong>不变</strong>，但人称代词、物主形容词、指示词和时间/地点副词需转换。</p>
        <h4>转换规则</h4>
        <ul>
          <li>第一/二人称 → 第三人称：io → lui/lei, mio → suo, noi → loro</li>
          <li>questo → quello（这个 → 那个）</li>
          <li>qui/qua → lì/là（这里 → 那里）</li>
          <li>oggi → quel giorno（今天 → 那天）</li>
          <li>domani → il giorno dopo（明天 → 第二天）</li>
          <li>ieri → il giorno prima（昨天 → 前一天）</li>
        </ul>
        <h4>例句</h4>
        <p>直接：<em>Marco dice: "Vado a casa mia oggi."</em></p>
        <p>间接：<em>Marco dice che va a casa sua quel giorno.</em></p>
      `,
      examples: [
        "Marco dice che va a casa. (Vado a casa.)",
        "Lui dice che non può venire. (Non posso venire.)",
        "Lei dice che il suo libro è qui. (Il mio libro è qui.)",
        "Dice che parte domani. (Partirò domani.)"
      ],
      notes: [
        "主句现在时：从句时态保持不变。",
        "命令式 → di + infinito（肯定）；non di + infinito（否定）。",
        "疑问句：是非问句用 se，特殊问句保留疑问词。",
        "人称、指示词、时间/地点副词必须转换。"
      ]
    },

    discorso_indiretto_passato: {
      title: "间接引语（主句过去时）",
      content: `
        <p>当<strong>主句为过去时</strong>（ha detto, diceva, scrisse）时，从句时态需按 <em>consecutio temporum</em> 后移。</p>
        <h4>时态对应表</h4>
        <ul>
          <li>presente → <strong>imperfetto</strong>：vado → andavo</li>
          <li>passato prossimo → <strong>trapassato prossimo</strong>：ho mangiato → avevo mangiato</li>
          <li>futuro → <strong>condizionale passato</strong>（前将来）：partirò → sarei partito</li>
          <li>imperfetto → <strong>imperfetto</strong>（不变）：mangiavo → mangiava（人称变）</li>
          <li>condizionale presente → <strong>condizionale passato</strong>：mangerei → avrei mangiato</li>
        </ul>
        <h4>时间/地点副词转换</h4>
        <ul>
          <li>oggi → quel giorno</li>
          <li>domani → il giorno dopo / l'indomani</li>
          <li>ieri → il giorno prima</li>
          <li>ora → allora</li>
          <li>qui → lì</li>
        </ul>
        <h4>例句</h4>
        <p>直接：<em>Maria ha detto: "Ho mangiato."</em></p>
        <p>间接：<em>Maria ha detto che aveva mangiato.</em></p>
        <p>直接：<em>Ho detto: "Partirò domani."</em></p>
        <p>间接：<em>Ho detto che sarei partito il giorno dopo.</em></p>
      `,
      examples: [
        "Maria ha detto che aveva mangiato. (Ho mangiato.)",
        "Ho detto che sarei partito il giorno dopo. (Partirò domani.)",
        "Hanno detto che erano stanchi. (Eravamo stanchi.)",
        "Mi ha domandato se avevo tempo. (Hai tempo?)"
      ],
      notes: [
        "主句过去时：presente → imperfetto；passato prossimo → trapassato。",
        "futuro 在间接引语中变为 condizionale passato（前将来）。",
        "imperfetto 通常保持 imperfetto，仅人称变化。",
        "时间/地点副词必须后移：oggi→quel giorno, domani→il giorno dopo。",
        " trapassato prossimo 在间接引语中保持不变。"
      ]
    },

    discorso_indiretto_imperativo: {
      title: "间接引语：命令式",
      content: `
        <p>直接命令式转间接引语时，使用 <strong>di + infinito</strong>（肯定命令）或 <strong>non di + infinito</strong>（否定命令）。</p>
        <h4>转换规则</h4>
        <ul>
          <li>tu 命令 → di + infinito：<em>"Studia!" → di studiare</em></li>
          <li>Lei 命令 → di + infinito：<em>"Entri!" → di entrare</em></li>
          <li>noi 命令 → di + infinito：<em>"Andiamo!" → di andare</em></li>
          <li>voi 命令 → di + infinito：<em>"Mangiate!" → di mangiare</em></li>
          <li>否定命令 → non di + infinito：<em>"Non fumare!" → di non fumare</em></li>
        </ul>
        <h4>代词位置</h4>
        <p>命令式中的附着代词转为前置：</p>
        <p>直接：<em>Marco dice: "Dammelo!"</em></p>
        <p>间接：<em>Marco dice di darmelo. / Marco dice che me lo dia.</em></p>
        <h4>主句时态</h4>
        <ul>
          <li>主句现在时（dice）：di + infinito</li>
          <li>主句过去时（ha detto）：di + infinito（不变）</li>
        </ul>
      `,
      examples: [
        "Lui dice di studiare. (Studia!)",
        "Maria ha detto di entrare. (Entri!)",
        "Mi ha detto di non fumare. (Non fumare!)",
        "Il professore ci dice di leggere il libro. (Leggete il libro!)"
      ],
      notes: [
        "命令式 → di + infinito，无论主句时态如何。",
        "否定命令 → di non + infinito。",
        "命令式中附着在动词后的代词，转间接引语时放在不定式前。",
        "也可用 che + congiuntivo：dice che io studi（更正式）。"
      ]
    },

    discorso_indiretto_domanda: {
      title: "间接引语：疑问句",
      content: `
        <p>直接疑问句转间接引语分两种：</p>
        <h4>1. 是非问句（Domande sì/no）</h4>
        <p>用 <strong>se</strong> 引导：</p>
        <p>直接：<em>Mi ha domandato: "Hai tempo?"</em></p>
        <p>间接：<em>Mi ha domandato se avevo tempo.</em></p>

        <h4>2. 特殊问句（Domande con pronomi/avverbi interrogativi）</h4>
        <p>保留疑问词（chi, cosa, dove, quando, come, perché, quale, quanto）：</p>
        <p>直接：<em>Lei ha chiesto: "Dove vai?"</em></p>
        <p>间接：<em>Lei ha chiesto dove andavi.</em></p>

        <h4>时态对应（主句过去时）</h4>
        <ul>
          <li>presente → imperfetto：vai? → dove andavi?</li>
          <li>passato prossimo → trapassato：hai mangiato? → se avevi mangiato?</li>
          <li>futuro → condizionale passato：verrai? → se saresti venuto?</li>
        </ul>
        <h4>主句现在时</h4>
        <p>时态不变：<em>Mi chiede dove vado.</em></p>
      `,
      examples: [
        "Mi ha domandato se avevo tempo. (Hai tempo?)",
        "Lei ha chiesto dove andavo. (Dove vai?)",
        "Vuole sapere perché sei triste. (Perché sei triste?)",
        "Mi chiede quando tornerò. (Quando tornerai?)"
      ],
      notes: [
        "是非问句用 se 引导；特殊问句保留疑问词。",
        "时态遵循 consecutio temporum（主句过去时则从句后移）。",
        "疑问词在间接引语中位于从句开头，主语常在动词后：dove andavo? 而非 dove io andavo?",
        "口语中也可保留直陈式：mi ha chiesto dove vai（不规范但常见）。"
      ]
    },

    imperativo: {
      title: "命令式 (Imperativo)",
      content: `
        <p><strong>命令式</strong>表命令、建议、请求、邀请。仅第一人称复数（noi）、第二人称（tu, voi）和正式人称（Lei, Loro）有命令式形式。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>tu</strong>（多数动词）= presente indicativo tu：parla, mangia, prendi, senti</li>
          <li><strong>tu</strong>（5 个例外）= 缩略型：avere→abbi, essere→sii, sapere→sappi, stare→sta', dire→di', andare→va'（也可用 vai）</li>
          <li><strong>Lei</strong> = congiuntivo presente 3a persona singolare：parli, mangi, prenda, senta, abbia, sia, sappia, stia, dica, vada</li>
          <li><strong>noi</strong> = presente indicativo noi：parliamo, mangiamo, prendiamo</li>
          <li><strong>voi</strong> = presente indicativo voi：parlate, mangiate, prendete</li>
          <li><strong>Loro</strong> = congiuntivo presente 3a persona plurale：parlino, mangino, prendano</li>
        </ul>
        <h4>否定命令式</h4>
        <ul>
          <li>tu：non + infinito：<em>non parlare!</em></li>
          <li>其他人物：non + 命令式：<em>non parli!, non parliamo!, non parlate!</em></li>
        </ul>
        <h4>与代词连用</h4>
        <ul>
          <li>肯定命令式：代词附着在动词后并双写辅音（lo, la, mi, ti, ci, vi, si）：<em>mangialo!, dammelo!, diglielo!</em></li>
          <li>否定命令式（tu）：代词可在 non 后或动词后：<em>non lo mangiare! / non mangiarlo!</em></li>
        </ul>
      `,
      examples: [
        "Vieni qui! (tu)",
        "Entri pure! (Lei)",
        "Andiamo! (noi)",
        "Leggete il libro! (voi)",
        "Chiudi la porta! (tu)",
        "Faccia attenzione! (Lei)",
        "Non fare rumore! (tu 否定)"
      ],
      notes: [
        "tu 命令式多与 presente indicativo tu 同形，但 avere/essere/sapere/stare/dire/andare 例外。",
        "Lei/Loro 命令式与 congiuntivo presente 同形。",
        "tu 否定命令式用 non + infinito；其他人物否定命令式 = non + 命令式。",
        "肯定命令式 + 代词：附着在动词后，双写代词首辅音（lo→llo, mi→mmi 等）：dammi, fallo, dillo。",
        "命令式无第一人称单数形式。"
      ]
    },

    imperativo_negativo: {
      title: "否定命令式 (Imperativo negativo)",
      content: `
        <p><strong>否定命令式</strong>表禁止、不要做某事。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>tu</strong>：non + <strong>infinito</strong>（特殊！）：<em>non parlare!, non mangiare!, non fare!</em></li>
          <li><strong>Lei</strong>：non + congiuntivo presente 3a sing：<em>non parli!, non mangi!, non faccia!</em></li>
          <li><strong>noi</strong>：non + indicativo presente noi：<em>non parliamo!, non andiamo!</em></li>
          <li><strong>voi</strong>：non + indicativo presente voi：<em>non parlate!, non mangiate!</em></li>
          <li><strong>Loro</strong>：non + congiuntivo presente 3a plur：<em>non parlino!, non mangino!</em></li>
        </ul>
        <h4>与代词连用</h4>
        <p>tu 否定命令式代词可在 non 后或动词后：</p>
        <ul>
          <li><em>non lo dire!</em> / <em>non dirlo!</em></li>
          <li><em>non mi disturbare!</em> / <em>non disturbarmi!</em></li>
        </ul>
        <p>其他人物代词在 non 后：<em>non lo dica!, non li mangiate!</em></p>
      `,
      examples: [
        "Non parlare! (tu)",
        "Non mangiare troppo! (tu)",
        "Non faccia rumore! (Lei)",
        "Non andiamo via! (noi)",
        "Non dite bugie! (voi)",
        "Non lo dire! / Non dirlo! (tu + 代词)"
      ],
      notes: [
        "tu 否定命令式用 non + infinito 是特殊规则，区别于其他人物。",
        "tu 否定命令式 + 代词：两种位置都正确（non lo fare / non farlo）。",
        "其他人物否定命令式 = non + 命令式，代词在 non 后。",
        "正式写作中更倾向 non + infinito 形式：non lo dire。"
      ]
    },

    imperativo_pronomi: {
      title: "命令式与代词 (Imperativo con pronomi)",
      content: `
        <p><strong>命令式与代词</strong>连用时，位置规则：</p>
        <h4>肯定命令式：代词附着在动词后</h4>
        <p>直接宾语、间接宾语、反身代词附着在命令式后，首辅音双写（lo→llo, mi→mmi, ti→tti, ci→cci, vi→vvi, si→ssi）：</p>
        <ul>
          <li><em>mangialo!</em>（mangia + lo）</li>
          <li><em>dammi!</em>（da' + mi → dammi）</li>
          <li><em>dimmi!</em>（di' + mi → dimmi）</li>
          <li><em>dillo!</em>（di' + lo → dillo）</li>
          <li><em>guardati!</em>（guarda + ti）</li>
          <li><em>diglielo!</em>（di' + glielo）</li>
        </ul>
        <h4>否定命令式：代词可在 non 后或动词后</h4>
        <ul>
          <li><em>non lo dire!</em> / <em>non dirlo!</em></li>
          <li><em>non mi chiamare!</em> / <em>non chiamarmi!</em></li>
          <li><em>non glielo dire!</em> / <em>non dirglielo!</em></li>
        </ul>
        <h4>组合代词</h4>
        <p>间宾 + 直宾组合时，附着在动词后：</p>
        <ul>
          <li><em>dammelo!</em>（da' + mi + lo → dammi + lo → dammelo）</li>
          <li><em>diglielo!</em>（di' + glielo）</li>
          <li><em>ce lo dai!</em>（命令式给 → ce lo dia!）</li>
        </ul>
        <h4>重音</h4>
        <p>附着代词不改变动词原重音：mangialo（mangìa-lo，重音仍在 mangia 上）。</p>
      `,
      examples: [
        "Mangialo! (mangia + lo)",
        "Dammi la penna! (da' + mi → dammi)",
        "Dillo a Maria! (di' + lo → dillo)",
        "Non lo dire! / Non dirlo! (否定)",
        "Dammelo! (da' + mi + lo → dammelo)",
        "Diglielo! (di' + glielo)"
      ],
      notes: [
        "肯定命令式 + 代词：附着在动词后，首辅音双写。",
        "否定命令式 + 代词：可在 non 后或动词后，两种位置都正确。",
        "组合代词（me lo, glielo 等）整体附着：dammelo, diglielo。",
        "末尾代词不改变原动词重音。",
        "di' (dire tu 命令) + lo → dillo；da' (dare tu 命令) + mi → dammi。"
      ]
    },

    trapassato_prossimo: {
      title: "近愈过去时 (Trapassato prossimo)",
      content: `
        <p><strong>近愈过去时</strong>表示在另一个过去动作<strong>之前</strong>已完成的动作，即"过去的过去"。</p>
        <h4>变位规则</h4>
        <ul>
          <li><strong>avere 助动词</strong>：avevo/avevi/aveva/avevamo/avevate/avevano + participio<br><em>avevo mangiato, avevo studiato, aveva finito</em></li>
          <li><strong>essere 助动词</strong>：ero/eri/era/eravamo/eravate/erano + participio（与主语性数一致）<br><em>ero andato/a, era partito/a, eravamo usciti/e</em></li>
        </ul>
        <h4>助动词选择</h4>
        <ul>
          <li>及物动词用 avere：avevo mangiato, avevo letto, avevo visto</li>
          <li>不及物运动动词用 essere：ero andato, era venuto, era uscito</li>
          <li>状态动词用 essere：ero stato, era rimasto</li>
          <li>反身动词用 essere：mi ero svegliato, si era addormentato</li>
          <li>天气动词（piovere, nevicare）可用 essere 或 avere</li>
        </ul>
        <h4>主要用法</h4>
        <ul>
          <li><strong>"过去的过去"</strong>：在另一过去动作之前完成的动作。<br><em>Quando sono arrivato, il treno era già partito.</em></li>
          <li><strong>dopo che + trapassato</strong>：<em>Dopo che aveva mangiato, è uscito.</em></li>
          <li><strong>间接引语</strong>：主句过去时，从句 passato prossimo → trapassato prossimo。<br><em>Ha detto che aveva mangiato.</em>（"Ho mangiato"）</li>
          <li><strong>se + trapassato congiuntivo + condizionale passato</strong>（非现实过去条件句，注意此处为虚拟式愈过去时）</li>
        </ul>
        <h4>例句</h4>
        <p><em>Quando sono arrivato a casa, i bambini si erano già addormentati.</em>（我到家时，孩子们已经睡着了。）</p>
        <p><em>Non avevo mai visto quel film prima di ieri.</em>（昨天之前我从未看过那部电影。）</p>
        <p><em>Dopo che Maria aveva pulito la casa, siamo usciti.</em>（玛丽打扫完房子后，我们出门了。）</p>
      `,
      examples: [
        "Il treno era già partito.",
        "Avevo finito i compiti prima di uscire.",
        "Maria aveva studiato molto.",
        "Era uscito quando ho chiamato.",
        "Non avevo mai visto quel film.",
        "Dopo che aveva piovuto, è uscito il sole.",
        "Avevamo mangiato prima di andare al cinema.",
        "I bambini si erano addormentati."
      ],
      notes: [
        "近愈过去时 = imperfetto di essere/avere + participio。",
        "助动词选择与近过去时相同：及物 → avere；运动/状态/反身 → essere。",
        "过去分词与主语性数一致（essere 助动词时）。",
        "用于「过去的过去」：在另一过去动作之前完成的动作。",
        "常与 già, mai, prima di, dopo che 等副词/连词连用。",
        "与 trapassato remoto（远愈过去时）区别：trapassato remoto 用于 passato remoto 之后（文学/历史），trapassato prossimo 用于近过去时/未完成时之后（口语/写作）。"
      ]
    }

  }

};
