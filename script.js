const questions = [
  {
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript",
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars Motorbikes Sheets",
    ],
    answer: "Cascading Style Sheets",
  },
  {
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "Hypertext Markdown Language",
      "Hyperloop Machine Language",
      "Helicopters Terminals Motorboats Lamborginis",
    ],
    answer: "Hypertext Markup Language",
  },
  {
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None of the above"],
    answer: "1995",
  },
  {
    question: "Which company developed JavaScript?",
    options: ["Netscape", "Microsoft", "Sun Microsystems", "Oracle"],
    answer: "Netscape",
  },
];

const questionsContainer = document.getElementById("questions");
const submitButton = document.getElementById("submit");
const scoreDisplay = document.getElementById("score");

function getSavedProgress() {
  const saved = sessionStorage.getItem("progress");
  return saved ? JSON.parse(saved) : {};
}

function saveProgress() {
  const progress = {};
  questions.forEach((_, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected) {
      progress[index] = selected.value;
      progress[`question-${index}`] = selected.value;
    }
  });
  sessionStorage.setItem("progress", JSON.stringify(progress));
}

function renderQuestions() {
  const savedProgress = getSavedProgress();
  questionsContainer.innerHTML = "";

  questions.forEach((q, index) => {
    const questionDiv = document.createElement("div");

    const questionTitle = document.createElement("p");
    questionTitle.textContent = `${index + 1}. ${q.question}`;
    questionDiv.appendChild(questionTitle);

    q.options.forEach((option, optionIndex) => {
      const label = document.createElement("label");
      label.style.display = "block";

      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = `question-${index}`;
      radio.value = option;
      radio.id = `q${index}_opt${optionIndex}`;

      const savedValue = savedProgress[index] !== undefined
        ? savedProgress[index]
        : savedProgress[`question-${index}`];

      if (savedValue === option) {
        radio.checked = true;
      }

      radio.addEventListener("change", saveProgress);

      label.appendChild(radio);
      label.appendChild(document.createTextNode(` ${option}`));
      questionDiv.appendChild(label);
    });

    questionsContainer.appendChild(questionDiv);
  });
}

function submitQuiz() {
  let score = 0;
  questions.forEach((q, index) => {
    const selected = document.querySelector(`input[name="question-${index}"]:checked`);
    if (selected && selected.value === q.answer) {
      score++;
    }
  });

  const resultText = `Your score is ${score} out of 5.`;
  scoreDisplay.textContent = resultText;
  localStorage.setItem("score", score);
}

function restoreScore() {
  const savedScore = localStorage.getItem("score");
  if (savedScore !== null && savedScore !== undefined && savedScore !== "") {
    scoreDisplay.textContent = `Your score is ${savedScore} out of 5.`;
  }
}

renderQuestions();
restoreScore();

if (submitButton) {
  submitButton.addEventListener("click", submitQuiz);
}
