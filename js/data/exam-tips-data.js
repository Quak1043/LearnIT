/* ============================================
 * 考试技巧与攻略数据
 * ============================================ */

window.ExamTipsData = {
  exams: [
    {
      id: "cils",
      name: "CILS",
      fullName: "Certificazione di Italiano come Lingua Straniera",
      description: "CILS（意大利语作为外语证书）由锡耶纳外国人大学（Università per Stranieri di Siena）颁发，是意大利官方认可的意大利语水平证书。证书终身有效，被意大利企业和教育机构广泛接受。",
      levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
      website: "https://cils.unistrasi.it",
      sections: [
        {
          name: "Ascolto",
          nameCn: "听力",
          duration: "20-30分钟（根据级别）",
          score: "20分",
          format: "听录音，选择正确答案",
          tips: [
            "提前阅读题目选项，预测听力内容",
            "注意听关键词和转折词（ma, però, quindi等）",
            "第一遍没听清不要慌，很多题目会播放两遍",
            "数字、时间、地点是常考细节",
            "遇到不会的题先跳过，最后有时间再猜"
          ],
          commonTraps: [
            "干扰项通常包含听力中出现的词汇，但意思不同",
            "注意\"non\"、\"mai\"、\"nessuno\"等否定词",
            "避免因为听到某个选项中的词就急于选择"
          ]
        },
        {
          name: "Comprensione della lettura",
          nameCn: "阅读理解",
          duration: "30-40分钟",
          score: "20分",
          format: "阅读文章，回答选择题或判断题",
          tips: [
            "先看题目再读文章，提高效率",
            "学会快速定位关键词",
            "注意文章的主旨大意题，通常在首尾段",
            "推理题要基于原文信息，不可主观臆断",
            "注意同义替换，答案往往用不同词汇表达"
          ],
          commonTraps: [
            "绝对化词汇（sempre, mai, tutti, nessuno）通常是错误选项",
            "偷换概念：选项部分正确但不完全符合原文",
            "过度推理：基于常识推断而非原文信息"
          ]
        },
        {
          name: "Analisi delle strutture di comunicazione",
          nameCn: "语法结构",
          duration: "20-30分钟",
          score: "20分",
          format: "完形填空或选择题",
          tips: [
            "B2级别重点：虚拟式、条件句、关系代词、直陈式与虚拟式的区别",
            "注意介词搭配，特别是动词+介词的固定搭配",
            "时态一致：主句和从句的时态要匹配",
            "先行词与关系代词的搭配",
            "积累常见的固定表达和句型"
          ],
          commonTraps: [
            "虚拟式和直陈式的混淆是常见陷阱",
            "条件句中容易忘记使用虚拟式",
            "容易被单词表面意思误导，要分析句子结构"
          ]
        },
        {
          name: "Produzione scritta",
          nameCn: "写作",
          duration: "30-45分钟",
          score: "20分",
          format: "根据要求写邮件、短信或短文（80-150词）",
          tips: [
            "看清题目要求：正式/非正式？手写/打字？",
            "文章结构要清晰：引言-正文-结论",
            "使用恰当的连接词（inoltre, quindi, però等）",
            "检查拼写和语法错误",
            "字数要符合要求，不要太少或太多"
          ],
          commonTraps: [
            "跑题：没仔细阅读题目要求",
            "字数不足或超过限制",
            "格式错误：忘记写日期、签名等"
          ],
          scoringCriteria: {
            "18-20分": "内容完整，语法正确，词汇丰富，结构清晰",
            "15-17分": "内容较完整，有一些语法错误但不影响理解",
            "12-14分": "基本完成题目要求，但有较多错误",
            "9-11分": "内容不完整，错误较多",
            "6-8分": "仅能表达少量信息"
          }
        },
        {
          name: "Produzione orale",
          nameCn: "口语",
          duration: "10-15分钟",
          score: "20分",
          format: "与考官进行情景对话或独白",
          tips: [
            "提前准备常见话题：家庭、工作、旅行、爱好等",
            "回答要具体，举例说明观点",
            "使用恰当的礼貌表达",
            "不会说的词可以换一种方式表达",
            "保持自信，即使有错误也要继续"
          ],
          commonTraps: [
            "过度紧张导致说不出话",
            "只回答是/否，没有展开",
            "使用过于简单的句子"
          ]
        }
      ],
      strategies: [
        "提前3-6个月开始系统备考",
        "每天保证至少1小时学习意大利语",
        "多做真题，熟悉考试节奏",
        "薄弱环节重点突破",
        "考试前一周做完整模拟，熟悉时间分配"
      ],
      commonTraps: [
        "只背单词不练口语写作",
        "忽视听力训练",
        "不熟悉考试格式",
        "时间分配不合理"
      ]
    },
    {
      id: "celi",
      name: "CELI",
      fullName: "Certificato di Conoscenza della Lingua Italiana",
      description: "CELI（意大利语能力证书）由佩鲁贾外国人大学（Università per Stranieri di Perugia）颁发。该考试注重语言的实际运用能力，被意大利企业和使领馆广泛认可。",
      levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
      website: "https://celi.unistrasi.it",
      sections: [
        {
          name: "Ascolto",
          nameCn: "听力",
          duration: "约25分钟",
          score: "占总成绩25%",
          format: "听对话或独白，选择正确答案",
          tips: [
            "CELS考试听力只播放一遍，要高度集中",
            "提前预读题目，了解听力的重点",
            "注意说话者的态度和意图",
            "数字和细节要及时记录"
          ],
          commonTraps: [
            "因为只播放一遍，心理紧张影响理解",
            "被长篇听力内容吓到，要学会抓重点"
          ]
        },
        {
          name: "Lettura",
          nameCn: "阅读",
          duration: "约35分钟",
          score: "占总成绩25%",
          format: "阅读2-3篇文章，回答相关问题",
          tips: [
            "文章难度较高，要提高阅读速度",
            "注意文章中的隐含意思",
            "词汇量要求较高，平时要多积累",
            "学会猜测生词含义"
          ],
          commonTraps: [
            "文章生词多导致慌乱",
            "选择时过度分析"
          ]
        },
        {
          name: "Grammatica e lessico",
          nameCn: "语法与词汇",
          duration: "约30分钟",
          score: "占总成绩25%",
          format: "选择填空",
          tips: [
            "重点考察动词时态和虚拟式",
            "介词搭配是必考内容",
            "词汇辨析要区分细微差别",
            "注意固定短语和表达"
          ],
          commonTraps: [
            "相似词汇的混淆",
            "时态选择错误"
          ]
        },
        {
          name: "Scrittura",
          nameCn: "写作",
          duration: "约40分钟",
          score: "占总成绩25%",
          format: "写一篇短文或信件（100-180词）",
          tips: [
            "CELI写作更注重语言准确性",
            "避免复杂句型错误",
            "检查动词变位和名词配合",
            "保持卷面整洁"
          ],
          commonTraps: [
            "追求复杂句型导致错误",
            "字数不足"
          ]
        }
      ],
      strategies: [
        "CELI更注重语言准确性，写作要稳扎稳打",
        "语法基础要扎实",
        "提高阅读速度以应对较长文章",
        "考前多做模拟题，熟悉题型"
      ],
      commonTraps: [
        "忽视语法准确性",
        "阅读速度不够"
      ]
    },
    {
      id: "plida",
      name: "PLIDA",
      fullName: "Progetto Lingua Italiana Dante Alighieri",
      description: "PLIDA（但丁意大利语语言项目）由但丁协会（Società Dante Alighieri）颁发，在全球80多个国家设有考点。证书被意大利企业、教育机构和移民局认可。",
      levels: ["A1", "A2", "B1", "B2", "C1", "C2"],
      website: "https://plida.it",
      sections: [
        {
          name: "Ascolto",
          nameCn: "听力",
          duration: "约25分钟",
          score: "25分",
          format: "听录音，选出正确选项或判断正误",
          tips: [
            "PLIDA听力材料话题广泛",
            "提前熟悉各种场景词汇",
            "学会抓取关键信息",
            "注意说话者的言外之意"
          ],
          commonTraps: [
            "信息匹配题中的细节混淆"
          ]
        },
        {
          name: "Lettura e comprensione",
          nameCn: "阅读理解",
          duration: "约35分钟",
          score: "25分",
          format: "阅读理解，选择正确答案",
          tips: [
            "阅读材料通常有文化或社会主题",
            "理解文章的主旨和作者态度",
            "注意推断题的答题技巧"
          ],
          commonTraps: [
            "主旨题选择细节项",
            "推断题过度推断"
          ]
        },
        {
          name: "Strutture linguistiche",
          nameCn: "语言结构",
          duration: "约25分钟",
          score: "25分",
          format: "语法和词汇选择填空",
          tips: [
            "词汇题比例较高",
            "注意动词搭配和介词",
            "积累固定表达"
          ],
          commonTraps: [
            "相似词形或词义混淆"
          ]
        },
        {
          name: "Produzione scritta",
          nameCn: "写作",
          duration: "约40分钟",
          score: "25分",
          format: "写一封正式/非正式信件或短文",
          tips: [
            "PLIDA对字数要求严格",
            "注意不同类型信件的格式",
            "内容要完整覆盖题目要求"
          ],
          commonTraps: [
            "字数不足或超出",
            "格式错误"
          ]
        }
      ],
      strategies: [
        "PLIDA在全球考点多，选择便利",
        "写作要严格控制字数",
        "词汇积累很重要",
        "了解但丁协会的评分标准"
      ],
      commonTraps: [
        "字数控制不当",
        "不熟悉不同信件格式"
      ]
    }
  ],
  generalTips: {
    beforeExam: [
      "提前一周调整作息，保证充足睡眠",
      "提前熟悉考场位置和交通路线",
      "准备好证件（护照/身份证）和准考证",
      "考试当天提前到达，保持平静心态",
      "可以带一瓶水和巧克力补充能量"
    ],
    duringExam: [
      "先浏览整体试卷，合理分配时间",
      "遇到难题先跳过，保证会做的题不丢分",
      "作文先列提纲，再展开写作",
      "听力开始前快速浏览选项",
      "注意卷面整洁，书写清晰"
    ],
    afterExam: [
      "不要急于对答案，影响心情",
      "适当放松，犒劳自己",
      "如果没通过，分析原因，制定新的学习计划",
      "成绩通常需要1-2个月出"
    ]
  }
};

window.ExamTipsData = window.ExamTipsData || {};
