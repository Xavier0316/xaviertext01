// 存储管理工具
class StorageManager {
    constructor() {
        this.storageKey = 'scl90_test_data';
        this.resultsKey = 'scl90_test_results';
        this.settingsKey = 'scl90_settings';
    }
    
    // 检查本地存储是否可用
    isStorageAvailable() {
        try {
            const test = '__storage_test__';
            localStorage.setItem(test, test);
            localStorage.removeItem(test);
            return true;
        } catch (e) {
            return false;
        }
    }
    
    // 保存测试进度
    saveTestProgress(testEngine) {
        if (!this.isStorageAvailable()) {
            console.warn('本地存储不可用，无法保存测试进度');
            return false;
        }
        
        try {
            const progressData = {
                answers: testEngine.answers,
                currentQuestionIndex: testEngine.currentQuestionIndex,
                startTime: testEngine.startTime,
                lastSaved: new Date().toISOString()
            };
            
            localStorage.setItem(this.storageKey, JSON.stringify(progressData));
            return true;
        } catch (error) {
            console.error('保存测试进度失败:', error);
            return false;
        }
    }
    
    // 加载测试进度
    loadTestProgress() {
        if (!this.isStorageAvailable()) {
            return null;
        }
        
        try {
            const savedData = localStorage.getItem(this.storageKey);
            if (savedData) {
                return JSON.parse(savedData);
            }
        } catch (error) {
            console.error('加载测试进度失败:', error);
        }
        
        return null;
    }
    
    // 清除测试进度
    clearTestProgress() {
        if (this.isStorageAvailable()) {
            localStorage.removeItem(this.storageKey);
        }
    }
    
    // 保存测试结果
    saveTestResult(testResult, analysis, interpretation) {
        if (!this.isStorageAvailable()) {
            console.warn('本地存储不可用，无法保存测试结果');
            return false;
        }
        
        try {
            const resultData = {
                testResult: testResult,
                analysis: analysis,
                interpretation: interpretation,
                savedAt: new Date().toISOString()
            };
            
            // 获取现有结果
            const existingResults = this.getTestResults();
            existingResults.push(resultData);
            
            // 只保留最近10次的结果
            if (existingResults.length > 10) {
                existingResults.splice(0, existingResults.length - 10);
            }
            
            localStorage.setItem(this.resultsKey, JSON.stringify(existingResults));
            return true;
        } catch (error) {
            console.error('保存测试结果失败:', error);
            return false;
        }
    }
    
    // 获取所有测试结果
    getTestResults() {
        if (!this.isStorageAvailable()) {
            return [];
        }
        
        try {
            const savedResults = localStorage.getItem(this.resultsKey);
            if (savedResults) {
                return JSON.parse(savedResults);
            }
        } catch (error) {
            console.error('获取测试结果失败:', error);
        }
        
        return [];
    }
    
    // 获取最新的测试结果
    getLatestTestResult() {
        const results = this.getTestResults();
        return results.length > 0 ? results[results.length - 1] : null;
    }
    
    // 删除指定的测试结果
    deleteTestResult(index) {
        if (!this.isStorageAvailable()) {
            return false;
        }
        
        try {
            const results = this.getTestResults();
            if (index >= 0 && index < results.length) {
                results.splice(index, 1);
                localStorage.setItem(this.resultsKey, JSON.stringify(results));
                return true;
            }
        } catch (error) {
            console.error('删除测试结果失败:', error);
        }
        
        return false;
    }
    
    // 清除所有测试结果
    clearAllTestResults() {
        if (this.isStorageAvailable()) {
            localStorage.removeItem(this.resultsKey);
        }
    }
    
    // 保存用户设置
    saveSettings(settings) {
        if (!this.isStorageAvailable()) {
            return false;
        }
        
        try {
            localStorage.setItem(this.settingsKey, JSON.stringify(settings));
            return true;
        } catch (error) {
            console.error('保存设置失败:', error);
            return false;
        }
    }
    
    // 获取用户设置
    getSettings() {
        if (!this.isStorageAvailable()) {
            return this.getDefaultSettings();
        }
        
        try {
            const savedSettings = localStorage.getItem(this.settingsKey);
            if (savedSettings) {
                return { ...this.getDefaultSettings(), ...JSON.parse(savedSettings) };
            }
        } catch (error) {
            console.error('获取设置失败:', error);
        }
        
        return this.getDefaultSettings();
    }
    
    // 获取默认设置
    getDefaultSettings() {
        return {
            autoSave: true,
            showProgress: true,
            enableKeyboard: true,
            theme: 'light',
            language: 'zh-CN'
        };
    }
    
    // 导出所有数据
    exportAllData() {
        if (!this.isStorageAvailable()) {
            return null;
        }
        
        try {
            const data = {
                progress: this.loadTestProgress(),
                results: this.getTestResults(),
                settings: this.getSettings(),
                exportDate: new Date().toISOString()
            };
            
            return data;
        } catch (error) {
            console.error('导出数据失败:', error);
            return null;
        }
    }
    
    // 导入数据
    importData(data) {
        if (!this.isStorageAvailable()) {
            return false;
        }
        
        try {
            if (data.progress) {
                localStorage.setItem(this.storageKey, JSON.stringify(data.progress));
            }
            
            if (data.results) {
                localStorage.setItem(this.resultsKey, JSON.stringify(data.results));
            }
            
            if (data.settings) {
                localStorage.setItem(this.settingsKey, JSON.stringify(data.settings));
            }
            
            return true;
        } catch (error) {
            console.error('导入数据失败:', error);
            return false;
        }
    }
    
    // 获取存储使用情况
    getStorageUsage() {
        if (!this.isStorageAvailable()) {
            return { used: 0, available: 0, percentage: 0 };
        }
        
        try {
            let used = 0;
            const keys = [this.storageKey, this.resultsKey, this.settingsKey];
            
            keys.forEach(key => {
                const item = localStorage.getItem(key);
                if (item) {
                    used += item.length * 2; // UTF-16编码，每个字符2字节
                }
            });
            
            // 估算可用空间（通常5-10MB）
            const available = 5 * 1024 * 1024; // 5MB
            const percentage = (used / available) * 100;
            
            return {
                used: used,
                available: available,
                percentage: percentage
            };
        } catch (error) {
            console.error('获取存储使用情况失败:', error);
            return { used: 0, available: 0, percentage: 0 };
        }
    }
    
    // 清理过期数据
    cleanupOldData() {
        if (!this.isStorageAvailable()) {
            return;
        }
        
        try {
            const results = this.getTestResults();
            const now = new Date();
            const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            
            // 删除30天前的测试结果
            const filteredResults = results.filter(result => {
                const savedAt = new Date(result.savedAt);
                return savedAt > thirtyDaysAgo;
            });
            
            if (filteredResults.length !== results.length) {
                localStorage.setItem(this.resultsKey, JSON.stringify(filteredResults));
                console.log(`清理了 ${results.length - filteredResults.length} 条过期数据`);
            }
        } catch (error) {
            console.error('清理过期数据失败:', error);
        }
    }
}

// 导出存储管理器
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StorageManager;
} 