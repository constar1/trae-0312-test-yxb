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
    { english: 'food', chinese: '食物' },
    { english: 'dog', chinese: '狗' },
    { english: 'cat', chinese: '猫' },
    { english: 'bird', chinese: '鸟' },
    { english: 'fish', chinese: '鱼' },
    { english: 'tree', chinese: '树' },
    { english: 'flower', chinese: '花' },
    { english: 'sun', chinese: '太阳' },
    { english: 'moon', chinese: '月亮' },
    { english: 'star', chinese: '星星' },
    { english: 'rain', chinese: '雨' }
];

let currentWordIndex = 0;
let correctCount = 0;
let totalAttempts = 0;
let learnedCount = 0;
let streak = 0;
let maxStreak = 0;
let shuffledWords = [];
let correctOptionIndex = 0;
let isAnswered = false;
let videoLoaded = false;

const currentWordElement = document.getElementById('current-word');
const optionsContainer = document.getElementById('options-container');
const optionBtns = document.querySelectorAll('.option-btn');
const feedbackElement = document.getElementById('feedback');
const resultContainer = document.getElementById('result-container');
const correctResult = document.getElementById('correct-result');
const wrongResult = document.getElementById('wrong-result');
const rewardVideo = document.getElementById('reward-video');
const nextWordBtn = document.getElementById('next-word-btn');
const retryBtn = document.getElementById('retry-btn');
const learnedCountElement = document.getElementById('learned-count');
const accuracyElement = document.getElementById('accuracy');
const streakElement = document.getElementById('streak');
const progressFill = document.getElementById('progress-fill');
const currentNumElement = document.getElementById('current-num');
const totalNumElement = document.getElementById('total-num');
const correctAnswerElement = document.getElementById('correct-answer');

function initVideo() {
    if (rewardVideo) {
        rewardVideo.addEventListener('loadeddata', () => {
            videoLoaded = true;
            console.log('视频资源加载成功');
        });
        
        rewardVideo.addEventListener('error', (e) => {
            console.error('视频加载失败:', e);
            showVideoError();
        });
        
        rewardVideo.addEventListener('canplay', () => {
            videoLoaded = true;
        });
    }
}

function showVideoError() {
    const videoWrapper = document.getElementById('video-wrapper');
    if (videoWrapper) {
        videoWrapper.innerHTML = `
            <div class="video-error" style="padding: 30px; background: #f8d7da; border-radius: 10px; color: #721c24;">
                <p style="margin-bottom: 10px;">⚠️ 视频加载失败</p>
                <p style="font-size: 14px;">请检查视频文件是否存在，或刷新页面重试</p>
            </div>
        `;
    }
}

function shuffleArray(array) {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
}

function initGame() {
    shuffledWords = shuffleArray(words);
    totalNumElement.textContent = shuffledWords.length;
    initVideo();
    loadNewWord();
    updateStats();
}

function generateOptions(correctWord) {
    const options = [correctWord.chinese];
    const otherWords = words.filter(w => w.chinese !== correctWord.chinese);
    const shuffledOthers = shuffleArray(otherWords);
    
    for (let i = 0; i < 3 && i < shuffledOthers.length; i++) {
        options.push(shuffledOthers[i].chinese);
    }
    
    return shuffleArray(options);
}

function loadNewWord() {
    if (currentWordIndex >= shuffledWords.length) {
        shuffledWords = shuffleArray(words);
        currentWordIndex = 0;
    }
    
    const currentWord = shuffledWords[currentWordIndex];
    currentWordElement.textContent = currentWord.english;
    
    const options = generateOptions(currentWord);
    correctOptionIndex = options.indexOf(currentWord.chinese);
    
    optionBtns.forEach((btn, index) => {
        btn.textContent = options[index];
        btn.className = 'option-btn';
        btn.disabled = false;
    });
    
    isAnswered = false;
    feedbackElement.style.display = 'none';
    resultContainer.style.display = 'none';
    correctResult.style.display = 'none';
    wrongResult.style.display = 'none';
    
    updateProgress();
}

function selectOption(selectedIndex) {
    if (isAnswered) return;
    isAnswered = true;
    
    totalAttempts++;
    
    optionBtns.forEach(btn => btn.disabled = true);
    
    const currentWord = shuffledWords[currentWordIndex];
    const isCorrect = selectedIndex === correctOptionIndex;
    
    if (isCorrect) {
        correctCount++;
        learnedCount++;
        streak++;
        if (streak > maxStreak) maxStreak = streak;
        
        optionBtns[selectedIndex].classList.add('correct');
        showCorrectResult();
    } else {
        streak = 0;
        optionBtns[selectedIndex].classList.add('wrong');
        optionBtns[correctOptionIndex].classList.add('correct');
        showWrongResult(currentWord.chinese);
    }
    
    updateStats();
}

function showCorrectResult() {
    resultContainer.style.display = 'block';
    correctResult.style.display = 'block';
    wrongResult.style.display = 'none';
    
    if (rewardVideo && videoLoaded) {
        rewardVideo.currentTime = 0;
        rewardVideo.play().catch(e => {
            console.log('视频自动播放被阻止，需要用户交互:', e);
        });
    } else if (rewardVideo) {
        rewardVideo.load();
        rewardVideo.addEventListener('canplay', () => {
            rewardVideo.play().catch(e => {
                console.log('视频播放失败:', e);
            });
        }, { once: true });
    }
}

function showWrongResult(correctAnswer) {
    resultContainer.style.display = 'block';
    correctResult.style.display = 'none';
    wrongResult.style.display = 'block';
    correctAnswerElement.textContent = correctAnswer;
    
    if (rewardVideo) {
        rewardVideo.pause();
    }
}

function nextWord() {
    currentWordIndex++;
    if (rewardVideo) {
        rewardVideo.pause();
    }
    loadNewWord();
}

function updateStats() {
    learnedCountElement.textContent = learnedCount;
    const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 0;
    accuracyElement.textContent = accuracy + '%';
    streakElement.textContent = streak;
}

function updateProgress() {
    currentNumElement.textContent = currentWordIndex + 1;
    const progress = ((currentWordIndex + 1) / shuffledWords.length) * 100;
    progressFill.style.width = progress + '%';
}

optionBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => selectOption(index));
});

nextWordBtn.addEventListener('click', nextWord);
retryBtn.addEventListener('click', nextWord);

document.addEventListener('keydown', (e) => {
    if (isAnswered) return;
    
    const keyMap = {
        '1': 0, '2': 1, '3': 2, '4': 3,
        'a': 0, 'b': 1, 'c': 2, 'd': 3,
        'A': 0, 'B': 1, 'C': 2, 'D': 3
    };
    
    if (keyMap.hasOwnProperty(e.key)) {
        selectOption(keyMap[e.key]);
    }
});

window.addEventListener('error', (e) => {
    if (e.target && (e.target.tagName === 'VIDEO' || e.target.tagName === 'IMG')) {
        console.error('资源加载失败:', e.target.src);
    }
}, true);

initGame();
