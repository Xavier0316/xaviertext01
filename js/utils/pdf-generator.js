// PDF生成器工具
class PDFGenerator {
    constructor() {
        this.isSupported = this.checkSupport();
    }
    
    // 检查浏览器是否支持PDF生成
    checkSupport() {
        return typeof window !== 'undefined' && 
               (window.jsPDF || this.loadJSPDF());
    }
    
    // 动态加载jsPDF库
    loadJSPDF() {
        return new Promise((resolve, reject) => {
            if (window.jsPDF) {
                resolve(window.jsPDF);
                return;
            }
            
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
            script.onload = () => resolve(window.jsPDF);
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }
    
    // 生成PDF报告
    async generateReport(testResult, analysis, interpretation) {
        try {
            if (!this.isSupported) {
                throw new Error('PDF生成功能不可用');
            }
            
            const jsPDF = window.jsPDF || await this.loadJSPDF();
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
            this.showFallbackMessage();
            return false;
        }
    }
    
    // 设置中文字体
    setupChineseFont(doc) {
        try {
            // 尝试使用内置的中文字体
            doc.setFont('helvetica');
        } catch (error) {
            console.warn('中文字体设置失败，使用默认字体');
        }
    }
    
    // 生成PDF内容
    generateContent(doc, testResult, analysis, interpretation) {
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
        const stats = [
            `总分: ${analysis.totalScore}`,
            `阳性项目数: ${analysis.positiveItems}`,
            `总均分: ${analysis.globalSeverityIndex.toFixed(2)}`,
            `阳性症状均分: ${analysis.positiveSymptomDistressIndex.toFixed(2)}`
        ];
        
        stats.forEach(stat => {
            doc.text(stat, 20, yPosition);
            yPosition += 8;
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
            doc.text(dimensionText, 20, yPosition);
            yPosition += 8;
            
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
        const overallText = interpretation.overall;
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
        
        // 页脚
        doc.setFontSize(10);
        doc.setFont('helvetica', 'italic');
        doc.text('本报告仅供参考，不作为临床诊断依据。如有疑问，请咨询专业心理医生。', 20, 280);
    }
    
    // 文本分行处理
    splitTextToFit(doc, text, maxWidth) {
        const words = text.split('');
        const lines = [];
        let currentLine = '';
        
        for (let i = 0; i < words.length; i++) {
            const testLine = currentLine + words[i];
            const testWidth = doc.getTextWidth(testLine);
            
            if (testWidth > maxWidth && currentLine !== '') {
                lines.push(currentLine);
                currentLine = words[i];
            } else {
                currentLine = testLine;
            }
        }
        
        if (currentLine !== '') {
            lines.push(currentLine);
        }
        
        return lines;
    }
    
    // 显示备用消息
    showFallbackMessage() {
        alert('PDF生成功能暂时不可用。您可以复制页面内容或截图保存测试结果。');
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
        const report = this.generateTextReport(testResult, analysis, interpretation);
        const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `SCL90_测试报告_${new Date().toLocaleDateString()}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
}

// 导出PDF生成器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PDFGenerator;
} 