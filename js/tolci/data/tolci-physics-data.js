/**
 * TOLC-I 物理题库
 * 意大利语题目，中文解析，5选1
 * 覆盖：运动学、动力学、功与能、热力学、电学、波动与光学
 */
window.TolciPhysicsData = {
  topics: [
    {id: "kinematics", name: "运动学", nameIt: "Cinematica"},
    {id: "dynamics", name: "动力学", nameIt: "Dinamica"},
    {id: "work_energy", name: "功与能", nameIt: "Lavoro ed energia"},
    {id: "thermodynamics", name: "热力学基础", nameIt: "Termodinamica"},
    {id: "electricity", name: "电学基础", nameIt: "Elettrologia"},
    {id: "waves_optics", name: "波动与光学", nameIt: "Onde e ottica"}
  ],
  questions: [
    // ==================== 运动学 Kinematics (6题) ====================
    {
      id: "phys_001",
      topic: "kinematics",
      question: "Un corpo parte da fermo e accelera uniformemente a 2 m/s² per 5 secondi. Quale è la velocità finale?",
      options: ["5 m/s", "10 m/s", "2.5 m/s", "7 m/s", "0.4 m/s"],
      correct: 1,
      explanation: "由匀加速运动公式 v = v₀ + at，初速度 v₀ = 0，加速度 a = 2 m/s²，时间 t = 5 s，因此 v = 0 + 2×5 = 10 m/s。注意单位：加速度单位是 m/s²，乘以时间 s 后得到 m/s。",
      keywords: ["moto uniformemente accelerato", "velocità", "accelerazione"],
      suggestedTime: 100
    },
    {
      id: "phys_002",
      topic: "kinematics",
      question: "Un'automobile viaggia a velocità costante di 72 km/h. Quale distanza percorre in 10 secondi?",
      options: ["720 m", "200 m", "72 m", "7.2 m", "2000 m"],
      correct: 1,
      explanation: "首先换算速度：72 km/h = 72000 m / 3600 s = 20 m/s。匀速运动位移公式 s = v·t = 20 × 10 = 200 m。注意单位换算在物理题中至关重要。",
      keywords: ["moto rettilineo uniforme", "velocità costante", "conversione unità"],
      suggestedTime: 100
    },
    {
      id: "phys_003",
      topic: "kinematics",
      question: "Un corpo viene lasciato cadere da un'altezza di 20 m. Quanto tempo impiega a toccare il suolo? (g = 9.8 m/s², trascurando la resistenza dell'aria)",
      options: ["1 s", "2 s", "4 s", "0.5 s", "5 s"],
      correct: 1,
      explanation: "自由落体公式 h = ½gt²，代入 20 = ½ × 9.8 × t²，得 t² = 40/9.8 ≈ 4.08，t ≈ 2.02 s ≈ 2 s。自由落体初速度为零，仅受重力作用，加速度恒为 g。",
      keywords: ["caduta libera", "gravità", "tempo di caduta"],
      suggestedTime: 120
    },
    {
      id: "phys_004",
      topic: "kinematics",
      question: "Una palla viene lanciata orizzontalmente a 15 m/s da un'altezza di 5 m. Quale è la portata orizzontale? (g = 10 m/s²)",
      options: ["15 m", "30 m", "10 m", "7.5 m", "5 m"],
      correct: 0,
      explanation: "平抛运动可分解为水平匀速运动和竖直自由落体。先求下落时间：h = ½gt²，5 = ½×10×t²，t = 1 s。水平射程 = v_x × t = 15 × 1 = 15 m。水平与竖直方向运动相互独立。",
      keywords: ["moto parabolico", "lancio orizzontale", "portata"],
      suggestedTime: 130
    },
    {
      id: "phys_005",
      topic: "kinematics",
      question: "Un proiettile viene lanciato con velocità iniziale di 20 m/s a 45° rispetto al suolo. Quale è la gittata massima? (g = 10 m/s²)",
      options: ["20 m", "40 m", "10 m", "80 m", "5 m"],
      correct: 1,
      explanation: "斜抛运动射程公式 R = v₀²·sin(2θ) / g = 20² × sin(90°) / 10 = 400 × 1 / 10 = 40 m。当 θ = 45° 时 sin(2θ) = sin90° = 1，射程达到最大值。",
      keywords: ["moto parabolico", "angolo di lancio", "gittata massima"],
      suggestedTime: 140
    },
    {
      id: "phys_006",
      topic: "kinematics",
      question: "Un corpo si muove di moto circolare uniforme su una circonferenza di raggio 2 m con velocità di 4 m/s. Quale è l'accelerazione centripeta?",
      options: ["8 m/s²", "2 m/s²", "16 m/s²", "0.5 m/s²", "4 m/s²"],
      correct: 0,
      explanation: "向心加速度公式 a_c = v²/r = 4²/2 = 16/2 = 8 m/s²。匀速圆周运动中速度大小不变，但方向不断变化，因此存在指向圆心的向心加速度。加速度方向始终垂直于速度方向。",
      keywords: ["moto circolare uniforme", "accelerazione centripeta", "raggio"],
      suggestedTime: 110
    },

    // ==================== 动力学 Dynamics (6题) ====================
    {
      id: "phys_007",
      topic: "dynamics",
      question: "Su un corpo di massa 5 kg agisce una forza costante di 15 N. Quale è l'accelerazione del corpo?",
      options: ["3 m/s²", "75 m/s²", "0.33 m/s²", "10 m/s²", "20 m/s²"],
      correct: 0,
      explanation: "牛顿第二定律 F = ma，因此 a = F/m = 15/5 = 3 m/s²。力是产生加速度的原因，加速度方向与合外力方向相同。注意单位：1 N = 1 kg·m/s²。",
      keywords: ["secondo principio di Newton", "forza", "massa", "accelerazione"],
      suggestedTime: 90
    },
    {
      id: "phys_008",
      topic: "dynamics",
      question: "Un libro è appoggiato su un tavolo fermo. Qual è la forza che il tavolo esercita sul libro se il libro ha massa 2 kg? (g = 9.8 m/s²)",
      options: ["19.6 N", "0 N", "2 N", "9.8 N", "5 N"],
      correct: 0,
      explanation: "书处于静止状态，根据牛顿第一定律，合外力为零。桌面对书的支持力（法向力）与重力平衡：N = mg = 2 × 9.8 = 19.6 N，方向竖直向上。这是一对平衡力，不是作用力与反作用力。",
      keywords: ["primo principio di Newton", "forza normale", "equilibrio"],
      suggestedTime: 110
    },
    {
      id: "phys_009",
      topic: "dynamics",
      question: "Un uomo di 70 kg spinge un muro con una forza di 100 N. Quale è la forza che il muro esercita sull'uomo?",
      options: ["100 N", "0 N", "70 N", "170 N", "686 N"],
      correct: 0,
      explanation: "牛顿第三定律：作用力与反作用力大小相等、方向相反、作用在不同物体上。人对墙的推力为 100 N，墙对人的反作用力也为 100 N。这两个力不能互相抵消，因为作用在不同物体上。",
      keywords: ["terzo principio di Newton", "azione e reazione", "forze"],
      suggestedTime: 100
    },
    {
      id: "phys_010",
      topic: "dynamics",
      question: "Una scatola di 10 kg viene trascinata su una superficie orizzontale con coefficiente di attrito dinamico μ = 0.3. Quale è la forza di attrito? (g = 10 m/s²)",
      options: ["30 N", "3 N", "100 N", "0.3 N", "300 N"],
      correct: 0,
      explanation: "滑动摩擦力公式 f = μN，在水平面上法向力 N = mg = 10 × 10 = 100 N，因此 f = 0.3 × 100 = 30 N。摩擦力方向与相对运动方向相反。动摩擦因数 μ 无单位。",
      keywords: ["attrito dinamico", "coefficiente di attrito", "forza normale"],
      suggestedTime: 110
    },
    {
      id: "phys_011",
      topic: "dynamics",
      question: "Due corpi di massa 1 kg ciascuno si trovano a 1 m di distanza. Quale è la forza di attrazione gravitazionale tra essi? (G = 6.67×10⁻¹¹ N·m²/kg²)",
      options: ["6.67×10⁻¹¹ N", "6.67×10⁻¹⁰ N", "1.33×10⁻¹¹ N", "6.67 N", "0 N"],
      correct: 0,
      explanation: "万有引力公式 F = G·m₁·m₂/r² = 6.67×10⁻¹¹ × 1 × 1 / 1² = 6.67×10⁻¹¹ N。万有引力常数 G 很小，因此日常物体间的引力极弱，但在天体尺度上非常显著（如地球对月球的引力）。",
      keywords: ["legge di gravitazione universale", "forza gravitazionale", "costante G"],
      suggestedTime: 120
    },
    {
      id: "phys_012",
      topic: "dynamics",
      question: "Un corpo di massa 4 kg è appeso a una fune. Se il sistema sale con accelerazione di 2 m/s², quale è la tensione della fune? (g = 10 m/s²)",
      options: ["48 N", "40 N", "8 N", "32 N", "20 N"],
      correct: 0,
      explanation: "向上加速时，合力 = T - mg = ma，因此 T = m(g + a) = 4 × (10 + 2) = 4 × 12 = 48 N。当物体向上加速运动时，绳中张力大于重力。若匀速上升（a=0），则 T = mg = 40 N。",
      keywords: ["tensione", "accelerazione verticale", "forza netta"],
      suggestedTime: 120
    },

    // ==================== 功与能 Work and Energy (6题) ====================
    {
      id: "phys_013",
      topic: "work_energy",
      question: "Una forza di 20 N viene applicata orizzontalmente per spostare un corpo di 5 m lungo una superficie orizzontale. Quale è il lavoro compiuto dalla forza?",
      options: ["100 J", "4 J", "25 J", "15 J", "0 J"],
      correct: 0,
      explanation: "功的公式 W = F·s·cosθ，力与位移同方向时 θ = 0°，cos0° = 1，因此 W = 20 × 5 = 100 J。功是标量，单位为焦耳(J)，1 J = 1 N·m。力垂直于位移时不做功。",
      keywords: ["lavoro", "forza", "spostamento"],
      suggestedTime: 90
    },
    {
      id: "phys_014",
      topic: "work_energy",
      question: "Un corpo di massa 2 kg si muove a 10 m/s. Quale è la sua energia cinetica?",
      options: ["100 J", "20 J", "50 J", "200 J", "5 J"],
      correct: 0,
      explanation: "动能公式 E_k = ½mv² = ½ × 2 × 10² = ½ × 2 × 100 = 100 J。动能与速度的平方成正比，速度加倍则动能变为四倍。动能是标量，只与速度大小有关。",
      keywords: ["energia cinetica", "massa", "velocità"],
      suggestedTime: 90
    },
    {
      id: "phys_015",
      topic: "work_energy",
      question: "Un corpo di massa 3 kg si trova a un'altezza di 5 m dal suolo. Quale è la sua energia potenziale gravitazionale? (g = 10 m/s²)",
      options: ["150 J", "15 J", "50 J", "300 J", "1.5 J"],
      correct: 0,
      explanation: "重力势能公式 E_p = mgh = 3 × 10 × 5 = 150 J。重力势能是相对的，通常以地面为零势能参考面。势能为标量，与物体所在高度和质量成正比。",
      keywords: ["energia potenziale", "altezza", "gravità"],
      suggestedTime: 90
    },
    {
      id: "phys_016",
      topic: "work_energy",
      question: "Un motore compie un lavoro di 3000 J in 10 secondi. Quale è la potenza sviluppata?",
      options: ["300 W", "30000 W", "3000 W", "30 W", "3010 W"],
      correct: 0,
      explanation: "功率公式 P = W/t = 3000/10 = 300 W。功率表示做功的快慢，单位为瓦特(W)，1 W = 1 J/s。功率越大，做功越快。",
      keywords: ["potenza", "lavoro", "tempo"],
      suggestedTime: 80
    },
    {
      id: "phys_017",
      topic: "work_energy",
      question: "Un corpo di massa 1 kg cade da un'altezza di 10 m partendo da fermo. Quale è la sua velocità appena prima di toccare il suolo? (g = 10 m/s², trascurando la resistenza dell'aria)",
      options: ["14.1 m/s", "10 m/s", "20 m/s", "7.1 m/s", "100 m/s"],
      correct: 0,
      explanation: "机械能守恒：初态只有势能 E_p = mgh，末态只有动能 E_k = ½mv²。mgh = ½mv²，v = √(2gh) = √(2×10×10) = √200 ≈ 14.1 m/s。在仅有重力做功时，机械能守恒。",
      keywords: ["conservazione energia meccanica", "caduta libera", "energia cinetica"],
      suggestedTime: 130
    },
    {
      id: "phys_018",
      topic: "work_energy",
      question: "Una forza netta compie un lavoro di 50 J su un corpo di massa 2 kg inizialmente fermo. Quale è la velocità finale del corpo?",
      options: ["7.1 m/s", "5 m/s", "25 m/s", "10 m/s", "2.5 m/s"],
      correct: 0,
      explanation: "动能定理：合外力做的功等于物体动能的变化量。W = ΔE_k = ½mv² - 0，50 = ½ × 2 × v²，v² = 50，v = √50 ≈ 7.1 m/s。动能定理适用于变力和恒力。",
      keywords: ["teorema dell'energia cinetica", "lavoro", "forza netta"],
      suggestedTime: 120
    },

    // ==================== 热力学 Thermodynamics (6题) ====================
    {
      id: "phys_019",
      topic: "thermodynamics",
      question: "Quanto calore è necessario per riscaldare 2 kg di acqua da 20°C a 30°C? (calore specifico dell'acqua = 4186 J/(kg·°C))",
      options: ["83720 J", "41860 J", "8372 J", "418600 J", "837200 J"],
      correct: 0,
      explanation: "热量公式 Q = mcΔT = 2 × 4186 × (30 - 20) = 2 × 4186 × 10 = 83720 J。其中 m 为质量，c 为比热容，ΔT 为温度变化。水的比热容较大（4186 J/(kg·°C)），因此需要较多热量才能升温。",
      keywords: ["calore specifico", "trasmissione del calore", "temperatura"],
      suggestedTime: 110
    },
    {
      id: "phys_020",
      topic: "thermodynamics",
      question: "Un gas ideale occupa un volume di 2 L a 300 K e 1 atm. Se la temperatura viene raddoppiata a volume costante, quale sarà la nuova pressione?",
      options: ["2 atm", "1 atm", "0.5 atm", "4 atm", "3 atm"],
      correct: 0,
      explanation: "等容过程遵循查理定律：P/T = 常数。P₁/T₁ = P₂/T₂，即 1/300 = P₂/600，解得 P₂ = 2 atm。温度加倍，在体积不变时压强也加倍。理想气体状态方程 PV = nRT。",
      keywords: ["gas ideale", "legge di Charles", "pressione", "temperatura"],
      suggestedTime: 120
    },
    {
      id: "phys_021",
      topic: "thermodynamics",
      question: "A un gas vengono forniti 500 J di calore e il gas compie un lavoro di 200 J. Quale è la variazione di energia interna?",
      options: ["300 J", "700 J", "200 J", "500 J", "-300 J"],
      correct: 0,
      explanation: "热力学第一定律 ΔU = Q - W = 500 - 200 = 300 J。系统吸收的热量 Q 用于增加内能 ΔU 和对外做功 W。ΔU 为正表示内能增加，温度升高；ΔU 为负表示内能减少。",
      keywords: ["primo principio della termodinamica", "energia interna", "calore", "lavoro"],
      suggestedTime: 120
    },
    {
      id: "phys_022",
      topic: "thermodynamics",
      question: "Quale delle seguenti affermazioni esprime il secondo principio della termodinamica?",
      options: [
        "Il calore fluisce spontaneamente dal corpo più caldo al corpo più freddo",
        "L'energia non può essere creata né distrutta",
        "Il rendimento di una macchina termica è sempre del 100%",
        "Il calore fluisce spontaneamente dal corpo più freddo al corpo più caldo",
        "L'entropia di un sistema isolato diminuisce"
      ],
      correct: 0,
      explanation: "热力学第二定律的克劳修斯表述：热量不可能自发地从低温物体传到高温物体。热量总是自发地从高温流向低温。选项B是热力学第一定律（能量守恒）。第二定律还指出孤立系统的熵（无序度）不会减少。",
      keywords: ["secondo principio della termodinamica", "entropia", "flusso di calore"],
      suggestedTime: 130
    },
    {
      id: "phys_023",
      topic: "thermodynamics",
      question: "Una sbarra di ferro di 1 m si riscalda di 50°C. Se il coefficiente di dilatazione lineare del ferro è 1.2×10⁻⁵ /°C, di quanto si allunga la sbarra?",
      options: ["0.6 mm", "6 mm", "0.06 mm", "60 mm", "0.6 m"],
      correct: 0,
      explanation: "线膨胀公式 ΔL = α·L·ΔT = 1.2×10⁻⁵ × 1 × 50 = 6×10⁻⁴ m = 0.6 mm。固体受热膨胀时，伸长量与原长 L 和温度变化 ΔT 成正比，α 为线膨胀系数。不同材料的 α 值不同。",
      keywords: ["dilatazione termica", "coefficiente di dilatazione", "lunghezza"],
      suggestedTime: 120
    },
    {
      id: "phys_024",
      topic: "thermodynamics",
      question: "Quanto calore serve per fondere completamente 0.5 kg di ghiaccio a 0°C? (calore latente di fusione del ghiaccio = 334 kJ/kg)",
      options: ["167 kJ", "334 kJ", "668 kJ", "83.5 kJ", "1670 kJ"],
      correct: 0,
      explanation: "相变潜热公式 Q = mL = 0.5 × 334 = 167 kJ。冰在熔化过程中温度保持不变（0°C），吸收的热量全部用于破坏晶格结构、改变物态。相变过程中温度不变但需要吸收或放出潜热。",
      keywords: ["calore latente", "fusione", "cambiamento di stato"],
      suggestedTime: 120
    },

    // ==================== 电学 Electricity (6题) ====================
    {
      id: "phys_025",
      topic: "electricity",
      question: "Una differenza di potenziale di 12 V viene applicata a una resistenza di 4 Ω. Quale è la corrente che la attraversa?",
      options: ["3 A", "48 A", "0.33 A", "8 A", "16 A"],
      correct: 0,
      explanation: "欧姆定律 V = IR，因此 I = V/R = 12/4 = 3 A。电流方向规定为正电荷流动的方向，从高电势流向低电势。单位：电压 V（伏特），电流 A（安培），电阻 Ω（欧姆）。",
      keywords: ["legge di Ohm", "corrente", "resistenza", "tensione"],
      suggestedTime: 80
    },
    {
      id: "phys_026",
      topic: "electricity",
      question: "Tre resistenze di 2 Ω, 3 Ω e 5 Ω sono collegate in serie. Quale è la resistenza equivalente?",
      options: ["10 Ω", "1 Ω", "30 Ω", "5 Ω", "0.1 Ω"],
      correct: 0,
      explanation: "串联电路总电阻 R_eq = R₁ + R₂ + R₃ = 2 + 3 + 5 = 10 Ω。串联电路中各电阻通过相同电流，总电阻等于各电阻之和。串联后总电阻大于任何一个分电阻。",
      keywords: ["resistenza in serie", "resistenza equivalente", "circuiti elettrici"],
      suggestedTime: 90
    },
    {
      id: "phys_027",
      topic: "electricity",
      question: "Due resistenze di 6 Ω ciascuna sono collegate in parallelo. Quale è la resistenza equivalente?",
      options: ["3 Ω", "12 Ω", "6 Ω", "0.5 Ω", "36 Ω"],
      correct: 0,
      explanation: "并联电路公式 1/R_eq = 1/R₁ + 1/R₂ = 1/6 + 1/6 = 2/6 = 1/3，因此 R_eq = 3 Ω。两个相同电阻并联，总电阻为单个电阻的一半。并联后总电阻小于任何一个分电阻。",
      keywords: ["resistenza in parallelo", "resistenza equivalente", "circuiti elettrici"],
      suggestedTime: 100
    },
    {
      id: "phys_028",
      topic: "electricity",
      question: "Una lampada da 100 W funziona a 220 V. Quale è la corrente che la attraversa?",
      options: ["0.45 A", "2.2 A", "22 A", "22000 A", "100 A"],
      correct: 0,
      explanation: "电功率公式 P = VI，因此 I = P/V = 100/220 ≈ 0.45 A。电功率等于电压与电流的乘积，单位为瓦特(W)。也可用 P = I²R 或 P = V²/R 计算功率。",
      keywords: ["potenza elettrica", "tensione", "corrente"],
      suggestedTime: 100
    },
    {
      id: "phys_029",
      topic: "electricity",
      question: "Due cariche puntiformi di 2 μC e 3 μC si trovano a 0.1 m di distanza. Quale è la forza elettrostatica tra esse? (k = 9×10⁹ N·m²/C²)",
      options: ["5.4 N", "0.54 N", "54 N", "540 N", "5.4×10⁻⁶ N"],
      correct: 0,
      explanation: "库仑定律 F = k·q₁·q₂/r² = 9×10⁹ × 2×10⁻⁶ × 3×10⁻⁶ / 0.1² = 9×10⁹ × 6×10⁻¹² / 0.01 = 54×10⁻³ / 0.01 = 5.4 N。同号电荷相斥，异号电荷相吸。力沿两电荷连线方向。",
      keywords: ["legge di Coulomb", "forza elettrostatica", "carica elettrica"],
      suggestedTime: 140
    },
    {
      id: "phys_030",
      topic: "electricity",
      question: "Un filo conduttore ha resistività ρ = 1.7×10⁻⁸ Ω·m, lunghezza L = 10 m e sezione A = 2×10⁻⁶ m². Quale è la sua resistenza?",
      options: ["0.085 Ω", "0.85 Ω", "8.5 Ω", "0.0085 Ω", "85 Ω"],
      correct: 0,
      explanation: "电阻公式 R = ρL/A = 1.7×10⁻⁸ × 10 / (2×10⁻⁶) = 1.7×10⁻⁷ / 2×10⁻⁶ = 0.085 Ω。电阻与电阻率 ρ 和长度 L 成正比，与截面积 A 成反比。铜的电阻率很小，是优良的导体。",
      keywords: ["resistività", "resistenza", "conduttore"],
      suggestedTime: 130
    },

    // ==================== 波动与光学 Waves and Optics (6题) ====================
    {
      id: "phys_031",
      topic: "waves_optics",
      question: "Un'onda ha frequenza di 50 Hz e lunghezza d'onda di 4 m. Quale è la sua velocità di propagazione?",
      options: ["200 m/s", "12.5 m/s", "54 m/s", "800 m/s", "0.08 m/s"],
      correct: 0,
      explanation: "波速公式 v = fλ = 50 × 4 = 200 m/s。波速等于频率与波长的乘积。在均匀介质中，机械波的传播速度由介质性质决定，与频率和波长无关。",
      keywords: ["velocità dell'onda", "frequenza", "lunghezza d'onda"],
      suggestedTime: 90
    },
    {
      id: "phys_032",
      topic: "waves_optics",
      question: "Un raggio luminoso incide su uno specchio piano con angolo di incidenza di 30°. Quale è l'angolo di riflessione?",
      options: ["30°", "60°", "0°", "90°", "45°"],
      correct: 0,
      explanation: "反射定律：入射角等于反射角，且入射光线、反射光线和法线在同一平面内。入射角为 30°（相对法线测量），反射角也为 30°。注意角度是相对法线而非镜面测量的。",
      keywords: ["riflessione", "specchio piano", "angolo di incidenza"],
      suggestedTime: 80
    },
    {
      id: "phys_033",
      topic: "waves_optics",
      question: "Un raggio luminoso passa dall'aria (n=1) al vetro (n=1.5) con angolo di incidenza di 45°. Quale è l'angolo di rifrazione? (sin 45° ≈ 0.707)",
      options: ["28°", "45°", "60°", "90°", "15°"],
      correct: 0,
      explanation: "斯涅尔定律（折射定律）n₁sinθ₁ = n₂sinθ₂，1 × sin45° = 1.5 × sinθ₂，sinθ₂ = 0.707/1.5 ≈ 0.471，θ₂ ≈ 28°。光从光疏介质进入光密介质时，折射角小于入射角，光线向法线偏折。",
      keywords: ["rifrazione", "legge di Snell", "indice di rifrazione"],
      suggestedTime: 140
    },
    {
      id: "phys_034",
      topic: "waves_optics",
      question: "Una lente convergente ha distanza focale f = 10 cm. Un oggetto viene posto a 30 cm dalla lente. A quale distanza si forma l'immagine?",
      options: ["15 cm", "30 cm", "10 cm", "20 cm", "7.5 cm"],
      correct: 0,
      explanation: "透镜成像公式 1/f = 1/p + 1/q，1/10 = 1/30 + 1/q，1/q = 1/10 - 1/30 = 3/30 - 1/30 = 2/30 = 1/15，q = 15 cm。物距 p > 2f 时，成倒立缩小实像。放大率 M = q/p = 15/30 = 0.5。",
      keywords: ["lente convergente", "distanza focale", "immagine"],
      suggestedTime: 140
    },
    {
      id: "phys_035",
      topic: "waves_optics",
      question: "La velocità del suono nell'aria è 340 m/s. Se la frequenza di un suono è 170 Hz, quale è la sua lunghezza d'onda?",
      options: ["2 m", "0.5 m", "170 m", "57800 m", "340 m"],
      correct: 0,
      explanation: "波长公式 λ = v/f = 340/170 = 2 m。频率越高，波长越短；频率越低，波长越长。声波在空气中传播速度约 340 m/s（15°C时），温度升高声速增大。",
      keywords: ["onda sonora", "lunghezza d'onda", "frequenza"],
      suggestedTime: 90
    },
    {
      id: "phys_036",
      topic: "waves_optics",
      question: "Due onde coerenti di pari ampiezza interferiscono costruttivamente. Quale è l'ampiezza dell'onda risultante se ciascuna ha ampiezza A?",
      options: ["2A", "A", "0", "A/2", "4A"],
      correct: 0,
      explanation: "相长干涉：当两列相干波同相位叠加时，合振幅为各分振幅之和。A_合 = A + A = 2A。此时波程差为零或波长的整数倍。相消干涉时合振幅为零（反相位叠加），波程差为半波长的奇数倍。",
      keywords: ["interferenza", "onde coerenti", "ampiezza"],
      suggestedTime: 110
    },

    // ==================== 补充题目 ====================
    {
      id: "phys_037",
      topic: "kinematics",
      question: "Un'auto percorre i primi 60 km a 30 km/h e i successivi 60 km a 60 km/h. Quale è la velocità media totale?",
      options: ["40 km/h", "45 km/h", "50 km/h", "30 km/h", "60 km/h"],
      correct: 0,
      explanation: "平均速度 = 总路程 / 总时间。t₁ = 60/30 = 2 h，t₂ = 60/60 = 1 h。v_avg = (60+60)/(2+1) = 120/3 = 40 km/h。平均速度不是速度的算术平均（否则得 45 km/h），而是总路程除以总时间。",
      keywords: ["velocità media", "moto rettilineo", "tempo totale"],
      suggestedTime: 130
    },
    {
      id: "phys_038",
      topic: "dynamics",
      question: "Un corpo scivola lungo un piano inclinato liscio (senza attrito) di 30°. Quale è l'accelerazione del corpo? (g = 10 m/s²)",
      options: ["5 m/s²", "10 m/s²", "8.66 m/s²", "2.5 m/s²", "0 m/s²"],
      correct: 0,
      explanation: "光滑斜面上（无摩擦），沿斜面方向合力 = mg·sinθ，因此 a = g·sinθ = 10 × sin30° = 10 × 0.5 = 5 m/s²。无摩擦时，加速度只由重力沿斜面方向的分量决定。cos30° ≈ 0.866 是法向分量。",
      keywords: ["piano inclinato", "accelerazione", "componente della forza"],
      suggestedTime: 130
    },
    // ============================================================
    // 新增题目 - 2024年8月24日
    // ============================================================
    {
      id: "phys_039",
      topic: "work_energy",
      question: "Un oggetto di massa 2 kg viene sollevato verticalmente di 5 m con velocità costante. Qual è il lavoro compiuto dalla forza peso? (g = 10 m/s²)",
      options: ["-100 J", "100 J", "0 J", "50 J", "-50 J"],
      correct: 0,
      explanation: "重力做功 W = -mgh = -2 × 10 × 5 = -100 J。负号表示重力做负功（物体被向上举起，重力向下）。匀速运动时，外力与重力大小相等，方向相反。",
      keywords: ["lavoro", "forza peso", "energia potenziale"],
      suggestedTime: 90
    },
    {
      id: "phys_040",
      topic: "electricity",
      question: "Due resistenze R1 = 10 Ω e R2 = 20 Ω sono collegate in serie. Qual è la resistenza equivalente?",
      options: ["30 Ω", "6.67 Ω", "15 Ω", "10 Ω", "20 Ω"],
      correct: 0,
      explanation: "串联电路等效电阻 R_eq = R1 + R2 = 10 + 20 = 30 Ω。并联时才是 R_eq = (R1×R2)/(R1+R2)。",
      keywords: ["resistenza", "circuito serie", "collegamento"],
      suggestedTime: 60
    },
    {
      id: "phys_041",
      topic: "thermodynamics",
      question: "Un gas perfetto subisce una trasformazione isobara (a pressione costante) passando da volume 2 L a 4 L. Se la pressione iniziale è 1 atm, qual è il lavoro compiuto?",
      options: ["2 L·atm", "1 L·atm", "4 L·atm", "0.5 L·atm", "8 L·atm"],
      correct: 0,
      explanation: "等压过程做功公式 W = P·ΔV。ΔV = 4 - 2 = 2 L。W = 1 atm × 2 L = 2 L·atm。1 L·atm ≈ 101 J。",
      keywords: ["trasformazione isobara", "lavoro", "pressione"],
      suggestedTime: 100
    },
    {
      id: "phys_042",
      topic: "waves_optics",
      question: "Un'onda luminosa con frequenza 5×10¹⁴ Hz si propaga nel vuoto. Qual è la sua lunghezza d'onda? (c = 3×10⁸ m/s)",
      options: ["6×10⁻⁷ m", "6×10⁻⁶ m", "6×10⁻⁸ m", "1.67×10⁻⁷ m", "1.5×10²² m"],
      correct: 0,
      explanation: "波长 λ = c/f = (3×10⁸) / (5×10¹⁴) = 6×10⁻⁷ m = 600 nm。这是可见光谱中红光到橙光的波长范围。",
      keywords: ["onda elettromagnetica", "frequenza", "lunghezza d'onda"],
      suggestedTime: 120
    },
    {
      id: "phys_043",
      topic: "dynamics",
      question: "Un corpo di massa 3 kg accelera da 4 m/s a 10 m/s in 2 secondi. Qual è la forza risultante sul corpo?",
      options: ["9 N", "3 N", "6 N", "18 N", "21 N"],
      correct: 0,
      explanation: "加速度 a = (v_f - v_i)/t = (10-4)/2 = 3 m/s²。F = ma = 3 × 3 = 9 N。第二定律 F = ma。",
      keywords: ["seconda legge di Newton", "accelerazione", "forza"],
      suggestedTime: 90
    },
    {
      id: "phys_044",
      topic: "kinematics",
      question: "Un corpo si muove con velocità iniziale 20 m/s e decelerazione costante di 4 m/s². Dopo quanto tempo si ferma?",
      options: ["5 s", "4 s", "6 s", "3 s", "2.5 s"],
      correct: 0,
      explanation: "由 v = v₀ + at，0 = 20 + (-4)t，t = 20/4 = 5 s。匀减速运动停止时间公式 t = v₀/a。",
      keywords: ["decelerazione", "moto uniformemente decelerato", "tempo"],
      suggestedTime: 80
    },
    {
      id: "phys_045",
      topic: "electricity",
      question: "Un resistore da 100 Ω è attraversato da una corrente di 0.2 A. Qual è la potenza dissipata?",
      options: ["4 W", "20 W", "0.4 W", "2 W", "0.04 W"],
      correct: 0,
      explanation: "功率公式 P = I²R = (0.2)² × 100 = 0.04 × 100 = 4 W。也可使用 P = VI = I²R 或 P = V²/R。",
      keywords: ["potenza", "legge di Ohm", "resistenza"],
      suggestedTime: 80
    },
    {
      id: "phys_046",
      topic: "work_energy",
      question: "Un proiettile di massa 0.01 kg viene sparato con velocità 500 m/s. Qual è la sua energia cinetica?",
      options: ["1250 J", "2500 J", "5 J", "125 J", "250 J"],
      correct: 0,
      explanation: "动能公式 E_k = ½mv² = ½ × 0.01 × 500² = 0.005 × 250000 = 1250 J。",
      keywords: ["energia cinetica", "velocità", "massa"],
      suggestedTime: 90
    },
    {
      id: "phys_047",
      topic: "thermodynamics",
      question: "Un gas perfetto raddoppia il suo volume in una trasformazione isoterma (a temperatura costante). Se la pressione iniziale è P, qual è la pressione finale?",
      options: ["P/2", "2P", "P", "4P", "P/4"],
      correct: 0,
      explanation: "等温过程 PV = 常数，P₁V₁ = P₂V₂。V₂ = 2V₁，所以 P₂ = P₁V₁/V₂ = P × V₁/(2V₁) = P/2。",
      keywords: ["legge di Boyle", "trasformazione isoterma", "pressione"],
      suggestedTime: 90
    },
    {
      id: "phys_048",
      topic: "waves_optics",
      question: "Un raggio luminoso passa dall'aria all'acqua con angolo di incidenza 45°. L'indice di rifrazione dell'acqua è 1.33. Qual è l'angolo di rifrazione? (senθ = 0.707)",
      options: ["约32°", "约45°", "约58°", "约22°", "约38°"],
      correct: 0,
      explanation: "斯涅尔定律：n₁sinθ₁ = n₂sinθ₂。1 × sin45° = 1.33 × sinθ₂，sinθ₂ = 0.707/1.33 ≈ 0.53，θ₂ ≈ 32°。",
      keywords: ["rifrazione", "legge di Snell", "indice di rifrazione"],
      suggestedTime: 120
    },
    // ====== 新增：TOLC-I 物理题目 (来源：CISIA 样题) ======
    {
      id: "phys_049",
      topic: "mechanics",
      question: "Un corpo di massa m = 2 kg si muove con velocità costante v = 5 m/s. Qual è la sua energia cinetica?",
      options: ["10 J", "25 J", "50 J", "5 J", "2.5 J"],
      correct: 1,
      explanation: "动能公式：E_k = 1/2 mv² = 1/2 × 2 × 5² = 1 × 25 = 25 J。",
      keywords: ["energia cinetica", "massa", "velocità"],
      suggestedTime: 60
    },
    {
      id: "phys_050",
      topic: "mechanics",
      question: "Un oggetto cade da un'altezza di 20 m. Trascurando l'attrito, con quale velocità tocca il terra? (g = 10 m/s²)",
      options: ["10 m/s", "20 m/s", "15 m/s", "25 m/s", "5 m/s"],
      correct: 1,
      explanation: "使用能量守恒：mgh = 1/2 mv²，v = √(2gh) = √(2×10×20) = √400 = 20 m/s。",
      keywords: ["caduta libera", "energia potenziale", "velocità"],
      suggestedTime: 90
    },
    {
      id: "phys_051",
      topic: "thermodynamics",
      question: "Un gas perfetto subisce una trasformazione isobara alla pressione di 2 atm. Il volume passa da 3 L a 5 L. Quanto lavoro compie il gas? (1 atm·L = 101.3 J)",
      options: ["202.6 J", "405.2 J", "101.3 J", "303.9 J", "506.5 J"],
      correct: 1,
      explanation: "等压过程做功：W = PΔV = 2 atm × (5-3)L = 2 × 2 = 4 atm·L = 4 × 101.3 = 405.2 J。",
      keywords: ["lavoro", "trasformazione isobara", "pressione"],
      suggestedTime: 90
    },
    {
      id: "phys_052",
      topic: "electromagnetism",
      question: "Due cariche q₁ = +2 μC e q₂ = +3 μC sono separate da una distanza di 0.3 m. Qual è la forza elettrostatica tra di esse? (k = 9×10⁹ N·m²/C²)",
      options: ["0.6 N", "0.06 N", "6 N", "60 N", "6×10⁻⁵ N"],
      correct: 0,
      explanation: "库仑定律：F = k|q₁q₂|/r² = 9×10⁹ × (2×10⁻⁶ × 3×10⁻⁶) / 0.3² = 9×10⁹ × 6×10⁻¹² / 0.09 = 54×10⁻³ / 0.09 = 0.6 N。",
      keywords: ["forza elettrostatica", "legge di Coulomb", "carica"],
      suggestedTime: 120
    },
    {
      id: "phys_053",
      topic: "waves_optics",
      question: "Un'onda ha frequenza 500 Hz e lunghezza d'onda 0.6 m. Qual è la sua velocità?",
      options: ["300 m/s", "833 m/s", "30 m/s", "500 m/s", "600 m/s"],
      correct: 0,
      explanation: "波速公式：v = fλ = 500 × 0.6 = 300 m/s。",
      keywords: ["onda", "frequenza", "lunghezza d'onda", "velocità"],
      suggestedTime: 60
    },
    // ============================================================
    // 新增题目 - 来自网络资源
    // ============================================================
    {
      id: "phys_054",
      topic: "kinematics",
      question: "Un'auto accelera da 20 m/s a 40 m/s in 10 s. Qual è l'accelerazione?",
      options: ["2 m/s²", "4 m/s²", "20 m/s²", "10 m/s²", "0.5 m/s²"],
      correct: 0,
      explanation: "加速度公式：a = (v_f - v_i)/t = (40-20)/10 = 2 m/s²。",
      keywords: ["accelerazione", "moto uniformemente accelerato"],
      suggestedTime: 60
    },
    {
      id: "phys_055",
      topic: "work_energy",
      question: "Un corpo di massa 5 kg si muove a 10 m/s. Qual è la sua energia cinetica?",
      options: ["50 J", "100 J", "250 J", "500 J", "25 J"],
      correct: 2,
      explanation: "动能公式：E_k = ½mv² = ½ × 5 × 10² = 0.5 × 5 × 100 = 250 J。",
      keywords: ["energia cinetica", "massa", "velocità"],
      suggestedTime: 60
    },
    {
      id: "phys_056",
      topic: "thermodynamics",
      question: "Un gas perfetto subisce una trasformazione isobara a pressione costante di 2 atm. Il volume passa da 3 L a 6 L. Qual è il lavoro compiuto dal gas? (1 atm = 101325 Pa)",
      options: ["606 kJ", "6.06 kJ", "60.6 kJ", "606 J", "0.606 kJ"],
      correct: 1,
      explanation: "等压做功：W = PΔV。P = 2 atm = 202650 Pa，ΔV = 3 L = 0.003 m³。W = 202650 × 0.003 = 607.95 J ≈ 6.06 kJ。",
      keywords: ["lavoro", "trasformazione isobara", "gas perfetto"],
      suggestedTime: 120
    },
    {
      id: "phys_057",
      topic: "electricity",
      question: "Un resistore da 100 Ω è attraversato da una corrente di 0.5 A. Qual è la potenza dissipata?",
      options: ["25 W", "50 W", "100 W", "200 W", "12.5 W"],
      correct: 0,
      explanation: "功率公式：P = I²R = 0.5² × 100 = 0.25 × 100 = 25 W。也可使用 P = IV = I²R。",
      keywords: ["resistenza", "corrente", "potenza", "legge di Ohm"],
      suggestedTime: 60
    },
    {
      id: "phys_058",
      topic: "dynamics",
      question: "Un corpo di 10 kg è sottoposto a una forza risultante di 30 N. Qual è la sua accelerazione?",
      options: ["3 m/s²", "0.3 m/s²", "30 m/s²", "300 m/s²", "10 m/s²"],
      correct: 0,
      explanation: "牛顿第二定律：F = ma，所以 a = F/m = 30/10 = 3 m/s²。",
      keywords: ["forza", "massa", "accelerazione", "seconda legge di Newton"],
      suggestedTime: 60
    },
    {
      id: "phys_059",
      topic: "waves_optics",
      question: "Un raggio luminoso passa dall'aria all'acqua con angolo di incidenza di 45°. Qual è l'angolo di rifrazione? (n_aria ≈ 1, n_acqua ≈ 1.33)",
      options: ["≈ 32°", "≈ 45°", "≈ 58°", "≈ 22°", "≈ 60°"],
      correct: 0,
      explanation: "斯涅尔定律：n₁ sinθ₁ = n₂ sinθ₂。1 × sin45° = 1.33 × sinθ₂，sinθ₂ = 0.707/1.33 ≈ 0.531，θ₂ ≈ 32°。",
      keywords: ["rifrazione", "legge di Snell", "indice di rifrazione"],
      suggestedTime: 90
    },
    {
      id: "phys_060",
      topic: "kinematics",
      question: "Un proiettile viene sparato verticalmente verso l'alto con velocità iniziale di 50 m/s. Qual è l'altezza massima raggiunta? (g = 10 m/s²)",
      options: ["125 m", "250 m", "50 m", "100 m", "200 m"],
      correct: 0,
      explanation: "最高点速度为0。使用 v² = v₀² - 2gh，0 = 50² - 2×10×h，h = 2500/20 = 125 m。",
      keywords: ["moto uniformemente decelerato", "altezza massima", "gravità"],
      suggestedTime: 90
    },
    // ========== 新增题目 (2026-09-15) ==========
    {
      id: "phys_061",
      topic: "work_energy",
      question: "Un oggetto di massa 2 kg viene sollevato da terra a un'altezza di 10 m con velocità costante. Qual è il lavoro compiuto dalla forza peso? (g = 10 m/s²)",
      options: ["-200 J", "200 J", "0 J", "20 J", "-20 J"],
      correct: 0,
      explanation: "重力做负功，因为位移与重力方向相反。W = -mgh = -2 × 10 × 10 = -200 J。",
      keywords: ["lavoro", "forza peso", "energia potenziale"],
      suggestedTime: 90
    },
    {
      id: "phys_062",
      topic: "thermodynamics",
      question: "Un gas ideale subisce una trasformazione isobara alla pressione di 2 × 10⁵ Pa. Il volume passa da 1 m³ a 3 m³. Qual è il lavoro compiuto dal gas?",
      options: ["4 × 10⁵ J", "2 × 10⁵ J", "6 × 10⁵ J", "1 × 10⁵ J", "3 × 10⁵ J"],
      correct: 0,
      explanation: "等压过程做功公式：W = P × ΔV = 2 × 10⁵ × (3 - 1) = 2 × 10⁵ × 2 = 4 × 10⁵ J。",
      keywords: ["lavoro", "isobara", "trasformazione"],
      suggestedTime: 120
    },
    {
      id: "phys_063",
      topic: "electricity",
      question: "Due resistenze R₁ = 10 Ω e R₂ = 20 Ω sono collegate in serie. La resistenza equivalente è:",
      options: ["30 Ω", "6.67 Ω", "15 Ω", "10 Ω", "20 Ω"],
      correct: 0,
      explanation: "串联电路总电阻等于各电阻之和：R_eq = R₁ + R₂ = 10 + 20 = 30 Ω。",
      keywords: ["resistenza", "serie", "circuito"],
      suggestedTime: 60
    },
    {
      id: "phys_064",
      topic: "dynamics",
      question: "Un corpo di massa 5 kg è sottoposto a una forza di 20 N. Qual è la sua accelerazione?",
      options: ["4 m/s²", "0.25 m/s²", "25 m/s²", "100 m/s²", "10 m/s²"],
      correct: 0,
      explanation: "牛顿第二定律：F = ma，所以 a = F/m = 20/5 = 4 m/s²。",
      keywords: ["Newton", "accelerazione", "forza", "massa"],
      suggestedTime: 60
    },
    {
      id: "phys_065",
      topic: "waves_optics",
      question: "Un'onda ha frequenza 100 Hz e lunghezza d'onda 2 m. Qual è la sua velocità di propagazione?",
      options: ["200 m/s", "50 m/s", "100 m/s", "202 m/s", "98 m/s"],
      correct: 0,
      explanation: "波动速度公式：v = f × λ = 100 × 2 = 200 m/s。",
      keywords: ["onda", "frequenza", "lunghezza d'onda", "velocità"],
      suggestedTime: 60
    }
  ]
};
