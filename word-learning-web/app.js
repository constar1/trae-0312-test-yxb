// 单词数据库
const words = [
    { english: 'apple', chinese: '苹果' },
    { english: 'banana', chinese: '香蕉' },
    { english: 'orange', chinese: '橙子' },
    { english: 'book', chinese: '书' },
    { english: 'computer', chinese: '电脑' },
    { english: 'water', chinese: '水' },
    { english: 'school', chinese: '学校' },
    { english: 'teacher', chinese: '老师' },
    { english: 'student', chinese: '学生' },
    { english: 'food', chinese: '食物' }
];

// 游戏状态
let currentWordIndex = 0;
let correctCount = 0;
let totalAttempts = 0;
let learnedCount = 0;

// 获取页面元素
const currentWordElement = document.getElementById('current-word');
const answerInput = document.getElementById('answer-input');
const submitBtn = document.getElementById('submit-btn');
const feedbackElement = document.getElementById('feedback');
const videoContainer = document.getElementById('video-container');
const rewardVideo = document.getElementById('reward-video');
const nextWordBtn = document.getElementById('next-word-btn');
const learnedCountElement = document.getElementById('learned-count');
const accuracyElement = document.getElementById('accuracy');

// 初始化游戏
function initGame() {
    loadNewWord();
    updateStats();
}

// 加载新单词
function loadNewWord() {
    if (currentWordIndex >= words.length) {
        currentWordIndex = 0;
    }
    
    currentWordElement.textContent = words[currentWordIndex].english;
    answerInput.value = '';
    answerInput.focus();
    feedbackElement.style.display = 'none';
    feedbackElement.className = 'feedback';
    videoContainer.style.display = 'none';
    
    submitBtn.disabled = false;
    answerInput.disabled = false;
}

// 检查答案
function checkAnswer() {
    const userAnswer = answerInput.value.trim();
    const correctAnswer = words[currentWordIndex].chinese;
    
    if (!userAnswer) {
        showFeedback('请输入答案！', 'wrong');
        return;
    }
    
    totalAttempts++;
    
    if (userAnswer === correctAnswer) {
        correctCount++;
        learnedCount++;
        showFeedback('✓ 正确！太棒了！', 'correct');
        showRewardVideo();
    } else {
        showFeedback(`✗ 错误！正确答案是：${correctAnswer}`, 'wrong');
        setTimeout(() => {
            loadNewWord();
        }, 2000);
    }
    
    updateStats();
}

// 显示反馈信息
function showFeedback(message, type) {
    feedbackElement.textContent = message;
    feedbackElement.className = `feedback ${type}`;
    feedbackElement.style.display = 'block';
}

// 显示奖励视频
function showRewardVideo() {
    videoContainer.style.display = 'block';
    rewardVideo.currentTime = 0;
    rewardVideo.play();
    
    submitBtn.disabled = true;
    answerInput.disabled = true;
}

// 下一个单词
function nextWord() {
    currentWordIndex++;
    rewardVideo.pause();
    loadNewWord();
}

// 更新统计信息
function updateStats() {
    learnedCountElement.textContent = learnedCount;
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    accuracyElement.textContent = accuracy;
}

// 事件监听
submitBtn.addEventListener('click', checkAnswer);

answerInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

nextWordBtn.addEventListener('click', nextWord);

// 启动游戏
initGame();
