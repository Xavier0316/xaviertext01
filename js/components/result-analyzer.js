// 结果分析器组件
class ResultAnalyzer {
    constructor() {
        this.testResult = null;
        this.analysis = null;
    }
    
    // 分析测试结果
    analyzeResult(testResult) {
        this.testResult = testResult;
        this.analysis = this.calculateScores();
        return this.analysis;
    }
    
    // 计算各维度分数
    calculateScores() {
        const scores = {};
        const totalScore = this.testResult.answers.reduce((sum, answer) => sum + answer, 0);
        
        // 计算各维度分数
        Object.keys(SCL90_DATA.dimensionQuestions).forEach(dimension => {
            const questionIndices = SCL90_DATA.dimensionQuestions[dimension];
            // 过滤有效的答案，确保不会出现undefined或null
            const dimensionAnswers = questionIndices
                .map(index => this.testResult.answers[index] || 0)  // 默认为0分
                .filter(answer => typeof answer === 'number');
            
            const dimensionScore = dimensionAnswers.reduce((sum, answer) => sum + answer, 0);
            const validQuestionCount = dimensionAnswers.length;
            const averageScore = validQuestionCount > 0 ? dimensionScore / validQuestionCount : 0;
            
            scores[dimension] = {
                rawScore: dimensionScore,
                averageScore: averageScore,
                questionCount: validQuestionCount,
                severity: this.getSeverityLevel(averageScore)
            };
        });
        
        // 计算总体指标
        const positiveItems = this.testResult.answers.filter(answer => answer >= 3).length;
        const globalSeverityIndex = totalScore / 90; // GSI
        const positiveSymptomTotal = this.testResult.answers.filter(answer => answer >= 2).reduce((sum, answer) => sum + answer, 0);
        const positiveSymptomDistressIndex = positiveSymptomTotal / positiveItems; // PSDI
        
        return {
            scores: scores,
            totalScore: totalScore,
            positiveItems: positiveItems,
            globalSeverityIndex: globalSeverityIndex,
            positiveSymptomDistressIndex: positiveSymptomDistressIndex,
            testDuration: this.testResult.duration,
            startTime: this.testResult.startTime,
            endTime: this.testResult.endTime
        };
    }
    
    // 获取严重程度等级
    getSeverityLevel(score) {
        const levels = SCL90_DATA.scoring.severityLevels;
        
        if (score <= levels.normal.max) {
            return { level: 'normal', label: levels.normal.label, color: levels.normal.color };
        } else if (score <= levels.mild.max) {
            return { level: 'mild', label: levels.mild.label, color: levels.mild.color };
        } else if (score <= levels.moderate.max) {
            return { level: 'moderate', label: levels.moderate.label, color: levels.moderate.color };
        } else {
            return { level: 'severe', label: levels.severe.label, color: levels.severe.color };
        }
    }
    
    // 生成结果解释
    generateInterpretation() {
        const interpretation = {
            overall: this.getOverallInterpretation(),
            dimensions: this.getDimensionInterpretations(),
            recommendations: this.getRecommendations()
        };
        
        return interpretation;
    }
    
    // 获取总体解释
    getOverallInterpretation() {
        const gsi = this.analysis.globalSeverityIndex;
        const positiveItems = this.analysis.positiveItems;
        
        let interpretation = "";
        
        if (gsi < 1.5) {
            interpretation = "您的总体心理健康状况良好，各项指标都在正常范围内。";
        } else if (gsi < 2.5) {
            interpretation = "您的心理健康状况基本正常，但存在一些轻微的症状表现。";
        } else if (gsi < 3.5) {
            interpretation = "您的心理健康状况需要关注，存在中等程度的症状表现。";
        } else {
            interpretation = "您的心理健康状况需要重点关注，存在较严重的症状表现。";
        }
        
        if (positiveItems > 43) {
            interpretation += " 阳性项目数较多，建议寻求专业心理咨询。";
        }
        
        return interpretation;
    }
    
    // 获取各维度解释
    getDimensionInterpretations() {
        const interpretations = {};
        
        Object.keys(this.analysis.scores).forEach(dimension => {
            const score = this.analysis.scores[dimension];
            const dimensionInfo = SCL90_DATA.dimensions[dimension];
            
            let interpretation = "";
            const severity = score.severity;
            
            switch (severity.level) {
                case 'normal':
                    interpretation = `您的${dimensionInfo.name}水平正常，${dimensionInfo.description}。`;
                    break;
                case 'mild':
                    interpretation = `您的${dimensionInfo.name}水平轻度偏高，${dimensionInfo.description}。建议适当关注。`;
                    break;
                case 'moderate':
                    interpretation = `您的${dimensionInfo.name}水平中度偏高，${dimensionInfo.description}。建议寻求专业帮助。`;
                    break;
                case 'severe':
                    interpretation = `您的${dimensionInfo.name}水平严重偏高，${dimensionInfo.description}。强烈建议寻求专业心理咨询。`;
                    break;
            }
            
            interpretations[dimension] = {
                text: interpretation,
                severity: severity,
                score: score.averageScore
            };
        });
        
        return interpretations;
    }
    
