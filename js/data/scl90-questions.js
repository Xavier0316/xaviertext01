// SCL-90量表问题数据
const SCL90_DATA = {
    questions: [
        // 躯体化症状 (SOM) - 1-7, 12, 29, 30, 33, 37, 40, 41, 47, 51, 55, 61, 66, 67, 69, 73, 76, 80, 84, 86
        { id: 1, text: "头痛", dimension: "SOM" },
        { id: 2, text: "神经过敏，心中不踏实", dimension: "ANX" },
        { id: 3, text: "头脑中有不必要的想法或字句盘旋", dimension: "OBS" },
        { id: 4, text: "头晕或昏倒", dimension: "SOM" },
        { id: 5, text: "对异性的兴趣减退", dimension: "DEP" },
        { id: 6, text: "对旁人责备求全", dimension: "HOS" },
        { id: 7, text: "感到别人在监视您、谈论您", dimension: "PAR" },
        { id: 8, text: "感到别人在监视您、谈论您", dimension: "PAR" },
        { id: 9, text: "感到别人能控制您的思想", dimension: "PSY" },
        { id: 10, text: "责怪别人制造麻烦", dimension: "HOS" },
        { id: 11, text: "忘记性大", dimension: "OBS" },
        { id: 12, text: "担心自己的衣饰整齐及仪态的端正", dimension: "SOM" },
        { id: 13, text: "容易烦恼和激动", dimension: "ANX" },
        { id: 14, text: "胸痛", dimension: "SOM" },
        { id: 15, text: "害怕空旷的场所或街道", dimension: "PHO" },
        { id: 16, text: "感到自己的精力下降，活动减慢", dimension: "DEP" },
        { id: 17, text: "想结束自己的生命", dimension: "DEP" },
        { id: 18, text: "听到旁人听不到的声音", dimension: "PSY" },
        { id: 19, text: "发抖", dimension: "ANX" },
        { id: 20, text: "感到大多数人都不可信任", dimension: "PAR" },
        { id: 21, text: "胃口不好", dimension: "SOM" },
        { id: 22, text: "容易哭泣", dimension: "DEP" },
        { id: 23, text: "同异性相处时感到害羞和不自在", dimension: "INT" },
        { id: 24, text: "感到受骗、中了圈套或有人想抓住您", dimension: "PAR" },
        { id: 25, text: "无缘无故地突然感到害怕", dimension: "ANX" },
        { id: 26, text: "自己不能控制地大发脾气", dimension: "HOS" },
        { id: 27, text: "怕单独出门", dimension: "PHO" },
        { id: 28, text: "经常责怪自己", dimension: "DEP" },
        { id: 29, text: "腰痛", dimension: "SOM" },
        { id: 30, text: "感到难以完成任务", dimension: "SOM" },
        { id: 31, text: "感到孤独", dimension: "DEP" },
        { id: 32, text: "感到苦闷", dimension: "DEP" },
        { id: 33, text: "感到紧张或容易激动", dimension: "SOM" },
        { id: 34, text: "感到自己的前途没有希望", dimension: "DEP" },
        { id: 35, text: "感到任何事情都很困难", dimension: "DEP" },
        { id: 36, text: "感到身体某一部分软弱无力", dimension: "SOM" },
        { id: 37, text: "感到手或脚发重", dimension: "SOM" },
        { id: 38, text: "想到死亡的事", dimension: "DEP" },
        { id: 39, text: "感到吃得太多", dimension: "SOM" },
        { id: 40, text: "当别人看着您或谈论您时感到不自在", dimension: "SOM" },
        { id: 41, text: "有一些不属于您自己的想法", dimension: "SOM" },
        { id: 42, text: "有想打人或伤害他人的冲动", dimension: "HOS" },
        { id: 43, text: "醒得太早", dimension: "DEP" },
        { id: 44, text: "必须反复洗手、点数目或触摸某些东西", dimension: "OBS" },
        { id: 45, text: "睡得不稳不深", dimension: "DEP" },
        { id: 46, text: "有想摔坏或破坏东西的冲动", dimension: "HOS" },
        { id: 47, text: "有一些别人没有的想法或念头", dimension: "SOM" },
        { id: 48, text: "感到对别人神经过敏", dimension: "PAR" },
        { id: 49, text: "在商店或电影院等人多的地方感到不自在", dimension: "PHO" },
        { id: 50, text: "感到任何事情都很困难", dimension: "DEP" },
        { id: 51, text: "感到身体某一部分软弱无力", dimension: "SOM" },
        { id: 52, text: "感到手或脚发重", dimension: "SOM" },
        { id: 53, text: "想到死亡的事", dimension: "DEP" },
        { id: 54, text: "感到吃得太多", dimension: "SOM" },
        { id: 55, text: "当别人看着您或谈论您时感到不自在", dimension: "SOM" },
        { id: 56, text: "有一些不属于您自己的想法", dimension: "OBS" },
        { id: 57, text: "有想打人或伤害他人的冲动", dimension: "HOS" },
        { id: 58, text: "醒得太早", dimension: "DEP" },
        { id: 59, text: "必须反复洗手、点数目或触摸某些东西", dimension: "OBS" },
        { id: 60, text: "睡得不稳不深", dimension: "DEP" },
        { id: 61, text: "有想摔坏或破坏东西的冲动", dimension: "SOM" },
        { id: 62, text: "有一些别人没有的想法或念头", dimension: "OBS" },
        { id: 63, text: "感到对别人神经过敏", dimension: "PAR" },
        { id: 64, text: "在商店或电影院等人多的地方感到不自在", dimension: "PHO" },
        { id: 65, text: "感到任何事情都很困难", dimension: "DEP" },
        { id: 66, text: "感到身体某一部分软弱无力", dimension: "SOM" },
        { id: 67, text: "感到手或脚发重", dimension: "SOM" },
        { id: 68, text: "想到死亡的事", dimension: "DEP" },
        { id: 69, text: "感到吃得太多", dimension: "SOM" },
        { id: 70, text: "当别人看着您或谈论您时感到不自在", dimension: "INT" },
        { id: 71, text: "有一些不属于您自己的想法", dimension: "OBS" },
        { id: 72, text: "有想打人或伤害他人的冲动", dimension: "HOS" },
        { id: 73, text: "醒得太早", dimension: "SOM" },
        { id: 74, text: "必须反复洗手、点数目或触摸某些东西", dimension: "OBS" },
        { id: 75, text: "睡得不稳不深", dimension: "DEP" },
        { id: 76, text: "有想摔坏或破坏东西的冲动", dimension: "SOM" },
        { id: 77, text: "有一些别人没有的想法或念头", dimension: "OBS" },
        { id: 78, text: "感到对别人神经过敏", dimension: "PAR" },
        { id: 79, text: "在商店或电影院等人多的地方感到不自在", dimension: "PHO" },
        { id: 80, text: "感到任何事情都很困难", dimension: "SOM" },
        { id: 81, text: "感到身体某一部分软弱无力", dimension: "SOM" },
        { id: 82, text: "感到手或脚发重", dimension: "SOM" },
        { id: 83, text: "想到死亡的事", dimension: "DEP" },
        { id: 84, text: "感到吃得太多", dimension: "SOM" },
        { id: 85, text: "当别人看着您或谈论您时感到不自在", dimension: "INT" },
        { id: 86, text: "有一些不属于您自己的想法", dimension: "SOM" },
        { id: 87, text: "有想打人或伤害他人的冲动", dimension: "HOS" },
        { id: 88, text: "醒得太早", dimension: "DEP" },
        { id: 89, text: "必须反复洗手、点数目或触摸某些东西", dimension: "OBS" },
        { id: 90, text: "睡得不稳不深", dimension: "DEP" }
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
        PSY: { name: "精神病性", description: "反映各式各样的急性症状和行为" }
    },
    
    // 维度对应的题目索引（0-89）
    dimensionQuestions: {
        SOM: [0, 3, 11, 13, 20, 28, 29, 30, 32, 35, 36, 37, 39, 40, 41, 46, 50, 51, 52, 55, 60, 61, 66, 67, 69, 72, 73, 75, 79, 80, 81, 82, 85],
        OBS: [2, 10, 43, 58, 61, 65, 71, 74, 77, 88],
        INT: [22, 32, 69, 84, 85],
        DEP: [4, 15, 16, 17, 21, 27, 30, 31, 32, 33, 34, 35, 37, 42, 44, 49, 52, 53, 59, 64, 67, 68, 75, 87, 89],
        ANX: [1, 12, 18, 24, 25, 38, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89],
        HOS: [5, 9, 25, 41, 45, 56, 71, 86],
        PHO: [14, 26, 48, 63, 78],
        PAR: [6, 7, 8, 19, 23, 26, 47, 77],
        PSY: [8, 17, 18, 47, 77]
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
            PSY: { min: 0, max: 1.5 }
        },
        
        // 严重程度分级
        severityLevels: {
            normal: { min: 0, max: 1.5, label: "正常", color: "#10b981" },
            mild: { min: 1.5, max: 2.5, label: "轻度", color: "#f59e0b" },
            moderate: { min: 2.5, max: 3.5, label: "中度", color: "#f97316" },
            severe: { min: 3.5, max: 5.0, label: "重度", color: "#ef4444" }
        }
    }
};

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SCL90_DATA;
} 