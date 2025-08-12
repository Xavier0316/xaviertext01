// 测试引擎组件
class TestEngine {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = new Array(SCL90_DATA.questions.length).fill(null);
        this.isCompleted = false;
        this.startTime = null;
        this.endTime = null;
        
        this.initializeElements();
        this.bindEvents();
    }
    
    initializeElements() {
        this.elements = {
            questionText: document.getElementById('question-text'),
            options: document.querySelectorAll('input[name="answer"]'),
            progressFill: document.getElementById('progress-fill'),
            progressText: document.getElementById('progress-text'),
            prevBtn: document.getElementById('prev-btn'),
            nextBtn: document.getElementById('next-btn'),
            submitBtn: document.getElementById('submit-test')
        };
    }
    
    bindEvents() {
        // 选项选择事件
        this.elements.options.forEach(option => {
            option.addEventListener('change', () => {
                this.saveAnswer();
                this.updateNavigationButtons();
                
                // 自动跳转到下一题（延迟500ms）
                setTimeout(() => {
                    this.autoNextQuestion();
                }, 500);
            });
        });
        
        // 导航按钮事件
        this.elements.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.elements.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.elements.submitBtn.addEventListener('click', () => this.submitTest());
        
        // 键盘导航
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                this.previousQuestion();
            } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                this.nextQuestion();
            } else if (e.key >= '1' && e.key <= '5') {
                e.preventDefault();
                const optionIndex = parseInt(e.key) - 1;
                this.elements.options[optionIndex].checked = true;
                this.saveAnswer();
                this.updateNavigationButtons();
                
                // 键盘选择后也自动跳转
                setTimeout(() => {
                    this.autoNextQuestion();
                }, 500);
            }
        });
    }
    
    // 自动跳转到下一题
    autoNextQuestion() {
        // 检查是否启用了自动跳转
        const autoNextEnabled = document.getElementById('auto-next')?.checked ?? true;
        
        // 如果启用了自动跳转，且不是最后一题且有答案，自动跳转
        if (autoNextEnabled && 
            this.currentQuestionIndex < SCL90_DATA.questions.length - 1 && 
            this.answers[this.currentQuestionIndex] !== null) {
            this.nextQuestion();
        }
    }
    
    startTest() {
        // 对题目按照ID进行排序
        this.sortedQuestions = [...SCL90_DATA.questions].sort((a, b) => a.id - b.id);
        this.currentQuestionIndex = 0;
        this.answers = new Array(this.sortedQuestions.length).fill(null);
        this.isCompleted = false;
        this.startTime = new Date();
        this.showQuestion();
        this.updateProgress();
        this.updateNavigationButtons();
    }
    
    showQuestion() {
        const question = this.sortedQuestions[this.currentQuestionIndex];
        // 保存当前问题ID供其他方法使用
        this.currentQuestionId = question.id;
        // 显示题目ID作为题号
        this.elements.questionText.textContent = `${question.id}. ${question.text}`;
        
        // 恢复之前的答案
        this.elements.options.forEach((option, index) => {
            option.checked = this.answers[this.currentQuestionIndex] === (index + 1);
        });
    }
    
    saveAnswer() {
        const selectedOption = document.querySelector('input[name="answer"]:checked');
        if (selectedOption) {
            this.answers[this.currentQuestionIndex] = parseInt(selectedOption.value);
        }
    }
    
    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.sortedQuestions.length) * 100;
        this.elements.progressFill.style.width = `${progress}%`;
        // 因为已经排序，当前位置就是currentQuestionIndex + 1
        this.elements.progressText.textContent = `${this.currentQuestionIndex + 1} / ${this.sortedQuestions.length}`;
    }
    
    updateNavigationButtons() {
        // 上一题按钮
        this.elements.prevBtn.disabled = this.currentQuestionIndex === 0;
        
        // 下一题/提交按钮
        const hasAnswer = this.answers[this.currentQuestionIndex] !== null;
        this.elements.nextBtn.disabled = !hasAnswer;
        
        // 显示提交按钮（最后一题且有答案）
        if (this.currentQuestionIndex === SCL90_DATA.questions.length - 1 && hasAnswer) {
            this.elements.nextBtn.style.display = 'none';
            this.elements.submitBtn.style.display = 'inline-block';
        } else {
            this.elements.nextBtn.style.display = 'inline-block';
            this.elements.submitBtn.style.display = 'none';
        }
    }
    
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.saveAnswer();
            this.currentQuestionIndex--;
            this.showQuestion();
            this.updateProgress();
            this.updateNavigationButtons();
        }
    }
    
    nextQuestion() {
        if (this.answers[this.currentQuestionIndex] !== null) {
            this.saveAnswer();
            if (this.currentQuestionIndex < SCL90_DATA.questions.length - 1) {
                this.currentQuestionIndex++;
                this.showQuestion();
                this.updateProgress();
                this.updateNavigationButtons();
            }
        }
    }
    
    submitTest() {
        this.saveAnswer();
        
        // 检查是否所有题目都已回答
        const unansweredCount = this.answers.filter(answer => answer === null).length;
        if (unansweredCount > 0) {
            alert(`还有 ${unansweredCount} 道题目未回答，请完成所有题目后再提交。`);
            return;
        }
        
        this.endTime = new Date();
        this.isCompleted = true;
        
        // 保存测试结果
        const testResult = {
            answers: this.answers,
            startTime: this.startTime,
            endTime: this.endTime,
            duration: this.endTime - this.startTime
        };
        
        // 触发测试完成事件
        const event = new CustomEvent('testCompleted', { detail: testResult });
        document.dispatchEvent(event);
    }
    
    // 获取测试结果
    getTestResult() {
        if (!this.isCompleted) {
            return null;
        }
        
        return {
            answers: this.answers,
            startTime: this.startTime,
            endTime: this.endTime,
            duration: this.endTime - this.startTime
        };
    }
    
    // 重置测试
    reset() {
        this.currentQuestionIndex = 0;
        // 确保使用排序后的题目数组长度
        this.answers = new Array(this.sortedQuestions?.length || SCL90_DATA.questions.length).fill(null);
        this.isCompleted = false;
        this.startTime = null;
        this.endTime = null;
        
        // 清除选项
        this.elements.options.forEach(option => {
            option.checked = false;
        });
    }
    
    // 检查是否有未完成的测试
    hasIncompleteTest() {
        return this.answers.some(answer => answer !== null) && !this.isCompleted;
    }
    
    // 继续未完成的测试
    continueTest() {
        // 找到第一个未回答的题目
        const firstUnanswered = this.answers.findIndex(answer => answer === null);
        if (firstUnanswered !== -1) {
            this.currentQuestionIndex = firstUnanswered;
        } else {
            this.currentQuestionIndex = 0;
        }
        
        this.showQuestion();
        this.updateProgress();
        this.updateNavigationButtons();
    }
}

// 导出测试引擎
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TestEngine;
}