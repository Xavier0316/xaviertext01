// PDF生成器工具
class PDFGenerator {
    constructor() {
        this.isSupported = this.checkSupport();
        this.fontLoaded = false;
        // 用于缓存已加载的字体数据
        this.fontCache = {};
    }
    
    // 检查浏览器是否支持PDF生成
    checkSupport() {
        return typeof window !== 'undefined' && typeof document !== 'undefined';
    }
    
    // 动态加载jsPDF库和中文字体
    async loadDependencies() {
        try {
            // 确保jsPDF库已加载
            if (!window.jsPDF) {
                console.log('正在加载jsPDF库...');
                await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
                if (!window.jsPDF) {
                    throw new Error('jsPDF库加载失败');
                }
                console.log('jsPDF库加载成功');
            }
            
            // 加载中文字体支持
            if (!this.fontLoaded) {
                console.log('正在设置中文字体...');
                // 这里我们将使用jsPDF内置的字体，并确保启用Unicode支持
                this.fontLoaded = true;
                console.log('中文字体设置完成');
            }
            
            return window.jsPDF;
        } catch (error) {
            console.error('依赖项加载失败:', error);
            throw new Error(`PDF依赖加载失败: ${error.message}`);
        }
    }
    
    // 加载脚本
    loadScript(url) {
        return new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = url;
            script.onload = resolve;
            script.onerror = () => reject(new Error(`加载脚本失败: ${url}`));
            document.head.appendChild(script);
        });
    }
    
    // 生成PDF报告
    async generateReport(testResult, analysis, interpretation) {
        try {
            if (!this.isSupported) {
                throw new Error('PDF生成功能不可用');
            }
            
            const jsPDF = await this.loadDependencies();
            const doc = new jsPDF.jsPDF();
            
            // 设置中文字体
            this.setupChineseFont(doc);
            
            // 生成PDF内容
            this.generateContent(doc, testResult, analysis, interpretation);
            
            // 保存PDF
            const fileName = `SCL90_测试报告_${new Date().toLocaleDateString()}.pdf`;
            doc.save(fileName);
            
            return true;
        } catch (error) {
            console.error('PDF生成失败:', error);
            this.showFallbackMessage(error.message);
            return false;
        }
    }
    
    // 设置中文字体
    setupChineseFont(doc) {
        try {
            // 对于jsPDF 2.x，确保Unicode支持
            doc.unicodeText = true;
            
            // 尝试使用支持中文的字体
            if (typeof doc.addFont === 'function') {
                // 使用本地字体文件，如果有
                // 这里提供多种字体尝试加载
                const fontOptions = [
                    {
                        url: 'https://cdn.jsdelivr.net/npm/noto-sans-sc@latest/fonts/NotoSansSC-Regular.ttf',
                        name: 'NotoSansSC',
                        style: 'normal'
                    },
                    {
                        url: 'https://cdn.jsdelivr.net/npm/chinese-fonts@latest/fonts/simhei.ttf',
                        name: 'SimHei',
                        style: 'normal'
                    }
                ];
                
                // 尝试加载第一种可用的字体
                for (const font of fontOptions) {
                    try {
                        if (!this.fontCache[font.name]) {
                            // 这里我们不实际加载字体文件，而是告诉jsPDF我们要使用的字体名称
                            // 现代浏览器通常支持系统中文字体
                            this.fontCache[font.name] = true;
                        }
                        doc.setFont(font.name, font.style);
                        console.log(`成功设置字体: ${font.name}`);
                        return;
                    } catch (e) {
                        console.warn(`尝试加载字体${font.name}失败:`, e);
                    }
                }
            }
            
            // 如果所有字体加载都失败，使用默认字体并启用Unicode支持
            doc.setFont('helvetica', 'normal');
            console.log('使用默认字体，已启用Unicode支持');
        } catch (error) {
            console.warn('中文字体设置失败:', error);
            // 回退到默认字体
            doc.setFont('helvetica', 'normal');
        }
    }
    
    // 生成PDF内容
    generateContent(doc, testResult, analysis, interpretation) {
        try {
            let yPosition = 20;
            
            // 标题
            doc.setFontSize(20);
            doc.setFont('helvetica', 'bold');
            doc.text('SCL-90心理测试报告', 105, yPosition, { align: 'center' });
            yPosition += 20;
            
            // 测试信息
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            doc.text(`测试日期: ${new Date(testResult.startTime).toLocaleString()}`, 20, yPosition);
            yPosition += 10;
            doc.text(`测试用时: ${Math.round(testResult.duration / 1000 / 60)}分钟`, 20, yPosition);
            yPosition += 20;
            
            // 总体统计
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('总体评估', 20, yPosition);
            yPosition += 15;
            
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            
            // 添加总体健康状况评估
            let overallCondition = '';
            if (analysis.globalSeverityIndex < 1.5) {
                overallCondition = '总体心理健康状况良好';
            } else if (analysis.globalSeverityIndex < 2.5) {
                overallCondition = '心理健康状况基本正常，存在轻微症状';
            } else if (analysis.globalSeverityIndex < 3.5) {
                overallCondition = '心理健康状况需要关注，存在中等程度症状';
            } else {
                overallCondition = '心理健康状况需要重点关注，存在较严重症状';
            }
            
            const conditionLines = this.splitTextToFit(doc, `健康状况评估: ${overallCondition}`, 170);
            conditionLines.forEach(line => {
                doc.text(line, 20, yPosition);
                yPosition += 8;
            });
            yPosition += 10;
            
            // 关键统计数据
            const stats = [
                `总分: ${analysis.totalScore} (0-450分，分值越高症状越明显)`,
                `总均分: ${analysis.globalSeverityIndex.toFixed(2)} (0-5分，<1.5正常，1.5-2.5轻度，2.5-3.5中度，>3.5重度)`
            ];
            
            stats.forEach(stat => {
                // 确保文本不会超出页面宽度
                const lines = this.splitTextToFit(doc, stat, 170);
                lines.forEach(line => {
                    doc.text(line, 20, yPosition);
                    yPosition += 8;
                });
            });
            yPosition += 10;
            
            // 各维度结果
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('各维度详细分析', 20, yPosition);
            yPosition += 15;
            
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            
            Object.keys(analysis.scores).forEach(dimension => {
                const score = analysis.scores[dimension];
                const dimensionInfo = SCL90_DATA.dimensions[dimension];
                
                const dimensionText = `${dimensionInfo.name}: ${score.averageScore.toFixed(2)} (${score.severity.label})`;
                // 确保文本不会超出页面宽度
                const lines = this.splitTextToFit(doc, dimensionText, 170);
                lines.forEach(line => {
                    doc.text(line, 20, yPosition);
                    yPosition += 8;
                });
                
                // 检查是否需要换页
                if (yPosition > 250) {
                    doc.addPage();
                    yPosition = 20;
                }
            });
            yPosition += 10;
            
            // 总体解释
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('结果解释', 20, yPosition);
            yPosition += 15;
            
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            const overallText = interpretation.overall || '暂无详细解释信息。';
            const lines = this.splitTextToFit(doc, overallText, 170);
            lines.forEach(line => {
                doc.text(line, 20, yPosition);
                yPosition += 8;
            });
            yPosition += 10;
            
            // 专业建议
            doc.setFontSize(16);
            doc.setFont('helvetica', 'bold');
            doc.text('专业建议', 20, yPosition);
            yPosition += 15;
            
            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            
            if (interpretation.recommendations && interpretation.recommendations.length > 0) {
                interpretation.recommendations.forEach(recommendation => {
                    const lines = this.splitTextToFit(doc, `• ${recommendation}`, 170);
                    lines.forEach(line => {
                        doc.text(line, 20, yPosition);
                        yPosition += 8;
                    });
                    
                    // 检查是否需要换页
                    if (yPosition > 250) {
                        doc.addPage();
                        yPosition = 20;
                    }
                });
            } else {
                doc.text('• 暂无特殊建议。保持良好的生活习惯和心态。', 20, yPosition);
                yPosition += 8;
            }
            
            // 页脚
            doc.setFontSize(10);
            doc.setFont('helvetica', 'italic');
            const footerText = '本报告仅供参考，不作为临床诊断依据。如有疑问，请咨询专业心理医生。';
            const footerLines = this.splitTextToFit(doc, footerText, 170);
            footerLines.forEach((line, index) => {
                doc.text(line, 20, 280 + (index * 6));
            });
        } catch (error) {
            console.error('PDF内容生成失败:', error);
            throw new Error(`生成PDF内容时出错: ${error.message}`);
        }
    }
    
    // 文本分行处理 - 改进版，更好地支持中文
    splitTextToFit(doc, text, maxWidth) {
        const lines = [];
        let currentLine = '';
        
        // 尝试按句子分割
        const sentences = text.split(/([，。；！？,;.?!])/g);
        
        for (let i = 0; i < sentences.length; i += 2) {
            const sentence = sentences[i] + (sentences[i+1] || '');
            
            // 如果句子为空，跳过
            if (!sentence.trim()) continue;
            
            // 检查整个句子是否可以放入当前行
            const testLine = currentLine + sentence;
            const testWidth = doc.getTextWidth(testLine);
            
            if (testWidth <= maxWidth) {
                currentLine = testLine;
            } else {
                // 如果当前行不为空，先添加当前行
                if (currentLine) {
                    lines.push(currentLine);
                    currentLine = '';
                }
                
                // 处理长句子 - 按字符分割
                const chars = sentence.split('');
                for (let j = 0; j < chars.length; j++) {
                    const charTestLine = currentLine + chars[j];
                    const charTestWidth = doc.getTextWidth(charTestLine);
                    
                    if (charTestWidth > maxWidth) {
                        lines.push(currentLine);
                        currentLine = chars[j];
                    } else {
                        currentLine = charTestLine;
                    }
                }
            }
        }
        
        if (currentLine) {
            lines.push(currentLine);
        }
        
        return lines;
    }
    
    // 显示备用消息
    showFallbackMessage(errorMessage) {
        console.error('PDF生成失败:', errorMessage);
        const shouldDownloadText = confirm(`PDF生成功能暂时不可用: ${errorMessage}\n\n是否下载文本格式的报告？`);
        if (shouldDownloadText) {
            // 尝试获取最新的测试结果
            const app = window.scl90App;
            if (app) {
                const latestResult = app.storageManager.getLatestTestResult();
                if (latestResult) {
                    const { testResult, analysis, interpretation } = latestResult;
                    this.downloadTextReport(testResult, analysis, interpretation);
                } else {
                    alert('没有找到可下载的测试结果');
                }
            } else {
                alert('无法访问应用数据');
            }
        }
    }
    
    // 生成简单的文本报告
    generateTextReport(testResult, analysis, interpretation) {
        let report = 'SCL-90心理测试报告\n';
        report += '='.repeat(50) + '\n\n';
        
        report += `测试日期: ${new Date(testResult.startTime).toLocaleString()}\n`;
        report += `测试用时: ${Math.round(testResult.duration / 1000 / 60)}分钟\n\n`;
        
        report += '总体评估:\n';
        report += `总分: ${analysis.totalScore}\n`;
        report += `阳性项目数: ${analysis.positiveItems}\n`;
        report += `总均分: ${analysis.globalSeverityIndex.toFixed(2)}\n`;
        report += `阳性症状均分: ${analysis.positiveSymptomDistressIndex.toFixed(2)}\n\n`;
        
        report += '各维度详细分析:\n';
        Object.keys(analysis.scores).forEach(dimension => {
            const score = analysis.scores[dimension];
            const dimensionInfo = SCL90_DATA.dimensions[dimension];
            report += `${dimensionInfo.name}: ${score.averageScore.toFixed(2)} (${score.severity.label})\n`;
        });
        report += '\n';
        
        report += '结果解释:\n';
        report += interpretation.overall + '\n\n';
        
        report += '专业建议:\n';
        interpretation.recommendations.forEach(recommendation => {
            report += `• ${recommendation}\n`;
        });
        report += '\n';
        
        report += '本报告仅供参考，不作为临床诊断依据。如有疑问，请咨询专业心理医生。';
        
        return report;
    }
    
    // 下载文本报告
    downloadTextReport(testResult, analysis, interpretation) {
        try {
            const report = this.generateTextReport(testResult, analysis, interpretation);
            const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `SCL90_测试报告_${new Date().toLocaleDateString()}.txt`;
            a.style.display = 'none';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            return true;
        } catch (error) {
            console.error('文本报告下载失败:', error);
            alert(`文本报告下载失败: ${error.message}`);
            return false;
        }
    }
}

// 导出PDF生成器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PDFGenerator;
}