    // 获取建议
    getRecommendations() {
        const recommendations = [];
        const highSeverityDimensions = [];
        
        // 找出高严重程度的维度
        Object.keys(this.analysis.scores).forEach(dimension => {
            const score = this.analysis.scores[dimension];
            if (score.severity.level === 'moderate' || score.severity.level === 'severe') {
                highSeverityDimensions.push(dimension);
            }
        });
        
        // 总体建议
        if (this.analysis.globalSeverityIndex < 1.5) {
            recommendations.push("保持良好的生活习惯，定期进行心理健康自评。");
        } else if (this.analysis.globalSeverityIndex < 2.5) {
            recommendations.push("建议适当调整生活方式，增加运动和心理放松活动。");
        } else {
            recommendations.push("建议寻求专业心理咨询师或心理医生的帮助。");
        }
        
        // 针对具体维度的建议
        if (highSeverityDimensions.includes('DEP')) {
            recommendations.push("抑郁症状明显，建议寻求专业心理治疗，保持规律的作息和社交活动。");
        }
        
        if (highSeverityDimensions.includes('ANX')) {
            recommendations.push("焦虑症状明显，建议学习放松技巧，如深呼吸、冥想等。");
        }
        
        if (highSeverityDimensions.includes('SOM')) {
            recommendations.push("躯体化症状明显，建议进行身体检查，同时关注心理健康。");
        }
        
        if (highSeverityDimensions.includes('OBS')) {
            recommendations.push("强迫症状明显，建议寻求认知行为治疗等专业帮助。");
        }
        
        if (highSeverityDimensions.includes('HOS')) {
            recommendations.push("敌对情绪明显，建议学习情绪管理技巧，改善人际关系。");
        }
        
        if (highSeverityDimensions.includes('PHO')) {
            recommendations.push("恐怖症状明显，建议寻求系统脱敏等专业治疗。");
        }
        
        if (highSeverityDimensions.includes('PAR')) {
            recommendations.push("偏执症状明显，建议寻求专业心理评估和治疗。");
        }
        
        if (highSeverityDimensions.includes('PSY')) {
            recommendations.push("精神病性症状明显，建议立即寻求精神科医生的专业评估。");
        }
        
        if (highSeverityDimensions.includes('OTHER')) {
            recommendations.push("附加项症状明显，建议关注相关症状表现并寻求专业评估。");
        }
        
        return recommendations;
    }
    
    // 生成结果HTML
    generateResultHTML() {
        const interpretation = this.generateInterpretation();
        
        // 总体统计
        const overviewHTML = this.generateOverviewHTML();
        
        // 各维度结果
        const dimensionsHTML = this.generateDimensionsHTML(interpretation.dimensions);
        
        // 解释和建议
        const interpretationHTML = this.generateInterpretationHTML(interpretation);
        
        return {
            overview: overviewHTML,
            dimensions: dimensionsHTML,
            interpretation: interpretationHTML
        };
    }
    
    // 生成总体统计HTML
    generateOverviewHTML() {
        // 精简显示关键指标
        const stats = [
            { label: "总分", value: this.analysis.totalScore, description: "(0-450分，分值越高症状越明显)" },
            { label: "总均分", value: this.analysis.globalSeverityIndex.toFixed(2), description: "(0-5分，<1.5正常，1.5-2.5轻度，2.5-3.5中度，>3.5重度)" }
        ];

        // 添加总体评估结论
        let overallAssessment = "";        
        if (this.analysis.globalSeverityIndex < 1.5) {
            overallAssessment = "<div class='overall-assessment normal'>总体心理健康状况良好</div>";
        } else if (this.analysis.globalSeverityIndex < 2.5) {
            overallAssessment = "<div class='overall-assessment mild'>心理健康状况基本正常，存在轻微症状</div>";
        } else if (this.analysis.globalSeverityIndex < 3.5) {
            overallAssessment = "<div class='overall-assessment moderate'>心理健康状况需要关注，存在中等程度症状</div>";
        } else {
            overallAssessment = "<div class='overall-assessment severe'>心理健康状况需要重点关注，存在较严重症状</div>";
        }

        return `
            <div class="overview-container">
                ${overallAssessment}
                <div class="stats-container">
                    ${stats.map(stat => `
                        <div class="stat-card">
                            <div class="stat-value">${stat.value}</div>
                            <div class="stat-label">${stat.label}</div>
                            <div class="stat-description">${stat.description}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // 生成各维度结果HTML
    generateDimensionsHTML(dimensionInterpretations) {
        return Object.keys(dimensionInterpretations).map(dimension => {
            const interpretation = dimensionInterpretations[dimension];
            const dimensionInfo = SCL90_DATA.dimensions[dimension];
            const score = this.analysis.scores[dimension];
            
            return `
                <div class="dimension-item">
                    <div class="dimension-header">
                        <span class="dimension-name">${dimensionInfo.name}</span>
                        <span class="dimension-score" style="color: ${interpretation.severity.color}">
                            ${score.averageScore.toFixed(2)} (${interpretation.severity.label})
                        </span>
                    </div>
                    <div class="dimension-description">${interpretation.text}</div>
                </div>
            `;
        }).join('');
    }
    
    // 生成解释和建议HTML
    generateInterpretationHTML(interpretation) {
        const recommendationsHTML = interpretation.recommendations.map(rec => 
            `<li>${rec}</li>`
        ).join('');
        
        return `
            <div class="interpretation-text">
                <p><strong>总体评估：</strong>${interpretation.overall}</p>
            </div>
            <div class="recommendation-text">
                <h4>专业建议：</h4>
                <ul>${recommendationsHTML}</ul>
            </div>
        `;
    }
}

// 导出结果分析器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ResultAnalyzer;
}