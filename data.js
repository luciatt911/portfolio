const portfolioData = {
  profile: {
    name: "童荟颖 Lucia",
    role: "Copywriter / Creative",
    summary:
      "5年 content marketing、social content 与 campaign execution 经验，服务消费品、生活方式及品牌传播项目。",
    bio:
      "擅长将用户洞察转化为 campaign idea、social storytelling 与平台适配内容，并协同客户、创意、设计及制作团队推进落地。熟悉中国社媒内容语境，具备中英文沟通能力；能结合反馈与内容表现持续优化方向，AI tools 作为提效辅助。",
    meta: ["经验：5年", "语言：中 / 英", "方向：Content Marketing / Campaign / Social"],
    education: [
      {
        school: "中国农业大学",
        degree: "传播学学士",
        period: "2014.9 - 2019.6"
      },
      {
        school: "University of Westminster",
        degree: "媒体管理硕士",
        period: "2019.9 - 2020.11"
      }
    ],
    experience: [
      {
        company: "电通中国",
        role: "Copy Director",
        period: "2025.5 - 2025.12",
        details: "服务德克士、优衣库，负责新品 Campaign 创意策划与内容执行。"
      },
      {
        company: "上海栗壳广告有限公司",
        role: "Senior Copywriter",
        period: "2023.8 - 2024.11",
        details: "服务 IKEA、巴黎欧莱雅，负责 Campaign 创意、社媒内容 planning 与执行。"
      },
      {
        company: "上海艾硕广告有限公司",
        role: "Copywriter",
        period: "2022.9 - 2023.8",
        details: "负责客户平台内容创意与产出，参与 Campaign 前期创意构思、阐述及执行。"
      },
      {
        company: "上海潮昇餐饮管理有限公司",
        role: "市场部文案",
        period: "2021.4 - 2022.2",
        details: "全程参与 SPINN Bistro & Club 品牌策划，独立负责 social 平台文案与运营。"
      }
    ]
  },
  categories: [
    { id: "campaign", label: "Campaign" },
    { id: "video", label: "Video" },
    { id: "retainer", label: "Retainer" },
    { id: "other", label: "Other" }
  ],
  featuredProjectIds: [
    "dicos-pineapple",
    "dicos-durian",
    "ikea-good-life",
    "ikea-xhs"
  ],
  projects: [
    {
      id: "dicos-pineapple",
      category: "campaign",
      brand: "德克士",
      title: "火山菠萝堡 Campaign",
      headline: "#火山菠萝堡爆爆爆好吃",
      copy: [
        "爆大鸡排，铁板先煎",
        "爆汁菠萝，清爽酸甜",
        "爆香面包，松软升级",
        "火山菠萝堡，三重爆击，一口引爆味蕾！"
      ],
      notes: [
        "将产品RTB转化为易于理解的SLOGAN",
        "提供TVC idea，承担脚本撰写",
        "完成CAMPAIGN文案执行"
      ],
      assets: ["./assets/ppt-media/image36.png", "./assets/ppt-media/image37.png"]
    },
    {
      id: "uniqlo-changsha",
      category: "campaign",
      brand: "优衣库",
      title: "长沙城市旗舰店开业",
      headline: "#长沙「蛮」有趣",
      copy: [
        "在优衣库LifeWear哲学中",
        "服饰超越衣着，更是生活智慧的表达",
        "通过文化共创，优衣库以服适之力",
        "和长沙人一起",
        "共创本地美好生活"
      ],
      notes: ["参与Big Idea和Social Video创意发想", "产出符合主题的Campaign Activation"],
      assets: ["./assets/ppt-media/image7.png", "./assets/ppt-media/image9.png", "./assets/ppt-media/image10.png"]
    },
    {
      id: "dicos-durian",
      category: "campaign",
      brand: "德克士",
      title: "榴莲双响炮 Campaign",
      headline: "#榴莲双响炮 香到藏不住",
      copy: [
        "不是所有的香，都能让人回头张望",
        "不是所有的堡，都能让人藏不住渴望",
        "浓郁到藏不住的，是双倍榴莲的暴击"
      ],
      notes: [
        "根据用户INSIGHT撰写产品 SLOGAN",
        "提供TVC idea，承担脚本撰写",
        "完成CAMPAIGN文案执行"
      ],
      assets: ["./assets/ppt-media/image11.png", "./assets/ppt-media/image12.png", "./assets/ppt-media/image13.png"]
    },
    {
      id: "ikea-good-life",
      category: "campaign",
      brand: "IKEA",
      title: "FY24 Social Campaign",
      headline: "#我超会过日子",
      copy: [
        "我从不吝啬对生活的美好追求",
        "但我总会悉心计算达到美好生活的路径",
        "这样的我",
        "值得夸自己一句"
      ],
      notes: ["参与核心创意撰写", "提供创意呈现形式", "完成CAMPAIGN执行"],
      assets: ["./assets/ppt-media/image14.jpeg", "./assets/ppt-media/image16.png", "./assets/ppt-media/image17.png", "./assets/ppt-media/image18.png"]
    },
    {
      id: "ikea-goodnight",
      category: "campaign",
      brand: "IKEA",
      title: "FY25 Kickoff Social Campaign",
      headline: "#醒醒该睡个好觉了",
      copy: [
        "我们的一生有超过三分之一的时间在睡觉",
        "床是梦开始的地方",
        "也是每天生活的起点",
        "我们用一场隆重的派对",
        "告诉更多的人"
      ],
      notes: ["根据客户给到的CORE IDEA", "提供线下商场活动，SOCIAL VIDEO", "等创意表现形式"],
      assets: ["./assets/ppt-media/image19.jpeg", "./assets/ppt-media/image20.png", "./assets/ppt-media/image21.png"]
    },
    {
      id: "ikea-summer",
      category: "campaign",
      brand: "IKEA",
      title: "FY25 Lunch1 Social Campaign",
      headline: "#夏日躺平计划",
      copy: ["火热的天气从未远离", "火热的生活正在继续", "至少在这一刻，让我们躲进梦里", "开始"],
      notes: ["独立完成方案撰写", "包括核心创意产出以及创意呈现形式"],
      assets: ["./assets/ppt-media/image22.png", "./assets/ppt-media/image23.png", "./assets/ppt-media/image24.png", "./assets/ppt-media/image25.png"]
    },
    {
      id: "loreal-worth-it",
      category: "campaign",
      brand: "L'Oréal Paris",
      title: "Worth It Campaign 2024",
      headline: "#因为是我所以值得",
      copy: [
        "我挥剑，划破长空",
        "是赢是输，值得",
        "我跌落，也闻草香",
        "再跳更高，值得",
        "值得背后的真相是什么？"
      ],
      notes: ["负责线下event的文案执行", "包括内容安排，艺人发言", "以及Social执行文案"],
      assets: ["./assets/ppt-media/image26.png", "./assets/ppt-media/image27.png", "./assets/ppt-media/image28.png"]
    },
    {
      id: "coach-tabby",
      category: "campaign",
      brand: "COACH",
      title: "TABBY NEWNESS CAMPAIGN",
      headline: "#每一面都释我",
      copy: ["做主角，大胆表达", "爱世界，保持期待", "在浪漫春意里邂逅Tabby", "也邂逅崭新的自己"],
      notes: ["撰写CAMPAIGN CORE IDEA", "完成包括小红书活动页", "小程序等执行文案"],
      assets: ["./assets/ppt-media/image29.png", "./assets/ppt-media/image30.png", "./assets/ppt-media/image31.jpeg", "./assets/ppt-media/image32.jpeg"]
    },
    {
      id: "coach-codie",
      category: "campaign",
      brand: "COACH",
      title: "Virtual Character IP CODIE",
      headline: "# 无限C引力",
      copy: [
        "我，没有界限",
        "打破边际，玩点新花样",
        "不一样的尝试，不一样的型格",
        "亦，没有上限",
        "突破极点，玩出新高度",
        "不一样的境界，不一样的吸引力",
        "Hi，我是Codie",
        "我有"
      ],
      notes: ["提供IP完整概念", "以及创意呈现形式"],
      assets: ["./assets/ppt-media/image33.png", "./assets/ppt-media/image34.png", "./assets/ppt-media/image35.png"]
    },
    {
      id: "dicos-video",
      category: "video",
      brand: "德克士",
      title: "火山菠萝堡系列TVC / 榴莲双响炮脆皮鸡腿堡TVC",
      headline: "Video Script & Copy",
      copy: [
        "双声部阿卡贝拉重复魔性旋律",
        "菠萝头魔性造型+重复动作魔性舞蹈",
        "让菠萝汉堡强势入侵消费者大脑",
        "POV视角",
        "当德克士榴莲堡消失",
        "开始到处闻着味道寻找",
        "带着榴莲堡藏起来的登录少年"
      ],
      notes: [],
      assets: ["./assets/ppt-media/image36.png", "./assets/ppt-media/image38.png", "./assets/ppt-media/image39.png", "./assets/ppt-media/image40.png", "./assets/ppt-media/image41.png"]
    },
    {
      id: "ikea-goodnight-video",
      category: "video",
      brand: "IKEA",
      title: "Goodnight Club Video Series",
      headline: "Concept Video / Teaser Video",
      copy: [
        "去宜家将好梦带回家",
        "宜家商场变身「晚安俱乐部」",
        "在松弛氛围里，带来不一样的助眠体验",
        "在迷幻的画面中",
        "突出宜家睡眠产品带来的舒适睡眠",
        "这可能是全球最大的睡衣派对",
        "如此舒适的睡眠体验",
        "竟然就在宜家商场",
        "通过镜头的推拉",
        "用不同景别展现商场中的睡眠体验",
        "呈现喧闹环境与安稳睡眠的对比"
      ],
      notes: [],
      assets: ["./assets/ppt-media/image42.png", "./assets/ppt-media/image43.png", "./assets/ppt-media/image44.png", "./assets/ppt-media/image45.png", "./assets/ppt-media/image46.png", "./assets/ppt-media/image47.png", "./assets/ppt-media/image48.png", "./assets/ppt-media/image49.png"]
    },
    {
      id: "ikea-nlp-video",
      category: "video",
      brand: "IKEA",
      title: "L4 / L1 New Lower Price Title Video",
      headline: "RAP Ver. / DANCE Ver.",
      copy: [
        "用一首rap告诉更多人",
        "为什么会过日子的人都来宜家",
        "在流畅转场的商场场景中",
        "突出展示产品细节与NLP价格标识",
        "在更低的价格",
        "和更好的生活中起舞",
        "以NLP价格标识为线索",
        "跟随Dancer的动作切换场景",
        "展示宜家NLP产品细节"
      ],
      notes: [],
      assets: ["./assets/ppt-media/image50.png", "./assets/ppt-media/image51.png", "./assets/ppt-media/image52.png", "./assets/ppt-media/image53.png", "./assets/ppt-media/image54.png", "./assets/ppt-media/image55.png", "./assets/ppt-media/image56.png", "./assets/ppt-media/image57.png", "./assets/ppt-media/image58.png", "./assets/ppt-media/image59.png"]
    },
    {
      id: "ikea-sale-video",
      category: "video",
      brand: "IKEA",
      title: "年中大促视频",
      headline: "降，降，降",
      copy: ["在不断重复的魔性台词", "“降，降，降”中", "传递年中大促价格直降的信息"],
      notes: [],
      assets: ["./assets/ppt-media/image60.png", "./assets/ppt-media/image61.png", "./assets/ppt-media/image62.png", "./assets/ppt-media/image63.png", "./assets/ppt-media/image64.png", "./assets/ppt-media/image65.png"]
    },
    {
      id: "ikea-tla",
      category: "video",
      brand: "IKEA",
      title: "TLA 产品视频",
      headline: "",
      copy: ["挖掘不同产品的RTB", "设计不同的趣味产品与情节", "展示产品外观与特点"],
      notes: [],
      assets: ["./assets/ppt-media/image66.png", "./assets/ppt-media/image67.png", "./assets/ppt-media/image68.png", "./assets/ppt-media/image69.png", "./assets/ppt-media/image70.png", "./assets/ppt-media/image71.png", "./assets/ppt-media/image72.png", "./assets/ppt-media/image73.png", "./assets/ppt-media/image74.png", "./assets/ppt-media/image75.png", "./assets/ppt-media/image76.png", "./assets/ppt-media/image77.png"]
    },
    {
      id: "ikea-home-story",
      category: "video",
      brand: "IKEA",
      title: "《他们的家》",
      headline: "",
      copy: ["以纪录片形式", "在真实的家居场景与生活方式中", "展示产品与人与家的故事"],
      notes: [],
      assets: ["./assets/ppt-media/image78.png", "./assets/ppt-media/image79.png", "./assets/ppt-media/image80.png", "./assets/ppt-media/image81.png", "./assets/ppt-media/image82.png", "./assets/ppt-media/image83.png", "./assets/ppt-media/image84.png", "./assets/ppt-media/image85.png", "./assets/ppt-media/image86.png", "./assets/ppt-media/image87.png", "./assets/ppt-media/image88.png", "./assets/ppt-media/image89.png"]
    },
    {
      id: "loreal-bts",
      category: "video",
      brand: "L'Oréal Paris",
      title: "值得之夜艺人 BTS 视频",
      headline: "",
      copy: ["结合艺人发言稿", "活动现场环境以及艺人互动", "提供剪辑脚本"],
      notes: [],
      assets: ["./assets/ppt-media/image90.png", "./assets/ppt-media/image91.png", "./assets/ppt-media/image92.png", "./assets/ppt-media/image93.png", "./assets/ppt-media/image94.png", "./assets/ppt-media/image95.png"]
    },
    {
      id: "ikea-seasonal",
      category: "video",
      brand: "IKEA",
      title: "Seasonal Store Visiting Video",
      headline: "",
      copy: ["根据不同节日，销售节点", "构思趣味创意形式", "展现宜家商场环境，引导用户线下体验"],
      notes: [],
      assets: ["./assets/ppt-media/image96.png", "./assets/ppt-media/image97.png", "./assets/ppt-media/image98.png", "./assets/ppt-media/image99.png", "./assets/ppt-media/image100.png", "./assets/ppt-media/image101.png", "./assets/ppt-media/image102.png"]
    },
    {
      id: "louis-vuitton",
      category: "retainer",
      brand: "LOUIS VUITTON",
      title: "Retainer Content",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image104.png", "./assets/ppt-media/image105.png", "./assets/ppt-media/image106.png"]
    },
    {
      id: "maxco-upgrade",
      category: "retainer",
      brand: "MAX&Co.",
      title: "平台内容升级",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image107.png", "./assets/ppt-media/image108.png", "./assets/ppt-media/image109.png"]
    },
    {
      id: "ikea-xhs",
      category: "retainer",
      brand: "IKEA",
      title: "小红书创意内容",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image110.png", "./assets/ppt-media/image111.png", "./assets/ppt-media/image112.png"]
    },
    {
      id: "ikea-wechat",
      category: "retainer",
      brand: "IKEA",
      title: "微信创意内容 Planning",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image113.png", "./assets/ppt-media/image114.jpeg", "./assets/ppt-media/image115.jpeg"]
    },
    {
      id: "luxury-retainers",
      category: "retainer",
      brand: "Louis Vuitton / Chopard / Michael Kors / Qeelin / Marc Jacobs / Coach",
      title: "Retainer Content",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image29.png"]
    },
    {
      id: "pitch-wine",
      category: "other",
      brand: "酒类",
      title: "珍酒2026品牌传播 / 毛铺Q4 KOL SEEDING",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image150.png", "./assets/ppt-media/image151.png", "./assets/ppt-media/image152.png", "./assets/ppt-media/image153.png", "./assets/ppt-media/image154.png", "./assets/ppt-media/image155.png"]
    },
    {
      id: "pitch-health",
      category: "other",
      brand: "医药健康",
      title: "舒适达牙小敏3.0 IMC / 智敏捷新品上市",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image156.png", "./assets/ppt-media/image157.png", "./assets/ppt-media/image158.png", "./assets/ppt-media/image159.png", "./assets/ppt-media/image160.png", "./assets/ppt-media/image161.png"]
    },
    {
      id: "pitch-fashion",
      category: "other",
      brand: "时尚类",
      title: "优衣库2026感谢季 / PINKO SOCIAL RETAINER",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image162.png", "./assets/ppt-media/image163.png", "./assets/ppt-media/image164.png", "./assets/ppt-media/image165.png", "./assets/ppt-media/image166.png", "./assets/ppt-media/image167.png"]
    },
    {
      id: "spinn-brandbook",
      category: "other",
      brand: "SPINN Bistro & Club",
      title: "Brandbook",
      headline: "",
      copy: [],
      notes: [],
      assets: ["./assets/ppt-media/image168.png"]
    }
  ]
};
