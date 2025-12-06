// --- DOM Elements Grouped by Purpose ---

const DOM = {
  // Screens
  startScreen: document.getElementById('start-screen'),
  quizScreen: document.getElementById('quiz-screen'),
  resultScreen: document.getElementById('result-screen'),
  // Buttons
  startButton: document.getElementById('start-btn'),
  restartButton: document.getElementById('restart-btn'),
  // Quiz Content
  questionText: document.getElementById('question-text'),
  answersContainer: document.getElementById('answers-container'),
  progressBar: document.getElementById('progress'),
  // Score and Progress Displays
  currentQuestionSpan: document.getElementById('current-question'),
  totalQuestionsSpan: document.getElementById('total-questions'),
  scoreSpan: document.getElementById('score'),
  finalScoreSpan: document.getElementById('final-score'),
  maxScoreSpan: document.getElementById('max-score'),
  resultMessage: document.getElementById('result-message'),
};

// --- Quiz Data ---
const quizQuestions = [
  {
    question: 'What is the capital of France?',
    answers: [
      { text: 'London', isCorrect: false },
      { text: 'Berlin', isCorrect: false },
      { text: 'Paris', isCorrect: true },
      { text: 'Madrid', isCorrect: false },
    ],
  },
  {
    question: 'Which planet is known as the Red Planet?',
    answers: [
      { text: 'Venus', isCorrect: false },
      { text: 'Mars', isCorrect: true },
      { text: 'Jupiter', isCorrect: false },
      { text: 'Saturn', isCorrect: false },
    ],
  },
  {
    question: 'What is the largest ocean on Earth?',
    answers: [
      { text: 'Atlantic Ocean', isCorrect: false },
      { text: 'Indian Ocean', isCorrect: false },
      { text: 'Arctic Ocean', isCorrect: false },
      { text: 'Pacific Ocean', isCorrect: true },
    ],
  },
  {
    question: 'Which of these is NOT a programming language?',
    answers: [
      { text: 'Java', isCorrect: false },
      { text: 'Python', isCorrect: false },
      { text: 'Banana', isCorrect: true },
      { text: 'JavaScript', isCorrect: false },
    ],
  },
  {
    question: 'What is the chemical symbol for gold?',
    answers: [
      { text: 'Go', isCorrect: false },
      { text: 'Gd', isCorrect: false },
      { text: 'Au', isCorrect: true },
      { text: 'Ag', isCorrect: false },
    ],
  },
];

// --- Quiz State Variables ---
let currentQuestionIndex = 0;
let score = 0;
let isAnswerLocked = false; // 用於防止使用者快速點擊多個答案

// Initialize total question count display
DOM.totalQuestionsSpan.textContent = quizQuestions.length;
DOM.maxScoreSpan.textContent = quizQuestions.length;

// --- Event Listeners (使用 Event Delegation) ---
DOM.startButton.addEventListener('click', startQuiz);
DOM.restartButton.addEventListener('click', restartQuiz);

// ⚡️ 核心改動：僅在父容器上設置單一監聽器
DOM.answersContainer.addEventListener('click', handleAnswerClick);

// --- Core Functions ---

/**
 * 啟動測驗：重置狀態並顯示第一個問題。
 */
function startQuiz() {
  // Reset state
  currentQuestionIndex = 0;
  score = 0;
  DOM.scoreSpan.textContent = score;

  // Change screen
  DOM.startScreen.classList.remove('active');
  DOM.quizScreen.classList.add('active');

  showQuestion();
}

/**
 * 顯示當前問題及其答案。
 */
function showQuestion() {
  isAnswerLocked = false;
  const totalQuestions = quizQuestions.length;
  const currentQuestion = quizQuestions[currentQuestionIndex];

  // Update progress bar and question counter
  DOM.currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / totalQuestions) * 100;
  DOM.progressBar.style.width = progressPercent + '%';

  // Display question text
  DOM.questionText.textContent = currentQuestion.question;
  DOM.answersContainer.innerHTML = ''; // Clear previous answers

  // Create answer buttons
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('answers-btn');
    button.dataset.isCorrect = answer.isCorrect;

    // 🌟 注意：這裡不再需要為每個按鈕單獨附加監聽器！

    DOM.answersContainer.appendChild(button);
  });
}

/**
 * 處理答案選擇的邏輯，使用 Event Delegation。
 * @param {Event} event - 點擊事件對象 (從 answersContainer 傳播過來)
 */
function handleAnswerClick(event) {
  const selectedButton = event.target;
  
  // ⚡️ Delegation 邏輯：確保點擊的目標是我們想要的答案按鈕
  if (!selectedButton.classList.contains('answers-btn')) {
    return;
  }
  
  // Prevent multiple clicks
  if (isAnswerLocked) return;
  isAnswerLocked = true;

  const isCorrect = selectedButton.dataset.isCorrect === 'true';

  // Highlight all buttons
  Array.from(DOM.answersContainer.children).forEach((button) => {
    // Highlight correct answer
    if (button.dataset.isCorrect === 'true') {
      button.classList.add('correct');
    }
    // Highlight selected incorrect answer
    if (button === selectedButton && !isCorrect) {
      button.classList.add('incorrect');
    }
  });

  // Update score
  if (isCorrect) {
    score++;
    DOM.scoreSpan.textContent = score;
  }

  // Move to next question after a delay
  setTimeout(() => {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 1000);
}

/**
 * 顯示測驗結果畫面。
 */
function showResult() {
  // Change screen
  DOM.quizScreen.classList.remove('active');
  DOM.resultScreen.classList.add('active');

  DOM.finalScoreSpan.textContent = score;

  const totalQuestions = quizQuestions.length;
  const percentage = (score / totalQuestions) * 100;

  // Set result message based on score
  let message;
  if (percentage === 100) {
    message = "太棒了！你是個天才！";
  } else if (percentage >= 80) {
    message = "做得很好！你很了解你的知識！";
  } else if (percentage >= 60) {
    message = "不錯的努力！繼續學習！";
  } else if (percentage >= 40) {
    message = "還不錯！再試一次改進！";
  } else {
    message = "繼續用功！你會變得更好！";
  }

  DOM.resultMessage.textContent = message;
}

/**
 * 重新開始測驗。
 */
function restartQuiz() {
  DOM.resultScreen.classList.remove('active');
  startQuiz();
}