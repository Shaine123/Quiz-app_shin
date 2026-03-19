//elements

const startScreen = document.querySelector(".start-screen");
const resultScreen = document.querySelector(".result-screen");
const questionScreen = document.querySelector(".question-screen");
const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const currentQuestionText = document.querySelector("#question_text");
const currentQuestionNumber = document.querySelector("#currentQuestion");
const numberOfQuestions = document.querySelector("#maxQuestion");
const currentScore = document.querySelector("#score");
const scoreResult = document.querySelector("#score-result");
const answersContainer = document.querySelector(".answers-container");
const progressBar = document.querySelector(".progress");
const resultMessage = document.querySelector("#result-message");

const questions = [
  {
    question: "What is the largest planet in our solar system?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Jupiter", correct: true },
      { text: "Mars", correct: false },
      { text: "Venus", correct: false },
    ],
  },
  {
    question: "Which language runs in the browser?",
    answers: [
      { text: "Python", correct: false },
      { text: "Java", correct: false }, // ⚠️ fixed (only JS is correct)
      { text: "C++", correct: false },
      { text: "Javascript", correct: true },
    ],
  },
  {
    question: "What does HTML stand for?",
    answers: [
      { text: "Hyper Trainer Marking Language", correct: false },
      { text: "Hyper Text Markup Language", correct: true },
      { text: "Hyper Text Machine Language", correct: false },
      { text: "Hyper Tool Multi Language", correct: false }, // ⚠️ fixed
    ],
  },
  {
    question: "Which animal is known as the king of the jungle?",
    answers: [
      { text: "Tiger", correct: false },
      { text: "Elephant", correct: false },
      { text: "Lion", correct: true },
      { text: "Leopard", correct: false },
    ],
  },
  {
    question: "How many continents are there on Earth?",
    answers: [
      { text: "5", correct: false },
      { text: "6", correct: false },
      { text: "7", correct: true },
      { text: "8", correct: false },
    ],
  },

  // ✅ NEW QUESTIONS BELOW

  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the capital of Japan?",
    answers: [
      { text: "Seoul", correct: false },
      { text: "Tokyo", correct: true },
      { text: "Beijing", correct: false },
      { text: "Bangkok", correct: false },
    ],
  },
  {
    question: "Which data type is used to store true or false values?",
    answers: [
      { text: "String", correct: false },
      { text: "Number", correct: false },
      { text: "Boolean", correct: true },
      { text: "Array", correct: false },
    ],
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    answers: [
      { text: "<link>", correct: false },
      { text: "<a>", correct: true },
      { text: "<href>", correct: false },
      { text: "<url>", correct: false },
    ],
  },
  {
    question: "Which company developed JavaScript?",
    answers: [
      { text: "Microsoft", correct: false },
      { text: "Google", correct: false },
      { text: "Netscape", correct: true },
      { text: "Apple", correct: false },
    ],
  },
];

let score = 0;
const maxNumberOfQuestions = questions.length;
let currentQuestion = 0;
let answerDisabled = false;

function startQuiz() {
  startScreen.classList.remove("active");
  questionScreen.classList.add("active");

  showQuestions();
}

function showQuestions() {
  answerDisabled = false;

  const currentQuestionIndex = questions[currentQuestion];

  currentQuestionText.textContent = currentQuestionIndex.question;

  currentQuestionNumber.textContent = currentQuestion + 1;
  numberOfQuestions.textContent = questions.length;
  currentScore.textContent = score;

  answersContainer.innerHTML = "";

  currentQuestionIndex.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    button.addEventListener("click", checkAnswer);

    button.dataset.correct = answer.correct;

    answersContainer.append(button);
  });

  const progress = ((currentQuestion + 1) / maxNumberOfQuestions) * 100;
  progressBar.style.width = `${progress}%`;
}

function checkAnswer(event) {
  if (answerDisabled) return;

  answerDisabled = true;
  const currentBtn = event.target;

  Array.from(answersContainer.children).forEach((btn) => {
    if (btn.dataset.correct === "true") {
      btn.classList.add("correct");
    } else {
      btn.classList.add("incorrect");
    }
  });

  if (currentBtn.dataset.correct === "true") {
    score++;
  }

  setTimeout(() => {
    scoreResult.textContent = score;

    if (currentQuestion + 1 == maxNumberOfQuestions) {
      questionScreen.classList.remove("active");
      resultScreen.classList.add("active");

      if (score >= 5) {
        resultMessage.textContent = "Excellent work! Keep it up!";
        console.log("");
      } else if (score >= 4) {
        resultMessage.textContent = "Great job! You're doing well!";
      } else if (score >= 3) {
        resultMessage.textContent = "Good effort! Keep learning!";
      } else if (score >= 2) {
        resultMessage.textContent = "Nice try! Don't give up!";
      } else {
        resultMessage.textContent = "Keep practicing! You’ll improve!";
      }
    } else {
      currentQuestion++;
      showQuestions();
    }
  }, 1000);
}

function restartQuiz() {
  score = 0;
  currentQuestion = 0;

  resultScreen.classList.remove("active");
  startScreen.classList.add("active");
}

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", restartQuiz);
