/* ===========================================
   红柳社团数据 · 黑龙江大学红柳少数民族学生工作室
   真实信息基于：学校官网/学工部/校办/校外媒体公开报道
   占位项：2018-2024 历届成员姓名（公开网络无法获取）
   第十届（2025-2026）成员名单已使用真实数据
   =========================================== */

// ============ 历届成员数据 ============
// 注：第一至九届为占位数据；第十届为真实成员名单（来源：成员名单公示图）
const TERMS_DATA = [
    {
        term: "第一届", year: "2018-2019", founder: true, placeholder: true,
        president: [{ name: "示例·待补", id: "20151001", ethnic: "维吾尔族", note: "创始主席" }],
        vicePresident: [
            { name: "示例·待补", id: "20151002", ethnic: "蒙古族", note: "副主席" },
            { name: "示例·待补", id: "20151003", ethnic: "藏族", note: "副主席" }
        ],
        director: [
            { name: "示例·待补", id: "20161101", ethnic: "回族", dept: "宣传部部长" },
            { name: "示例·待补", id: "20161102", ethnic: "朝鲜族", dept: "文艺部部长" },
            { name: "示例·待补", id: "20161103", ethnic: "汉族", dept: "学习部部长" },
            { name: "示例·待补", id: "20161104", ethnic: "哈萨克族", dept: "实践部部长" }
        ],
        viceDirector: [],
        staff: []
    },
    {
        term: "第二届", year: "2019-2020", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第三届", year: "2020-2021", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第四届", year: "2021-2022", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第五届", year: "2022-2023", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第六届", year: "2023-2024", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第七届", year: "2024-2025", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    // 第八/九届：因每届持续约一年，本系统据"2024-09 第九届纳新"信息推算届号
    {
        term: "第八届", year: "—", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    {
        term: "第九届", year: "2024-2025", placeholder: true,
        president: [{ name: "示例·待补", id: "—", ethnic: "—", note: "主席（2024-09 纳新）" }],
        vicePresident: [{ name: "示例·待补", id: "—", ethnic: "—", note: "副主席" }],
        director: [], viceDirector: [], staff: []
    },
    // ============ 第十届（2025-2026）真实名单 ============
    {
        term: "第十届", year: "2025-2026", current: true,
        president: [
            { name: "文静", college: "经济与工商管理学院 2023级", role: "主席" }
        ],
        vicePresident: [
            { name: "陶特诺",        college: "文学院 2023级",         role: "副主席 · 分管秘书处" },
            { name: "赵彦丞",        college: "计算机科学与大数据学院 2023级", role: "副主席 · 分管组织部" },
            { name: "拉·米德格",     college: "信息管理学院 2023级",    role: "副主席 · 分管宣传部" },
            { name: "张人方",        college: "法学院 2023级",         role: "副主席 · 分管文编部" },
            { name: "灿都哈西·毛太", college: "信息管理学院 2023级",    role: "副主席 · 分管文体部" },
            { name: "旦增罗布",      college: "法学院 2023级",         role: "副主席 · 分管外联部" }
        ],
        director: [
            { name: "葛碧莹",         college: "创新创业与教育学院 2024级", dept: "秘书处部长" },
            { name: "叶斯塔依·加斯吾兰", college: "经济与工商管理学院 2024级", dept: "组织部部长" },
            { name: "安努尔·艾合提",    college: "新闻传播学院 2024级",     dept: "宣传部部长" },
            { name: "迪丽娜孜·阿布都萨拉木", college: "新闻传播学院 2024级",  dept: "文编部部长" },
            { name: "加娜娜·帕勒哈提",   college: "经济与工商管理学院 2024级", dept: "文体部部长" },
            { name: "阿依孜巴·阿布都外力", college: "法学院 2024级",         dept: "外联部部长" }
        ],
        viceDirector: [
            { name: "胡尼得孜·哈力木拉提", college: "法学院 2024级", dept: "秘书处副部长" },
            { name: "刘津铭",           college: "法学院 2024级", dept: "秘书处副部长" },
            { name: "古丽娜孜·买买提吐逊", college: "经济与工商管理学院 2024级", dept: "组织部副部长" },
            { name: "巴亚力嘎",        college: "物理科学与技术学院 2024级", dept: "组织部副部长" },
            { name: "古丽则巴·吐尔逊",   college: "法学院 2024级",  dept: "宣传部副部长" },
            { name: "蒋世萨",          college: "法学院 2024级",  dept: "宣传部副部长" },
            { name: "努尔阿米乃姆·吐而洪", college: "农业与生态环境学院 2024级", dept: "文编部副部长" },
            { name: "阿孜亚·塔拉普别克", college: "经济与工商管理学院 2024级", dept: "文体部副部长" },
            { name: "强巴卓嘎",        college: "政府管理学院 2024级", dept: "文体部副部长" },
            { name: "西尔艾力",        college: "经济与工商管理学院 2024级", dept: "外联部副部长" }
        ],
        staff: []
    }
];

// ============ 部门详细数据（红柳第十届真实部门设置） ============
const DEPARTMENTS_DATA = [
    {
        id: "president",
        icon: "★",
        name: "主席团",
        slogan: "顶层设计 · 统筹协调",
        intro: "主席团是红柳少数民族学生工作室的核心决策机构，统筹工作室年度规划、对外联络、与校党委学生工作部对接，并代表工作室出席各级民族团结进步教育活动。第十届主席团共 7 人，分别来自经济与工商管理学院、文学院、信息管理学院、法学院。",
        duties: [
            "制定工作室年度工作计划与发展战略",
            "主持月度例会与重大活动决策会",
            "对接校党委学生工作部、校团委及各民族学生群体",
            "代表工作室出席省级、国家级民族团结进步交流活动",
            "审定各部门工作方案与活动总结"
        ],
        achievements: [
            "工作室获评 全省民族团结进步模范集体（2025-12）",
            "学校获评 全国民族团结进步示范单位（含红柳成果）",
            "组织 2025 暑期三下乡红柳实践团出征"
        ]
    },
    {
        id: "secretary",
        icon: "📋",
        name: "秘书处",
        slogan: "条理分明 · 后勤保障",
        intro: "秘书处负责工作室日常行政、会议组织、档案管理、考勤等内部事务，是其他部门顺畅运转的关键支撑。第十届秘书处部长 1 人、副部长 2 人。",
        duties: [
            "起草工作计划、会议纪要、年度总结等文件",
            "组织月度例会、部长联席会、纳新答辩",
            "管理工作室档案、印章、办公资产",
            "成员考勤、考核与晋升答辩组织",
            "对接学工部协调日常事务"
        ],
        achievements: [
            "建立电子+纸质双轨档案系统",
            "推动工作室管理制度规范化",
            "保障各项重大活动后勤"
        ]
    },
    {
        id: "organize",
        icon: "🤝",
        name: "组织部",
        slogan: "纳新选拔 · 队伍建设",
        intro: "组织部承担红柳的成员选拔、培养、考核与队伍建设，是工作室血液循环的关键部门。第十届组织部部长 1 人、副部长 2 人。",
        duties: [
            "组织年度纳新（含宣讲、笔试、面试、答辩）",
            "新成员入职培训与破冰团建",
            "成员日常考勤与晋升考核",
            "组织内部主题党团日活动",
            "与各民族学生骨干联络"
        ],
        achievements: [
            "完成第九届（2024-09）红柳纳新工作",
            "建立成员考核与晋升机制",
            "持续输送骨干至各部门核心岗位"
        ]
    },
    {
        id: "propaganda",
        icon: "📢",
        name: "宣传部",
        slogan: "讲好红柳故事 · 传播团结之声",
        intro: "宣传部是红柳的对外窗口，负责微信公众号、校园海报、新闻稿等多渠道宣传矩阵的运营。第十届宣传部部长 1 人、副部长 2 人。",
        duties: [
            "运营红柳工作室官方公众号、视频号",
            "活动现场摄影摄像与后期剪辑",
            "活动海报、易拉宝、宣传册的设计制作",
            "撰写新闻稿，对接校园融媒体",
            "维护工作室视觉识别系统"
        ],
        achievements: [
            "原创报道获新浪/网易/黑龙江日报等多家媒体转载",
            "红柳扎根黑土 同心绽放芳华系列报道形成品牌效应",
            "持续维护红柳影像档案库"
        ]
    },
    {
        id: "editing",
        icon: "✍",
        name: "文编部",
        slogan: "文以载道 · 编以传声",
        intro: "文编部承担工作室所有文字稿件的撰写、编辑、校对，是宣传内容输出的核心引擎。第十届文编部部长 1 人、副部长 1 人。",
        duties: [
            "撰写工作室新闻稿、通讯稿、推文",
            "整理活动纪实、人物访谈、心得感悟",
            "编辑工作室年鉴与纪念册",
            "对接校外媒体提供高质量稿件",
            "整理铸牢中华民族共同体意识相关学习材料"
        ],
        achievements: [
            "稿件被新浪财经、网易新闻、黑龙江日报等媒体采用",
            "完成多届工作室年鉴编纂",
            "为校情要报供稿"
        ]
    },
    {
        id: "sportsArt",
        icon: "🎭",
        name: "文体部",
        slogan: "歌舞同欢 · 强健同行",
        intro: "文体部融合文艺与体育职能，承担工作室所有文艺演出、民族歌舞编排，及民族传统体育项目的组织推广。第十届文体部部长 1 人、副部长 2 人。",
        duties: [
            "组建并训练工作室民族艺术团（舞蹈/声乐/器乐）",
            "策划承办晚会、文艺汇演",
            "组织民族传统体育趣味运动会",
            "推广押加、板鞋竞速、踢毽、投壶等传统项目",
            "在校内重大活动中提供文艺开场表演"
        ],
        achievements: [
            "校园厨艺大赛红柳舞蹈开场（后勤保障处报道）",
            "民族传统体育趣味运动会深度参与",
            "在多次校级活动中担纲文艺表演"
        ]
    },
    {
        id: "liaison",
        icon: "🌐",
        name: "外联部",
        slogan: "搭桥引线 · 校地联动",
        intro: "外联部负责工作室对外联络、校地共建、合作单位维护，及各类校外资源对接。第十届外联部部长 1 人、副部长 1 人。",
        duties: [
            "维护与共建高校（新疆/西藏/内蒙等地）的合作关系",
            "对接校外媒体、合作商家、社会组织",
            "策划与外校的文化交流活动",
            "联系活动赞助与资源支持",
            "组织三下乡等校外实践地点对接"
        ],
        achievements: [
            "助力 2025 暑期三下乡红柳实践团成功出征",
            "建立与多所边疆高校长效共建机制",
            "推动校地共建项目落地"
        ]
    }
];

// ============ 民族乐器数据 ============
const INSTRUMENTS_DATA = [
    {
        name: "马头琴", ethnic: "蒙古族", icon: "🎻",
        desc: "蒙古族拉弦乐器，琴头雕饰马头，音色低沉悠扬，被誉为草原之声。",
        detail: "马头琴蒙语称为莫林胡尔，因琴杆顶端雕有马头而得名。它由共鸣箱、琴头、琴杆、弦轴、琴弦、琴码等部分构成，琴弦多用马尾束成。音色浑厚、深沉。代表曲目有《万马奔腾》《嘎达梅林》等。",
        history: "马头琴有近千年历史。2006 年被列入国家级非物质文化遗产名录。",
        sound: { type: "sawtooth", freq: 220, dur: 2.5 }
    },
    {
        name: "冬不拉", ethnic: "哈萨克族", icon: "🪕",
        desc: "哈萨克族两弦弹拨乐器，音色清亮活泼，适合演奏欢快的草原民谣。",
        detail: "冬不拉是哈萨克族最具代表性的弹拨乐器，琴身呈梨形或半梨形，多用整块松木挖空制成，是哈萨克族阿肯弹唱的核心伴奏乐器。",
        history: "冬不拉相传起源于古代哈萨克人的草原琴，至少有上千年历史。2008 年其制作技艺被列入国家级非物质文化遗产名录。",
        sound: { type: "triangle", freq: 330, dur: 1.8 }
    },
    {
        name: "都塔尔", ethnic: "维吾尔族", icon: "🎸",
        desc: "维吾尔族双弦弹拨乐器，音色柔和悠远，是新疆木卡姆音乐的重要伴奏。",
        detail: "都塔尔是维吾尔族最古老的弹拨乐器之一，波斯语意为双弦琴。琴身呈半梨形，用桑木或杏木制成，琴杆细长。是维吾尔木卡姆套曲不可或缺的伴奏乐器。",
        history: "都塔尔历史悠久，可追溯至 14 世纪以前。2010 年其制作技艺及十二木卡姆已被列入联合国教科文组织人类非物质文化遗产代表作名录。",
        sound: { type: "sine", freq: 293, dur: 2.0 }
    },
    {
        name: "葫芦丝", ethnic: "傣族", icon: "🎺",
        desc: "傣族吹奏乐器，以葫芦为音箱，音色甜美圆润，似清泉流过竹林。",
        detail: "葫芦丝是傣族、阿昌族、德昂族、布朗族等民族的吹奏乐器，云南德宏、临沧地区流传最广。它由葫芦音箱、主管、副管和簧片组成。音色优美、圆润、轻柔。",
        history: "葫芦丝起源可追溯至先秦时期的瓢笙，是云南民族音乐最具识别度的符号之一。",
        sound: { type: "sine", freq: 440, dur: 2.2 }
    },
    {
        name: "扎木聂", ethnic: "藏族", icon: "🎼",
        desc: "藏族六弦弹拨乐器，音色铿锵有力，常用于藏戏和锅庄舞伴奏。",
        detail: "扎木聂藏语意为悦耳的琴声，是藏族六弦弹拨乐器，琴身狭长，音箱为羊皮蒙面。它是藏族民间歌舞、藏戏、宗教仪式中不可或缺的伴奏乐器。",
        history: "扎木聂历史悠久，至少可追溯到吐蕃时期。2008 年扎木聂弹唱被列入国家级非物质文化遗产名录。",
        sound: { type: "square", freq: 261, dur: 1.6 }
    },
    {
        name: "芦笙", ethnic: "苗族", icon: "🪈",
        desc: "苗族多管簧乐器，音色浑厚奔放，是苗家节庆载歌载舞的灵魂。",
        detail: "芦笙是苗族、侗族、水族、瑶族等民族的吹奏乐器，由笙斗、笙管、簧片和共鸣筒组成。常见 6 管芦笙，也有 12 管、25 管甚至更多管。",
        history: "芦笙在中国已有 3000 多年历史，《诗经》中已有笙的记载。2006 年苗族芦笙制作技艺、芦笙舞均被列入国家级非物质文化遗产名录。",
        sound: { type: "sawtooth", freq: 196, dur: 2.4 }
    },
    {
        name: "热瓦普", ethnic: "维吾尔族", icon: "🎵",
        desc: "维吾尔族弹拨乐器，音色明亮华丽，是新疆民族音乐的代表性乐器。",
        detail: "热瓦普是维吾尔族、塔吉克族、乌孜别克族、柯尔克孜族等民族的弹拨乐器。共有 5 弦，主奏弦 1 根，余 4 根为共鸣弦，音色清亮悠扬。",
        history: "热瓦普约出现于 14 世纪，至今已有 600 多年历史。2008 年维吾尔族乐器制作技艺被列入国家级非物质文化遗产名录。",
        sound: { type: "triangle", freq: 392, dur: 1.8 }
    },
    {
        name: "口弦", ethnic: "彝族", icon: "🎶",
        desc: "彝族小型簧片乐器，音色清脆悠远，常用于传情达意的山间对话。",
        detail: "口弦是彝族、傈僳族、纳西族、苗族等多个民族共有的小型簧片乐器，多用竹片或铜片制成。彝族口弦尤以三片连环、五片连环最为精巧。",
        history: "口弦是中国最古老的乐器之一，可追溯到新石器时代。2008 年彝族口弦音乐被列入国家级非物质文化遗产名录。",
        sound: { type: "triangle", freq: 523, dur: 1.4 }
    }
];

// ============ 特色活动数据（含真实链接 · 在线优先 + 本地备份） ============
const ACTIVITIES_DATA = [
    {
        id: "sports", title: "民族传统体育趣味运动会", cover: 1,
        tags: ["体育", "趣味", "校级"],
        brief: "融合押加、板鞋竞速、踢毽、投壶等多个民族传统体育项目，红柳深度参与的校级品牌赛事。",
        time: "校级常态举办", place: "黑龙江大学校内",
        scale: "全校师生联动 ｜ 红柳工作室深度参与",
        items: ["押加（蒙古族）", "板鞋竞速（壮族）", "投壶（汉族传统）", "踢毽（多民族）", "其他民族传统项目"],
        impact: "学校官网公开报道，是黑大民族文化进校园的代表性赛事之一。",
        partners: ["黑龙江大学", "校学生工作部", "校团委"],
        link: "https://www.hlju.edu.cn/info/1043/14905.htm",
        localLink: "refs/05_民族传统体育趣味运动会.html"
    },
    {
        id: "summer", title: "2025 暑期三下乡 · 红柳实践团", cover: 3,
        tags: ["实践", "志愿", "暑期"],
        brief: "2025 年暑期红柳实践团出征，赴民族地区开展社会实践。",
        time: "2025 年暑期", place: "民族地区",
        scale: "红柳实践团",
        items: ["民族地区调研走访", "支教助学", "理论政策宣讲", "实践成果汇报"],
        impact: "黑龙江大学学生工作部官方报道，为红柳工作室年度核心实践项目。",
        partners: ["校学生工作部", "校团委", "实践地共建单位"],
        link: "https://xgb.hlju.edu.cn/info/1029/1334.htm",
        localLink: "refs/07_2025暑期三下乡红柳实践团.html"
    },
    {
        id: "winter", title: "2026 寒假社会实践总结汇报", cover: 4,
        tags: ["寒假", "实践", "汇报"],
        brief: "2026 寒假红柳成员开展社会实践并完成总结汇报，覆盖多领域多地区。",
        time: "2026 寒假 · 2026-03 汇报", place: "成员家乡 / 各民族地区",
        scale: "全工作室成员参与",
        items: ["返家乡社会实践", "民族文化记录", "团结故事采集", "总结汇报答辩"],
        impact: "易班微社区平台公开汇报。",
        partners: ["易班平台", "校学生工作部"],
        link: "https://s.yiban.cn/app/2001022/post-detail/325feLJrzQxdQbk"
    },
    {
        id: "election", title: "红柳少数民族学生工作室换届大会", cover: 2,
        tags: ["换届", "组织建设", "重大"],
        brief: "学工部主持的红柳工作室年度换届大会，第十届主席团及部长团正式产生。",
        time: "2025 年", place: "黑龙江大学",
        scale: "全工作室成员",
        items: ["上届工作总结", "新一届主席团选举", "部长团竞聘答辩", "新老成员交接"],
        impact: "学工部官网正式报道，标志红柳进入第十届。",
        partners: ["校党委学生工作部"],
        link: "https://xgb.hlju.edu.cn/info/1029/1336.htm",
        localLink: "refs/08_红柳少数民族学生工作室换届大会.html"
    },
    {
        id: "food", title: "校园厨艺大赛 · 红柳舞蹈开场", cover: 5,
        tags: ["美食", "文艺", "联动"],
        brief: "学校后勤保障处主办的校园厨艺大赛，红柳工作室以民族舞蹈作为开场表演。",
        time: "后勤处校园活动", place: "黑龙江大学校内",
        scale: "全校师生参与",
        items: ["红柳工作室民族舞蹈开场", "多民族美食制作比拼", "民族文化展示", "现场互动"],
        impact: "后勤保障处官网公开报道，红柳的文艺力量为校园联动活动增添民族色彩。",
        partners: ["校后勤保障处"],
        link: "https://hqbz.hlju.edu.cn/info/1208/5395.htm",
        localLink: "refs/17_校园厨艺大赛红柳舞蹈开场.html"
    },
    {
        id: "recruit", title: "第九届红柳纳新（2024-09）", cover: 6,
        tags: ["纳新", "组织建设"],
        brief: "2024 年 9 月红柳工作室完成第九届成员纳新，为工作室注入新生力量。",
        time: "2024 年 9 月", place: "黑龙江大学",
        scale: "全校多民族学生报名",
        items: ["宣讲与展示", "笔试 / 面试 / 答辩", "新成员入职培训", "破冰与团建"],
        impact: "易班微社区公开发布纳新结果。",
        partners: ["易班平台", "校学生工作部"],
        link: "https://s.yiban.cn/app/2001022/post-detail/ydgfGAllZdeEZdY"
    }
];

// ============ 荣誉数据（基于真实荣誉清单 · 在线优先 + 本地备份） ============
const HONORS_DATA = [
    {
        level: "gold", medal: "🏆",
        title: "全省民族团结进步模范集体",
        org: "黑龙江省委 · 省政府",
        year: "2025年12月",
        detail: "红柳工作室获省委、省政府授予全省民族团结进步模范集体称号（五年一评、首次以省委省政府名义表彰，表彰大会 2025 年 12 月 4 日召开）。详见黑龙江大学信息公开网正式授奖通知。",
        link: "https://xxgk.hlju.edu.cn/info/2043/6015.htm",
        localLink: "refs/01_全省民族团结进步模范集体.html"
    },
    {
        level: "gold", medal: "🇨🇳",
        title: "全国民族团结进步示范单位（学校层面）",
        org: "国家民委 · 国家级",
        year: "2026年1月",
        detail: "黑龙江大学入选第十二批全国民族团结进步示范单位（2026 年 1 月公布），红柳工作室作为核心支撑平台列入相关汇报材料。",
        link: "https://www.hlju.edu.cn/info/1043/15126.htm",
        localLink: "refs/02_全校要闻含模范集体.html"
    },
    {
        level: "silver", medal: "🌟",
        title: "黑龙江省民族团结进步示范单位（学校层面）",
        org: "黑龙江省 · 省级",
        year: "2023年（2024-01 正式命名）",
        detail: "黑龙江大学获评黑龙江省民族团结进步示范单位（2023 年公示，2024 年 1 月正式命名），红柳工作室为核心支撑平台。",
        link: "https://xxgk.hlju.edu.cn/info/2043/4747.htm",
        localLink: "refs/20_省民族团结示范单位2024.html"
    },
    {
        level: "gold", medal: "🥇",
        title: "省青年志愿服务项目大赛 金奖",
        org: "团省委 · 省级",
        year: "2020年10月",
        detail: "红柳工作室红领巾双语小课堂项目获第五届全省青年志愿服务项目大赛金奖（2020 年 10 月）。",
        link: "https://www.hlju.edu.cn/info/1043/7308.htm",
        localLink: "refs/06_红领巾双语小课堂金奖2020.html"
    },
    {
        level: "bronze", medal: "🥉",
        title: "全国青年志愿服务项目大赛 铜奖",
        org: "共青团中央 · 国家级",
        year: "2020年12月",
        detail: "红柳工作室红领巾双语小课堂少数民族大学生援疆关爱项目，于第五届全国青年志愿服务项目大赛斩获铜奖（2020 年 12 月，先省赛金奖后晋级国赛）。",
        link: "https://www.hlju.edu.cn/info/1043/7594.htm",
        localLink: "refs/18_红领巾双语小课堂全国铜奖.html"
    },
    {
        level: "silver", medal: "🎖",
        title: "教育部礼敬中华优秀传统文化特色展示项目（学校层面）",
        org: "教育部 · 学校层面",
        year: "2018 / 2025 等",
        detail: "黑龙江大学多次入选教育部《礼敬中华优秀传统文化》特色展示项目（如 2018 年《古典诗词吟唱的新媒体传播》），红柳工作室在 2025 年前后参与相关项目，非主导单位，作为学校民族文化育人的重要支撑平台。",
        link: "https://www.hlju.edu.cn/info/1043/15126.htm",
        localLink: "refs/02_全校要闻含模范集体.html"
    }
];

// ============ 参考资料 / 公开报道 ============
// localFile: 已下载本地副本（离线可看）；无此字段需联网访问 url
const REFERENCES_DATA = [
    // —— 一、学校官网 / 信息公开
    { category: "学校官网", source: "信息公开网", title: "红柳获评全省民族团结进步模范集体（2025-12）", type: "省级表彰", icon: "🏆", url: "https://xxgk.hlju.edu.cn/info/2043/6015.htm", localFile: "refs/01_全省民族团结进步模范集体.html" },
    { category: "学校官网", source: "黑龙江大学", title: "全校要闻报道 · 含模范集体", type: "学校要闻", icon: "🏛", url: "https://www.hlju.edu.cn/info/1043/15126.htm", localFile: "refs/02_全校要闻含模范集体.html" },
    { category: "学校官网", source: "校情要报", title: "校情要报 2026 第 5 期 · 含红柳数据", type: "校情要报", icon: "📊", url: "https://xxbgs.hlju.edu.cn/info/1133/1170.htm", localFile: "refs/03_校情要报2026第5期.html" },
    { category: "学校官网", source: "黑大新闻网", title: "黑大新闻 · 红柳相关报道", type: "校园新闻", icon: "📰", url: "https://hdxw.hlju.edu.cn/info/1002/25412.htm", localFile: "refs/04_黑大新闻红柳报道.html" },
    { category: "学校官网", source: "黑龙江大学", title: "民族传统体育趣味运动会 · 红柳参与", type: "校园新闻", icon: "🏃", url: "https://www.hlju.edu.cn/info/1043/14905.htm", localFile: "refs/05_民族传统体育趣味运动会.html" },
    { category: "学校官网", source: "黑龙江大学", title: "红领巾双语小课堂获省青年志愿服务大赛金奖（2020-10）", type: "省级金奖", icon: "🥇", url: "https://www.hlju.edu.cn/info/1043/7308.htm", localFile: "refs/06_红领巾双语小课堂金奖2020.html" },
    { category: "学校官网", source: "黑龙江大学", title: "红领巾双语小课堂获全国青年志愿服务大赛铜奖（2020-12）", type: "国家级铜奖", icon: "🥉", url: "https://www.hlju.edu.cn/info/1043/7594.htm", localFile: "refs/18_红领巾双语小课堂全国铜奖.html" },
    { category: "学校官网", source: "黑龙江大学", title: "学校入选教育部礼敬中华特色展示项目（佐证）", type: "国家级", icon: "🎖", url: "https://www.hlju.edu.cn/info/1043/4387.htm", localFile: "refs/19_礼敬中华学校入选佐证.html" },
    // —— 二、学生工作部
    { category: "学生工作部", source: "学工部", title: "2025 暑期三下乡出征 · 红柳实践团", type: "暑期实践", icon: "🌾", url: "https://xgb.hlju.edu.cn/info/1029/1334.htm", localFile: "refs/07_2025暑期三下乡红柳实践团.html" },
    { category: "学生工作部", source: "学工部", title: "红柳少数民族学生工作室换届大会", type: "组织建设", icon: "🤝", url: "https://xgb.hlju.edu.cn/info/1029/1336.htm", localFile: "refs/08_红柳少数民族学生工作室换届大会.html" },
    // —— 三、学校办公室
    { category: "学校办公室", source: "学校办公室", title: "校情要报专稿 · 领导调研+模范集体", type: "校情要报", icon: "📜", url: "https://xxbgs.hlju.edu.cn/info/1133/1037.htm", localFile: "refs/09_校情要报领导调研模范集体.html" },
    // —— 四、易班·微社区（需联网，SPA 单页应用）
    { category: "易班微社区", source: "易班", title: "第九届红柳纳新结束（2024-09）", type: "纳新公告", icon: "🌱", url: "https://s.yiban.cn/app/2001022/post-detail/ydgfGAllZdeEZdY", needOnline: true },
    { category: "易班微社区", source: "易班", title: "2026 寒假社会实践总结汇报", type: "实践汇报", icon: "❄", url: "https://s.yiban.cn/app/2001022/post-detail/325feLJrzQxdQbk", needOnline: true },
    // —— 五、校外媒体
    { category: "校外媒体", source: "黑龙江日报", title: "《红柳扎根黑土 同心绽放芳华》· 模范集体专题（2025-12-08）", type: "省报报道", icon: "🗞", url: "http://h5.hljnews.cn/h5/detail/paper/20251208_10010106?paperName=hljrb&pjCode=hljrb", needOnline: true },
    { category: "校外媒体", source: "新浪财经", title: "新浪财经 · 模范集体+七年成果（2025-12-08）", type: "媒体报道", icon: "🌐", url: "https://finance.sina.com.cn/jjxw/2025-12-08/doc-inhaaexm2533241.shtml", localFile: "refs/13_新浪财经模范集体七年成果.html" },
    { category: "校外媒体", source: "网易新闻", title: "网易新闻 · 模范集体+事迹", type: "媒体报道", icon: "📡", url: "https://c.m.163.com/news/a/KG8KIQ2K05538QLM.html", localFile: "refs/14_网易新闻模范集体事迹.html" },
    { category: "校外媒体", source: "哈尔滨新闻网", title: "哈尔滨新闻网（冰城+） · 模范集体（2025-12-09）", type: "媒体报道", icon: "📰", url: "https://www.my399.com/2025/12-09/V1Qo5q6D.html", localFile: "refs/15_哈尔滨新闻网冰城模范集体.html" },
    // —— 微信公众号
    { category: "微信公众号", source: "微信公众号", title: "红柳工作室相关推文（待补全标题）", type: "公众号推文", icon: "💬", url: "https://mp.weixin.qq.com/s/1jPvPEJ0G3soMc21QhMohg", needOnline: true },
    // —— 六、学院 / 后勤
    { category: "学院联动", source: "文学院", title: "文学院 · 红柳相关座谈会", type: "学院联动", icon: "📚", url: "https://wxy.hlju.edu.cn/info/1099/4748.htm", localFile: "refs/16_文学院红柳座谈会.html" },
    { category: "学院联动", source: "后勤保障处", title: "校园厨艺大赛 · 红柳舞蹈开场", type: "校园文化", icon: "🍲", url: "https://hqbz.hlju.edu.cn/info/1208/5395.htm", localFile: "refs/17_校园厨艺大赛红柳舞蹈开场.html" }
];
