/* ============================================
 * 动词变位练习数据 - Italian Verb Conjugation
 * 通过 window.ConjugationData 暴露
 * 80+ 个动词，7 种时态
 * ============================================ */

window.ConjugationData = {
  verbs: [
    // ===== 不规则动词 =====
    {
      infinitive: "essere“, conjugation: ”irr.“, meaning: ”是",
      tenses: {
        "presente": {"io": "sono", "tu": "sei", "lui/lei": "è", "noi": "siamo", "voi": "siete", "loro": "sono"},
        "passato_prossimo": {"io": "sono stato", "tu": "sei stato", "lui/lei": "è stato", "noi": "siamo stati", "voi": "siete stati", "loro": "sono stati"},
        "imperfetto": {"io": "ero", "tu": "eri", "lui/lei": "era", "noi": "eravamo", "voi": "eravate", "loro": "erano"},
        "futuro_semplice": {"io": "sarò", "tu": "sarai", "lui/lei": "sarà", "noi": "saremo", "voi": "sarete", "loro": "saranno"},
        "condizionale": {"io": "sarei", "tu": "saresti", "lui/lei": "sarebbe", "noi": "saremmo", "voi": "sareste", "loro": "sarebbero"},
        "congiuntivo_presente": {"io": "sia", "tu": "sia", "lui/lei": "sia", "noi": "siamo", "voi": "siate", "loro": "siano"},
        "passato_remoto": {"io": "fui", "tu": "fosti", "lui/lei": "fu", "noi": "fummo", "voi": "foste", "loro": "furono"}
      }
    },
    {
      infinitive: "avere“, conjugation: ”irr.“, meaning: ”有",
      tenses: {
        "presente": {"io": "ho", "tu": "hai", "lui/lei": "ha", "noi": "abbiamo", "voi": "avete", "loro": "hanno"},
        "passato_prossimo": {"io": "ho avuto", "tu": "hai avuto", "lui/lei": "ha avuto", "noi": "abbiamo avuto", "voi": "avete avuto", "loro": "hanno avuto"},
        "imperfetto": {"io": "avevo", "tu": "avevi", "lui/lei": "aveva", "noi": "avevamo", "voi": "avevate", "loro": "avevano"},
        "futuro_semplice": {"io": "avrò", "tu": "avrai", "lui/lei": "avrà", "noi": "avremo", "voi": "avrete", "loro": "avranno"},
        "condizionale": {"io": "avrei", "tu": "avresti", "lui/lei": "avrebbe", "noi": "avremmo", "voi": "avreste", "loro": "avrebbero"},
        "congiuntivo_presente": {"io": "abbia", "tu": "abbia", "lui/lei": "abbia", "noi": "abbiamo", "voi": "abbiate", "loro": "abbiano"},
        "passato_remoto": {"io": "ebbi", "tu": "avesti", "lui/lei": "ebbe", "noi": "avemmo", "voi": "aveste", "loro": "ebbero"}
      }
    },
    {
      infinitive: "andare“, conjugation: ”irr.“, meaning: ”去",
      tenses: {
        "presente": {"io": "vado", "tu": "vai", "lui/lei": "va", "noi": "andiamo", "voi": "andate", "loro": "vanno"},
        "passato_prossimo": {"io": "sono andato", "tu": "sei andato", "lui/lei": "è andato", "noi": "siamo andati", "voi": "siete andati", "loro": "sono andati"},
        "imperfetto": {"io": "andavo", "tu": "andavi", "lui/lei": "andava", "noi": "andavamo", "voi": "andavate", "loro": "andavano"},
        "futuro_semplice": {"io": "andrò", "tu": "andrai", "lui/lei": "andrà", "noi": "andremo", "voi": "andrete", "loro": "andranno"},
        "condizionale": {"io": "andrei", "tu": "andresti", "lui/lei": "andrebbe", "noi": "andremmo", "voi": "andreste", "loro": "andrebbero"},
        "congiuntivo_presente": {"io": "vada", "tu": "vada", "lui/lei": "vada", "noi": "andiamo", "voi": "andiate", "loro": "vadano"},
        "passato_remoto": {"io": "andai", "tu": "andasti", "lui/lei": "andò", "noi": "andammo", "voi": "andaste", "loro": "andarono"}
      }
    },
    {
      infinitive: "fare“, conjugation: ”irr.“, meaning: ”做",
      tenses: {
        "presente": {"io": "faccio", "tu": "fai", "lui/lei": "fa", "noi": "facciamo", "voi": "fate", "loro": "fanno"},
        "passato_prossimo": {"io": "ho fatto", "tu": "hai fatto", "lui/lei": "ha fatto", "noi": "abbiamo fatto", "voi": "avete fatto", "loro": "hanno fatto"},
        "imperfetto": {"io": "facevo", "tu": "facevi", "lui/lei": "faceva", "noi": "facevamo", "voi": "facevate", "loro": "facevano"},
        "futuro_semplice": {"io": "farò", "tu": "farai", "lui/lei": "farà", "noi": "faremo", "voi": "farete", "loro": "faranno"},
        "condizionale": {"io": "farei", "tu": "faresti", "lui/lei": "farebbe", "noi": "faremmo", "voi": "fareste", "loro": "farebbero"},
        "congiuntivo_presente": {"io": "faccia", "tu": "faccia", "lui/lei": "faccia", "noi": "facciamo", "voi": "facciate", "loro": "facciano"},
        "passato_remoto": {"io": "feci", "tu": "facesti", "lui/lei": "fece", "noi": "facemmo", "voi": "faceste", "loro": "fecero"}
      }
    },
    {
      infinitive: "dire“, conjugation: ”irr.“, meaning: ”说",
      tenses: {
        "presente": {"io": "dico", "tu": "dici", "lui/lei": "dice", "noi": "diciamo", "voi": "dite", "loro": "dicono"},
        "passato_prossimo": {"io": "ho detto", "tu": "hai detto", "lui/lei": "ha detto", "noi": "abbiamo detto", "voi": "avete detto", "loro": "hanno detto"},
        "imperfetto": {"io": "dicevo", "tu": "dicevi", "lui/lei": "diceva", "noi": "dicevamo", "voi": "dicevate", "loro": "dicevano"},
        "futuro_semplice": {"io": "dirò", "tu": "dirai", "lui/lei": "dirà", "noi": "diremo", "voi": "direte", "loro": "diranno"},
        "condizionale": {"io": "direi", "tu": "diresti", "lui/lei": "direbbe", "noi": "diremmo", "voi": "direste", "loro": "direbbero"},
        "congiuntivo_presente": {"io": "dica", "tu": "dica", "lui/lei": "dica", "noi": "diciamo", "voi": "diciate", "loro": "dicano"},
        "passato_remoto": {"io": "dissi", "tu": "dicesti", "lui/lei": "disse", "noi": "dicemmo", "voi": "diceste", "loro": "dissero"}
      }
    },
    {
      infinitive: "venire“, conjugation: ”irr.“, meaning: ”来",
      tenses: {
        "presente": {"io": "vengo", "tu": "vieni", "lui/lei": "viene", "noi": "veniamo", "voi": "venite", "loro": "vengono"},
        "passato_prossimo": {"io": "sono venuto", "tu": "sei venuto", "lui/lei": "è venuto", "noi": "siamo venuti", "voi": "siete venuti", "loro": "sono venuti"},
        "imperfetto": {"io": "venivo", "tu": "venivi", "lui/lei": "veniva", "noi": "venivamo", "voi": "venivate", "loro": "venivano"},
        "futuro_semplice": {"io": "verrò", "tu": "verrai", "lui/lei": "verrà", "noi": "verremo", "voi": "verrete", "loro": "verranno"},
        "condizionale": {"io": "verrei", "tu": "verresti", "lui/lei": "verrebbe", "noi": "verremmo", "voi": "verreste", "loro": "verrebbero"},
        "congiuntivo_presente": {"io": "venga", "tu": "venga", "lui/lei": "venga", "noi": "veniamo", "voi": "veniate", "loro": "vengano"},
        "passato_remoto": {"io": "venni", "tu": "venisti", "lui/lei": "venne", "noi": "venimmo", "voi": "veniste", "loro": "vennero"}
      }
    },
    {
      infinitive: "dovere“, conjugation: ”irr.“, meaning: ”必须",
      tenses: {
        "presente": {"io": "devo", "tu": "devi", "lui/lei": "deve", "noi": "dobbiamo", "voi": "dovete", "loro": "devono"},
        "passato_prossimo": {"io": "ho dovuto", "tu": "hai dovuto", "lui/lei": "ha dovuto", "noi": "abbiamo dovuto", "voi": "avete dovuto", "loro": "hanno dovuto"},
        "imperfetto": {"io": "dovevo", "tu": "dovevi", "lui/lei": "doveva", "noi": "dovevamo", "voi": "dovevate", "loro": "dovevano"},
        "futuro_semplice": {"io": "dovrò", "tu": "dovrai", "lui/lei": "dovrà", "noi": "dovremo", "voi": "dovrete", "loro": "dovranno"},
        "condizionale": {"io": "dovrei", "tu": "dovresti", "lui/lei": "dovrebbe", "noi": "dovremmo", "voi": "dovreste", "loro": "dovrebbero"},
        "congiuntivo_presente": {"io": "debba", "tu": "debba", "lui/lei": "debba", "noi": "dobbiamo", "voi": "dobbiate", "loro": "debbano"},
        "passato_remoto": {"io": "dovei", "tu": "dovesti", "lui/lei": "dovette", "noi": "dovemmo", "voi": "doveste", "loro": "dovettero"}
      }
    },
    {
      infinitive: "potere“, conjugation: ”irr.“, meaning: ”能、可以",
      tenses: {
        "presente": {"io": "posso", "tu": "puoi", "lui/lei": "può", "noi": "possiamo", "voi": "potete", "loro": "possono"},
        "passato_prossimo": {"io": "ho potuto", "tu": "hai potuto", "lui/lei": "ha potuto", "noi": "abbiamo potuto", "voi": "avete potuto", "loro": "hanno potuto"},
        "imperfetto": {"io": "potevo", "tu": "potevi", "lui/lei": "poteva", "noi": "potevamo", "voi": "potevate", "loro": "potevano"},
        "futuro_semplice": {"io": "potrò", "tu": "potrai", "lui/lei": "potrà", "noi": "potremo", "voi": "potrete", "loro": "potranno"},
        "condizionale": {"io": "potrei", "tu": "potresti", "lui/lei": "potrebbe", "noi": "potremmo", "voi": "potreste", "loro": "potrebbero"},
        "congiuntivo_presente": {"io": "possa", "tu": "possa", "lui/lei": "possa", "noi": "possiamo", "voi": "possiate", "loro": "possano"},
        "passato_remoto": {"io": "potei", "tu": "potesti", "lui/lei": "poté", "noi": "potemmo", "voi": "poteste", "loro": "potettero"}
      }
    },
    {
      infinitive: "volere“, conjugation: ”irr.“, meaning: ”想要",
      tenses: {
        "presente": {"io": "voglio", "tu": "vuoi", "lui/lei": "vuole", "noi": "vogliamo", "voi": "volete", "loro": "vogliono"},
        "passato_prossimo": {"io": "ho voluto", "tu": "hai voluto", "lui/lei": "ha voluto", "noi": "abbiamo voluto", "voi": "avete voluto", "loro": "hanno voluto"},
        "imperfetto": {"io": "volevo", "tu": "volevi", "lui/lei": "voleva", "noi": "volevamo", "voi": "volevate", "loro": "volevano"},
        "futuro_semplice": {"io": "vorrò", "tu": "vorrai", "lui/lei": "vorrà", "noi": "vorremo", "voi": "vorrete", "loro": "vorranno"},
        "condizionale": {"io": "vorrei", "tu": "vorresti", "lui/lei": "vorrebbe", "noi": "vorremmo", "voi": "vorreste", "loro": "vorrebbero"},
        "congiuntivo_presente": {"io": "voglia", "tu": "voglia", "lui/lei": "voglia", "noi": "vogliamo", "voi": "vogliate", "loro": "vogliano"},
        "passato_remoto": {"io": "volli", "tu": "volesti", "lui/lei": "volle", "noi": "volemmo", "voi": "voleste", "loro": "vollero"}
      }
    },
    {
      infinitive: "sapere“, conjugation: ”irr.“, meaning: ”知道、会",
      tenses: {
        "presente": {"io": "so", "tu": "sai", "lui/lei": "sa", "noi": "sappiamo", "voi": "sapete", "loro": "sanno"},
        "passato_prossimo": {"io": "ho saputo", "tu": "hai saputo", "lui/lei": "ha saputo", "noi": "abbiamo saputo", "voi": "avete saputo", "loro": "hanno saputo"},
        "imperfetto": {"io": "sapevo", "tu": "sapevi", "lui/lei": "sapeva", "noi": "sapevamo", "voi": "sapevate", "loro": "sapevano"},
        "futuro_semplice": {"io": "saprò", "tu": "saprai", "lui/lei": "saprà", "noi": "sapremo", "voi": "saprete", "loro": "sapranno"},
        "condizionale": {"io": "saprei", "tu": "sapresti", "lui/lei": "saprebbe", "noi": "sapremmo", "voi": "sapreste", "loro": "saprebbero"},
        "congiuntivo_presente": {"io": "sappia", "tu": "sappia", "lui/lei": "sappia", "noi": "sappiamo", "voi": "sappiate", "loro": "sappiano"},
        "passato_remoto": {"io": "seppi", "tu": "sapesti", "lui/lei": "seppe", "noi": "sapemmo", "voi": "sapeste", "loro": "seppero"}
      }
    },
    {
      infinitive: "bere“, conjugation: ”irr.“, meaning: ”喝",
      tenses: {
        "presente": {"io": "bevo", "tu": "bevi", "lui/lei": "beve", "noi": "beviamo", "voi": "bevete", "loro": "bevono"},
        "passato_prossimo": {"io": "ho bevuto", "tu": "hai bevuto", "lui/lei": "ha bevuto", "noi": "abbiamo bevuto", "voi": "avete bevuto", "loro": "hanno bevuto"},
        "imperfetto": {"io": "bevevo", "tu": "bevevi", "lui/lei": "beveva", "noi": "bevevamo", "voi": "bevevate", "loro": "bevevano"},
        "futuro_semplice": {"io": "berrò", "tu": "berrai", "lui/lei": "berrà", "noi": "berremo", "voi": "berrete", "loro": "berranno"},
        "condizionale": {"io": "berrei", "tu": "berresti", "lui/lei": "berrebbe", "noi": "berremmo", "voi": "berreste", "loro": "berrebbero"},
        "congiuntivo_presente": {"io": "beva", "tu": "beva", "lui/lei": "beva", "noi": "beviamo", "voi": "beviate", "loro": "bevano"},
        "passato_remoto": {"io": "bevvi", "tu": "bevesti", "lui/lei": "bevve", "noi": "bevemmo", "voi": "beveste", "loro": "bevvero"}
      }
    },
    {
      infinitive: "dare“, conjugation: ”irr.“, meaning: ”给",
      tenses: {
        "presente": {"io": "do", "tu": "dai", "lui/lei": "dà", "noi": "diamo", "voi": "date", "loro": "danno"},
        "passato_prossimo": {"io": "ho dato", "tu": "hai dato", "lui/lei": "ha dato", "noi": "abbiamo dato", "voi": "avete dato", "loro": "hanno dato"},
        "imperfetto": {"io": "davo", "tu": "davi", "lui/lei": "dava", "noi": "davamo", "voi": "davate", "loro": "davano"},
        "futuro_semplice": {"io": "darò", "tu": "darai", "lui/lei": "darà", "noi": "daremo", "voi": "darete", "loro": "daranno"},
        "condizionale": {"io": "darei", "tu": "daresti", "lui/lei": "darebbe", "noi": "daremmo", "voi": "dareste", "loro": "darebbero"},
        "congiuntivo_presente": {"io": "dia", "tu": "dia", "lui/lei": "dia", "noi": "diamo", "voi": "diate", "loro": "diano"},
        "passato_remoto": {"io": "diedi", "tu": "desti", "lui/lei": "diede", "noi": "demmo", "voi": "deste", "loro": "diedero"}
      }
    },
    {
      infinitive: "stare“, conjugation: ”irr.“, meaning: ”停留、处于",
      tenses: {
        "presente": {"io": "sto", "tu": "stai", "lui/lei": "sta", "noi": "stiamo", "voi": "state", "loro": "stanno"},
        "passato_prossimo": {"io": "sono stato", "tu": "sei stato", "lui/lei": "è stato", "noi": "siamo stati", "voi": "siete stati", "loro": "sono stati"},
        "imperfetto": {"io": "stavo", "tu": "stavi", "lui/lei": "stava", "noi": "stavamo", "voi": "stavate", "loro": "stavano"},
        "futuro_semplice": {"io": "starò", "tu": "starai", "lui/lei": "starà", "noi": "staremo", "voi": "starete", "loro": "staranno"},
        "condizionale": {"io": "starei", "tu": "staresti", "lui/lei": "starebbe", "noi": "staremmo", "voi": "stareste", "loro": "starebbero"},
        "congiuntivo_presente": {"io": "stia", "tu": "stia", "lui/lei": "stia", "noi": "stiamo", "voi": "stiate", "loro": "stiano"},
        "passato_remoto": {"io": "stetti", "tu": "stesti", "lui/lei": "stette", "noi": "stemmo", "voi": "steste", "loro": "stettero"}
      }
    },
    {
      infinitive: "uscire“, conjugation: ”irr.“, meaning: ”出去",
      tenses: {
        "presente": {"io": "esco", "tu": "esci", "lui/lei": "esce", "noi": "usciamo", "voi": "uscite", "loro": "escono"},
        "passato_prossimo": {"io": "sono uscito", "tu": "sei uscito", "lui/lei": "è uscito", "noi": "siamo usciti", "voi": "siete usciti", "loro": "sono usciti"},
        "imperfetto": {"io": "uscivo", "tu": "uscivi", "lui/lei": "usciva", "noi": "uscivamo", "voi": "uscivate", "loro": "uscivano"},
        "futuro_semplice": {"io": "uscirò", "tu": "uscirai", "lui/lei": "uscirà", "noi": "usciremo", "voi": "uscirete", "loro": "usciranno"},
        "condizionale": {"io": "uscirei", "tu": "usciresti", "lui/lei": "uscirebbe", "noi": "usciremmo", "voi": "uscireste", "loro": "uscirebbero"},
        "congiuntivo_presente": {"io": "esca", "tu": "esca", "lui/lei": "esca", "noi": "usciamo", "voi": "usciate", "loro": "escano"},
        "passato_remoto": {"io": "usci' ", "tu": "uscisti", "lui/lei": "uscì", "noi": "uscimmo", "voi": "usciste", "loro": "uscirono"}
      }
    },
    {
      infinitive: "rimanere“, conjugation: ”irr.“, meaning: ”留下、保持",
      tenses: {
        "presente": {"io": "rimango", "tu": "rimani", "lui/lei": "rimane", "noi": "rimaniamo", "voi": "rimanete", "loro": "rimangono"},
        "passato_prossimo": {"io": "sono rimasto", "tu": "sei rimasto", "lui/lei": "è rimasto", "noi": "siamo rimasti", "voi": "siete rimasti", "loro": "sono rimasti"},
        "imperfetto": {"io": "rimanevo", "tu": "rimanevi", "lui/lei": "rimaneva", "noi": "rimanevamo", "voi": "rimanevate", "loro": "rimanevano"},
        "futuro_semplice": {"io": "rimarrò", "tu": "rimarrai", "lui/lei": "rimarrà", "noi": "rimarremo", "voi": "rimarrete", "loro": "rimarranno"},
        "condizionale": {"io": "rimarrei", "tu": "rimarresti", "lui/lei": "rimarrebbe", "noi": "rimarremmo", "voi": "rimarreste", "loro": "rimarrebbero"},
        "congiuntivo_presente": {"io": "rimanga", "tu": "rimanga", "lui/lei": "rimanga", "noi": "rimaniamo", "voi": "rimaniate", "loro": "rimangano"},
        "passato_remoto": {"io": "rimasi", "tu": "rimanesti", "lui/lei": "rimase", "noi": "rimanemmo", "voi": "rimaneste", "loro": "rimasero"}
      }
    },
    {
      infinitive: "piacere“, conjugation: ”irr.“, meaning: ”喜欢（使...喜欢）",
      tenses: {
        "presente": {"io": "piaccio", "tu": "piaci", "lui/lei": "piace", "noi": "piacciamo", "voi": "piacete", "loro": "piacciono"},
        "passato_prossimo": {"io": "sono piaciuto", "tu": "sei piaciuto", "lui/lei": "è piaciuto", "noi": "siamo piaciuti", "voi": "siete piaciuti", "loro": "sono piaciuti"},
        "imperfetto": {"io": "piacevo", "tu": "piacevi", "lui/lei": "piaceva", "noi": "piacevamo", "voi": "piacevate", "loro": "piacevano"},
        "futuro_semplice": {"io": "piacerò", "tu": "piacerai", "lui/lei": "piacerà", "noi": "piaceremo", "voi": "piacerete", "loro": "piaceranno"},
        "condizionale": {"io": "piacerei", "tu": "piaceresti", "lui/lei": "piacerebbe", "noi": "piaceremmo", "voi": "piacereste", "loro": "piacerebbero"},
        "congiuntivo_presente": {"io": "piaccia", "tu": "piaccia", "lui/lei": "piaccia", "noi": "piacciamo", "voi": "piacciate", "loro": "piacciano"},
        "passato_remoto": {"io": "piacqui", "tu": "piacesti", "lui/lei": "piacque", "noi": "piacemmo", "voi": "piaceste", "loro": "piacquero"}
      }
    },
    {
      infinitive: "vedere“, conjugation: ”irr.“, meaning: ”看见",
      tenses: {
        "presente": {"io": "vedo", "tu": "vedi", "lui/lei": "vede", "noi": "vediamo", "voi": "vedete", "loro": "vedono"},
        "passato_prossimo": {"io": "ho visto", "tu": "hai visto", "lui/lei": "ha visto", "noi": "abbiamo visto", "voi": "avete visto", "loro": "hanno visto"},
        "imperfetto": {"io": "vedevo", "tu": "vedevi", "lui/lei": "vedeva", "noi": "vedevamo", "voi": "vedevate", "loro": "vedevano"},
        "futuro_semplice": {"io": "vedrò", "tu": "vedrai", "lui/lei": "vedrà", "noi": "vedremo", "voi": "vedrete", "loro": "vedranno"},
        "condizionale": {"io": "vedrei", "tu": "vedresti", "lui/lei": "vedrebbe", "noi": "vedremmo", "voi": "vedreste", "loro": "vedrebbero"},
        "congiuntivo_presente": {"io": "veda", "tu": "veda", "lui/lei": "veda", "noi": "vediamo", "voi": "vediate", "loro": "vedano"},
        "passato_remoto": {"io": "vidi", "tu": "vedesti", "lui/lei": "vide", "noi": "vedemmo", "voi": "vedeste", "loro": "videro"}
      }
    },
    {
      infinitive: "tenere“, conjugation: ”irr.“, meaning: ”拿着、保持",
      tenses: {
        "presente": {"io": "tengo", "tu": "tieni", "lui/lei": "tiene", "noi": "teniamo", "voi": "tenete", "loro": "tengono"},
        "passato_prossimo": {"io": "ho tenuto", "tu": "hai tenuto", "lui/lei": "ha tenuto", "noi": "abbiamo tenuto", "voi": "avete tenuto", "loro": "hanno tenuto"},
        "imperfetto": {"io": "tenevo", "tu": "tenevi", "lui/lei": "teneva", "noi": "tenevamo", "voi": "tenevate", "loro": "tenevano"},
        "futuro_semplice": {"io": "terrò", "tu": "terrai", "lui/lei": "terrà", "noi": "terremo", "voi": "terrete", "loro": "terranno"},
        "condizionale": {"io": "terrei", "tu": "terresti", "lui/lei": "terrebbe", "noi": "terremmo", "voi": "terreste", "loro": "terrebbero"},
        "congiuntivo_presente": {"io": "tenga", "tu": "tenga", "lui/lei": "tenga", "noi": "teniamo", "voi": "teniate", "loro": "tengano"},
        "passato_remoto": {"io": "tenni", "tu": "tenesti", "lui/lei": "tenne", "noi": "tenemmo", "voi": "teneste", "loro": "tennero"}
      }
    },
    {
      infinitive: "salire“, conjugation: ”irr.“, meaning: ”上、登",
      tenses: {
        "presente": {"io": "salgo", "tu": "sali", "lui/lei": "sale", "noi": "saliamo", "voi": "salite", "loro": "salgono"},
        "passato_prossimo": {"io": "sono salito", "tu": "sei salito", "lui/lei": "è salito", "noi": "siamo saliti", "voi": "siete saliti", "loro": "sono saliti"},
        "imperfetto": {"io": "salivo", "tu": "salivi", "lui/lei": "saliva", "noi": "salivamo", "voi": "salivate", "loro": "salivano"},
        "futuro_semplice": {"io": "salirò", "tu": "salirai", "lui/lei": "salirà", "noi": "saliremo", "voi": "salirete", "loro": "saliranno"},
        "condizionale": {"io": "salirei", "tu": "saliresti", "lui/lei": "salirebbe", "noi": "saliremmo", "voi": "salireste", "loro": "salirebbero"},
        "congiuntivo_presente": {"io": "salga", "tu": "salga", "lui/lei": "salga", "noi": "saliamo", "voi": "saliate", "loro": "salgano"},
        "passato_remoto": {"io": "sali'", "tu": "salisti", "lui/lei": "salì", "noi": "salimmo", "voi": "saliste", "loro": "salirono"}
      }
    },
    {
      infinitive: "scegliere“, conjugation: ”irr.“, meaning: ”选择",
      tenses: {
        "presente": {"io": "scelgo", "tu": "scegli", "lui/lei": "sceglie", "noi": "scegliamo", "voi": "scegliete", "loro": "scelgono"},
        "passato_prossimo": {"io": "ho scelto", "tu": "hai scelto", "lui/lei": "ha scelto", "noi": "abbiamo scelto", "voi": "avete scelto", "loro": "hanno scelto"},
        "imperfetto": {"io": "sceglievo", "tu": "sceglievi", "lui/lei": "sceglieva", "noi": "sceglievamo", "voi": "sceglievate", "loro": "sceglievano"},
        "futuro_semplice": {"io": "sceglierò", "tu": "sceglierai", "lui/lei": "sceglierà", "noi": "sceglieremo", "voi": "sceglierete", "loro": "sceglieranno"},
        "condizionale": {"io": "sceglierei", "tu": "sceglieresti", "lui/lei": "sceglierebbe", "noi": "sceglieremmo", "voi": "scegliereste", "loro": "sceglierebbero"},
        "congiuntivo_presente": {"io": "scelga", "tu": "scelga", "lui/lei": "scelga", "noi": "scegliamo", "voi": "scegliate", "loro": "scelgano"},
        "passato_remoto": {"io": "scelsi", "tu": "scegliesti", "lui/lei": "scelse", "noi": "scegliemmo", "voi": "sceglieste", "loro": "scelsero"}
      }
    },
    {
      infinitive: "volgere“, conjugation: ”irr.“, meaning: ”转向",
      tenses: {
        "presente": {"io": "volgo", "tu": "volgi", "lui/lei": "volge", "noi": "volgiamo", "voi": "volgete", "loro": "volgono"},
        "passato_prossimo": {"io": "ho volto", "tu": "hai volto", "lui/lei": "ha volto", "noi": "abbiamo volto", "voi": "avete volto", "loro": "hanno volto"},
        "imperfetto": {"io": "volgevo", "tu": "volgevi", "lui/lei": "volgeva", "noi": "volgevamo", "voi": "volgevate", "loro": "volgevano"},
        "futuro_semplice": {"io": "volgerò", "tu": "volgerai", "lui/lei": "volgerà", "noi": "volgeremo", "voi": "volgerete", "loro": "volgeranno"},
        "condizionale": {"io": "volgerei", "tu": "volgeresti", "lui/lei": "volgerebbe", "noi": "volgeremmo", "voi": "volgereste", "loro": "volgerebbero"},
        "congiuntivo_presente": {"io": "volga", "tu": "volga", "lui/lei": "volga", "noi": "volgiamo", "voi": "volgiate", "loro": "volgano"},
        "passato_remoto": {"io": "volsi", "tu": "volgesti", "lui/lei": "volse", "noi": "volgemmo", "voi": "volgeste", "loro": "volsero"}
      }
    },
    {
      infinitive: "tradurre“, conjugation: ”irr.“, meaning: ”翻译",
      tenses: {
        "presente": {"io": "traduco", "tu": "traduci", "lui/lei": "traduce", "noi": "traduciamo", "voi": "traducete", "loro": "traducono"},
        "passato_prossimo": {"io": "ho tradotto", "tu": "hai tradotto", "lui/lei": "ha tradotto", "noi": "abbiamo tradotto", "voi": "avete tradotto", "loro": "hanno tradotto"},
        "imperfetto": {"io": "traducevo", "tu": "traducevi", "lui/lei": "traduceva", "noi": "traducevamo", "voi": "traducevate", "loro": "traducevano"},
        "futuro_semplice": {"io": "tradurrò", "tu": "tradurrai", "lui/lei": "tradurrà", "noi": "tradurremo", "voi": "tradurrete", "loro": "tradurranno"},
        "condizionale": {"io": "tradurrei", "tu": "tradurresti", "lui/lei": "tradurrebbe", "noi": "tradurremmo", "voi": "tradurreste", "loro": "tradurrebbero"},
        "congiuntivo_presente": {"io": "traduca", "tu": "traduca", "lui/lei": "traduca", "noi": "traduciamo", "voi": "traduciate", "loro": "traducano"},
        "passato_remoto": {"io": "tradussi", "tu": "traducesti", "lui/lei": "tradusse", "noi": "traducemmo", "voi": "traduceste", "loro": "tradussero"}
      }
    },
    {
      infinitive: "porre“, conjugation: ”irr.“, meaning: ”放置",
      tenses: {
        "presente": {"io": "pongo", "tu": "poni", "lui/lei": "pone", "noi": "poniamo", "voi": "ponete", "loro": "pongono"},
        "passato_prossimo": {"io": "ho posto", "tu": "hai posto", "lui/lei": "ha posto", "noi": "abbiamo posto", "voi": "avete posto", "loro": "hanno posto"},
        "imperfetto": {"io": "ponevo", "tu": "ponevi", "lui/lei": "poneva", "noi": "ponevamo", "voi": "ponevate", "loro": "ponevano"},
        "futuro_semplice": {"io": "porrò", "tu": "porrai", "lui/lei": "porrà", "noi": "porremo", "voi": "porrete", "loro": "porranno"},
        "condizionale": {"io": "porrei", "tu": "porresti", "lui/lei": "porrebbe", "noi": "porremmo", "voi": "porreste", "loro": "porrebbero"},
        "congiuntivo_presente": {"io": "ponga", "tu": "ponga", "lui/lei": "ponga", "noi": "poniamo", "voi": "poniate", "loro": "pongano"},
        "passato_remoto": {"io": "posi", "tu": "ponesti", "lui/lei": "pose", "noi": "ponemmo", "voi": "poneste", "loro": "posero"}
      }
    },

    // ===== 第一变位规则动词 (-are) =====
    {
      infinitive: "parlare“, conjugation: ”1“, meaning: ”说话",
      tenses: {
        "presente": {"io": "parlo", "tu": "parli", "lui/lei": "parla", "noi": "parliamo", "voi": "parlate", "loro": "parlano"},
        "passato_prossimo": {"io": "ho parlato", "tu": "hai parlato", "lui/lei": "ha parlato", "noi": "abbiamo parlato", "voi": "avete parlato", "loro": "hanno parlato"},
        "imperfetto": {"io": "parlavo", "tu": "parlavi", "lui/lei": "parlava", "noi": "parlavamo", "voi": "parlavate", "loro": "parlavano"},
        "futuro_semplice": {"io": "parlerò", "tu": "parlerai", "lui/lei": "parlerà", "noi": "parleremo", "voi": "parlerete", "loro": "parleranno"},
        "condizionale": {"io": "parlerei", "tu": "parleresti", "lui/lei": "parlerebbe", "noi": "parleremmo", "voi": "parlereste", "loro": "parlerebbero"},
        "congiuntivo_presente": {"io": "parli", "tu": "parli", "lui/lei": "parli", "noi": "parliamo", "voi": "parliate", "loro": "parlino"},
        "passato_remoto": {"io": "parlai", "tu": "parlasti", "lui/lei": "parlò", "noi": "parlammo", "voi": "parlaste", "loro": "parlarono"}
      }
    },
    {
      infinitive: "mangiare“, conjugation: ”1“, meaning: ”吃",
      tenses: {
        "presente": {"io": "mangio", "tu": "mangi", "lui/lei": "mangia", "noi": "mangiamo", "voi": "mangiate", "loro": "mangiano"},
        "passato_prossimo": {"io": "ho mangiato", "tu": "hai mangiato", "lui/lei": "ha mangiato", "noi": "abbiamo mangiato", "voi": "avete mangiato", "loro": "hanno mangiato"},
        "imperfetto": {"io": "mangiavo", "tu": "mangiavi", "lui/lei": "mangiava", "noi": "mangiavamo", "voi": "mangiavate", "loro": "mangiavano"},
        "futuro_semplice": {"io": "mangerò", "tu": "mangerai", "lui/lei": "mangerà", "noi": "mangeremo", "voi": "mangerete", "loro": "mangeranno"},
        "condizionale": {"io": "mangerei", "tu": "mangeresti", "lui/lei": "mangerebbe", "noi": "mangeremmo", "voi": "mangereste", "loro": "mangerebbero"},
        "congiuntivo_presente": {"io": "mangi", "tu": "mangi", "lui/lei": "mangi", "noi": "mangiamo", "voi": "mangiate", "loro": "mangino"},
        "passato_remoto": {"io": "mangiai", "tu": "mangiasti", "lui/lei": "mangiò", "noi": "mangiammo", "voi": "mangiaste", "loro": "mangiarono"}
      }
    },
    {
      infinitive: "studiare“, conjugation: ”1“, meaning: ”学习",
      tenses: {
        "presente": {"io": "studio", "tu": "studi", "lui/lei": "studia", "noi": "studiamo", "voi": "studiate", "loro": "studiano"},
        "passato_prossimo": {"io": "ho studiato", "tu": "hai studiato", "lui/lei": "ha studiato", "noi": "abbiamo studiato", "voi": "avete studiato", "loro": "hanno studiato"},
        "imperfetto": {"io": "studiavo", "tu": "studiavi", "lui/lei": "studiava", "noi": "studiavamo", "voi": "studiavate", "loro": "studiavano"},
        "futuro_semplice": {"io": "studierò", "tu": "studierai", "lui/lei": "studierà", "noi": "studieremo", "voi": "studierete", "loro": "studieranno"},
        "condizionale": {"io": "studierei", "tu": "studieresti", "lui/lei": "studierebbe", "noi": "studieremmo", "voi": "studiereste", "loro": "studierebbero"},
        "congiuntivo_presente": {"io": "studi", "tu": "studi", "lui/lei": "studi", "noi": "studiamo", "voi": "studiate", "loro": "studino"},
        "passato_remoto": {"io": "studiai", "tu": "studiasti", "lui/lei": "studiò", "noi": "studiammo", "voi": "studiaste", "loro": "studiaron"}
      }
    },
    {
      infinitive: "lavorare“, conjugation: ”1“, meaning: ”工作",
      tenses: {
        "presente": {"io": "lavoro", "tu": "lavori", "lui/lei": "lavora", "noi": "lavoriamo", "voi": "lavorate", "loro": "lavorano"},
        "passato_prossimo": {"io": "ho lavorato", "tu": "hai lavorato", "lui/lei": "ha lavorato", "noi": "abbiamo lavorato", "voi": "avete lavorato", "loro": "hanno lavorato"},
        "imperfetto": {"io": "lavoravo", "tu": "lavoravi", "lui/lei": "lavorava", "noi": "lavoravamo", "voi": "lavoravate", "loro": "lavoravano"},
        "futuro_semplice": {"io": "lavorerò", "tu": "lavorerai", "lui/lei": "lavorerà", "noi": "lavoreremo", "voi": "lavorerete", "loro": "lavoreranno"},
        "condizionale": {"io": "lavorerei", "tu": "lavoreresti", "lui/lei": "lavorerebbe", "noi": "lavoreremmo", "voi": "lavorereste", "loro": "lavorerebbero"},
        "congiuntivo_presente": {"io": "lavori", "tu": "lavori", "lui/lei": "lavori", "noi": "lavoriamo", "voi": "lavoriate", "loro": "lavorino"},
        "passato_remoto": {"io": "lavorai", "tu": "lavorasti", "lui/lei": "lavorò", "noi": "lavorammo", "voi": "lavoraste", "loro": "lavorarono"}
      }
    },
    {
      infinitive: "comprare“, conjugation: ”1“, meaning: ”买",
      tenses: {
        "presente": {"io": "compro", "tu": "compri", "lui/lei": "compra", "noi": "compriamo", "voi": "comprate", "loro": "comprano"},
        "passato_prossimo": {"io": "ho comprato", "tu": "hai comprato", "lui/lei": "ha comprato", "noi": "abbiamo comprato", "voi": "avete comprato", "loro": "hanno comprato"},
        "imperfetto": {"io": "compravo", "tu": "compravi", "lui/lei": "comprava", "noi": "compravamo", "voi": "compravate", "loro": "compravano"},
        "futuro_semplice": {"io": "comprerò", "tu": "comprerai", "lui/lei": "comprerà", "noi": "compreremo", "voi": "comprerete", "loro": "compreranno"},
        "condizionale": {"io": "comprerei", "tu": "compreresti", "lui/lei": "comprerebbe", "noi": "compreremmo", "voi": "comprereste", "loro": "comprerebbero"},
        "congiuntivo_presente": {"io": "compri", "tu": "compri", "lui/lei": "compri", "noi": "compriamo", "voi": "compriate", "loro": "comprino"},
        "passato_remoto": {"io": "comprai", "tu": "comprasti", "lui/lei": "comprò", "noi": "comprammo", "voi": "compraste", "loro": "comprarono"}
      }
    },
    {
      infinitive: "cantare“, conjugation: ”1“, meaning: ”唱歌",
      tenses: {
        "presente": {"io": "canto", "tu": "canti", "lui/lei": "canta", "noi": "cantiamo", "voi": "cantate", "loro": "cantano"},
        "passato_prossimo": {"io": "ho cantato", "tu": "hai cantato", "lui/lei": "ha cantato", "noi": "abbiamo cantato", "voi": "avete cantato", "loro": "hanno cantato"},
        "imperfetto": {"io": "cantavo", "tu": "cantavi", "lui/lei": "cantava", "noi": "cantavamo", "voi": "cantavate", "loro": "cantavano"},
        "futuro_semplice": {"io": "canterò", "tu": "canterai", "lui/lei": "canterà", "noi": "canteremo", "voi": "canterete", "loro": "canteranno"},
        "condizionale": {"io": "canterei", "tu": "canteresti", "lui/lei": "canterebbe", "noi": "canteremmo", "voi": "cantereste", "loro": "canterebbero"},
        "congiuntivo_presente": {"io": "canti", "tu": "canti", "lui/lei": "canti", "noi": "cantiamo", "voi": "cantiate", "loro": "cantino"},
        "passato_remoto": {"io": "cantai", "tu": "cantasti", "lui/lei": "cantò", "noi": "cantammo", "voi": "cantaste", "loro": "cantarono"}
      }
    },
    {
      infinitive: "amare“, conjugation: ”1“, meaning: ”爱",
      tenses: {
        "presente": {"io": "amo", "tu": "ami", "lui/lei": "ama", "noi": "amiamo", "voi": "amate", "loro": "amano"},
        "passato_prossimo": {"io": "ho amato", "tu": "hai amato", "lui/lei": "ha amato", "noi": "abbiamo amato", "voi": "avete amato", "loro": "hanno amato"},
        "imperfetto": {"io": "amavo", "tu": "amavi", "lui/lei": "amava", "noi": "amavamo", "voi": "amavate", "loro": "amavano"},
        "futuro_semplice": {"io": "amerò", "tu": "amerai", "lui/lei": "amerà", "noi": "ameremo", "voi": "amerete", "loro": "ameranno"},
        "condizionale": {"io": "amerei", "tu": "ameresti", "lui/lei": "amerebbe", "noi": "ameremmo", "voi": "amereste", "loro": "amerebbero"},
        "congiuntivo_presente": {"io": "ami", "tu": "ami", "lui/lei": "ami", "noi": "amiamo", "voi": "amiate", "loro": "amino"},
        "passato_remoto": {"io": "amai", "tu": "amasti", "lui/lei": "amò", "noi": "amammo", "voi": "amaste", "loro": "amarono"}
      }
    },
    {
      infinitive: "passare“, conjugation: ”1“, meaning: ”经过、度过",
      tenses: {
        "presente": {"io": "passo", "tu": "passi", "lui/lei": "passa", "noi": "passiamo", "voi": "passate", "loro": "passano"},
        "passato_prossimo": {"io": "ho passato", "tu": "hai passato", "lui/lei": "ha passato", "noi": "abbiamo passato", "voi": "avete passato", "loro": "hanno passato"},
        "imperfetto": {"io": "passavo", "tu": "passavi", "lui/lei": "passava", "noi": "passavamo", "voi": "passavate", "loro": "passavano"},
        "futuro_semplice": {"io": "passerò", "tu": "passerai", "lui/lei": "passerà", "noi": "passeremo", "voi": "passerete", "loro": "passeranno"},
        "condizionale": {"io": "passerei", "tu": "passeresti", "lui/lei": "passerebbe", "noi": "passeremmo", "voi": "passereste", "loro": "passerebbero"},
        "congiuntivo_presente": {"io": "passi", "tu": "passi", "lui/lei": "passi", "noi": "passiamo", "voi": "passiate", "loro": "passino"},
        "passato_remoto": {"io": "passai", "tu": "passasti", "lui/lei": "passò", "noi": "passammo", "voi": "passaste", "loro": "passarono"}
      }
    },
    {
      infinitive: "molestare“, conjugation: ”1“, meaning: ”打扰",
      tenses: {
        "presente": {"io": "molesto", "tu": "molesti", "lui/lei": "molesta", "noi": "molestiamo", "voi": "molestate", "loro": "molestano"},
        "passato_prossimo": {"io": "ho molestato", "tu": "hai molestato", "lui/lei": "ha molestato", "noi": "abbiamo molestato", "voi": "avete molestato", "loro": "hanno molestato"},
        "imperfetto": {"io": "molestavo", "tu": "molestavi", "lui/lei": "molestava", "noi": "molestavamo", "voi": "molestavate", "loro": "molestavano"},
        "futuro_semplice": {"io": "molesterò", "tu": "molesterai", "lui/lei": "molesterà", "noi": "molesteremo", "voi": "molesterete", "loro": "molesteranno"},
        "condizionale": {"io": "molesterei", "tu": "molesteresti", "lui/lei": "molesterebbe", "noi": "molesteremmo", "voi": "molestereste", "loro": "molesterebbero"},
        "congiuntivo_presente": {"io": "molesti", "tu": "molesti", "lui/lei": "molesti", "noi": "molestiamo", "voi": "molestiate", "loro": "molestino"},
        "passato_remoto": {"io": "molestai", "tu": "molestasti", "lui/lei": "molestò", "noi": "molestammo", "voi": "molestaste", "loro": "molestarono"}
      }
    },
    {
      infinitive: "ricordare“, conjugation: ”1“, meaning: ”记得",
      tenses: {
        "presente": {"io": "ricordo", "tu": "ricordi", "lui/lei": "ricorda", "noi": "ricordiamo", "voi": "ricordate", "loro": "ricordano"},
        "passato_prossimo": {"io": "ho ricordato", "tu": "hai ricordato", "lui/lei": "ha ricordato", "noi": "abbiamo ricordato", "voi": "avete ricordato", "loro": "hanno ricordato"},
        "imperfetto": {"io": "ricordavo", "tu": "ricordavi", "lui/lei": "ricordava", "noi": "ricordavamo", "voi": "ricordavate", "loro": "ricordavano"},
        "futuro_semplice": {"io": "ricorderò", "tu": "ricorderai", "lui/lei": "ricorderà", "noi": "ricorderemo", "voi": "ricorderete", "loro": "ricorderanno"},
        "condizionale": {"io": "ricorderei", "tu": "ricorderesti", "lui/lei": "ricorderebbe", "noi": "ricorderemmo", "voi": "ricordereste", "loro": "ricorderebbero"},
        "congiuntivo_presente": {"io": "ricordi", "tu": "ricordi", "lui/lei": "ricordi", "noi": "ricordiamo", "voi": "ricordiate", "loro": "ricordino"},
        "passato_remoto": {"io": "ricordai", "tu": "ricordasti", "lui/lei": "ricordò", "noi": "ricordammo", "voi": "ricordaste", "loro": "ricordarono"}
      }
    },

    // ===== 第二变位规则动词 (-ere) =====
    {
      infinitive: "credere“, conjugation: ”2“, meaning: ”相信",
      tenses: {
        "presente": {"io": "credo", "tu": "credi", "lui/lei": "crede", "noi": "crediamo", "voi": "credete", "loro": "credono"},
        "passato_prossimo": {"io": "ho creduto", "tu": "hai creduto", "lui/lei": "ha creduto", "noi": "abbiamo creduto", "voi": "avete creduto", "loro": "hanno creduto"},
        "imperfetto": {"io": "credevo", "tu": "credevi", "lui/lei": "credeva", "noi": "credevamo", "voi": "credevate", "loro": "credevano"},
        "futuro_semplice": {"io": "crederò", "tu": "crederai", "lui/lei": "crederà", "noi": "crederemo", "voi": "crederete", "loro": "crederanno"},
        "condizionale": {"io": "crederei", "tu": "crederesti", "lui/lei": "crederebbe", "noi": "crederemmo", "voi": "credereste", "loro": "crederebbero"},
        "congiuntivo_presente": {"io": "creda", "tu": "creda", "lui/lei": "creda", "noi": "crediamo", "voi": "crediate", "loro": "credano"},
        "passato_remoto": {"io": "credei", "tu": "credesti", "lui/lei": "credé", "noi": "credemmo", "voi": "credeste", "loro": "crederono"}
      }
    },
    {
      infinitive: "ricevere“, conjugation: ”2“, meaning: ”收到",
      tenses: {
        "presente": {"io": "ricevo", "tu": "ricevi", "lui/lei": "riceve", "noi": "riceviamo", "voi": "ricevete", "loro": "ricevono"},
        "passato_prossimo": {"io": "ho ricevuto", "tu": "hai ricevuto", "lui/lei": "ha ricevuto", "noi": "abbiamo ricevuto", "voi": "avete ricevuto", "loro": "hanno ricevuto"},
        "imperfetto": {"io": "ricevevo", "tu": "ricevevi", "lui/lei": "riceveva", "noi": "ricevevamo", "voi": "ricevevate", "loro": "ricevevano"},
        "futuro_semplice": {"io": "riceverò", "tu": "riceverai", "lui/lei": "riceverà", "noi": "riceveremo", "voi": "riceverete", "loro": "riceveranno"},
        "condizionale": {"io": "riceverei", "tu": "riceveresti", "lui/lei": "riceverebbe", "noi": "riceveremmo", "voi": "ricevereste", "loro": "riceverebbero"},
        "congiuntivo_presente": {"io": "riceva", "tu": "riceva", "lui/lei": "riceva", "noi": "riceviamo", "voi": "riceviate", "loro": "ricevano"},
        "passato_remoto": {"io": "ricevei", "tu": "ricevesti", "lui/lei": "ricevé", "noi": "ricevemmo", "voi": "riceveste", "loro": "riceverono"}
      }
    },
    {
      infinitive: "vendere“, conjugation: ”2“, meaning: ”卖",
      tenses: {
        "presente": {"io": "vendo", "tu": "vendi", "lui/lei": "vende", "noi": "vendiamo", "voi": "vendete", "loro": "vendono"},
        "passato_prossimo": {"io": "ho venduto", "tu": "hai venduto", "lui/lei": "ha venduto", "noi": "abbiamo venduto", "voi": "avete venduto", "loro": "hanno venduto"},
        "imperfetto": {"io": "vendevo", "tu": "vendevi", "lui/lei": "vendeva", "noi": "vendevamo", "voi": "vendevate", "loro": "vendevano"},
        "futuro_semplice": {"io": "venderò", "tu": "venderai", "lui/lei": "venderà", "noi": "venderemo", "voi": "venderete", "loro": "venderanno"},
        "condizionale": {"io": "venderei", "tu": "venderesti", "lui/lei": "venderebbe", "noi": "venderemmo", "voi": "vendereste", "loro": "venderebbero"},
        "congiuntivo_presente": {"io": "venda", "tu": "venda", "lui/lei": "venda", "noi": "vendiamo", "voi": "vendiate", "loro": "vendano"},
        "passato_remoto": {"io": "vendei", "tu": "vendesti", "lui/lei": "vendé", "noi": "vendemmo", "voi": "vendeste", "loro": "venderono"}
      }
    },
    {
      infinitive: "temere“, conjugation: ”2“, meaning: ”害怕",
      tenses: {
        "presente": {"io": "temo", "tu": "temi", "lui/lei": "teme", "noi": "temiamo", "voi": "temete", "loro": "temono"},
        "passato_prossimo": {"io": "ho temuto", "tu": "hai temuto", "lui/lei": "ha temuto", "noi": "abbiamo temuto", "voi": "avete temuto", "loro": "hanno temuto"},
        "imperfetto": {"io": "temevo", "tu": "temevi", "lui/lei": "temeva", "noi": "temevamo", "voi": "temevate", "loro": "temevano"},
        "futuro_semplice": {"io": "temerò", "tu": "temerai", "lui/lei": "temerà", "noi": "temeremo", "voi": "temerete", "loro": "temeranno"},
        "condizionale": {"io": "temerei", "tu": "temeresti", "lui/lei": "temerebbe", "noi": "temeremmo", "voi": "temereste", "loro": "temerebbero"},
        "congiuntivo_presente": {"io": "tema", "tu": "tema", "lui/lei": "tema", "noi": "temiamo", "voi": "temiate", "loro": "temano"},
        "passato_remoto": {"io": "temei", "tu": "temesti", "lui/lei": "temé", "noi": "tememmo", "voi": "temeste", "loro": "temerono"}
      }
    },
    {
      infinitive: "cadere“, conjugation: ”irr.“, meaning: ”落下",
      tenses: {
        "presente": {"io": "cado", "tu": "cadi", "lui/lei": "cade", "noi": "cadiamo", "voi": "cadete", "loro": "cadono"},
        "passato_prossimo": {"io": "sono caduto", "tu": "sei caduto", "lui/lei": "è caduto", "noi": "siamo caduti", "voi": "siete caduti", "loro": "sono caduti"},
        "imperfetto": {"io": "cadevo", "tu": "cadevi", "lui/lei": "cadeva", "noi": "cadevamo", "voi": "cadevate", "loro": "cadevano"},
        "futuro_semplice": {"io": "cadrò", "tu": "cadrai", "lui/lei": "cadrà", "noi": "cadremo", "voi": "cadrete", "loro": "cadranno"},
        "condizionale": {"io": "cadrei", "tu": "cadresti", "lui/lei": "cadrebbe", "noi": "cadremmo", "voi": "cadreste", "loro": "cadrebbero"},
        "congiuntivo_presente": {"io": "cada", "tu": "cada", "lui/lei": "cada", "noi": "cadiamo", "voi": "cadiate", "loro": "cadano"},
        "passato_remoto": {"io": "caddi", "tu": "cadesti", "lui/lei": "cadde", "noi": "cademmo", "voi": "cadeste", "loro": "caddero"}
      }
    },

    // ===== 第三变位规则动词 (-ire) =====
    {
      infinitive: "dormire“, conjugation: ”3“, meaning: ”睡觉",
      tenses: {
        "presente": {"io": "dormo", "tu": "dormi", "lui/lei": "dorme", "noi": "dormiamo", "voi": "dormite", "loro": "dormono"},
        "passato_prossimo": {"io": "ho dormito", "tu": "hai dormito", "lui/lei": "ha dormito", "noi": "abbiamo dormito", "voi": "avete dormito", "loro": "hanno dormito"},
        "imperfetto": {"io": "dormivo", "tu": "dormivi", "lui/lei": "dormiva", "noi": "dormivamo", "voi": "dormivate", "loro": "dormivano"},
        "futuro_semplice": {"io": "dormirò", "tu": "dormirai", "lui/lei": "dormirà", "noi": "dormiremo", "voi": "dormirete", "loro": "dormiranno"},
        "condizionale": {"io": "dormirei", "tu": "dormiresti", "lui/lei": "dormirebbe", "noi": "dormiremmo", "voi": "dormireste", "loro": "dormirebbero"},
        "congiuntivo_presente": {"io": "dorma", "tu": "dorma", "lui/lei": "dorma", "noi": "dormiamo", "voi": "dormiate", "loro": "dormano"},
        "passato_remoto": {"io": "dormii", "tu": "dormisti", "lui/lei": "dormì", "noi": "dormimmo", "voi": "dormiste", "loro": "dormirono"}
      }
    },
    {
      infinitive: "sentire“, conjugation: ”3“, meaning: ”听见、感觉",
      tenses: {
        "presente": {"io": "sento", "tu": "senti", "lui/lei": "sente", "noi": "sentiamo", "voi": "sentite", "loro": "sentono"},
        "passato_prossimo": {"io": "ho sentito", "tu": "hai sentito", "lui/lei": "ha sentito", "noi": "abbiamo sentito", "voi": "avete sentito", "loro": "hanno sentito"},
        "imperfetto": {"io": "sentivo", "tu": "sentivi", "lui/lei": "sentiva", "noi": "sentivamo", "voi": "sentivate", "loro": "sentivano"},
        "futuro_semplice": {"io": "sentirò", "tu": "sentirai", "lui/lei": "sentirà", "noi": "sentiremo", "voi": "sentirete", "loro": "sentiranno"},
        "condizionale": {"io": "sentirei", "tu": "sentiresti", "lui/lei": "sentirebbe", "noi": "sentiremmo", "voi": "sentireste", "loro": "sentirebbero"},
        "congiuntivo_presente": {"io": "senta", "tu": "senta", "lui/lei": "senta", "noi": "sentiamo", "voi": "sentiate", "loro": "sentano"},
        "passato_remoto": {"io": "sentii", "tu": "sentisti", "lui/lei": "sentì", "noi": "sentimmo", "voi": "sentiste", "loro": "sentirono"}
      }
    },
    {
      infinitive: "partire“, conjugation: ”3“, meaning: ”出发",
      tenses: {
        "presente": {"io": "parto", "tu": "parti", "lui/lei": "parte", "noi": "partiamo", "voi": "partite", "loro": "partono"},
        "passato_prossimo": {"io": "sono partito", "tu": "sei partito", "lui/lei": "è partito", "noi": "siamo partiti", "voi": "siete partiti", "loro": "sono partiti"},
        "imperfetto": {"io": "partivo", "tu": "partivi", "lui/lei": "partiva", "noi": "partivamo", "voi": "partivate", "loro": "partivano"},
        "futuro_semplice": {"io": "partirò", "tu": "partirai", "lui/lei": "partirà", "noi": "partiremo", "voi": "partirete", "loro": "partiranno"},
        "condizionale": {"io": "partirei", "tu": "partiresti", "lui/lei": "partirebbe", "noi": "partiremmo", "voi": "partireste", "loro": "partirebbero"},
        "congiuntivo_presente": {"io": "parta", "tu": "parta", "lui/lei": "parta", "noi": "partiamo", "voi": "partiate", "loro": "partano"},
        "passato_remoto": {"io": "partii", "tu": "partisti", "lui/lei": "partì", "noi": "partimmo", "voi": "partiste", "loro": "partirono"}
      }
    },
    {
      infinitive: "aprire“, conjugation: ”irr.“, meaning: ”打开",
      tenses: {
        "presente": {"io": "apro", "tu": "apri", "lui/lei": "apre", "noi": "apriamo", "voi": "aprite", "loro": "aprono"},
        "passato_prossimo": {"io": "ho aperto", "tu": "hai aperto", "lui/lei": "ha aperto", "noi": "abbiamo aperto", "voi": "avete aperto", "loro": "hanno aperto"},
        "imperfetto": {"io": "aprivo", "tu": "aprivi", "lui/lei": "apriva", "noi": "aprivamo", "voi": "aprivate", "loro": "aprivano"},
        "futuro_semplice": {"io": "aprirò", "tu": "aprirai", "lui/lei": "aprirà", "noi": "apriremo", "voi": "aprirete", "loro": "apriranno"},
        "condizionale": {"io": "aprirei", "tu": "apriresti", "lui/lei": "aprirebbe", "noi": "apriremmo", "voi": "aprireste", "loro": "aprirebbero"},
        "congiuntivo_presente": {"io": "apra", "tu": "apra", "lui/lei": "apra", "noi": "apriamo", "voi": "apriate", "loro": "aprano"},
        "passato_remoto": {"io": "aprii", "tu": "apristi", "lui/lei": "aprì", "noi": "aprimmo", "voi": "apriste", "loro": "aprirono"}
      }
    },
    {
      infinitive: "offrire“, conjugation: ”irr.“, meaning: ”提供、请客",
      tenses: {
        "presente": {"io": "offro", "tu": "offri", "lui/lei": "offre", "noi": "offriamo", "voi": "offrite", "loro": "offrono"},
        "passato_prossimo": {"io": "ho offerto", "tu": "hai offerto", "lui/lei": "ha offerto", "noi": "abbiamo offerto", "voi": "avete offerto", "loro": "hanno offerto"},
        "imperfetto": {"io": "offrivo", "tu": "offrivi", "lui/lei": "offriva", "noi": "offrivamo", "voi": "offrivate", "loro": "offrivano"},
        "futuro_semplice": {"io": "offrirò", "tu": "offrirai", "lui/lei": "offrirà", "noi": "offriremo", "voi": "offrirete", "loro": "offriranno"},
        "condizionale": {"io": "offrirei", "tu": "offriresti", "lui/lei": "offrirebbe", "noi": "offriremmo", "voi": "offrireste", "loro": "offrirebbero"},
        "congiuntivo_presente": {"io": "offra", "tu": "offra", "lui/lei": "offra", "noi": "offriamo", "voi": "offriate", "loro": "offrano"},
        "passato_remoto": {"io": "offrii", "tu": "offristi", "lui/lei": "offrì", "noi": "offrimmo", "voi": "offriste", "loro": "offrirono"}
      }
    },
    {
      infinitive: "capire“, conjugation: ”3“, meaning: ”理解",
      tenses: {
        "presente": {"io": "capisco", "tu": "capisci", "lui/lei": "capisce", "noi": "capiamo", "voi": "capite", "loro": "capiscono"},
        "passato_prossimo": {"io": "ho capito", "tu": "hai capito", "lui/lei": "ha capito", "noi": "abbiamo capito", "voi": "avete capito", "loro": "hanno capito"},
        "imperfetto": {"io": "capivo", "tu": "capivi", "lui/lei": "capiva", "noi": "capivamo", "voi": "capivate", "loro": "capivano"},
        "futuro_semplice": {"io": "capirò", "tu": "capirai", "lui/lei": "capirà", "noi": "capiremo", "voi": "capirete", "loro": "capiranno"},
        "condizionale": {"io": "capirei", "tu": "capiresti", "lui/lei": "capirebbe", "noi": "capiremmo", "voi": "capireste", "loro": "capirebbero"},
        "congiuntivo_presente": {"io": "capisca", "tu": "capisca", "lui/lei": "capisca", "noi": "capiamo", "voi": "capiate", "loro": "capiscano"},
        "passato_remoto": {"io": "capii", "tu": "capisti", "lui/lei": "capì", "noi": "capimmo", "voi": "capiste", "loro": "capirono"}
      }
    },
    {
      infinitive: "finire“, conjugation: ”3“, meaning: ”结束",
      tenses: {
        "presente": {"io": "finisco", "tu": "finisci", "lui/lei": "finisce", "noi": "finiamo", "voi": "finite", "loro": "finiscono"},
        "passato_prossimo": {"io": "ho finito", "tu": "hai finito", "lui/lei": "ha finito", "noi": "abbiamo finito", "voi": "avete finito", "loro": "hanno finito"},
        "imperfetto": {"io": "finivo", "tu": "finivi", "lui/lei": "finiva", "noi": "finivamo", "voi": "finivate", "loro": "finivano"},
        "futuro_semplice": {"io": "finirò", "tu": "finirai", "lui/lei": "finirà", "noi": "finiremo", "voi": "finirete", "loro": "finiranno"},
        "condizionale": {"io": "finirei", "tu": "finiresti", "lui/lei": "finirebbe", "noi": "finiremmo", "voi": "finireste", "loro": "finirebbero"},
        "congiuntivo_presente": {"io": "finisca", "tu": "finisca", "lui/lei": "finisca", "noi": "finiamo", "voi": "finiate", "loro": "finiscano"},
        "passato_remoto": {"io": "finii", "tu": "finisti", "lui/lei": "finì", "noi": "finimmo", "voi": "finiste", "loro": "finirono"}
      }
    },
    {
      infinitive: "preferire“, conjugation: ”3“, meaning: ”更喜欢",
      tenses: {
        "presente": {"io": "preferisco", "tu": "preferisci", "lui/lei": "preferisce", "noi": "preferiamo", "voi": "preferite", "loro": "preferiscono"},
        "passato_prossimo": {"io": "ho preferito", "tu": "hai preferito", "lui/lei": "ha preferito", "noi": "abbiamo preferito", "voi": "avete preferito", "loro": "hanno preferito"},
        "imperfetto": {"io": "preferivo", "tu": "preferivi", "lui/lei": "preferiva", "noi": "preferivamo", "voi": "preferivate", "loro": "preferivano"},
        "futuro_semplice": {"io": "preferirò", "tu": "preferirai", "lui/lei": "preferirà", "noi": "preferiremo", "voi": "preferirete", "loro": "preferiranno"},
        "condizionale": {"io": "preferirei", "tu": "preferiresti", "lui/lei": "preferirebbe", "noi": "preferiremmo", "voi": "preferireste", "loro": "preferirebbero"},
        "congiuntivo_presente": {"io": "preferisca", "tu": "preferisca", "lui/lei": "preferisca", "noi": "preferiamo", "voi": "preferiate", "loro": "preferiscano"},
        "passato_remoto": {"io": "preferii", "tu": "preferisti", "lui/lei": "preferì", "noi": "preferimmo", "voi": "preferiste", "loro": "preferirono"}
      }
    },
    {
      infinitive: "morire“, conjugation: ”irr.“, meaning: ”死去",
      tenses: {
        "presente": {"io": "muoio", "tu": "muori", "lui/lei": "muore", "noi": "moriamo", "voi": "morite", "loro": "muoiono"},
        "passato_prossimo": {"io": "sono morto", "tu": "sei morto", "lui/lei": "è morto", "noi": "siamo morti", "voi": "siete morti", "loro": "sono morti"},
        "imperfetto": {"io": "morivo", "tu": "morivi", "lui/lei": "moriva", "noi": "morivamo", "voi": "morivate", "loro": "morivano"},
        "futuro_semplice": {"io": "morirò", "tu": "morirai", "lui/lei": "morirà", "noi": "moriremo", "voi": "morirete", "loro": "moriranno"},
        "condizionale": {"io": "morirei", "tu": "moriresti", "lui/lei": "morirebbe", "noi": "moriremmo", "voi": "morireste", "loro": "morirebbero"},
        "congiuntivo_presente": {"io": "muoia", "tu": "muoia", "lui/lei": "muoia", "noi": "moriamo", "voi": "moriate", "loro": "muoiano"},
        "passato_remoto": {"io": "morii", "tu": "moristi", "lui/lei": "morì", "noi": "morimmo", "voi": "moriste", "loro": "morirono"}
      }
    },
    {
      infinitive: "venire“, conjugation: ”irr.“, meaning: ”来",
      tenses: {
        "presente": {"io": "vengo", "tu": "vieni", "lui/lei": "viene", "noi": "veniamo", "voi": "venite", "loro": "vengono"},
        "passato_prossimo": {"io": "sono venuto", "tu": "sei venuto", "lui/lei": "è venuto", "noi": "siamo venuti", "voi": "siete venuti", "loro": "sono venuti"},
        "imperfetto": {"io": "venivo", "tu": "venivi", "lui/lei": "veniva", "noi": "venivamo", "voi": "venivate", "loro": "venivano"},
        "futuro_semplice": {"io": "verrò", "tu": "verrai", "lui/lei": "verrà", "noi": "verremo", "voi": "verrete", "loro": "verranno"},
        "condizionale": {"io": "verrei", "tu": "verresti", "lui/lei": "verrebbe", "noi": "verremmo", "voi": "verreste", "loro": "verrebbero"},
        "congiuntivo_presente": {"io": "venga", "tu": "venga", "lui/lei": "venga", "noi": "veniamo", "voi": "veniate", "loro": "vengano"},
        "passato_remoto": {"io": "venni", "tu": "venisti", "lui/lei": "venne", "noi": "venimmo", "voi": "veniste", "loro": "vennero"}
      }
    },
    // ===== 更多不规则动词 =====
    {
      infinitive: "leggere“, conjugation: ”irr.“, meaning: ”读",
      tenses: {
        "presente": {"io": "leggo", "tu": "leggi", "lui/lei": "legge", "noi": "leggiamo", "voi": "leggete", "loro": "leggono"},
        "passato_prossimo": {"io": "ho letto", "tu": "hai letto", "lui/lei": "ha letto", "noi": "abbiamo letto", "voi": "avete letto", "loro": "hanno letto"},
        "imperfetto": {"io": "leggevo", "tu": "leggevi", "lui/lei": "leggeva", "noi": "leggevamo", "voi": "leggevate", "loro": "leggevano"},
        "futuro_semplice": {"io": "leggerò", "tu": "leggerai", "lui/lei": "leggerà", "noi": "leggeremo", "voi": "leggerete", "loro": "leggeranno"},
        "condizionale": {"io": "leggerei", "tu": "leggeresti", "lui/lei": "leggerebbe", "noi": "leggeremmo", "voi": "leggereste", "loro": "leggerebbero"},
        "congiuntivo_presente": {"io": "legga", "tu": "legga", "lui/lei": "legga", "noi": "leggiamo", "voi": "leggiate", "loro": "leggano"},
        "passato_remoto": {"io": "lessi", "tu": "leggesti", "lui/lei": "lesse", "noi": "leggemmo", "voi": "leggeste", "loro": "lessero"}
      }
    },
    {
      infinitive: "scrivere“, conjugation: ”irr.“, meaning: ”写",
      tenses: {
        "presente": {"io": "scrivo", "tu": "scrivi", "lui/lei": "scrive", "noi": "scriviamo", "voi": "scrivete", "loro": "scrivono"},
        "passato_prossimo": {"io": "ho scritto", "tu": "hai scritto", "lui/lei": "ha scritto", "noi": "abbiamo scritto", "voi": "avete scritto", "loro": "hanno scritto"},
        "imperfetto": {"io": "scrivevo", "tu": "scrivevi", "lui/lei": "scriveva", "noi": "scrivevamo", "voi": "scrivevate", "loro": "scrivevano"},
        "futuro_semplice": {"io": "scriverò", "tu": "scriverai", "lui/lei": "scriverà", "noi": "scriveremo", "voi": "scriverete", "loro": "scriveranno"},
        "condizionale": {"io": "scriverei", "tu": "scriveresti", "lui/lei": "scriverebbe", "noi": "scriveremmo", "voi": "scrivereste", "loro": "scriverebbero"},
        "congiuntivo_presente": {"io": "scriva", "tu": "scriva", "lui/lei": "scriva", "noi": "scriviamo", "voi": "scriviate", "loro": "scrivano"},
        "passato_remoto": {"io": "scrissi", "tu": "scrivesti", "lui/lei": "scrisse", "noi": "scrivemmo", "voi": "scriveste", "loro": "scrissero"}
      }
    },
    {
      infinitive: "perdere“, conjugation: ”irr.“, meaning: ”失去",
      tenses: {
        "presente": {"io": "perdo", "tu": "perdi", "lui/lei": "perde", "noi": "perdiamo", "voi": "perdeti", "loro": "perdono"},
        "passato_prossimo": {"io": "ho perso", "tu": "hai perso", "lui/lei": "ha perso", "noi": "abbiamo perso", "voi": "avete perso", "loro": "hanno perso"},
        "imperfetto": {"io": "perdevo", "tu": "perdevi", "lui/lei": "perdeva", "noi": "perdevamo", "voi": "perdevate", "loro": "perdevano"},
        "futuro_semplice": {"io": "perderò", "tu": "perderai", "lui/lei": "perderà", "noi": "perderemo", "voi": "perderete", "loro": "perderanno"},
        "condizionale": {"io": "perderei", "tu": "perderesti", "lui/lei": "perderebbe", "noi": "perderemmo", "voi": "perdereste", "loro": "perderebbero"},
        "congiuntivo_presente": {"io": "perda", "tu": "perda", "lui/lei": "perda", "noi": "perdiamo", "voi": "perdiate", "loro": "perdano"},
        "passato_remoto": {"io": "persi", "tu": "perdesti", "lui/lei": "perse", "noi": "perdemmo", "voi": "perdeste", "loro": "persero"}
      }
    },
    {
      infinitive: "decidere“, conjugation: ”irr.“, meaning: ”决定",
      tenses: {
        "presente": {"io": "decido", "tu": "decidi", "lui/lei": "decide", "noi": "decidiamo", "voi": "decidete", "loro": "decidono"},
        "passato_prossimo": {"io": "ho deciso", "tu": "hai deciso", "lui/lei": "ha deciso", "noi": "abbiamo deciso", "voi": "avete deciso", "loro": "hanno deciso"},
        "imperfetto": {"io": "decidevo", "tu": "decidevi", "lui/lei": "decideva", "noi": "decidevamo", "voi": "decidevate", "loro": "decidevano"},
        "futuro_semplice": {"io": "deciderò", "tu": "deciderai", "lui/lei": "deciderà", "noi": "decideremo", "voi": "deciderete", "loro": "decideranno"},
        "condizionale": {"io": "deciderei", "tu": "decideresti", "lui/lei": "deciderebbe", "noi": "decideremmo", "voi": "decidereste", "loro": "deciderebbero"},
        "congiuntivo_presente": {"io": "decida", "tu": "decida", "lui/lei": "decida", "noi": "decidiamo", "voi": "decidiate", "loro": "decidano"},
        "passato_remoto": {"io": "decisi", "tu": "decidesti", "lui/lei": "decise", "noi": "decidemmo", "voi": "decideste", "loro": "decisero"}
      }
    },
    {
      infinitive: "muovere“, conjugation: ”irr.“, meaning: ”移动",
      tenses: {
        "presente": {"io": "muovo", "tu": "muovi", "lui/lei": "muove", "noi": "muoviamo", "voi": "muovete", "loro": "muovono"},
        "passato_prossimo": {"io": "ho mosso", "tu": "hai mosso", "lui/lei": "ha mosso", "noi": "abbiamo mosso", "voi": "avete mosso", "loro": "hanno mosso"},
        "imperfetto": {"io": "muovevo", "tu": "muovevi", "lui/lei": "muoveva", "noi": "muovevamo", "voi": "muovevate", "loro": "muovevano"},
        "futuro_semplice": {"io": "moverò", "tu": "moverai", "lui/lei": "moverà", "noi": "moveremo", "voi": "moverete", "loro": "moveranno"},
        "condizionale": {"io": "muoverei", "tu": "moveresti", "lui/lei": "muoverebbe", "noi": "moveremmo", "voi": "movereste", "loro": "muoverebbero"},
        "congiuntivo_presente": {"io": "muova", "tu": "muova", "lui/lei": "muova", "noi": "muoviamo", "voi": "muoviate", "loro": "muovano"},
        "passato_remoto": {"io": "mossi", "tu": "movesti", "lui/lei": "mosse", "noi": "movemmo", "voi": "moveste", "loro": "mossero"}
      }
    },
    {
      infinitive: "sorgere“, conjugation: ”irr.“, meaning: ”升起、出现",
      tenses: {
        "presente": {"io": "sorgetto", "tu": "sorgi", "lui/lei": "sorge", "noi": "sorgiamo", "voi": "sorgete", "loro": "sorgono"},
        "passato_prossimo": {"io": "sono sorto", "tu": "sei sorto", "lui/lei": "è sorto", "noi": "siamo sorti", "voi": "siete sorti", "loro": "sono sorti"},
        "imperfetto": {"io": "sorgevo", "tu": "sorgevi", "lui/lei": "sorgeva", "noi": "sorgevamo", "voi": "sorgevate", "loro": "sorgevano"},
        "futuro_semplice": {"io": "sorgerò", "tu": "sorgerai", "lui/lei": "sorgerà", "noi": "sorgeremo", "voi": "sorgerete", "loro": "sorgeranno"},
        "condizionale": {"io": "sorgerei", "tu": "sorgeresti", "lui/lei": "sorgerebbe", "noi": "sorgeremmo", "voi": "sorgereste", "loro": "sorgerebbero"},
        "congiuntivo_presente": {"io": "sorga", "tu": "sorga", "lui/lei": "sorga", "noi": "sorgiamo", "voi": "sorgiate", "loro": "sorgano"},
        "passato_remoto": {"io": "sorsi", "tu": "sorgesti", "lui/lei": "sorse", "noi": "sorgemmo", "voi": "sorgeste", "loro": "sorsero"}
      }
    },
    {
      infinitive: "porgere“, conjugation: ”irr.“, meaning: ”递、给予",
      tenses: {
        "presente": {"io": "porgo", "tu": "porgi", "lui/lei": "porge", "noi": "porgiamo", "voi": "porgete", "loro": "porgono"},
        "passato_prossimo": {"io": "ho porto", "tu": "hai porto", "lui/lei": "ha porto", "noi": "abbiamo porto", "voi": "avete porto", "loro": "hanno porto"},
        "imperfetto": {"io": "porgevo", "tu": "porgevi", "lui/lei": "porgeva", "noi": "porgevamo", "voi": "porgevate", "loro": "porgevano"},
        "futuro_semplice": {"io": "porgerò", "tu": "porgerai", "lui/lei": "porgerà", "noi": "porgeremo", "voi": "porgerete", "loro": "porgeranno"},
        "condizionale": {"io": "porgerei", "tu": "porgeresti", "lui/lei": "porgerebbe", "noi": "porgeremmo", "voi": "porgereste", "loro": "porgerebbero"},
        "congiuntivo_presente": {"io": "ponga", "tu": "ponga", "lui/lei": "ponga", "noi": "porgiamo", "voi": "porgiate", "loro": "pongano"},
        "passato_remoto": {"io": "porsi", "tu": "porgesti", "lui/lei": "porse", "noi": "porgemmo", "voi": "porgeste", "loro": "porsero"}
      }
    },
    {
      infinitive: "stringere“, conjugation: ”irr.“, meaning: ”握紧、挤压",
      tenses: {
        "presente": {"io": "stringo", "tu": "stringi", "lui/lei": "stringe", "noi": "stringiamo", "voi": "stringete", "loro": "stringono"},
        "passato_prossimo": {"io": "ho stretto", "tu": "hai stretto", "lui/lei": "ha stretto", "noi": "abbiamo stretto", "voi": "avete stretto", "loro": "hanno stretto"},
        "imperfetto": {"io": "stringevo", "tu": "stringevi", "lui/lei": "stringeva", "noi": "stringevamo", "voi": "stringevate", "loro": "stringevano"},
        "futuro_semplice": {"io": "stringerò", "tu": "stringerai", "lui/lei": "stringerà", "noi": "stringeremo", "voi": "stringerete", "loro": "stringeranno"},
        "condizionale": {"io": "stringerei", "tu": "stringeresti", "lui/lei": "stringerebbe", "noi": "stringeremmo", "voi": "stringereste", "loro": "stringerebbero"},
        "congiuntivo_presente": {"io": "stringa", "tu": "stringa", "lui/lei": "stringa", "noi": "stringiamo", "voi": "stringiate", "loro": "stringano"},
        "passato_remoto": {"io": "strinsi", "tu": "stringesti", "lui/lei": "strinse", "noi": "stringemmo", "voi": "stringeste", "loro": "strinsero"}
      }
    },
    {
      infinitive: "flettere“, conjugation: ”irr.“, meaning: ”弯曲、变位",
      tenses: {
        "presente": {"io": "fletto", "tu": "fleti", "lui/lei": "flette", "noi": "flettiamo", "voi": "flettete", "loro": "flettono"},
        "passato_prossimo": {"io": "ho flesso", "tu": "hai flesso", "lui/lei": "ha flesso", "noi": "abbiamo flesso", "voi": "avete flesso", "loro": "hanno flesso"},
        "imperfetto": {"io": "flettevo", "tu": "flettevi", "lui/lei": "fletteva", "noi": "flettevamo", "voi": "flettevate", "loro": "flettevano"},
        "futuro_semplice": {"io": "fletterò", "tu": "fletterai", "lui/lei": "fletterà", "noi": "fletteremo", "voi": "fletterete", "loro": "fletteranno"},
        "condizionale": {"io": "fletterei", "tu": "fletteresti", "lui/lei": "fletterebbe", "noi": "fletteremmo", "voi": "flettereste", "loro": "fletterebbero"},
        "congiuntivo_presente": {"io": "fletta", "tu": "fletta", "lui/lei": "fletta", "noi": "flettiamo", "voi": "flettiate", "loro": "flettano"},
        "passato_remoto": {"io": "flessi", "tu": "flettesti", "lui/lei": "flesse", "noi": "flettemmo", "voi": "fletteste", "loro": "flessero"}
      }
    },
    {
      infinitive: "parere“, conjugation: ”irr.“, meaning: ”似乎、显得",
      tenses: {
        "presente": {"io": "paio", "tu": "pari", "lui/lei": "pare", "noi": "pariamo", "voi": "parete", "loro": "paiono"},
        "passato_prossimo": {"io": "sono parso", "tu": "sei parso", "lui/lei": "è parso", "noi": "siamo parsi", "voi": "siete parsi", "loro": "sono parsi"},
        "imperfetto": {"io": "parevo", "tu": "parevi", "lui/lei": "pareva", "noi": "parevamo", "voi": "parevate", "loro": "parevano"},
        "futuro_semplice": {"io": "parerrò", "tu": "parerrai", "lui/lei": "parerrà", "noi": "parerremo", "voi": "parerrete", "loro": "parerranno"},
        "condizionale": {"io": "parerei", "tu": "pareresti", "lui/lei": "parerebbe", "noi": "pareremmo", "voi": "parereste", "loro": "parerebbero"},
        "congiuntivo_presente": {"io": "paia", "tu": "paia", "lui/lei": "paia", "noi": "pariamo", "voi": "pariate", "loro": "paiano"},
        "passato_remoto": {"io": "parvi", "tu": "paresti", "lui/lei": "parse", "noi": "paremmo", "voi": "pareste", "loro": "parvero"}
      }
    },
    {
      infinitive: "sedere“, conjugation: ”irr.“, meaning: ”坐",
      tenses: {
        "presente": {"io": "siedo", "tu": "siedi", "lui/lei": "siede", "noi": "sediamo", "voi": "sedete", "loro": "siedono"},
        "passato_prossimo": {"io": "mi sono seduto", "tu": "ti sei seduto", "lui/lei": "si è seduto", "noi": "ci siamo seduti", "voi": "vi siete seduti", "loro": "si sono seduti"},
        "imperfetto": {"io": "sedevo", "tu": "sedevi", "lui/lei": "sedeva", "noi": "sedevamo", "voi": "sedevate", "loro": "sedevano"},
        "futuro_semplice": {"io": "sederrò", "tu": "sederrai", "lui/lei": "sederrà", "noi": "sederremo", "voi": "sederrete", "loro": "sederranno"},
        "condizionale": {"io": "sederei", "tu": "sederesti", "lui/lei": "sederebbe", "noi": "sederemmo", "voi": "sedereste", "loro": "sederebbero"},
        "congiuntivo_presente": {"io": "sieda", "tu": "sieda", "lui/lei": "sieda", "noi": "sediamo", "voi": "sediate", "loro": "siedano"},
        "passato_remoto": {"io": "sedetti", "tu": "sedesti", "lui/lei": "sedette", "noi": "sedemmo", "voi": "sede ste", "loro": "sedettero"}
      }
    },
    {
      infinitive: "prendere“, conjugation: ”irr.“, meaning: ”拿、取",
      tenses: {
        "presente": {"io": "prendo", "tu": "prendi", "lui/lei": "prende", "noi": "prendiamo", "voi": "prendete", "loro": "prendono"},
        "passato_prossimo": {"io": "ho preso", "tu": "hai preso", "lui/lei": "ha preso", "noi": "abbiamo preso", "voi": "avete preso", "loro": "hanno preso"},
        "imperfetto": {"io": "prendevo", "tu": "prendevi", "lui/lei": "prendeva", "noi": "prendevamo", "voi": "prendevate", "loro": "prendevano"},
        "futuro_semplice": {"io": "prenderò", "tu": "prenderai", "lui/lei": "prenderà", "noi": "prenderemo", "voi": "prenderete", "loro": "prenderanno"},
        "condizionale": {"io": "prenderei", "tu": "prenderesti", "lui/lei": "prenderebbe", "noi": "prenderemmo", "voi": "prendereste", "loro": "prenderebbero"},
        "congiuntivo_presente": {"io": "prenda", "tu": "prenda", "lui/lei": "prenda", "noi": "prendiamo", "voi": "prendiate", "loro": "prendano"},
        "passato_remoto": {"io": "presi", "tu": "prendesti", "lui/lei": "prese", "noi": "prendemmo", "voi": "prendeste", "loro": "presero"}
      }
    },
    {
      infinitive: "mettere“, conjugation: ”irr.“, meaning: ”放、穿戴",
      tenses: {
        "presente": {"io": "metto", "tu": "metti", "lui/lei": "mette", "noi": "mettiamo", "voi": "mettete", "loro": "mettono"},
        "passato_prossimo": {"io": "ho messo", "tu": "hai messo", "lui/lei": "ha messo", "noi": "abbiamo messo", "voi": "avete messo", "loro": "hanno messo"},
        "imperfetto": {"io": "mettevo", "tu": "mettevi", "lui/lei": "metteva", "noi": "mettevamo", "voi": "mettevate", "loro": "mettevano"},
        "futuro_semplice": {"io": "metterò", "tu": "metterai", "lui/lei": "metterà", "noi": "metteremo", "voi": "metterete", "loro": "metteranno"},
        "condizionale": {"io": "metterei", "tu": "metteresti", "lui/lei": "metterebbe", "noi": "metteremmo", "voi": "mettereste", "loro": "metterebbero"},
        "congiuntivo_presente": {"io": "metta", "tu": "metta", "lui/lei": "metta", "noi": "mettiamo", "voi": "mettiate", "loro": "mettano"},
        "passato_remoto": {"io": "misi", "tu": "mettesti", "lui/lei": "mise", "noi": "mettemmo", "voi": "metteste", "loro": "misero"}
      }
    },
    {
      infinitive: "rispondere“, conjugation: ”irr.“, meaning: ”回答",
      tenses: {
        "presente": {"io": "rispondo", "tu": "rispondi", "lui/lei": "risponde", "noi": "rispondiamo", "voi": "rispondete", "loro": "rispondono"},
        "passato_prossimo": {"io": "ho risposto", "tu": "hai risposto", "lui/lei": "ha risposto", "noi": "abbiamo risposto", "voi": "avete risposto", "loro": "hanno risposto"},
        "imperfetto": {"io": "rispondevo", "tu": "rispondevi", "lui/lei": "rispondeva", "noi": "rispondevamo", "voi": "rispondevate", "loro": "rispondevano"},
        "futuro_semplice": {"io": "risponderò", "tu": "risponderai", "lui/lei": "risponderà", "noi": "risponderemo", "voi": "risponderete", "loro": "risponderanno"},
        "condizionale": {"io": "risponderei", "tu": "risponderesti", "lui/lei": "risponderebbe", "noi": "risponderemmo", "voi": "rispondereste", "loro": "risponderebbero"},
        "congiuntivo_presente": {"io": "risponda", "tu": "risponda", "lui/lei": "risponda", "noi": "rispondiamo", "voi": "rispondiate", "loro": "rispondano"},
        "passato_remoto": {"io": "risposi", "tu": "rispondesti", "lui/lei": "rispose", "noi": "rispondemmo", "voi": "rispondeste", "loro": "risposero"}
      }
    },
    {
      infinitive: "chiedere“, conjugation: ”irr.“, meaning: ”问、请求",
      tenses: {
        "presente": {"io": "chiedo", "tu": "chiedi", "lui/lei": "chiede", "noi": "chiediamo", "voi": "chiedete", "loro": "chiedono"},
        "passato_prossimo": {"io": "ho chiesto", "tu": "hai chiesto", "lui/lei": "ha chiesto", "noi": "abbiamo chiesto", "voi": "avete chiesto", "loro": "hanno chiesto"},
        "imperfetto": {"io": "chiedevo", "tu": "chiedevi", "lui/lei": "chiedeva", "noi": "chiedevamo", "voi": "chiedevate", "loro": "chiedevano"},
        "futuro_semplice": {"io": "chiederò", "tu": "chiederai", "lui/lei": "chiederà", "noi": "chiederemo", "voi": "chiederete", "loro": "chiederanno"},
        "condizionale": {"io": "chiederei", "tu": "chiederesti", "lui/lei": "chiederebbe", "noi": "chiederemmo", "voi": "chiedereste", "loro": "chiederebbero"},
        "congiuntivo_presente": {"io": "chieda", "tu": "chieda", "lui/lei": "chieda", "noi": "chiediamo", "voi": "chiediate", "loro": "chiedano"},
        "passato_remoto": {"io": "chiesi", "tu": "chiedesti", "lui/lei": "chiese", "noi": "chiedemmo", "voi": "chiedeste", "loro": "chiesero"}
      }
    },
    {
      infinitive: "conoscere“, conjugation: ”irr.“, meaning: ”认识、了解",
      tenses: {
        "presente": {"io": "conosco", "tu": "conosci", "lui/lei": "conosce", "noi": "conosciamo", "voi": "conoscete", "loro": "conoscono"},
        "passato_prossimo": {"io": "ho conosciuto", "tu": "hai conosciuto", "lui/lei": "ha conosciuto", "noi": "abbiamo conosciuto", "voi": "avete conosciuto", "loro": "hanno conosciuto"},
        "imperfetto": {"io": "conoscevo", "tu": "conoscevi", "lui/lei": "conosceva", "noi": "conoscevamo", "voi": "conoscevate", "loro": "conoscevano"},
        "futuro_semplice": {"io": "conoscerò", "tu": "conoscerai", "lui/lei": "conoscerà", "noi": "conosceremo", "voi": "conoscerete", "loro": "conosceranno"},
        "condizionale": {"io": "conoscerei", "tu": "conosceresti", "lui/lei": "conoscerebbe", "noi": "conosceremmo", "voi": "conoscereste", "loro": "conoscerebbero"},
        "congiuntivo_presente": {"io": "conosca", "tu": "conosca", "lui/lei": "conosca", "noi": "conosciamo", "voi": "conosciate", "loro": "conoscano"},
        "passato_remoto": {"io": "conobbi", "tu": "conoscesti", "lui/lei": "conobbe", "noi": "conoscemmo", "voi": "conosceste", "loro": "conobbero"}
      }
    },
    {
      infinitive: "comprendere“, conjugation: ”irr.“, meaning: ”理解、包含",
      tenses: {
        "presente": {"io": "comprendo", "tu": "comprendi", "lui/lei": "comprende", "noi": "comprendiamo", "voi": "comprendete", "loro": "comprendono"},
        "passato_prossimo": {"io": "ho compreso", "tu": "hai compreso", "lui/lei": "ha compreso", "noi": "abbiamo compreso", "voi": "avete compreso", "loro": "hanno compreso"},
        "imperfetto": {"io": "comprendevo", "tu": "comprendevi", "lui/lei": "comprendeva", "noi": "comprendevamo", "voi": "comprendevate", "loro": "comprendevano"},
        "futuro_semplice": {"io": "comprenderò", "tu": "comprenderai", "lui/lei": "comprenderà", "noi": "comprenderemo", "voi": "comprenderete", "loro": "comprenderanno"},
        "condizionale": {"io": "comprenderei", "tu": "comprenderesti", "lui/lei": "comprenderebbe", "noi": "comprenderemmo", "voi": "comprendereste", "loro": "comprenderebbero"},
        "congiuntivo_presente": {"io": "comprenda", "tu": "comprenda", "lui/lei": "comprenda", "noi": "comprendiamo", "voi": "comprendiate", "loro": "comprendano"},
        "passato_remoto": {"io": "compresi", "tu": "comprendesti", "lui/lei": "comprese", "noi": "comprendemmo", "voi": "comprendeste", "loro": "compresero"}
      }
    },
    {
      infinitive: "pensare“, conjugation: ”1“, meaning: ”想、认为",
      tenses: {
        "presente": {"io": "penso", "tu": "pensi", "lui/lei": "pensa", "noi": "pensiamo", "voi": "pensate", "loro": "pensano"},
        "passato_prossimo": {"io": "ho pensato", "tu": "hai pensato", "lui/lei": "ha pensato", "noi": "abbiamo pensato", "voi": "avete pensato", "loro": "hanno pensato"},
        "imperfetto": {"io": "pensavo", "tu": "pensavi", "lui/lei": "pensava", "noi": "pensavamo", "voi": "pensavate", "loro": "pensavano"},
        "futuro_semplice": {"io": "penserò", "tu": "penserai", "lui/lei": "penserà", "noi": "penseremo", "voi": "penserete", "loro": "penseranno"},
        "condizionale": {"io": "penserei", "tu": "penseresti", "lui/lei": "penserebbe", "noi": "penseremmo", "voi": "pensereste", "loro": "penserebbero"},
        "congiuntivo_presente": {"io": "pensi", "tu": "pensi", "lui/lei": "pensi", "noi": "pensiamo", "voi": "pensiate", "loro": "pensino"},
        "passato_remoto": {"io": "pensai", "tu": "pensasti", "lui/lei": "pensò", "noi": "pensammo", "voi": "pensaste", "loro": "pensarono"}
      }
    },
    {
      infinitive: "guardare“, conjugation: ”1“, meaning: ”看、注视",
      tenses: {
        "presente": {"io": "guardo", "tu": "guardi", "lui/lei": "guarda", "noi": "guardiamo", "voi": "guardate", "loro": "guardano"},
        "passato_prossimo": {"io": "ho guardato", "tu": "hai guardato", "lui/lei": "ha guardato", "noi": "abbiamo guardato", "voi": "avete guardato", "loro": "hanno guardato"},
        "imperfetto": {"io": "guardavo", "tu": "guardavi", "lui/lei": "guardava", "noi": "guardavamo", "voi": "guardavate", "loro": "guardavano"},
        "futuro_semplice": {"io": "guarderò", "tu": "guarderai", "lui/lei": "guarderà", "noi": "guarderemo", "voi": "guarderete", "loro": "guarderanno"},
        "condizionale": {"io": "guarderei", "tu": "guarderesti", "lui/lei": "guarderebbe", "noi": "guarderemmo", "voi": "guardereste", "loro": "guarderebbero"},
        "congiuntivo_presente": {"io": "guardi", "tu": "guardi", "lui/lei": "guardi", "noi": "guardiamo", "voi": "guardiate", "loro": "guardino"},
        "passato_remoto": {"io": "guardai", "tu": "guardasti", "lui/lei": "guardò", "noi": "guardammo", "voi": "guardaste", "loro": "guardarono"}
      }
    },
    {
      infinitive: "ascoltare“, conjugation: ”1“, meaning: ”听",
      tenses: {
        "presente": {"io": "ascolto", "tu": "ascolti", "lui/lei": "ascolta", "noi": "ascoltiamo", "voi": "ascoltate", "loro": "ascoltano"},
        "passato_prossimo": {"io": "ho ascoltato", "tu": "hai ascoltato", "lui/lei": "ha ascoltato", "noi": "abbiamo ascoltato", "voi": "avete ascoltato", "loro": "hanno ascoltato"},
        "imperfetto": {"io": "ascoltavo", "tu": "ascoltavi", "lui/lei": "ascoltava", "noi": "ascoltavamo", "voi": "ascoltavate", "loro": "ascoltavano"},
        "futuro_semplice": {"io": "ascolterò", "tu": "ascolterai", "lui/lei": "ascolterà", "noi": "ascolteremo", "voi": "ascolterete", "loro": "ascolteranno"},
        "condizionale": {"io": "ascolterei", "tu": "ascolteresti", "lui/lei": "ascolterebbe", "noi": "ascolteremmo", "voi": "ascoltereste", "loro": "ascolterebbero"},
        "congiuntivo_presente": {"io": "ascolti", "tu": "ascolti", "lui/lei": "ascolti", "noi": "ascoltiamo", "voi": "ascoltiate", "loro": "ascoltino"},
        "passato_remoto": {"io": "ascoltai", "tu": "ascoltasti", "lui/lei": "ascoltò", "noi": "ascoltammo", "voi": "ascoltaste", "loro": "ascoltarono"}
      }
    },
    {
      infinitive: "aspettare“, conjugation: ”1“, meaning: ”等待",
      tenses: {
        "presente": {"io": "aspetto", "tu": "aspetti", "lui/lei": "aspetta", "noi": "aspettiamo", "voi": "aspettate", "loro": "aspettano"},
        "passato_prossimo": {"io": "ho aspettato", "tu": "hai aspettato", "lui/lei": "ha aspettato", "noi": "abbiamo aspettato", "voi": "avete aspettato", "loro": "hanno aspettato"},
        "imperfetto": {"io": "aspettavo", "tu": "aspettavi", "lui/lei": "aspettava", "noi": "aspettavamo", "voi": "aspettavate", "loro": "aspettavano"},
        "futuro_semplice": {"io": "aspetterò", "tu": "aspetterai", "lui/lei": "aspetterà", "noi": "aspetteremo", "voi": "aspetterete", "loro": "aspetteranno"},
        "condizionale": {"io": "aspetterei", "tu": "aspetteresti", "lui/lei": "aspetterebbe", "noi": "aspetteremmo", "voi": "aspettereste", "loro": "aspetterebbero"},
        "congiuntivo_presente": {"io": "aspetti", "tu": "aspetti", "lui/lei": "aspetti", "noi": "aspettiamo", "voi": "aspettiate", "loro": "aspettino"},
        "passato_remoto": {"io": "aspettai", "tu": "aspettasti", "lui/lei": "aspettò", "noi": "aspettammo", "voi": "aspettaste", "loro": "aspettarono"}
      }
    },
    {
      infinitive: "cercare“, conjugation: ”1“, meaning: ”寻找",
      tenses: {
        "presente": {"io": "cerco", "tu": "cerchi", "lui/lei": "cerca", "noi": "cerchiamo", "voi": "cercate", "loro": "cercano"},
        "passato_prossimo": {"io": "ho cercato", "tu": "hai cercato", "lui/lei": "ha cercato", "noi": "abbiamo cercato", "voi": "avete cercato", "loro": "hanno cercato"},
        "imperfetto": {"io": "cercavo", "tu": "cercavi", "lui/lei": "cercava", "noi": "cercavamo", "voi": "cercavate", "loro": "cercavano"},
        "futuro_semplice": {"io": "cercherò", "tu": "cercherai", "lui/lei": "cercherà", "noi": "cercheremo", "voi": "cercherete", "loro": "cercheranno"},
        "condizionale": {"io": "cercherei", "tu": "cercheresti", "lui/lei": "cercherebbe", "noi": "cercheremmo", "voi": "cerchereste", "loro": "cercherebbero"},
        "congiuntivo_presente": {"io": "cerchi", "tu": "cerchi", "lui/lei": "cerchi", "noi": "cerchiamo", "voi": "cerchiate", "loro": "cerchino"},
        "passato_remoto": {"io": "cercai", "tu": "cercasti", "lui/lei": "cercò", "noi": "cercammo", "voi": "cercaste", "loro": "cercarono"}
      }
    },
    {
      infinitive: "trovare“, conjugation: ”1“, meaning: ”找到",
      tenses: {
        "presente": {"io": "trovo", "tu": "trovi", "lui/lei": "trova", "noi": "troviamo", "voi": "trovate", "loro": "trovano"},
        "passato_prossimo": {"io": "ho trovato", "tu": "hai trovato", "lui/lei": "ha trovato", "noi": "abbiamo trovato", "voi": "avete trovato", "loro": "hanno trovato"},
        "imperfetto": {"io": "trovavo", "tu": "trovavi", "lui/lei": "trovava", "noi": "trovavamo", "voi": "trovavate", "loro": "trovavano"},
        "futuro_semplice": {"io": "troverò", "tu": "troverai", "lui/lei": "troverà", "noi": "troveremo", "voi": "troverete", "loro": "troveranno"},
        "condizionale": {"io": "troverei", "tu": "troveresti", "lui/lei": "troverebbe", "noi": "troveremmo", "voi": "trovereste", "loro": "troverebbero"},
        "congiuntivo_presente": {"io": "trovi", "tu": "trovi", "lui/lei": "trovi", "noi": "troviamo", "voi": "troviate", "loro": "trovino"},
        "passato_remoto": {"io": "trovai", "tu": "trovasti", "lui/lei": "trovò", "noi": "trovammo", "voi": "trovaste", "loro": "trovarono"}
      }
    },
    {
      infinitive: "incontrare“, conjugation: ”1“, meaning: ”遇见",
      tenses: {
        "presente": {"io": "incontro", "tu": "incontri", "lui/lei": "incontra", "noi": "incontriamo", "voi": "incontrate", "loro": "incontrano"},
        "passato_prossimo": {"io": "ho incontrato", "tu": "hai incontrato", "lui/lei": "ha incontrato", "noi": "abbiamo incontrato", "voi": "avete incontrato", "loro": "hanno incontrato"},
        "imperfetto": {"io": "incontravo", "tu": "incontravi", "lui/lei": "incontrava", "noi": "incontravamo", "voi": "incontravate", "loro": "incontravano"},
        "futuro_semplice": {"io": "incontrerò", "tu": "incontrerai", "lui/lei": "incontrerà", "noi": "incontreremo", "voi": "incontrerete", "loro": "incontreranno"},
        "condizionale": {"io": "incontrerei", "tu": "incontreresti", "lui/lei": "incontrerebbe", "noi": "incontreremmo", "voi": "incontrereste", "loro": "incontrerebbero"},
        "congiuntivo_presente": {"io": "incontri", "tu": "incontri", "lui/lei": "incontri", "noi": "incontriamo", "voi": "incontriate", "loro": "incontrino"},
        "passato_remoto": {"io": "incontrai", "tu": "incontrasti", "lui/lei": "incontrò", "noi": "incontrammo", "voi": "incontraste", "loro": "incontrarono"}
      }
    },
    {
      infinitive: "entrare“, conjugation: ”1“, meaning: ”进入",
      tenses: {
        "presente": {"io": "entro", "tu": "entri", "lui/lei": "entra", "noi": "entriamo", "voi": "entrate", "loro": "entrano"},
        "passato_prossimo": {"io": "sono entrato", "tu": "sei entrato", "lui/lei": "è entrato", "noi": "siamo entrati", "voi": "siete entrati", "loro": "sono entrati"},
        "imperfetto": {"io": "entravo", "tu": "entravi", "lui/lei": "entrava", "noi": "entravamo", "voi": "entravate", "loro": "entravano"},
        "futuro_semplice": {"io": "entrerò", "tu": "entrerai", "lui/lei": "entrerà", "noi": "entreremo", "voi": "entrerete", "loro": "entreranno"},
        "condizionale": {"io": "entrerei", "tu": "entreresti", "lui/lei": "entrerebbe", "noi": "entreremmo", "voi": "entrereste", "loro": "entrerebbero"},
        "congiuntivo_presente": {"io": "entri", "tu": "entri", "lui/lei": "entri", "noi": "entriamo", "voi": "entriate", "loro": "entrino"},
        "passato_remoto": {"io": "entrai", "tu": "entrasti", "lui/lei": "entrò", "noi": "entrammo", "voi": "entraste", "loro": "entrarono"}
      }
    },
    {
      infinitive: "uscire“, conjugation: ”irr.“, meaning: ”出去",
      tenses: {
        "presente": {"io": "esco", "tu": "esci", "lui/lei": "esce", "noi": "usciamo", "voi": "uscite", "loro": "escono"},
        "passato_prossimo": {"io": "sono uscito", "tu": "sei uscito", "lui/lei": "è uscito", "noi": "siamo usciti", "voi": "siete usciti", "loro": "sono usciti"},
        "imperfetto": {"io": "uscivo", "tu": "uscivi", "lui/lei": "usciva", "noi": "uscivamo", "voi": "uscivate", "loro": "uscivano"},
        "futuro_semplice": {"io": "uscirò", "tu": "uscirai", "lui/lei": "uscirà", "noi": "usciremo", "voi": "uscirete", "loro": "usciranno"},
        "condizionale": {"io": "uscirei", "tu": "usciresti", "lui/lei": "uscirebbe", "noi": "usciremmo", "voi": "uscireste", "loro": "uscirebbero"},
        "congiuntivo_presente": {"io": "esca", "tu": "esca", "lui/lei": "esca", "noi": "usciamo", "voi": "usciate", "loro": "escano"},
        "passato_remoto": {"io": "uscii", "tu": "uscisti", "lui/lei": "uscì", "noi": "uscimmo", "voi": "usciste", "loro": "uscirono"}
      }
    },
    {
      infinitive: "arrivare“, conjugation: ”1“, meaning: ”到达",
      tenses: {
        "presente": {"io": "arrivo", "tu": "arrivi", "lui/lei": "arriva", "noi": "arriviamo", "voi": "arrivate", "loro": "arrivano"},
        "passato_prossimo": {"io": "sono arrivato", "tu": "sei arrivato", "lui/lei": "è arrivato", "noi": "siamo arrivati", "voi": "siete arrivati", "loro": "sono arrivati"},
        "imperfetto": {"io": "arrivavo", "tu": "arrivavi", "lui/lei": "arrivava", "noi": "arrivavamo", "voi": "arrivavate", "loro": "arrivavano"},
        "futuro_semplice": {"io": "arriverò", "tu": "arriverai", "lui/lei": "arriverà", "noi": "arriveremo", "voi": "arriverete", "loro": "arriveranno"},
        "condizionale": {"io": "arriverei", "tu": "arriveresti", "lui/lei": "arriverebbe", "noi": "arriveremmo", "voi": "arrivereste", "loro": "arriverebbero"},
        "congiuntivo_presente": {"io": "arrivi", "tu": "arrivi", "lui/lei": "arrivi", "noi": "arriviamo", "voi": "arriviate", "loro": "arrivino"},
        "passato_remoto": {"io": "arrivai", "tu": "arrivasti", "lui/lei": "arrivò", "noi": "arrivammo", "voi": "arrivaste", "loro": "arrivarono"}
      }
    },
    {
      infinitive: "tornare“, conjugation: ”1“, meaning: ”返回",
      tenses: {
        "presente": {"io": "torno", "tu": "torni", "lui/lei": "torna", "noi": "torniamo", "voi": "tornate", "loro": "tornano"},
        "passato_prossimo": {"io": "sono tornato", "tu": "sei tornato", "lui/lei": "è tornato", "noi": "siamo tornati", "voi": "siete tornati", "loro": "sono tornati"},
        "imperfetto": {"io": "tornavo", "tu": "tornavi", "lui/lei": "tornava", "noi": "tornavamo", "voi": "tornavate", "loro": "tornavano"},
        "futuro_semplice": {"io": "tornerò", "tu": "tornerai", "lui/lei": "tornerà", "noi": "torneremo", "voi": "tornerete", "loro": "torneranno"},
        "condizionale": {"io": "tornerei", "tu": "torneresti", "lui/lei": "tornerebbe", "noi": "torneremmo", "voi": "tornereste", "loro": "tornerebbero"},
        "congiuntivo_presente": {"io": "torni", "tu": "torni", "lui/lei": "torni", "noi": "torniamo", "voi": "torniate", "loro": "tornino"},
        "passato_remoto": {"io": "tornai", "tu": "tornasti", "lui/lei": "tornò", "noi": "tornammo", "voi": "tornaste", "loro": "tornarono"}
      }
    },
    {
      infinitive: "vivere“, conjugation: ”irr.“, meaning: ”生活、居住",
      tenses: {
        "presente": {"io": "vivo", "tu": "vivi", "lui/lei": "vive", "noi": "viviamo", "voi": "vivete", "loro": "vivono"},
        "passato_prossimo": {"io": "ho vissuto", "tu": "hai vissuto", "lui/lei": "ha vissuto", "noi": "abbiamo vissuto", "voi": "avete vissuto", "loro": "hanno vissuto"},
        "imperfetto": {"io": "vivevo", "tu": "vivevi", "lui/lei": "viveva", "noi": "vivevamo", "voi": "vivevate", "loro": "vivevano"},
        "futuro_semplice": {"io": "vivrò", "tu": "vivrai", "lui/lei": "vivrà", "noi": "vivremo", "voi": "vivrete", "loro": "vivranno"},
        "condizionale": {"io": "vivrei", "tu": "vivresti", "lui/lei": "vivrebbe", "noi": "vivremmo", "voi": "vivreste", "loro": "vivrebbero"},
        "congiuntivo_presente": {"io": "viva", "tu": "viva", "lui/lei": "viva", "noi": "viviamo", "voi": "viviate", "loro": "vivano"},
        "passato_remoto": {"io": "vissi", "tu": "vivesti", "lui/lei": "visse", "noi": "vivemmo", "voi": "viveste", "loro": "vissero"}
      }
    },
    {
      infinitive: "morire“, conjugation: ”irr.“, meaning: ”死",
      tenses: {
        "presente": {"io": "muoio", "tu": "muori", "lui/lei": "muore", "noi": "moriamo", "voi": "morite", "loro": "muoiono"},
        "passato_prossimo": {"io": "sono morto", "tu": "sei morto", "lui/lei": "è morto", "noi": "siamo morti", "voi": "siete morti", "loro": "sono morti"},
        "imperfetto": {"io": "morivo", "tu": "morivi", "lui/lei": "moriva", "noi": "morivamo", "voi": "morivate", "loro": "morivano"},
        "futuro_semplice": {"io": "morirò", "tu": "morirai", "lui/lei": "morirà", "noi": "moriremo", "voi": "morirete", "loro": "moriranno"},
        "condizionale": {"io": "morirei", "tu": "moriresti", "lui/lei": "morirebbe", "noi": "moriremmo", "voi": "morireste", "loro": "morirebbero"},
        "congiuntivo_presente": {"io": "muoia", "tu": "muoia", "lui/lei": "muoia", "noi": "moriamo", "voi": "moriate", "loro": "muoiano"},
        "passato_remoto": {"io": "morii", "tu": "moristi", "lui/lei": "morì", "noi": "morimmo", "voi": "moriste", "loro": "morirono"}
      }
    },
    {
      infinitive: "nascere“, conjugation: ”irr.“, meaning: ”出生",
      tenses: {
        "presente": {"io": "nasco", "tu": "nasci", "lui/lei": "nasce", "noi": "nasciamo", "voi": "nascete", "loro": "nascono"},
        "passato_prossimo": {"io": "sono nato", "tu": "sei nato", "lui/lei": "è nato", "noi": "siamo nati", "voi": "siete nati", "loro": "sono nati"},
        "imperfetto": {"io": "nascevo", "tu": "nascevi", "lui/lei": "nasceva", "noi": "nascevamo", "voi": "nascevate", "loro": "nascevano"},
        "futuro_semplice": {"io": "nascerò", "tu": "nascerai", "lui/lei": "nascerà", "noi": "nasceremo", "voi": "nascerete", "loro": "nasceranno"},
        "condizionale": {"io": "nascerei", "tu": "nasceresti", "lui/lei": "nascerebbe", "noi": "nasceremmo", "voi": "nascereste", "loro": "nascerebbero"},
        "congiuntivo_presente": {"io": "nasca", "tu": "nasca", "lui/lei": "nasca", "noi": "nasciamo", "voi": "nasciate", "loro": "nascano"},
        "passato_remoto": {"io": "nacqui", "tu": "nascesti", "lui/lei": "nacque", "noi": "nascemmo", "voi": "nasceste", "loro": "nacquero"}
      }
    },
    {
      infinitive: "capire“, conjugation: ”3“, meaning: ”理解",
      tenses: {
        "presente": {"io": "capisco", "tu": "capisci", "lui/lei": "capisce", "noi": "capiamo", "voi": "capite", "loro": "capiscono"},
        "passato_prossimo": {"io": "ho capito", "tu": "hai capito", "lui/lei": "ha capito", "noi": "abbiamo capito", "voi": "avete capito", "loro": "hanno capito"},
        "imperfetto": {"io": "capivo", "tu": "capivi", "lui/lei": "capiva", "noi": "capivamo", "voi": "capivate", "loro": "capivano"},
        "futuro_semplice": {"io": "capirò", "tu": "capirai", "lui/lei": "capirà", "noi": "capiremo", "voi": "capirete", "loro": "capiranno"},
        "condizionale": {"io": "capirei", "tu": "capiresti", "lui/lei": "capirebbe", "noi": "capiremmo", "voi": "capireste", "loro": "capirebbero"},
        "congiuntivo_presente": {"io": "capisca", "tu": "capisca", "lui/lei": "capisca", "noi": "capiamo", "voi": "capiate", "loro": "capiscano"},
        "passato_remoto": {"io": "capii", "tu": "capisti", "lui/lei": "capì", "noi": "capimmo", "voi": "capiste", "loro": "capirono"}
      }
    },
    {
      infinitive: "preferire“, conjugation: ”3“, meaning: ”更喜欢",
      tenses: {
        "presente": {"io": "preferisco", "tu": "preferisci", "lui/lei": "preferisce", "noi": "preferiamo", "voi": "preferite", "loro": "preferiscono"},
        "passato_prossimo": {"io": "ho preferito", "tu": "hai preferito", "lui/lei": "ha preferito", "noi": "abbiamo preferito", "voi": "avete preferito", "loro": "hanno preferito"},
        "imperfetto": {"io": "preferivo", "tu": "preferivi", "lui/lei": "preferiva", "noi": "preferivamo", "voi": "preferivate", "loro": "preferivano"},
        "futuro_semplice": {"io": "preferirò", "tu": "preferirai", "lui/lei": "preferirà", "noi": "preferiremo", "voi": "preferirete", "loro": "preferiranno"},
        "condizionale": {"io": "preferirei", "tu": "preferiresti", "lui/lei": "preferirebbe", "noi": "preferiremmo", "voi": "preferireste", "loro": "preferirebbero"},
        "congiuntivo_presente": {"io": "preferisca", "tu": "preferisca", "lui/lei": "preferisca", "noi": "preferiamo", "voi": "preferiate", "loro": "preferiscano"},
        "passato_remoto": {"io": "preferii", "tu": "preferisti", "lui/lei": "preferì", "noi": "preferimmo", "voi": "preferiste", "loro": "preferirono"}
      }
    },
    {
      infinitive: "seguire“, conjugation: ”3“, meaning: ”跟随",
      tenses: {
        "presente": {"io": "seguo", "tu": "segui", "lui/lei": "segue", "noi": "seguiamo", "voi": "seguite", "loro": "seguono"},
        "passato_prossimo": {"io": "ho seguito", "tu": "hai seguito", "lui/lei": "ha seguito", "noi": "abbiamo seguito", "voi": "avete seguito", "loro": "hanno seguito"},
        "imperfetto": {"io": "seguivo", "tu": "seguivi", "lui/lei": "seguiva", "noi": "seguivamo", "voi": "seguivate", "loro": "seguivano"},
        "futuro_semplice": {"io": "seguirò", "tu": "seguirai", "lui/lei": "seguirà", "noi": "seguiremo", "voi": "seguirete", "loro": "seguiranno"},
        "condizionale": {"io": "seguirei", "tu": "seguiresti", "lui/lei": "seguirebbe", "noi": "seguiremmo", "voi": "seguireste", "loro": "seguirebbero"},
        "congiuntivo_presente": {"io": "segua", "tu": "segua", "lui/lei": "segua", "noi": "seguiamo", "voi": "seguiate", "loro": "seguano"},
        "passato_remoto": {"io": "seguii", "tu": "seguisti", "lui/lei": "seguì", "noi": "seguimmo", "voi": "seguiste", "loro": "seguirono"}
      }
    },
    {
      infinitive: "soffrire“, conjugation: ”irr.“, meaning: ”遭受、忍受",
      tenses: {
        "presente": {"io": "soffro", "tu": "soffri", "lui/lei": "soffre", "noi": "soffriamo", "voi": "soffrite", "loro": "soffrono"},
        "passato_prossimo": {"io": "ho sofferto", "tu": "hai sofferto", "lui/lei": "ha sofferto", "noi": "abbiamo sofferto", "voi": "avete sofferto", "loro": "hanno sofferto"},
        "imperfetto": {"io": "soffrivo", "tu": "soffrivi", "lui/lei": "soffriva", "noi": "soffrivamo", "voi": "soffrivate", "loro": "soffrivano"},
        "futuro_semplice": {"io": "soffrirò", "tu": "soffrirai", "lui/lei": "soffrirà", "noi": "soffriremo", "voi": "soffrirete", "loro": "soffriranno"},
        "condizionale": {"io": "soffrirei", "tu": "soffriresti", "lui/lei": "soffrirebbe", "noi": "soffriremmo", "voi": "soffrireste", "loro": "soffrirebbero"},
        "congiuntivo_presente": {"io": "soffra", "tu": "soffra", "lui/lei": "soffra", "noi": "soffriamo", "voi": "soffriate", "loro": "soffrano"},
        "passato_remoto": {"io": "soffrii", "tu": "soffristi", "lui/lei": "soffrì", "noi": "soffrimmo", "voi": "soffriste", "loro": "soffrirono"}
      }
    },
    {
      infinitive: "apparire“, conjugation: ”irr.“, meaning: ”出现、显现",
      tenses: {
        "presente": {"io": "appaio", "tu": "appari", "lui/lei": "appare", "noi": "appariamo", "voi": "apparite", "loro": "appaiono"},
        "passato_prossimo": {"io": "sono apparso", "tu": "sei apparso", "lui/lei": "è apparso", "noi": "siamo apparsi", "voi": "siete apparsi", "loro": "sono apparsi"},
        "imperfetto": {"io": "apparivo", "tu": "apparivi", "lui/lei": "appariva", "noi": "apparivamo", "voi": "apparivate", "loro": "apparivano"},
        "futuro_semplice": {"io": "apparirò", "tu": "apparirai", "lui/lei": "apparirà", "noi": "appariremo", "voi": "apparirete", "loro": "appariranno"},
        "condizionale": {"io": "apparirei", "tu": "appariresti", "lui/lei": "apparirebbe", "noi": "appariremmo", "voi": "apparireste", "loro": "apparirebbero"},
        "congiuntivo_presente": {"io": "appaja", "tu": "appaja", "lui/lei": "appaja", "noi": "appariamo", "voi": "appariate", "loro": "appajano"},
        "passato_remoto": {"io": "apparvi", "tu": "apparisti", "lui/lei": "apparve", "noi": "apparimmo", "voi": "appariste", "loro": "apparvero"}
      }
    },
    {
      infinitive: "scomparire“, conjugation: ”irr.“, meaning: ”消失",
      tenses: {
        "presente": {"io": "scompajo", "tu": "scompari", "lui/lei": "scompare", "noi": "scompariamo", "voi": "scomparite", "loro": "scompajono"},
        "passato_prossimo": {"io": "sono scomparso", "tu": "sei scomparso", "lui/lei": "è scomparso", "noi": "siamo scomparsi", "voi": "siete scomparsi", "loro": "sono scomparsi"},
        "imperfetto": {"io": "scomparivo", "tu": "scomparivi", "lui/lei": "scompariva", "noi": "scomparivamo", "voi": "scomparivate", "loro": "scomparivano"},
        "futuro_semplice": {"io": "scomparirò", "tu": "scomparirai", "lui/lei": "scomparirà", "noi": "scompariremo", "voi": "scomparirete", "loro": "scompariranno"},
        "condizionale": {"io": "scomparirei", "tu": "scompariresti", "lui/lei": "scomparirebbe", "noi": "scompariremmo", "voi": "scomparireste", "loro": "scomparirebbero"},
        "congiuntivo_presente": {"io": "scompaja", "tu": "scompaja", "lui/lei": "scompaja", "noi": "scompariamo", "voi": "scompariate", "loro": "scompajano"},
        "passato_remoto": {"io": "scomparvi", "tu": "scomparisti", "lui/lei": "scomparve", "noi": "scomparimmo", "voi": "scompariste", "loro": "scomparvero"}
      }
    },
    {
      infinitive: "svegliarsi“, conjugation: ”irr.“, meaning: ”醒来",
      tenses: {
        "presente": {"io": "mi sveglio", "tu": "ti svegli", "lui/lei": "si sveglia", "noi": "ci svegliamo", "voi": "vi svegliate", "loro": "si svegliano"},
        "passato_prossimo": {"io": "mi sono svegliato", "tu": "ti sei svegliato", "lui/lei": "si è svegliato", "noi": "ci siamo svegliati", "voi": "vi siete svegliati", "loro": "si sono svegliati"},
        "imperfetto": {"io": "mi svegliavo", "tu": "ti svegliavi", "lui/lei": "si svegliava", "noi": "ci svegliavamo", "voi": "vi svegliavate", "loro": "si svegliavano"},
        "futuro_semplice": {"io": "mi sveglierò", "tu": "ti sveglierai", "lui/lei": "si sveglierà", "noi": "ci sveglieremo", "voi": "vi sveglierete", "loro": "si sveglieranno"},
        "condizionale": {"io": "mi sveglierei", "tu": "ti sveglieresti", "lui/lei": "si sveglierebbe", "noi": "ci sveglieremmo", "voi": "vi svegliereste", "loro": "si sveglierebbero"},
        "congiuntivo_presente": {"io": "mi svegli", "tu": "ti svegli", "lui/lei": "si svegli", "noi": "ci svegliamo", "voi": "vi svegliate", "loro": "si sveglino"},
        "passato_remoto": {"io": "mi svegliai", "tu": "ti svegliasti", "lui/lei": "si svegliò", "noi": "ci svegliammo", "voi": "vi svegliaste", "loro": "si svegliarono"}
      }
    },
    {
      infinitive: "diventare“, conjugation: ”1“, meaning: ”变成、成为",
      tenses: {
        "presente": {"io": "divento", "tu": "diventi", "lui/lei": "diventa", "noi": "diventiamo", "voi": "diventate", "loro": "diventano"},
        "passato_prossimo": {"io": "sono diventato", "tu": "sei diventato", "lui/lei": "è diventato", "noi": "siamo diventati", "voi": "siete diventati", "loro": "sono diventati"},
        "imperfetto": {"io": "diventavo", "tu": "diventavi", "lui/lei": "diventava", "noi": "diventavamo", "voi": "diventavate", "loro": "diventavano"},
        "futuro_semplice": {"io": "diventerò", "tu": "diventerai", "lui/lei": "diventerà", "noi": "diventeremo", "voi": "diventerete", "loro": "diventeranno"},
        "condizionale": {"io": "diventerei", "tu": "diventeresti", "lui/lei": "diventerebbe", "noi": "diventeremmo", "voi": "diventereste", "loro": "diventerebbero"},
        "congiuntivo_presente": {"io": "diventi", "tu": "diventi", "lui/lei": "diventi", "noi": "diventiamo", "voi": "diventiate", "loro": "diventino"},
        "passato_remoto": {"io": "diventai", "tu": "diventasti", "lui/lei": "diventò", "noi": "diventammo", "voi": "diventaste", "loro": "diventarono"}
      }
    },
    {
      infinitive: "rimanere“, conjugation: ”irr.“, meaning: ”留下、保持",
      tenses: {
        "presente": {"io": "rimango", "tu": "rimani", "lui/lei": "rimane", "noi": "rimaniamo", "voi": "rimanete", "loro": "rimangono"},
        "passato_prossimo": {"io": "sono rimasto", "tu": "sei rimasto", "lui/lei": "è rimasto", "noi": "siamo rimasti", "voi": "siete rimasti", "loro": "sono rimasti"},
        "imperfetto": {"io": "rimanevo", "tu": "rimanevi", "lui/lei": "rimaneva", "noi": "rimanevamo", "voi": "rimanevate", "loro": "rimanevano"},
        "futuro_semplice": {"io": "rimarrò", "tu": "rimarrai", "lui/lei": "rimarrà", "noi": "rimarremo", "voi": "rimarrete", "loro": "rimarranno"},
        "condizionale": {"io": "rimarrei", "tu": "rimarresti", "lui/lei": "rimarrebbe", "noi": "rimarremmo", "voi": "rimarreste", "loro": "rimarrebbero"},
        "congiuntivo_presente": {"io": "rimanga", "tu": "rimanga", "lui/lei": "rimanga", "noi": "rimaniamo", "voi": "rimaniate", "loro": "rimangano"},
        "passato_remoto": {"io": "rimasi", "tu": "rimanesti", "lui/lei": "rimase", "noi": "rimanemmo", "voi": "rimaneste", "loro": "rimasero"}
      }
    },
    {
      infinitive: "sperare“, conjugation: ”1“, meaning: ”希望",
      tenses: {
        "presente": {"io": "spero", "tu": "speri", "lui/lei": "spera", "noi": "speriamo", "voi": "sperate", "loro": "sperano"},
        "passato_prossimo": {"io": "ho sperato", "tu": "hai sperato", "lui/lei": "ha sperato", "noi": "abbiamo sperato", "voi": "avete sperato", "loro": "hanno sperato"},
        "imperfetto": {"io": "speravo", "tu": "speravi", "lui/lei": "sperava", "noi": "speravamo", "voi": "speravate", "loro": "speravano"},
        "futuro_semplice": {"io": "spererò", "tu": "spererai", "lui/lei": "spererà", "noi": "spereremo", "voi": "spererete", "loro": "spereranno"},
        "condizionale": {"io": "spererei", "tu": "spereresti", "lui/lei": "spererebbe", "noi": "spereremmo", "voi": "sperereste", "loro": "spererebbero"},
        "congiuntivo_presente": {"io": "speri", "tu": "speri", "lui/lei": "speri", "noi": "speriamo", "voi": "speriate", "loro": "sperino"},
        "passato_remoto": {"io": "sperai", "tu": "sperasti", "lui/lei": "sperò", "noi": "sperammo", "voi": "speraste", "loro": "sperarono"}
      }
    },
    {
      infinitive: "credere“, conjugation: ”2“, meaning: ”相信",
      tenses: {
        "presente": {"io": "credo", "tu": "credi", "lui/lei": "crede", "noi": "crediamo", "voi": "credete", "loro": "credono"},
        "passato_prossimo": {"io": "ho creduto", "tu": "hai creduto", "lui/lei": "ha creduto", "noi": "abbiamo creduto", "voi": "avete creduto", "loro": "hanno creduto"},
        "imperfetto": {"io": "credevo", "tu": "credevi", "lui/lei": "credeva", "noi": "credevamo", "voi": "credevate", "loro": "credevano"},
        "futuro_semplice": {"io": "crederò", "tu": "crederai", "lui/lei": "crederà", "noi": "crederemo", "voi": "crederete", "loro": "crederanno"},
        "condizionale": {"io": "crederei", "tu": "crederesti", "lui/lei": "crederebbe", "noi": "crederemmo", "voi": "credereste", "loro": "crederebbero"},
        "congiuntivo_presente": {"io": "creda", "tu": "creda", "lui/lei": "creda", "noi": "crediamo", "voi": "crediate", "loro": "credano"},
        "passato_remoto": {"io": "credei", "tu": "credesti", "lui/lei": "credé", "noi": "credemmo", "voi": "credeste", "loro": "crederono"}
      }
    },
    {
      infinitive: "sognare“, conjugation: ”1“, meaning: ”做梦、梦想",
      tenses: {
        "presente": {"io": "sogno", "tu": "sogni", "lui/lei": "sogna", "noi": "sogniamo", "voi": "sognate", "loro": "sognano"},
        "passato_prossimo": {"io": "ho sognato", "tu": "hai sognato", "lui/lei": "ha sognato", "noi": "abbiamo sognato", "voi": "avete sognato", "loro": "hanno sognato"},
        "imperfetto": {"io": "sognavo", "tu": "sognavi", "lui/lei": "sognava", "noi": "sognavamo", "voi": "sognavate", "loro": "sognavano"},
        "futuro_semplice": {"io": "sognerò", "tu": "sognerai", "lui/lei": "sognerà", "noi": "sogneremo", "voi": "sognerete", "loro": "sogneranno"},
        "condizionale": {"io": "sognerei", "tu": "sogneresti", "lui/lei": "sognerebbe", "noi": "sogneremmo", "voi": "sognereste", "loro": "sognerebbero"},
        "congiuntivo_presente": {"io": "sogni", "tu": "sogni", "lui/lei": "sogni", "noi": "sogniamo", "voi": "sogniate", "loro": "sognino"},
        "passato_remoto": {"io": "sognai", "tu": "sognasti", "lui/lei": "sognò", "noi": "sognammo", "voi": "sognaste", "loro": "sognarono"}
      }
    },
    {
      infinitive: "aiutare“, conjugation: ”1“, meaning: ”帮助",
      tenses: {
        "presente": {"io": "aiuto", "tu": "aiuti", "lui/lei": "aiuta", "noi": "aiutiamo", "voi": "aiutate", "loro": "aiutano"},
        "passato_prossimo": {"io": "ho aiutato", "tu": "hai aiutato", "lui/lei": "ha aiutato", "noi": "abbiamo aiutato", "voi": "avete aiutato", "loro": "hanno aiutato"},
        "imperfetto": {"io": "aiutavo", "tu": "aiutavi", "lui/lei": "aiutava", "noi": "aiutavamo", "voi": "aiutavate", "loro": "aiutavano"},
        "futuro_semplice": {"io": "aiuterò", "tu": "aiuterai", "lui/lei": "aiuterà", "noi": "aiuteremo", "voi": "aiuterete", "loro": "aiuteranno"},
        "condizionale": {"io": "aiuterei", "tu": "aiuteresti", "lui/lei": "aiuterebbe", "noi": "aiuteremmo", "voi": "aiutereste", "loro": "aiuterebbero"},
        "congiuntivo_presente": {"io": "aiuti", "tu": "aiuti", "lui/lei": "aiuti", "noi": "aiutiamo", "voi": "aiutiate", "loro": "aiutino"},
        "passato_remoto": {"io": "aiutai", "tu": "aiutasti", "lui/lei": "aiutò", "noi": "aiutammo", "voi": "aiutaste", "loro": "aiutarono"}
      }
    },
    {
      infinitive: "cercare“, conjugation: ”1“, meaning: ”寻找",
      tenses: {
        "presente": {"io": "cerco", "tu": "cerchi", "lui/lei": "cerca", "noi": "cerchiamo", "voi": "cercate", "loro": "cercano"},
        "passato_prossimo": {"io": "ho cercato", "tu": "hai cercato", "lui/lei": "ha cercato", "noi": "abbiamo cercato", "voi": "avete cercato", "loro": "hanno cercato"},
        "imperfetto": {"io": "cercavo", "tu": "cercavi", "lui/lei": "cercava", "noi": "cercavamo", "voi": "cercavate", "loro": "cercavano"},
        "futuro_semplice": {"io": "cercherò", "tu": "cercherai", "lui/lei": "cercherà", "noi": "cercheremo", "voi": "cercherete", "loro": "cercheranno"},
        "condizionale": {"io": "cercherei", "tu": "cercheresti", "lui/lei": "cercherebbe", "noi": "cercheremmo", "voi": "cerchereste", "loro": "cercherebbero"},
        "congiuntivo_presente": {"io": "cerchi", "tu": "cerchi", "lui/lei": "cerchi", "noi": "cerchiamo", "voi": "cerchiate", "loro": "cerchino"},
        "passato_remoto": {"io": "cercai", "tu": "cercasti", "lui/lei": "cercò", "noi": "cercammo", "voi": "cercaste", "loro": "cercarono"}
      }
    },
    {
      infinitive: "pagare“, conjugation: ”1“, meaning: ”支付",
      tenses: {
        "presente": {"io": "pago", "tu": "paghi", "lui/lei": "paga", "noi": "paghiamo", "voi": "pagate", "loro": "pagano"},
        "passato_prossimo": {"io": "ho pagato", "tu": "hai pagato", "lui/lei": "ha pagato", "noi": "abbiamo pagato", "voi": "avete pagato", "loro": "hanno pagato"},
        "imperfetto": {"io": "pagavo", "tu": "pagavi", "lui/lei": "pagava", "noi": "pagavamo", "voi": "pagavate", "loro": "pagavano"},
        "futuro_semplice": {"io": "pagherò", "tu": "pagherai", "lui/lei": "pagherà", "noi": "pagheremo", "voi": "pagherete", "loro": "pagheranno"},
        "condizionale": {"io": "pagherei", "tu": "pagheresti", "lui/lei": "pagherebbe", "noi": "pagheremmo", "voi": "paghereste", "loro": "pagherebbero"},
        "congiuntivo_presente": {"io": "paghi", "tu": "paghi", "lui/lei": "paghi", "noi": "paghiate", "voi": "paghiate", "loro": "paghino"},
        "passato_remoto": {"io": "pagai", "tu": "pagasti", "lui/lei": "pagò", "noi": "pagammo", "voi": "pagaste", "loro": "pagarono"}
      }
    },
    {
      infinitive: "imparare“, conjugation: ”1“, meaning: ”学习",
      tenses: {
        "presente": {"io": "imparo", "tu": "imperi", "lui/lei": "impara", "noi": "impariamo", "voi": "imparate", "loro": "imparano"},
        "passato_prossimo": {"io": "ho imparato", "tu": "hai imparato", "lui/lei": "ha imparato", "noi": "abbiamo imparato", "voi": "avete imparato", "loro": "hanno imparato"},
        "imperfetto": {"io": "imparavo", "tu": "imparavi", "lui/lei": "imparava", "noi": "imparavamo", "voi": "imparavate", "loro": "imparavano"},
        "futuro_semplice": {"io": "imparerò", "tu": "imparerai", "lui/lei": "imparerà", "noi": "impareremo", "voi": "imparerete", "loro": "impareranno"},
        "condizionale": {"io": "imparerei", "tu": "impareresti", "lui/lei": "imparerebbe", "noi": "impareremmo", "voi": "imparereste", "loro": "imparerebbero"},
        "congiuntivo_presente": {"io": "imperi", "tu": "imperi", "lui/lei": "imperi", "noi": "impariamo", "voi": "imperiate", "loro": "imperino"},
        "passato_remoto": {"io": "imparai", "tu": "imparasti", "lui/lei": "imparò", "noi": "imparammo", "voi": "imparaste", "loro": "impararono"}
      }
    },
    {
      infinitive: "insegnare“, conjugation: ”1“, meaning: ”教",
      tenses: {
        "presente": {"io": "insegno", "tu": "insegni", "lui/lei": "insegna", "noi": "insegniamo", "voi": "insegnate", "loro": "insegnano"},
        "passato_prossimo": {"io": "ho insegnato", "tu": "hai insegnato", "lui/lei": "ha insegnato", "noi": "abbiamo insegnato", "voi": "avete insegnato", "loro": "hanno insegnato"},
        "imperfetto": {"io": "insegnavo", "tu": "insegnavi", "lui/lei": "insegnava", "noi": "insegnavamo", "voi": "insegnavate", "loro": "insegnavano"},
        "futuro_semplice": {"io": "insegnerò", "tu": "insegnerai", "lui/lei": "insegnerà", "noi": "insegneremo", "voi": "insegnerete", "loro": "insegneranno"},
        "condizionale": {"io": "insegnerei", "tu": "insegneresti", "lui/lei": "insegnerebbe", "noi": "insegneremmo", "voi": "insegnereste", "loro": "insegnerebbero"},
        "congiuntivo_presente": {"io": "insegni", "tu": "insegni", "lui/lei": "insegni", "noi": "insegniamo", "voi": "insegniate", "loro": "insegnino"},
        "passato_remoto": {"io": "insegnai", "tu": "insegnasti", "lui/lei": "insegnò", "noi": "insegnammo", "voi": "insegnaste", "loro": "insegnarono"}
      }
    },
    {
      infinitive: "dimenticare“, conjugation: ”1“, meaning: ”忘记",
      tenses: {
        "presente": {"io": "dimentico", "tu": "dimentichi", "lui/lei": "dimentica", "noi": "dimentichiamo", "voi": "dimenticate", "loro": "dimenticano"},
        "passato_prossimo": {"io": "ho dimenticato", "tu": "hai dimenticato", "lui/lei": "ha dimenticato", "noi": "abbiamo dimenticato", "voi": "avete dimenticato", "loro": "hanno dimenticato"},
        "imperfetto": {"io": "dimenticavo", "tu": "dimenticavi", "lui/lei": "dimenticava", "noi": "dimenticavamo", "voi": "dimenticavate", "loro": "dimenticavano"},
        "futuro_semplice": {"io": "dimenticherò", "tu": "dimenticherai", "lui/lei": "dimenticherà", "noi": "dimenticheremo", "voi": "dimenticherete", "loro": "dimenticheranno"},
        "condizionale": {"io": "dimenticherei", "tu": "dimenticheresti", "lui/lei": "dimenticherebbe", "noi": "dimenticheremmo", "voi": "dimentichereste", "loro": "dimenticherebbero"},
        "congiuntivo_presente": {"io": "dimentichi", "tu": "dimentichi", "lui/lei": "dimentichi", "noi": "dimentichiamo", "voi": "dimentichiate", "loro": "dimentichino"},
        "passato_remoto": {"io": "dimenticai", "tu": "dimenticasti", "lui/lei": "dimenticò", "noi": "dimenticammo", "voi": "dimenticaste", "loro": "dimenticarono"}
      }
    },
    {
      infinitive: "chiudere“, conjugation: ”irr.“, meaning: ”关闭",
      tenses: {
        "presente": {"io": "chiudo", "tu": "chiudi", "lui/lei": "chiude", "noi": "chiudiamo", "voi": "chiudete", "loro": "chiudono"},
        "passato_prossimo": {"io": "ho chiuso", "tu": "hai chiuso", "lui/lei": "ha chiuso", "noi": "abbiamo chiuso", "voi": "avete chiuso", "loro": "hanno chiuso"},
        "imperfetto": {"io": "chiudevo", "tu": "chiudevi", "lui/lei": "chiudeva", "noi": "chiudevamo", "voi": "chiudevate", "loro": "chiudevano"},
        "futuro_semplice": {"io": "chiuderò", "tu": "chiuderai", "lui/lei": "chiuderà", "noi": "chiuderemo", "voi": "chiuderete", "loro": "chiuderanno"},
        "condizionale": {"io": "chiuderei", "tu": "chiuderesti", "lui/lei": "chiuderebbe", "noi": "chiuderemmo", "voi": "chiudereste", "loro": "chiuderebbero"},
        "congiuntivo_presente": {"io": "chiuda", "tu": "chiuda", "lui/lei": "chiuda", "noi": "chiudiamo", "voi": "chiudiate", "loro": "chiudano"},
        "passato_remoto": {"io": "chiusi", "tu": "chiudesti", "lui/lei": "chiuse", "noi": "chiudemmo", "voi": "chiudeste", "loro": "chiusero"}
      }
    },
    {
      infinitive: "aprire“, conjugation: ”irr.“, meaning: ”打开",
      tenses: {
        "presente": {"io": "apro", "tu": "apri", "lui/lei": "apre", "noi": "apriamo", "voi": "aprite", "loro": "aprono"},
        "passato_prossimo": {"io": "ho aperto", "tu": "hai aperto", "lui/lei": "ha aperto", "noi": "abbiamo aperto", "voi": "avete aperto", "loro": "hanno aperto"},
        "imperfetto": {"io": "aprivo", "tu": "aprivi", "lui/lei": "apriva", "noi": "aprivamo", "voi": "aprivate", "loro": "aprivano"},
        "futuro_semplice": {"io": "aprirò", "tu": "aprirai", "lui/lei": "aprirà", "noi": "apriremo", "voi": "aprirete", "loro": "apriranno"},
        "condizionale": {"io": "aprirei", "tu": "apriresti", "lui/lei": "aprirebbe", "noi": "apriremmo", "voi": "aprireste", "loro": "aprirebbero"},
        "congiuntivo_presente": {"io": "apra", "tu": "apra", "lui/lei": "apra", "noi": "apriamo", "voi": "apriate", "loro": "aprano"},
        "passato_remoto": {"io": "aprii", "tu": "apristi", "lui/lei": "aprì", "noi": "aprimmo", "voi": "apriste", "loro": "aprirono"}
      }
    }
  ],

  // 时态说明
  tenseInfo: {
    "presente": {name: "直陈式现在时", nameIt: "Presente indicativo", description: "表示现在发生的动作或状态"},
    "passato_prossimo": {name: "近过去时", nameIt: "Passato prossimo", description: "表示近期完成的动作"},
    "imperfetto": {name: "未完成过去时", nameIt: "Imperfetto", description: "表示过去持续或重复的动作"},
    "futuro_semplice": {name: "简单将来时", nameIt: "Futuro semplice", description: "表示将来发生的动作"},
    "condizionale": {name: "条件式现在时", nameIt: "Condizionale presente", description: "表示假设或委婉请求"},
    "congiuntivo_presente": {name: "虚拟式现在时", nameIt: "Congiuntivo presente", description: "表示主观态度、情感、怀疑"},
    "passato_remoto": {name: "远过去时", nameIt: "Passato remoto", description: "表示遥远过去已完成的动作"}
  }
};