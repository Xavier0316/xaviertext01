// SCL-90量表标准问题数据
const SCL90_DATA = {
    questions: [
        // 躯体化症状 (SOM)
        { id: 1, text: "头痛", dimension: "SOM" },
        { id: 4, text: "头昏或昏倒", dimension: "SOM" },
        { id: 12, text: "胸痛", dimension: "SOM" },
        { id: 27, text: "腰痛", dimension: "SOM" },
        { id: 40, text: "恶心或胃部不舒服", dimension: "SOM" },
        { id: 42, text: "肌肉酸痛", dimension: "SOM" },
        { id: 48, text: "呼吸有困难", dimension: "SOM" },
        { id: 49, text: "一阵阵发冷或发热", dimension: "SOM" },
        { id: 52, text: "身体发麻或刺痛", dimension: "SOM" },
        { id: 53, text: "喉咙有梗塞感", dimension: "SOM" },
        { id: 56, text: "感到身体的某一部分软弱无力", dimension: "SOM" },
        { id: 58, text: "感到手或脚发重", dimension: "SOM" },
        
        // 强迫症状 (OBS)
        { id: 3, text: "头脑中有不必要的想法或字句盘旋", dimension: "OBS" },
        { id: 9, text: "忘性大", dimension: "OBS" },
        { id: 10, text: "担心自己的衣饰整齐及仪态的端正", dimension: "OBS" },
        { id: 28, text: "感到难以完成任务", dimension: "OBS" },
        { id: 38, text: "做事必须做得很慢以保证做得正确", dimension: "OBS" },
        { id: 45, text: "做事必须反复检查", dimension: "OBS" },
        { id: 46, text: "难以作出决定", dimension: "OBS" },
        { id: 51, text: "脑子变空了", dimension: "OBS" },
        { id: 55, text: "不能集中注意力", dimension: "OBS" },
        { id: 65, text: "必须反复洗手、点数目或触摸某些东西", dimension: "OBS" },
        
        // 人际关系敏感 (INT)
        { id: 6, text: "对旁人责备求全", dimension: "INT" },
        { id: 21, text: "同异性相处时感到害羞不自在", dimension: "INT" },
        { id: 34, text: "感情容易受到伤害", dimension: "INT" },
        { id: 36, text: "感到别人不理解您不同情您", dimension: "INT" },
        { id: 37, text: "感到人们对您不友好，不喜欢您", dimension: "INT" },
        { id: 41, text: "感到比不上他人", dimension: "INT" },
        { id: 61, text: "当别人看着您或谈论您时感到不自在", dimension: "INT" },
        { id: 69, text: "感到对别人神经过敏", dimension: "INT" },
        { id: 73, text: "感到在公共场合吃东西很不舒服", dimension: "INT" },
        
        // 抑郁 (DEP)
        { id: 5, text: "对异性的兴趣减退", dimension: "DEP" },
        { id: 14, text: "感到自己的精力下降，活动减慢", dimension: "DEP" },
        { id: 15, text: "想结束自己的生命", dimension: "DEP" },
        { id: 20, text: "容易哭泣", dimension: "DEP" },
        { id: 22, text: "感到受骗，中了圈套或有人想抓住您", dimension: "DEP" },
        { id: 26, text: "经常责怪自己", dimension: "DEP" },
        { id: 29, text: "感到孤独", dimension: "DEP" },
        { id: 30, text: "感到苦闷", dimension: "DEP" },
        { id: 31, text: "过分担忧", dimension: "DEP" },
        { id: 32, text: "对事物不感兴趣", dimension: "DEP" },
        { id: 54, text: "感到对前途没有希望", dimension: "DEP" },
        { id: 71, text: "感到任何事情都很难做", dimension: "DEP" },
        { id: 79, text: "感到自己没有什么价值", dimension: "DEP" },
        
        // 焦虑 (ANX)
        { id: 2, text: "神经过敏，心中不踏实", dimension: "ANX" },
        { id: 17, text: "发抖", dimension: "ANX" },
        { id: 23, text: "无缘无故地突然感到害怕", dimension: "ANX" },
        { id: 33, text: "感到害怕", dimension: "ANX" },
        { id: 39, text: "心跳得很厉害", dimension: "ANX" },
        { id: 57, text: "感到紧张或容易紧张", dimension: "ANX" },
        { id: 72, text: "一阵阵恐惧或惊恐", dimension: "ANX" },
        { id: 78, text: "感到坐立不安心神不宁", dimension: "ANX" },
        { id: 80, text: "感到熟悉的东西变成陌生或不像是真的", dimension: "ANX" },
        { id: 86, text: "感到要赶快把事情做完", dimension: "ANX" },
        
        // 敌对 (HOS)
        { id: 11, text: "容易烦恼和激动", dimension: "HOS" },
        { id: 24, text: "自己不能控制地大发脾气", dimension: "HOS" },
        { id: 63, text: "有想打人或伤害他人的冲动", dimension: "HOS" },
        { id: 67, text: "有想摔坏或破坏东西的冲动", dimension: "HOS" },
        { id: 74, text: "经常与人争论", dimension: "HOS" },
        { id: 81, text: "大叫或摔东西", dimension: "HOS" },
        
        // 恐怖 (PHO)
        { id: 13, text: "害怕空旷的场所或街道", dimension: "PHO" },
        { id: 25, text: "怕单独出门", dimension: "PHO" },
        { id: 47, text: "怕乘电车、公共汽车、地铁或火车", dimension: "PHO" },
        { id: 50, text: "因为感到害怕而避开某些东西、场合或活动", dimension: "PHO" },
        { id: 70, text: "在商店或电影院等人多的地方感到不自在", dimension: "PHO" },
        { id: 75, text: "单独一人时神经很紧张", dimension: "PHO" },
        { id: 82, text: "害怕会在公共场合昏倒", dimension: "PHO" },
        
        // 偏执 (PAR)
        { id: 8, text: "责怪别人制造麻烦", dimension: "PAR" },
        { id: 18, text: "感到大多数人都不可信任", dimension: "PAR" },
        { id: 43, text: "感到有人在监视您谈论您", dimension: "PAR" },
        { id: 68, text: "有一些别人没有的想法或念头", dimension: "PAR" },
        { id: 76, text: "别人对您的成绩没有作出恰当的评价", dimension: "PAR" },
        { id: 83, text: "感到别人想占您的便宜", dimension: "PAR" },
        
        // 精神病性 (PSY)
        { id: 7, text: "感到别人能控制您的思想", dimension: "PSY" },
        { id: 16, text: "听到旁人听不到的声音", dimension: "PSY" },
        { id: 35, text: "旁人能知道您的私下想法", dimension: "PSY" },
        { id: 62, text: "有一些不属于您自己的想法", dimension: "PSY" },
        { id: 77, text: "即使和别人在一起也感到孤单", dimension: "PSY" },
        { id: 84, text: "为一些有关'性'的想法而很苦恼", dimension: "PSY" },
        { id: 85, text: "认为应该因为自己的过错而受到惩罚", dimension: "PSY" },
        { id: 87, text: "感到自己的身体有严重问题", dimension: "PSY" },
        { id: 88, text: "从未感到和其他人很亲近", dimension: "PSY" },
        { id: 89, text: "感到自己有罪", dimension: "OTHER" },
        { id: 90, text: "感到自己的脑子有毛病", dimension: "PSY" },
        { id: 19, text: "胃口不好", dimension: "OTHER" },
        { id: 44, text: "难以入睡", dimension: "OTHER" },
        { id: 64, text: "醒得太早", dimension: "OTHER" },
        { id: 66, text: "睡得不稳不深", dimension: "OTHER" },
        { id: 59, text: "想到有关死亡的事", dimension: "OTHER" },
        { id: 60, text: "吃得太多", dimension: "OTHER" }
    ],
    
    // 维度定义
    dimensions: {
        SOM: { name: "躯体化", description: "反映主观的身体不适感" },
        OBS: { name: "强迫症状", description: "反映那些明知没有必要，但又无法摆脱的无意义的思想、冲动和行为" },
        INT: { name: "人际关系敏感", description: "反映某些个人不自在感与自卑感" },
        DEP: { name: "抑郁", description: "反映与临床上抑郁症状群相联系的广泛的概念" },
        ANX: { name: "焦虑", description: "反映那些明显与焦虑症状相联系的症状和体验" },
        HOS: { name: "敌对", description: "反映从思想、感情及行为三个方面来表现敌对" },
        PHO: { name: "恐怖", description: "反映传统的恐怖状态或广场恐怖症" },
        PAR: { name: "偏执", description: "反映偏执性思维的基本特征" },
        PSY: { name: "精神病性", description: "反映各式各样的急性症状和行为" },
        OTHER: { name: "附加项", description: "反映其他相关症状" }
    },
    
    // 维度对应的题目ID
    dimensionQuestions: {
        SOM: [1, 4, 12, 27, 40, 42, 48, 49, 52, 53, 56, 58],
        OBS: [3, 9, 10, 28, 38, 45, 46, 51, 55, 65],
        INT: [6, 21, 34, 36, 37, 41, 61, 69, 73],
        DEP: [5, 14, 15, 20, 22, 26, 29, 30, 31, 32, 54, 71, 79],
        ANX: [2, 17, 23, 33, 39, 57, 72, 78, 80, 86],
        HOS: [11, 24, 63, 67, 74, 81],
        PHO: [13, 25, 47, 50, 70, 75, 82],
        PAR: [8, 18, 43, 68, 76, 83],
        PSY: [7, 16, 35, 62, 77, 84, 85, 87, 88, 90],
        OTHER: [19, 44, 64, 66, 59, 60, 89]
    },
    
    // 评分标准
    scoring: {
        // 各维度的正常范围（T分数）
        normalRanges: {
            SOM: { min: 0, max: 1.5 },
            OBS: { min: 0, max: 1.5 },
            INT: { min: 0, max: 1.5 },
            DEP: { min: 0, max: 1.5 },
            ANX: { min: 0, max: 1.5 },
            HOS: { min: 0, max: 1.5 },
            PHO: { min: 0, max: 1.5 },
            PAR: { min: 0, max: 1.5 },
            PSY: { min: 0, max: 1.5 },
            OTHER: { min: 0, max: 1.5 }
        },
        
        // 严重程度分级
        severityLevels: {
            normal: { min: 0, max: 1.5, label: "正常", color: "#10b981" },
            mild: { min: 1.5, max: 2.5, label: "轻度", color: "#f59e0b" },
            moderate: { min: 2.5, max: 3.5, label: "中度", color: "#f97316" },
            severe: { min: 3.5, max: 5.0, label: "重度", color: "#ef4444" }
        },
        
        // 选项对应的分数
        options: [
            { label: "没有", value: 1 },
            { label: "很轻", value: 2 },
            { label: "中等", value: 3 },
            { label: "偏重", value: 4 },
            { label: "严重", value: 5 }
        ]
    },
    
    // 统计指标
    statistics: {
        totalScore: "90个项目单项分相加之和，能反映其病情严重程度。",
        averageScore: "总分/90，表示从总体情况看，该受检者的自我感觉位于1-5级间的哪一个分值程度上。",
        positiveItems: "单项分≥2的项目数，表示受检者在多少项目上呈现有'症状'。",
        negativeItems: "单项分=1的项目数，表示受检者'无症状'的项目有多少。",
        positiveSymptomsAverage: "(总分-阴性项目数)/阳性项目数，表示受检者在'有症状'项目中的平均得分。反映该受检者自我感觉不佳的项目，其严重程度究竟介于哪个范围。"
    },
    
    // 适用对象与常模
    norm: {
        applicable: "适用于精神科或非精神科门诊的成年人。对于神经症及综合医院住院病人或心理咨询门诊的受检者，都有较好的自评效果。",
        cutoffValues: {
            totalScore: 160,
            positiveItems: 43,
            factorScore: 2,
            description: "总分超过160分，或阳性项目数超过43项，或任一因子分超过2分，可考虑筛选阳性，需进一步检查。"
        },
        zeroToFourScoring: {
            cutoff: 70,
            description: "如果为0～4的5级评分，总分超过70分，可考虑筛选阳性。"
        }
    },
    
    // 注意事项
    notes: [
        "在开始评定前，先由工作人员把总的评分方法和要求向受检者交代清楚，然后让其作出独立的、不受任何人影响的自我评定。",
        "对于文化程度低的自评者，可由工作人员逐项念给他听，并以中性的、不带任何暗示和偏向方式把问题本身的意思告诉他。",
        "评定的时间范围是'现在'或者是'最近一个星期'的实际感觉。",
        "评定结束时，由本人或临床医生逐一查核，凡有漏评或者重复评定的，均应提醒自评者再考虑评定，以免影响分析的准确性。",
        "SCL-90有两种评分方法，分别为1～5的5级评分和0～4的5级评分。如果为0～4的5级评分，总分超过70分，可考虑筛选阳性。"
    ]
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SCL90_DATA;
}