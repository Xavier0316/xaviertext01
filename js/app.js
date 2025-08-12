// 主应用类
class SCL90App {
    constructor() {
        this.testEngine = null;
        this.resultAnalyzer = null;
        this.pdfGenerator = null;
        this.storageManager = null;
        this.currentScreen = 'welcome';
        
        this.initializeComponents();
        this.bindEvents();
        this.checkForIncompleteTest();
    }
    
    // 初始化组件
    initializeComponents() {
        this.testEngine = new TestEngine();
        this.resultAnalyzer = new ResultAnalyzer();
        this.pdfGenerator = new PDFGenerator();
        this.storageManager = new StorageManager();
    }
    
    // 绑定事件
    bindEvents() {
        // 开始测试按钮
        document.getElementById('start-test').addEventListener('click', () => {
            this.startTest();
        });
        
        // 重新测试按钮
        document.getElementById('retake-test').addEventListener('click', () => {
            this.retakeTest();
        });
        
        // 其他量表测试按钮
        document.getElementById('other-tests').addEventListener('click', () => {
            this.showOtherTests();
        });
        
        // 返回SCL-90按钮
        document.getElementById('back-to-scl90').addEventListener('click', () => {
            // 检查是否有保存的测试结果
            const latestResult = this.storageManager.getLatestTestResult();
            if (latestResult) {
                // 有测试结果，显示结果界面
                const { testResult, analysis, interpretation } = latestResult;
                // 确保resultAnalyzer有测试结果数据
                this.resultAnalyzer.analyzeResult(testResult);
                this.displayResults(analysis, interpretation);
                this.showResultScreen();
            } else {
                // 没有测试结果，显示欢迎界面
                this.showWelcomeScreen();
            }
        });
        
        // 下载PDF按钮
        document.getElementById('download-pdf').addEventListener('click', () => {
            this.downloadPDF();
        });
        
        // 分享按钮
        document.getElementById('share-test').addEventListener('click', () => {
            this.shareTest();
        });
        
        // 其他量表卡片点击事件
        document.querySelectorAll('.test-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (e.target.tagName === 'BUTTON') {
                    const testType = card.dataset.test;
                    this.startOtherTest(testType);
                }
            });
        });
        
        // 测试完成事件
        document.addEventListener('testCompleted', (e) => {
            this.handleTestCompleted(e.detail);
        });
        
        // 页面可见性变化事件（自动保存）
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.testEngine && this.testEngine.hasIncompleteTest()) {
                this.storageManager.saveTestProgress(this.testEngine);
            }
        });
        
        // 页面卸载前保存进度
        window.addEventListener('beforeunload', () => {
            if (this.testEngine && this.testEngine.hasIncompleteTest()) {
                this.storageManager.saveTestProgress(this.testEngine);
            }
        });
    }
    
    // 检查是否有未完成的测试
    checkForIncompleteTest() {
        const savedProgress = this.storageManager.loadTestProgress();
        if (savedProgress) {
            const lastSaved = new Date(savedProgress.lastSaved);
            const now = new Date();
            const hoursDiff = (now - lastSaved) / (1000 * 60 * 60);
            
            // 如果保存时间在24小时内，询问是否继续
            if (hoursDiff < 24) {
                this.showContinueTestDialog(savedProgress);
            } else {
                // 清除过期的进度
                this.storageManager.clearTestProgress();
            }
        }
    }
    
    // 显示继续测试对话框
    showContinueTestDialog(savedProgress) {
        const shouldContinue = confirm('检测到您有未完成的测试，是否继续？');
        if (shouldContinue) {
            this.continueTest(savedProgress);
        } else {
            this.storageManager.clearTestProgress();
        }
    }
    
    // 继续未完成的测试
    continueTest(savedProgress) {
        this.testEngine.answers = savedProgress.answers;
        this.testEngine.currentQuestionIndex = savedProgress.currentQuestionIndex;
        this.testEngine.startTime = new Date(savedProgress.startTime);
        this.testEngine.isCompleted = false;
        
        this.showTestScreen();
        this.testEngine.showQuestion();
        this.testEngine.updateProgress();
        this.testEngine.updateNavigationButtons();
    }
    
    // 开始测试
    startTest() {
        this.testEngine.reset();
        this.testEngine.startTest();
        this.showTestScreen();
    }
    
    // 重新测试
    retakeTest() {
        this.testEngine.reset();
        this.storageManager.clearTestProgress();
        this.showWelcomeScreen();
    }
    
    // 显示测试屏幕
    showTestScreen() {
        this.hideAllScreens();
        document.getElementById('test-screen').classList.add('active');
        this.currentScreen = 'test';
    }
    
    // 显示欢迎屏幕
    showWelcomeScreen() {
        this.hideAllScreens();
        document.getElementById('welcome-screen').classList.add('active');
        this.currentScreen = 'welcome';
    }
    
    // 显示结果屏幕
    showResultScreen() {
        this.hideAllScreens();
        document.getElementById('result-screen').classList.add('active');
        this.currentScreen = 'result';
    }
    
    // 显示其他量表选择屏幕
    showOtherTests() {
        this.hideAllScreens();
        document.getElementById('other-tests-screen').classList.add('active');
        this.currentScreen = 'other-tests';
    }
    
    // 隐藏所有屏幕
    hideAllScreens() {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
    }
    
    // 处理测试完成
    handleTestCompleted(testResult) {
        // 分析结果
        const analysis = this.resultAnalyzer.analyzeResult(testResult);
        const interpretation = this.resultAnalyzer.generateInterpretation();
        
        // 保存结果
        this.storageManager.saveTestResult(testResult, analysis, interpretation);
        
        // 清除进度
        this.storageManager.clearTestProgress();
        
        // 显示结果
        this.displayResults(analysis, interpretation);
        this.showResultScreen();
    }
    
    // 显示结果
    displayResults(analysis, interpretation) {
        const resultHTML = this.resultAnalyzer.generateResultHTML();
        
        // 更新总体统计
        document.getElementById('overview-stats').innerHTML = resultHTML.overview;
        
        // 更新各维度结果
        document.getElementById('dimension-results').innerHTML = resultHTML.dimensions;
        
        // 更新解释和建议
        document.getElementById('interpretation-text').innerHTML = resultHTML.interpretation;
    }
    
    // 下载PDF报告
    async downloadPDF() {
        const latestResult = this.storageManager.getLatestTestResult();
        if (!latestResult) {
            alert('没有可下载的测试结果');
            return;
        }
        
        const { testResult, analysis, interpretation } = latestResult;
        
        // 尝试生成PDF
        const success = await this.pdfGenerator.generateReport(testResult, analysis, interpretation);
        
        if (!success) {
            // 如果PDF生成失败，提供文本报告下载
            const shouldDownloadText = confirm('PDF生成失败，是否下载文本格式的报告？');
            if (shouldDownloadText) {
                this.pdfGenerator.downloadTextReport(testResult, analysis, interpretation);
            }
        }
    }
    
    // 开始其他量表测试
    startOtherTest(testType) {
        // 这里可以扩展其他量表的实现
        const testInfo = {
            sas: { name: '焦虑自评量表 (SAS)', questions: 20 },
            sds: { name: '抑郁自评量表 (SDS)', questions: 20 },
            hamd: { name: '汉密尔顿抑郁量表 (HAMD)', questions: 17 },
            gad7: { name: '广泛性焦虑障碍量表 (GAD-7)', questions: 7 }
        };
        
        const test = testInfo[testType];
        if (test) {
            alert(`${test.name}功能正在开发中，敬请期待！\n该量表包含${test.questions}个问题。`);
        }
    }
    
    // 获取应用状态
    getAppState() {
        return {
            currentScreen: this.currentScreen,
            hasIncompleteTest: this.testEngine ? this.testEngine.hasIncompleteTest() : false,
            storageAvailable: this.storageManager.isStorageAvailable(),
            storageUsage: this.storageManager.getStorageUsage()
        };
    }
    
    // 重置应用
    reset() {
        this.testEngine.reset();
        this.storageManager.clearTestProgress();
        this.storageManager.clearAllTestResults();
        this.showWelcomeScreen();
    }
    
    // 导出数据
    exportData() {
        const data = this.storageManager.exportAllData();
        if (data) {
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `scl90_data_${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            return true;
        }
        return false;
    }
    
    // 导入数据
    importData(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    const success = this.storageManager.importData(data);
                    if (success) {
                        resolve(true);
                    } else {
                        reject(new Error('导入失败'));
                    }
                } catch (error) {
                    reject(error);
                }
            };
            reader.onerror = reject;
            reader.readAsText(file);
        });
    }
    
    // 分享测试
    shareTest() {
        console.log('分享功能被调用');
        const currentUrl = window.location.href;
        const shareText = '我发现了一个专业的SCL-90心理测试系统，可以评估心理健康状况，快来试试吧！';

        // 直接使用备用分享方法（暂时禁用原生分享API）
        this.fallbackShare(currentUrl, shareText);
    }
    
    // 备用分享方法
    fallbackShare(url, text) {
        console.log('备用分享方法被调用');
        // 创建分享对话框
        const shareDialog = document.createElement('div');
        shareDialog.className = 'share-dialog';
        // 确保对话框显示在最上层
        shareDialog.style.zIndex = '9999';
        shareDialog.style.position = 'fixed';
        shareDialog.style.top = '0';
        shareDialog.style.left = '0';
        shareDialog.style.width = '100%';
        shareDialog.style.height = '100%';
        shareDialog.style.backgroundColor = 'rgba(0, 0, 0, 0.5)';
        shareDialog.style.display = 'flex';
        shareDialog.style.justifyContent = 'center';
        shareDialog.style.alignItems = 'center';
        shareDialog.innerHTML = `
            <div class="share-content">
                <h3>分享给朋友</h3>
                <p>${text}</p>
                <div class="share-url">
                    <input type="text" value="${url}" readonly id="share-url-input">
                    <button class="btn btn-primary" id="copy-share-url">复制链接</button>
                </div>
                <div class="share-buttons">
                    <button class="btn btn-success" id="share-to-wechat">微信分享</button>
                    <button class="btn btn-primary" id="share-to-qq">QQ分享</button>
                    <button class="btn btn-secondary" id="generate-qrcode">生成二维码</button>
                </div>
                <button class="btn btn-secondary" id="close-share-dialog">关闭</button>
            </div>
        `;

        // 添加到文档前先检查是否已存在分享对话框
        const existingDialog = document.querySelector('.share-dialog');
        if (existingDialog) {
            document.body.removeChild(existingDialog);
        }

        document.body.appendChild(shareDialog);
        console.log('分享对话框已添加到页面');

        // 绑定事件
        const copyBtn = shareDialog.querySelector('#copy-share-url');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                const input = document.getElementById('share-url-input');
                if (input) {
                    input.select();
                    document.execCommand('copy');
                    alert('链接已复制到剪贴板！');
                }
            });
        }

        const wechatBtn = shareDialog.querySelector('#share-to-wechat');
        if (wechatBtn) {
            wechatBtn.addEventListener('click', () => {
                alert('请复制链接，然后在微信中粘贴分享给朋友');
            });
        }

        const qqBtn = shareDialog.querySelector('#share-to-qq');
        if (qqBtn) {
            qqBtn.addEventListener('click', () => {
                const qqUrl = `http://connect.qq.com/widget/shareqq/index.html?url=${encodeURIComponent(url)}&title=${encodeURIComponent('SCL-90心理测试量表')}&desc=${encodeURIComponent(text)}`;
                window.open(qqUrl, '_blank');
            });
        }

        const qrBtn = shareDialog.querySelector('#generate-qrcode');
        if (qrBtn) {
            qrBtn.addEventListener('click', () => {
                const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
                window.open(qrUrl, '_blank');
            });
        }

        const closeBtn = shareDialog.querySelector('#close-share-dialog');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                document.body.removeChild(shareDialog);
            });
        }

        // 点击对话框外部关闭
        shareDialog.addEventListener('click', (e) => {
            if (e.target === shareDialog) {
                document.body.removeChild(shareDialog);
            }
        });
    }
}

// 应用初始化
document.addEventListener('DOMContentLoaded', () => {
    // 创建应用实例
    window.scl90App = new SCL90App();
    
    // 清理过期数据
    window.scl90App.storageManager.cleanupOldData();
    
    console.log('SCL-90心理测试应用已启动');
});

// 错误处理
window.addEventListener('error', (e) => {
    console.error('应用错误:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('未处理的Promise错误:', e.reason);
});