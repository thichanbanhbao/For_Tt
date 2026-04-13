// Quiz State
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let canAnswer = true;

// DOM Elements
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const currentQuestionNum = document.getElementById('current-question-num');
const totalQuestionsSpan = document.getElementById('total-questions');
const progressBar = document.getElementById('progress-bar');
const currentScoreSpan = document.getElementById('current-score');
const feedbackMessage = document.getElementById('feedback-message');
const finalScoreSpan = document.getElementById('final-score');
const finalTotalSpan = document.getElementById('final-total');
const restartBtn = document.getElementById('restart-btn');

// Initialize Quiz
function initQuiz() {
    // Shuffle all questions
    shuffledQuestions = shuffleArray([...quizData]);
    currentQuestionIndex = 0;
    score = 0;
    
    totalQuestionsSpan.textContent = shuffledQuestions.length;
    renderQuestion();
}

// Shuffle Utility (Fisher-Yates)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Render Question
function renderQuestion() {
    canAnswer = true;
    feedbackMessage.textContent = '';
    const q = shuffledQuestions[currentQuestionIndex];
    
    // Update header info
    currentQuestionNum.textContent = currentQuestionIndex + 1;
    const progress = ((currentQuestionIndex + 1) / shuffledQuestions.length) * 100;
    progressBar.style.width = `${progress}%`;
    currentScoreSpan.textContent = score;

    // Set question text
    questionText.textContent = q.question;

    // Clear and render options
    optionsContainer.innerHTML = '';
    
    // Shuffle options for the question
    const shuffledOptions = shuffleArray([...q.options]);
    
    shuffledOptions.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.innerHTML = `
            <div class="option-circle"></div>
            <span class="option-text">${option}</span>
        `;
        button.addEventListener('click', () => handleAnswer(option, button));
        optionsContainer.appendChild(button);
    });
}

// Handle Answer Selection
function handleAnswer(selectedOption, button) {
    if (!canAnswer) return;
    canAnswer = false;

    const q = shuffledQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === q.answer;

    // Disable all buttons
    const buttons = optionsContainer.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (isCorrect) {
        score++;
        button.classList.add('correct');
        feedbackMessage.textContent = `Tt giỏi quá cố lên Tt ơi được ${score} điểm rồi nè! ✨`;
        feedbackMessage.style.color = 'var(--success)';
    } else {
        button.classList.add('wrong');
        quizSection.classList.add('shake');
        feedbackMessage.textContent = `Tt gà v đáp án là "${q.answer}"`;
        feedbackMessage.style.color = 'var(--error)';
        
        // Show the correct answer
        buttons.forEach(btn => {
            if (btn.querySelector('.option-text').textContent === q.answer) {
                btn.classList.add('correct');
            }
        });
        
        setTimeout(() => quizSection.classList.remove('shake'), 400);
    }

    currentScoreSpan.textContent = score;

    // Wait and move to next
    setTimeout(() => {
        if (currentQuestionIndex < shuffledQuestions.length - 1) {
            currentQuestionIndex++;
            renderQuestion();
        } else {
            showResults();
        }
    }, 1500);
}

// Show Final Results
function showResults() {
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
    
    finalScoreSpan.textContent = score;
    finalTotalSpan.textContent = shuffledQuestions.length;
    
    const percentage = (score / shuffledQuestions.length) * 100;
    const resultMessage = document.getElementById('result-message');
    
    if (percentage >= 80) {
        resultMessage.textContent = "Xuất sắc! Bạn nắm rất vững kiến thức. 🎓";
    } else if (percentage >= 50) {
        resultMessage.textContent = "Khá tốt! Hãy tiếp tục ôn tập nhé. 👍";
    } else {
        resultMessage.textContent = "Cố gắng lên! Bạn cần ôn tập kỹ hơn. 📖";
    }
}

// Restart Quiz
restartBtn.addEventListener('click', () => {
    resultSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    initQuiz();
});

// Start the app
initQuiz();
