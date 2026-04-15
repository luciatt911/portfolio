const portfolioData = {
  profile: {
    name: "童荟颖 Lucia",
    role: "Copywriter / Campaign Creative / Content Planner",
    summary:
      "5年创意经验，服务过时尚、美妆、家居、餐饮等客户。擅长从用户洞察出发，完成 Campaign 创意、社交媒体内容规划、视频脚本与品牌策划，也持续用 AI 工具辅助内容创作。",
    bio:
      "我把 PPT 里原本分散在不同章节里的能力重新聚合成一个更清晰的线上形象：既能参与 Big Idea，也能完成脚本、社媒内容和执行文案；既能跟团队共创，也能在明确方向下独立把方案写完整。",
    stats: [
      { value: "5Y", label: "创意经验" },
      { value: "4", label: "核心章节" },
      { value: "20+", label: "品牌 / 项目触点" }
    ],
    tags: [
      "Campaign",
      "Content Planning",
      "Video Script",
      "Brand Thinking",
      "AI-Assisted Creation"
    ],
    meta: [
      "语言：中 / 英",
      "定位：Copywriter with strategy sense",
      "风格：会洞察，有脑洞，重执行"
    ],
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
        company: "上海潮昇餐饮管理有限公司",
        role: "市场部文案",
        period: "2021.4 - 2022.2",
        details:
          "全程参与 SPINN Bistro & Club 的品牌策划，独立负责社交平台文案与运营。"
      },
      {
        company: "上海艾硕广告有限公司",
        role: "Copywriter",
        period: "2022.9 - 2023.8",
        details:
          "负责平台常规内容创意与产出，参与 Campaign 前期构思与执行，服务 Qeelin、Michael Kors、Coach 等客户。"
      },
      {
        company: "上海栗壳广告有限公司",
        role: "Senior Copywriter",
        period: "2023.8 - 2024.11",
        details:
          "服务 IKEA 与巴黎欧莱雅，负责 IKEA 财年 Campaign 创意、社媒内容 planning 与执行，也协助欧莱雅 Branding Campaign。"
      },
      {
        company: "电通中国",
        role: "Copy Director",
        period: "2025.5 - 2025.12",
        details:
          "负责德克士新品 Campaign 核心创意及内容执行，并参与优衣库重点营销节点的创意策划。"
      }
    ]
  },
  brands: [
    "Dicos",
    "UNIQLO",
    "IKEA",
    "L'Oréal",
    "COACH",
    "MAX&Co.",
    "Louis Vuitton",
    "Qeelin",
    "Michael Kors",
    "Marc Jacobs",
    "Chopard",
    "PINKO",
    "SPINN"
  ],
  categories: [
    { id: "campaign", label: "Campaign", anchor: "campaign" },
    { id: "video", label: "Video", anchor: "video" },
    { id: "planning", label: "Planning", anchor: "planning" },
    { id: "other", label: "Other", anchor: "other" }
  ],
  featuredProjectIds: [
    "dicos-pineapple",
    "ikea-goodnight",
    "loreal-worth-it",
    "coach-tabby"
  ],
  projects: [
    {
      id: "dicos-pineapple",
      category: "campaign",
      brand: "德克士",
      title: "火山菠萝堡 Campaign",
      kicker: "#火山菠萝堡爆爆爆好吃",
      summary:
        "把产品 RTB 写成更直白也更上头的消费语言，用重复节奏和强记忆点建立新品传播印象。",
      background:
        "围绕火山菠萝堡的产品卖点，从鸡排、菠萝和面包的三重口感出发，建立一套简单、直接、好记的广告语言。",
      concept:
        "用“爆大鸡排 / 爆汁菠萝 / 爆香面包”的重复句式，把产品优势压缩成适合传播的 slogan 和 TVC 创意节奏。",
      role: ["将 RTB 转化为 slogan", "提供 TVC idea", "承担脚本撰写", "完成 Campaign 文案执行"],
      deliverables: ["Campaign Copy", "TVC Script", "Product Slogan"],
      tags: ["餐饮", "新品上市", "强记忆点"],
      assets: [
        "./assets/ppt-media/image36.png",
        "./assets/ppt-media/image37.png"
      ]
    },
    {
      id: "uniqlo-changsha",
      category: "campaign",
      brand: "优衣库",
      title: "长沙城市旗舰店开业",
      kicker: "#长沙「蛮」有趣",
      summary:
        "把 LifeWear 哲学落到本地文化共创里，让开业 Campaign 不只是开店信息，而是一种城市生活提案。",
      background:
        "优衣库希望围绕长沙城市旗舰店开业，讲清楚品牌与本地生活方式之间的连接。",
      concept:
        "以“服适之力”和长沙在地文化做连接，把门店开业升级为一场共创本地美好生活的 Campaign Activation。",
      role: ["参与 Big Idea 发想", "参与 Social Video 创意", "产出主题相关 activation"],
      deliverables: ["Big Idea", "Social Video", "Campaign Activation"],
      tags: ["时尚", "城市开业", "文化共创"],
      assets: [
        "./assets/ppt-media/image7.png",
        "./assets/ppt-media/image9.png"
      ]
    },
    {
      id: "dicos-durian",
      category: "campaign",
      brand: "德克士",
      title: "榴莲双响炮 Campaign",
      kicker: "#榴莲双响炮 香到藏不住",
      summary:
        "从用户对榴莲“爱得高调”的情绪出发，写出更像真实欲望表达的产品传播文案。",
      background:
        "新品主打双倍榴莲带来的冲击感，希望用更直观的口吻放大香味和欲望。",
      concept:
        "用“香到藏不住”作为传播钩子，把“回头张望”和“藏不住渴望”的情绪写成更有记忆点的 TVC 与 slogan。",
      role: ["根据用户 insight 撰写 slogan", "提供 TVC idea", "承担脚本撰写", "完成 Campaign 执行"],
      deliverables: ["Product Slogan", "TVC Script", "Campaign Copy"],
      tags: ["餐饮", "Insight", "强卖点转译"],
      assets: [
        "./assets/ppt-media/image11.png",
        "./assets/ppt-media/image12.png"
      ]
    },
    {
      id: "ikea-good-life",
      category: "campaign",
      brand: "IKEA",
      title: "FY24 Social Campaign",
      kicker: "#我超会过日子",
      summary:
        "把“会生活”这件事写成一种值得自夸的日常成就感，延续 IKEA 一贯的亲近语气。",
      background:
        "项目围绕更会生活、更会计算美好生活路径的消费心态展开，希望既有共鸣，也能自然带出品牌价值。",
      concept:
        "以第一人称口吻写出“值得夸自己一句”的情绪，建立更贴近日常生活的 Social Campaign 语境。",
      role: ["参与核心创意撰写", "提供创意呈现形式", "完成 Campaign 执行"],
      deliverables: ["Social Campaign", "Core Copy", "Execution Copy"],
      tags: ["家居", "社交传播", "生活方式"],
      assets: [
        "./assets/ppt-media/image14.jpeg",
        "./assets/ppt-media/image16.png"
      ]
    },
    {
      id: "ikea-goodnight",
      category: "campaign",
      brand: "IKEA",
      title: "FY25 Kickoff Social Campaign",
      kicker: "#醒醒该睡个好觉了",
      summary:
        "围绕睡眠场景，把卖产品变成邀请消费者进入一场“好梦派对”的体验叙事。",
      background:
        "客户给出核心 idea 后，需要延展成线下商场活动与 social video 等多种创意表现形式。",
      concept:
        "以“床是梦开始的地方，也是每天生活的起点”为语气起点，建立一场更沉浸、更具仪式感的睡眠体验。",
      role: ["延展核心 idea", "提供线下活动形式", "提供 Social Video 创意"],
      deliverables: ["Activation Idea", "Social Video", "Retail Experience Copy"],
      tags: ["家居", "睡眠主题", "体验式创意"],
      assets: [
        "./assets/ppt-media/image19.jpeg",
        "./assets/ppt-media/image20.png"
      ]
    },
    {
      id: "loreal-worth-it",
      category: "campaign",
      brand: "L'Oréal Paris",
      title: "Worth It Campaign 2024",
      kicker: "#因为是我所以值得",
      summary:
        "在线下 event 与 social 执行层面，把“值得”写成更具体、更有人物情绪的表达。",
      background:
        "项目围绕 Worth It 主题展开，需要承接活动内容安排、艺人发言以及社交传播文案。",
      concept:
        "用带有动作感和反差的文案，强化“值得”不只是口号，而是人物自我确认的表达。",
      role: ["负责线下 event 文案执行", "安排内容结构", "撰写艺人发言相关文案", "完成 Social 执行文案"],
      deliverables: ["Event Copy", "Speech Copy", "Social Copy"],
      tags: ["美妆", "Event", "Branding"],
      assets: [
        "./assets/ppt-media/image26.png",
        "./assets/ppt-media/image27.png"
      ]
    },
    {
      id: "coach-tabby",
      category: "campaign",
      brand: "COACH",
      title: "Tabby Newness Campaign",
      kicker: "#每一面都释我",
      summary:
        "把新品表达写成一种关于‘主角感’与‘多面自我’的轻盈叙事，让时尚 campaign 有更鲜明的表达姿态。",
      background:
        "项目需要形成完整 campaign core idea，并延展到小红书活动页、小程序等执行端。",
      concept:
        "从春日、浪漫、自我表达出发，写出“做主角，大胆表达”的品牌情绪主线。",
      role: ["撰写 campaign core idea", "完成小红书活动页文案", "完成小程序等执行文案"],
      deliverables: ["Core Idea", "Xiaohongshu Page", "Mini Program Copy"],
      tags: ["时尚", "新品传播", "多平台执行"],
      assets: [
        "./assets/ppt-media/image29.png",
        "./assets/ppt-media/image31.jpeg"
      ]
    },
    {
      id: "dicos-video",
      category: "video",
      brand: "德克士",
      title: "火山菠萝堡 / 榴莲双响炮 TVC",
      kicker: "Video Script & Copy",
      summary:
        "把产品记忆点写成可拍、可唱、可重复的画面与动作，让广告在视频里更魔性、更好传播。",
      background:
        "视频脚本需要为不同产品找到不同的节奏与观看机制。",
      concept:
        "火山菠萝堡以双声部阿卡贝拉和菠萝头舞蹈制造重复记忆；榴莲双响炮则用 POV 寻找消失的榴莲堡来建立戏剧性。",
      role: ["视频概念构思", "脚本撰写", "卖点视觉化"],
      deliverables: ["TVC Script", "Scene Design", "Hook Line"],
      tags: ["TVC", "脚本", "强传播"],
      assets: [
        "./assets/ppt-media/image38.png",
        "./assets/ppt-media/image39.png"
      ]
    },
    {
      id: "ikea-goodnight-video",
      category: "video",
      brand: "IKEA",
      title: "Goodnight Club Video Series",
      kicker: "Concept Video / Teaser Video",
      summary:
        "用更迷幻也更松弛的镜头语言，把商场体验写成一场大型睡衣派对。",
      background:
        "需要同时支撑概念片和 teaser，既要讲体验感，也要带出睡眠产品卖点。",
      concept:
        "把宜家商场变成“晚安俱乐部”，通过镜头推拉、景别变化和环境反差，呈现喧闹环境中的安稳睡眠。",
      role: ["Concept video 脚本", "Teaser 节奏设计", "产品卖点融合"],
      deliverables: ["Concept Video", "Teaser Video", "Scene Copy"],
      tags: ["家居", "体验视频", "氛围感"],
      assets: [
        "./assets/ppt-media/image42.png",
        "./assets/ppt-media/image49.png"
      ]
    },
    {
      id: "ikea-nlp-video",
      category: "video",
      brand: "IKEA",
      title: "New Lower Price Title Video",
      kicker: "RAP Ver. / DANCE Ver.",
      summary:
        "围绕 NLP 价格标识，把价格信息写成更有节奏和表演感的视频内容。",
      background:
        "同一传播主题需要发展成两种风格明显不同的 title video。",
      concept:
        "RAP 版强调顺口和场景转场，DANCE 版让价格标识成为场景切换的线索，兼顾产品细节展示。",
      role: ["标题视频创意", "节奏文字设计", "场景切换逻辑"],
      deliverables: ["Title Video", "Rap Script", "Dance Script"],
      tags: ["价格沟通", "视频节奏", "产品细节"],
      assets: [
        "./assets/ppt-media/image50.png",
        "./assets/ppt-media/image57.png"
      ]
    },
    {
      id: "ikea-sale-video",
      category: "video",
      brand: "IKEA",
      title: "年中大促视频",
      kicker: "降，降，降",
      summary:
        "用魔性台词和重复口播，把促销信息压缩成最短路径的传播语言。",
      background:
        "项目目标是快速、直接地传递“价格直降”的大促信息。",
      concept:
        "让一句不断重复的“降，降，降”成为整个视频的传播主轴。",
      role: ["口播概念", "视频文案", "促销信息压缩"],
      deliverables: ["Promo Video Copy", "Hook Line"],
      tags: ["促销", "魔性文案", "强信息传递"],
      assets: [
        "./assets/ppt-media/image60.png",
        "./assets/ppt-media/image65.png"
      ]
    },
    {
      id: "ikea-tla",
      category: "video",
      brand: "IKEA",
      title: "TLA 产品视频",
      kicker: "RTB into playful scenes",
      summary:
        "围绕不同产品 RTB，设计对应的趣味情节，让视频内容既能讲卖点，也更像一个可看的小故事。",
      background:
        "产品视频不能只停留在罗列功能，需要通过情节设计让记忆点更鲜明。",
      concept:
        "从产品差异点出发，为每支产品视频匹配不同的趣味场景。",
      role: ["RTB 梳理", "情节设计", "产品表现文案"],
      deliverables: ["Product Video", "RTB Copy", "Scenario Design"],
      tags: ["产品视频", "卖点转译", "趣味化"],
      assets: [
        "./assets/ppt-media/image66.png",
        "./assets/ppt-media/image76.png"
      ]
    },
    {
      id: "ikea-home-story",
      category: "video",
      brand: "IKEA",
      title: "《他们的家》家居栏目",
      kicker: "Documentary-style Branded Content",
      summary:
        "把产品放回真实家庭和生活方式里，让内容更像纪录片，也更容易建立情感连接。",
      background:
        "品牌希望在真实场景里讲人与家、人与产品之间的关系。",
      concept:
        "以纪录片式叙事进入真实居家场景，让产品不只是出现，而是自然地成为生活故事的一部分。",
      role: ["栏目方向参与", "叙事文案", "品牌内容表达"],
      deliverables: ["Branded Column", "Narrative Copy"],
      tags: ["纪录片", "家居生活", "品牌内容"],
      assets: [
        "./assets/ppt-media/image78.png",
        "./assets/ppt-media/image89.png"
      ]
    },
    {
      id: "loreal-bts",
      category: "video",
      brand: "L'Oréal Paris",
      title: "值得之夜艺人 BTS 视频",
      kicker: "Editing Script",
      summary:
        "把艺人发言、现场环境和互动素材串成一条更有节奏的幕后视频线索。",
      background:
        "BTS 视频需要整合现场环境、艺人互动与既有发言稿。",
      concept:
        "通过剪辑脚本把 backstage 的碎片素材组织成一条完整情绪线。",
      role: ["提供剪辑脚本", "梳理素材顺序", "兼顾品牌情绪"],
      deliverables: ["BTS Video", "Editing Script"],
      tags: ["幕后视频", "活动内容", "节奏剪辑"],
      assets: [
        "./assets/ppt-media/image90.png",
        "./assets/ppt-media/image95.png"
      ]
    },
    {
      id: "ikea-seasonal",
      category: "video",
      brand: "IKEA",
      title: "Seasonal Store Visiting Video",
      kicker: "Retail Walkthrough Content",
      summary:
        "根据节日和销售节点，持续构思不同形式的商场探店视频，兼顾场景感和线下引流。",
      background:
        "项目围绕不同节日节点展开，需要持续性地更新创意形式。",
      concept:
        "用轻松、具趣味性的探店方式展现商场环境，引导用户线下体验。",
      role: ["持续构思创意形式", "商场内容表达", "引流向视频文案"],
      deliverables: ["Store Visiting Video", "Retail Copy"],
      tags: ["探店", "零售内容", "节日节点"],
      assets: [
        "./assets/ppt-media/image96.png",
        "./assets/ppt-media/image102.png"
      ]
    },
    {
      id: "maxco-upgrade",
      category: "planning",
      brand: "MAX&Co.",
      title: "平台内容升级",
      kicker: "Content Pillar Upgrade",
      summary:
        "围绕品牌、明星、KOL 与互动栏目，重新梳理平台内容结构，让常规内容也拥有更明确的栏目感和品牌语气。",
      background:
        "项目重点在于升级品牌平台的内容栏目与互动机制。",
      concept:
        "从内容 pillar 层面明确不同栏目的素材来源、表达功能与互动方式。",
      role: ["内容结构梳理", "栏目升级方向", "平台表达优化"],
      deliverables: ["Content Planning", "Column Framework"],
      tags: ["时尚", "平台内容", "栏目升级"],
      assets: [
        "./assets/ppt-media/image107.png"
      ]
    },
    {
      id: "ikea-xhs",
      category: "planning",
      brand: "IKEA",
      title: "小红书创意内容",
      kicker: "Retainer Content",
      summary:
        "把 IKEA 的生活方式表达落到更适合小红书语境的持续内容里。",
      background:
        "来自 PPT retainers 章节，作为常规平台内容的一部分展示。",
      concept:
        "围绕场景、产品与日常灵感，建立更轻盈的内容表达。",
      role: ["平台内容创意", "栏目内容输出"],
      deliverables: ["Xiaohongshu Content"],
      tags: ["家居", "小红书", "长期内容"],
      assets: [
        "./assets/ppt-media/image110.png"
      ]
    },
    {
      id: "ikea-wechat",
      category: "planning",
      brand: "IKEA",
      title: "微信创意内容 Planning",
      kicker: "WeChat Content Planning",
      summary:
        "用更结构化的内容规划，把平台沟通做得更稳定、更具延续性。",
      background:
        "来自 PPT retainers 章节，强调微信平台的内容 planning 能力。",
      concept:
        "将品牌内容拆分为长期可执行的主题和栏目，兼顾实用信息与品牌感。",
      role: ["内容 planning", "平台主题规划"],
      deliverables: ["WeChat Planning"],
      tags: ["微信", "内容规划", "长期运营"],
      assets: [
        "./assets/ppt-media/image113.png"
      ]
    },
    {
      id: "luxury-retainer",
      category: "planning",
      brand: "Luxury Retainers",
      title: "Louis Vuitton / Chopard / Michael Kors / Qeelin / Marc Jacobs / Coach",
      kicker: "Ongoing Creative Content",
      summary:
        "PPT 中展示了多个时尚与珠宝品牌的持续内容服务经历，说明我不仅做 campaign，也长期参与平台内容输出。",
      background:
        "这些页面以品牌为单位出现，信息不完整，因此保留为能力型展示，而不虚构更多执行细节。",
      concept:
        "把它们作为服务品牌矩阵，展示持续内容创意与平台沟通经验。",
      role: ["常规内容创意", "平台内容产出", "品牌语气适配"],
      deliverables: ["Retainer Content", "Always-on Creative"],
      tags: ["时尚", "珠宝", "Retainer"],
      assets: [
        "./assets/ppt-media/image29.png"
      ]
    },
    {
      id: "pitch-wine",
      category: "other",
      brand: "Pitch / 酒类",
      title: "珍酒 2026 品牌传播 / 毛铺 Q4 KOL Seeding",
      kicker: "Pitch Direction",
      summary:
        "针对酒类客户的 pitch 方向，体现跨品类传播思考和 KOL seeding 框架能力。",
      background:
        "来自 PPT 的 pitch 分类页，以方向性展示为主。",
      concept:
        "保留项目名称与行业分类，作为提案型能力补充。",
      role: ["Pitch 思路产出", "传播方向构思"],
      deliverables: ["Brand Communication", "KOL Seeding"],
      tags: ["酒类", "Pitch", "传播策略"],
      assets: []
    },
    {
      id: "pitch-health",
      category: "other",
      brand: "Pitch / 医药健康",
      title: "舒适达牙小敏 3.0 IMC / 智敏捷新品上市",
      kicker: "Healthcare Pitch",
      summary:
        "说明我也有进入医药健康命题的比稿经验，能够适应不同语境下的内容表达。",
      background:
        "来自 PPT 的医药健康分类页，以项目名展示为主。",
      concept:
        "保留项目方向，不扩写不存在的细节。",
      role: ["Pitch 方向构思"],
      deliverables: ["IMC Direction", "Launch Proposal"],
      tags: ["医药健康", "比稿", "新品上市"],
      assets: []
    },
    {
      id: "pitch-fashion",
      category: "other",
      brand: "Pitch / 时尚类",
      title: "优衣库 2026 感谢季 / PINKO Social Retainer",
      kicker: "Fashion Pitch",
      summary:
        "延续时尚类项目经验，展示对大节点 campaign 与日常 social retainers 的双向适配能力。",
      background:
        "来自 PPT 的时尚类 pitch 分类页。",
      concept:
        "保留题目与品类，作为提案方向展示。",
      role: ["Campaign 提案", "Retainer 思路"],
      deliverables: ["Seasonal Campaign", "Social Retainer"],
      tags: ["时尚", "比稿", "社媒"],
      assets: []
    },
    {
      id: "spinn-brandbook",
      category: "other",
      brand: "SPINN Bistro & Club",
      title: "Brandbook",
      kicker: "From Brand Concept to Language",
      summary:
        "从品牌手册可以看见我在餐饮与夜生活品牌里的概念建构、slogan 和品牌语气能力。",
      background:
        "项目来自在品牌方任职期间的完整品牌策划经历。",
      concept:
        "围绕 SPINN 的空间、夜生活与社交属性，建立更鲜明的品牌概念与语言体系。",
      role: ["参与品牌策划", "负责 social 文案与运营"],
      deliverables: ["Brandbook", "Brand Language", "Social Content"],
      tags: ["品牌策划", "夜生活", "餐饮"],
      assets: [
        "./assets/ppt-media/image168.png"
      ]
    }
  ]
};
