const questions = [
  {
    question: "which is the largest animal in the world",
    answers: [
      { text: "Shark", correct: false },
      { text: "Blue Whale", correct: true },
      { text: "Elephant", correct: false },
      { text: "Giraffe", correct: false },
    ],
  },
  {
    question: "which is the smallest country in the world",
    answers: [
      { text: "Vatican city", correct: true },
      { text: "Bhutan", correct: false },
      { text: "Nepal", correct: false },
      { text: "Sri Lanka", correct: false },
    ],
  },
  {
    question: "which is the smallest continent in the world",
    answers: [
      { text: "Asia", correct: false },
      { text: "Australia", correct: true },
      { text: "Arctic", correct: false },
      { text: "Africa", correct: false },
    ],
  },
  {
    question: "which is the largest desert in the world",
    answers: [
      { text: "Kalahari", correct: false },
      { text: "Gobi", correct: false },
      { text: "Sahara", correct: false },
      { text: "Antarctica", correct: true },
    ],
  },
  {
    question: "which planet is known as the Red Planet",
    answers: [
      { text: "Earth", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "which ocean is the largest in the world",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
      { text: "Arctic Ocean", correct: false },
    ],
  },
  {
    question: "who wrote the play 'Romeo and Juliet'",
    answers: [
      { text: "William Shakespeare", correct: true },
      { text: "Charles Dickens", correct: false },
      { text: "Mark Twain", correct: false },
      { text: "Leo Tolstoy", correct: false },
    ],
  },
  {
    question: "which gas do plants absorb from the atmosphere",
    answers: [
      { text: "Oxygen", correct: false },
      { text: "Carbon Dioxide", correct: true },
      { text: "Nitrogen", correct: false },
      { text: "Hydrogen", correct: false },
    ],
  },
  {
    question: "which is the hardest natural substance on Earth",
    answers: [
      { text: "Gold", correct: false },
      { text: "Iron", correct: false },
      { text: "Diamond", correct: true },
      { text: "Silver", correct: false },
    ],
  },
  {
    question: "which country gifted the Statue of Liberty to USA",
    answers: [
      { text: "France", correct: true },
      { text: "Germany", correct: false },
      { text: "England", correct: false },
      { text: "Spain", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

//setting initial Question Index and Initial score
let currentQuestionIndex = 0;
score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Next";
  //calling a function
  showQuestion();
}

function showQuestion() {
  //resetting starting html
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
  //looping over answers - creating a button and a event handler
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButton.appendChild(button);
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    //adding a function on event handler
    button.addEventListener("click", selectAnswer);
  });
}

//resetting the state of a Quiz
function resetState() {
  nextButton.style.display = "none";
  while (answerButton.firstChild) {
    answerButton.removeChild(answerButton.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  //adding logic and manipulating classes
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    //increasing the score;
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  //
  Array.from(answerButton.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    //disable multiple select of answer
    button.disabled = true;
  });
  //showing the next button on page
  nextButton.style.display = "block";
}

//showing the quiz score

function showScore() {
  resetState();
  questionElement.innerHTML = `You scored ${score} out of ${questions.length}`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

// function to show a next question if we still have questions left or show the score if quiz has ended;
function handleNextbutton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

// adding event listener on NEXT button
nextButton.addEventListener("click", () => {
  //if questions are left -
  if (currentQuestionIndex < questions.length) {
    handleNextbutton();
  } else {
    startQuiz();
  }
});
startQuiz();

//note : use of "target" "dataset" "from" "disabled" - new keywords"
