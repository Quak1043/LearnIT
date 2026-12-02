/* ============================================
 * 介词搭配练习数据
 * ============================================ */

window.PrepositionsData = {
  categories: [
    {id: "simple", name: "简单介词", nameIt: "Preposizioni semplici"},
    {id: "articled", name: "缩合介词", nameIt: "Preposizioni articolate"},
    {id: "verbs", name: "动词+介词搭配", nameIt: "Verbi con preposizioni"},
    {id: "fixed", name: "固定搭配", nameIt: "Locuzioni preposizionali"}
  ],
  questions: [
    // 简单介词
    {id: "prep_001", category: "simple", type: "choice", question: "Vado ___ scuola tutti i giorni.", options: ["a", "in", "da", "per", "di"], correct: 0, explanation: "'andare a scuola' 是固定搭配，表示'去上学'。介词 a 表示方向。", tip: "区分 a/in/da/per 的用法。"},
    {id: "prep_002", category: "simple", type: "choice", question: "Studio ___ università.", options: ["a", "in", "da", "per"], correct: 1, explanation: "'studiare all'università' 表示'在大学学习'，in 表示地点。", tip: "大学用 in。"},
    {id: "prep_003", category: "simple", type: "choice", question: "Vengo ___ casa.", options: ["a", "da", "in", "per"], correct: 1, explanation: "'venire da casa' 表示'从家来'，da 表示来源。", tip: "来的方向用 da。"},
    {id: "prep_004", category: "simple", type: "choice", question: "Passo ___ negozio.", options: ["a", "in", "da", "per"], correct: 3, explanation: "'passare per' 表示'经过'。", tip: "注意经过和进入的区别。"},
    {id: "prep_005", category: "simple", type: "choice", question: "Lavoro ___ ufficio.", options: ["a", "in", "da", "per"], correct: 1, explanation: "'lavorare in ufficio' 表示'在办公室工作'。", tip: "工作地点用 in。"},
    {id: "prep_006", category: "simple", type: "choice", question: "Vado ___ mare ___ agosto.", options: ["al / in", "al / a", "in / a", "a / in"], correct: 0, explanation: "'andare al mare' 是固定搭配，'in agosto' 表示在八月。", tip: "海滨用 al，月份用 in。"},
    {id: "prep_007", category: "simple", type: "choice", question: "Sono ___ italia ___ due anni.", options: ["in / da", "in / in", "in / per", "da / da"], correct: 0, explanation: "'in Italia' 表示在意大利，'da due anni' 表示持续两年。", tip: "时间段用 da。"},
    {id: "prep_008", category: "simple", type: "choice", question: "Abito ___ Roma.", options: ["a", "in", "da", "per"], correct: 0, explanation: "'abitare a + 城市名' 表示住在某城市；in 用于国家或大区（in Italia）。", tip: "城市用 a，国家用 in。"},
    {id: "prep_009", category: "simple", type: "choice", question: "Vado ___ medico.", options: ["a", "da", "in", "per"], correct: 1, explanation: "'andare dal medico' 表示'去看医生'。", tip: "看医生用 dal。"},
    {id: "prep_010", category: "simple", type: "choice", question: "Questo libro è ___ te.", options: ["a", "di", "da", "per"], correct: 3, explanation: "'essere per + 人' 表示'给某人的'。所属关系才用 di。", tip: "给某人物品用 per。"},
    
    // 缩合介词
    {id: "prep_011", category: "articled", type: "choice", question: "Vado ___ cinema.", options: ["al", "del", "nel", "sul"], correct: 0, explanation: "a + il = al，电影是阳性单数名词。", tip: "记住缩合规则。"},
    {id: "prep_012", category: "articled", type: "choice", question: "Studio ___ biblioteca.", options: ["alla", "della", "nella", "sulla"], correct: 2, explanation: "in + la = nella，图书馆是阴性名词。", tip: "阴性名词用 nella。"},
    {id: "prep_013", category: "articled", type: "choice", question: "Il libro è ___ professore.", options: ["al", "del", "nel", "sul"], correct: 1, explanation: "di + il = del，表示所属。", tip: "所属关系用 del。"},
    {id: "prep_014", category: "articled", type: "choice", question: "Il gatto è ___ tavolo.", options: ["al", "del", "nel", "sul"], correct: 3, explanation: "su + il = sul，表示在桌子上。", tip: "表面接触用 sul。"},
    {id: "prep_015", category: "articled", type: "choice", question: "Vado ___ Italia.", options: ["in", "in il", "in alla", "in lo"], correct: 0, explanation: "阴性国家名或大洲名前用 in，不缩合。", tip: "意大利前用 in，不缩合。"},
    {id: "prep_016", category: "articled", type: "choice", question: "Sono ___ macchina.", options: ["in", "nella", "sulla", "alla"], correct: 0, explanation: "'essere in macchina / in auto' 表示在车里，交通工具前直接用 in，不与冠词缩合。", tip: "交通工具用 in。"},
    {id: "prep_017", category: "articled", type: "choice", question: "Il cane è ___ giardino.", options: ["al", "del", "nel", "sul"], correct: 2, explanation: "in + il = nel，在花园里。", tip: "室内/花园用 nel。"},
    {id: "prep_018", category: "articled", type: "choice", question: "Parlo ___ amico.", options: ["al", "del", "nel", "sul"], correct: 0, explanation: "a + il = al，对朋友说话。", tip: "对话对象用 al。"},
    {id: "prep_019", category: "articled", type: "choice", question: "La penna è ___ tavolo.", options: ["al", "del", "nel", "sul"], correct: 3, explanation: "su + il = sul，在桌子上。", tip: "表面接触用 sul。"},
    {id: "prep_020", category: "articled", type: "choice", question: "Vengo ___ miei genitori.", options: ["dai", "dei", "nei", "sui"], correct: 0, explanation: "da + i = dai，表示来源：'从我父母那里来'。", tip: "来源用 da，复数为 dai。"},
    
    // 动词+介词
    {id: "prep_021", category: "verbs", type: "choice", question: "Credo ___ te.", options: ["a", "in", "di", "con"], correct: 0, explanation: "'credere a' 表示相信某人。", tip: "相信用 a。"},
    {id: "prep_022", category: "verbs", type: "choice", question: "Penso ___ studiare.", options: ["a", "di", "per", "in"], correct: 1, explanation: "'pensare di fare' 表示打算做某事。", tip: "打算用 di。"},
    {id: "prep_023", category: "verbs", type: "choice", question: "Telefono ___ Maria.", options: ["a", "di", "per", "in"], correct: 0, explanation: "'telefonare a qualcuno' 表示给某人打电话。", tip: "打电话给某人用 a。"},
    {id: "prep_024", category: "verbs", type: "choice", question: "Gioco ___ pallone.", options: ["a", "di", "con", "in"], correct: 0, explanation: "'giocare a' 后接运动项目。", tip: "运动用 a。"},
    {id: "prep_025", category: "verbs", type: "choice", question: "Ho passione ___ musica.", options: ["a", "di", "con", "per"], correct: 3, explanation: "'avere passione per qualcosa' 表示对某事有热情。", tip: "热情/兴趣用 per。"},
    {id: "prep_026", category: "verbs", type: "choice", question: "Ho voglia ___ mangiare.", options: ["a", "di", "per", "in"], correct: 1, explanation: "'avere voglia di' 表示想要做某事。", tip: "想要用 di。"},
    {id: "prep_027", category: "verbs", type: "choice", question: "Ti ringrazio ___ tutto.", options: ["a", "di", "per", "in"], correct: 2, explanation: "'ringraziare per' 表示因某事感谢。", tip: "原因用 per。"},
    {id: "prep_028", category: "verbs", type: "choice", question: "Mi fido ___ te.", options: ["a", "di", "con", "per"], correct: 1, explanation: "'fidarsi di' 表示信任某人。", tip: "信任用 di。"},
    {id: "prep_029", category: "verbs", type: "choice", question: "Sono capace ___ nuotare.", options: ["a", "di", "per", "in"], correct: 1, explanation: "'essere capace di + 不定式' 表示有能力做某事。", tip: "capace 后接 di。"},
    {id: "prep_030", category: "verbs", type: "choice", question: "Grazie ___ tutti.", options: ["a", "di", "per", "in"], correct: 0, explanation: "'grazie a qualcuno' 表示'多亏/感谢某人'。", tip: "grazie 后接 a。"},
    {id: "prep_031", category: "verbs", type: "choice", question: "Incomincio ___ studiare.", options: ["a", "di", "per", "in"], correct: 0, explanation: "'incominciare a' 表示开始做某事。", tip: "开始用 a。"},
    {id: "prep_032", category: "verbs", type: "choice", question: "Continuo ___ lavorare.", options: ["a", "di", "per", "in"], correct: 0, explanation: "'continuare a' 表示继续做某事。", tip: "继续用 a。"},
    {id: "prep_033", category: "verbs", type: "choice", question: "Finisco ___ mangiare.", options: ["a", "di", "per", "in"], correct: 1, explanation: "'finire di' 表示完成做某事。", tip: "完成用 di。"},
    {id: "prep_034", category: "verbs", type: "choice", question: "Mi interesso ___ arte.", options: ["a", "di", "per", "in"], correct: 1, explanation: "'interessarsi di qualcosa' 表示对某事感兴趣。", tip: "感兴趣用 di。"},
    {id: "prep_035", category: "verbs", type: "choice", question: "Riesco ___ farlo.", options: ["a", "di", "per", "in"], correct: 0, explanation: "'riuscire a' 表示成功做某事。", tip: "成功用 a。"},
    
    // 固定搭配
    {id: "prep_036", category: "fixed", type: "choice", question: "Parla ___ voce alta.", options: ["pranza", "mezzogiorno", "scuro", "voce"], correct: 3, explanation: "'a voce alta' 表示大声地（亦可说 ad alta voce）。", tip: "记住固定表达。"},
    {id: "prep_037", category: "fixed", type: "choice", question: "Vado ___ piedi.", options: ["a", "in", "con", "per"], correct: 0, explanation: "'a piedi' 是固定搭配，表示步行。", tip: "步行用 a。"},
    {id: "prep_038", category: "fixed", type: "choice", question: "___ modo che", options: ["a", "in", "di", "per"], correct: 1, explanation: "'in modo che' 是固定搭配，表示'以便/使得'。", tip: "固定搭配要记牢。"},
    {id: "prep_039", category: "fixed", type: "choice", question: "___ parte", options: ["In", "A", "Di", "Con"], correct: 0, explanation: "'in parte' 是固定搭配，表示部分地。", tip: "固定搭配。"},
    {id: "prep_040", category: "fixed", type: "choice", question: "A ___ di", options: ["lungo", "via", "fronte", "causa"], correct: 2, explanation: "'a fronte di' 是固定搭配，表示面对。", tip: "固定搭配。"},
    {id: "prep_041", category: "fixed", type: "choice", question: "In ogni ___", options: ["caso", "mezzo", "realtà", "sostanza"], correct: 0, explanation: "'in ogni caso' 是固定搭配，表示无论如何。", tip: "无论如何用 in ogni caso。"},
    {id: "prep_042", category: "fixed", type: "choice", question: "Per lo ___", options: ["appunto", "meno", "più", "stesso"], correct: 2, explanation: "'per lo più' 是固定搭配，表示大多数情况下。", tip: "固定搭配。"},
    {id: "prep_043", category: "fixed", type: "choice", question: "A ___ volta", options: ["mia", "tua", "nostra", "loro"], correct: 0, explanation: "'a mia volta' 是固定搭配，表示轮到我。", tip: "固定搭配。"},
    {id: "prep_044", category: "fixed", type: "choice", question: "In ___ tempo", options: ["ogni", "qualche", "nessun", "altro"], correct: 3, explanation: "'in altro tempo' 是固定搭配，表示在其他时候。", tip: "固定搭配。"},
    {id: "prep_045", category: "fixed", type: "choice", question: "Da ___ parte", options: ["mia", "tua", "nostra", "loro"], correct: 0, explanation: "'da parte mia' 是固定搭配，表示就我而言。", tip: "固定搭配。"},
    {id: "prep_046", category: "fixed", type: "choice", question: "Non ho capito subito; in ___, dopo qualche giorno, la situazione è migliorata.", options: ["futuro", "passato", "presente", "seguito"], correct: 3, explanation: "'in seguito' 是固定搭配，表示“随后、之后”。", tip: "固定搭配：in seguito = 随后。"},
    {id: "prep_047", category: "fixed", type: "choice", question: "Alla ___ di", options: ["fine", "lungo", "stesso", "via"], correct: 0, explanation: "'alla fine' 是固定搭配，表示最终。", tip: "最终用 alla fine。"},
    {id: "prep_048", category: "fixed", type: "choice", question: "Per nessun ___", options: ["caso", "l'appunto", "conto", "strada"], correct: 2, explanation: "'per nessun conto' 是固定搭配，表示绝不。", tip: "绝不。"},
    {id: "prep_049", category: "fixed", type: "choice", question: "In ___, gli italiani preferiscono la pasta alla carne.", options: ["futuro", "passato", "generale", "presente"], correct: 2, explanation: "'in generale' 是固定搭配，表示“通常、总体而言”。", tip: "固定搭配：in generale = 通常。"},
    {id: "prep_050", category: "fixed", type: "choice", question: "A ___ di mano", options: ["piacere", "portata", "lungo", "tempo"], correct: 1, explanation: "'a portata di mano' 是固定搭配，表示触手可及。", tip: "固定搭配要记牢。"}
  ]
};

window.PrepositionsData = window.PrepositionsData || {};
