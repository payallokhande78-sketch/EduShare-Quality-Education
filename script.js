// ---------- STUDY MATERIALS ----------

let notes = [
  {
    title: "DBMS Notes",
    desc: "Unit 1 to 4 complete notes with diagrams.",
    emoji: "🗄️"
  },
  {
    title: "Java OOP",
    desc: "Class, Object, Inheritance, Polymorphism notes.",
    emoji: "☕"
  },
  {
    title: "Web Technology",
    desc: "HTML, CSS, JavaScript complete notes.",
    emoji: "🌐"
  },
  {
    title: "Python Basics",
    desc: "Python syntax, loops and functions notes.",
    emoji: "🐍"
  },
  {
    title: "Operating System",
    desc: "Process, Scheduling, Memory Management notes.",
    emoji: "💻"
  },
  {
    title: "Computer Networks",
    desc: "OSI Model, TCP/IP and Protocols notes.",
    emoji: "📡"
  }
];

function display(list) {
  document.getElementById('list').innerHTML = list.map(n => `
    <div class="card">
      <div class="emoji">${n.emoji}</div>
      <h3>${n.title}</h3>
      <p>${n.desc}</p><br>
      <button class="btn" onclick="alert('Downloading: ${n.title}')">Download</button>
    </div>`).join('');
}

function searchNotes() {
  let q = document.getElementById('search').value.toLowerCase();
  display(notes.filter(n => n.title.toLowerCase().includes(q)));
}

function upload() {
  let title = document.getElementById('title').value;
  let subject = document.getElementById('subject').value;

  if (!title) {
    alert('Title bhara');
    return;
  }

  notes.push({
    title: title,
    desc: "Subject: " + subject + " | Shared by Student",
    emoji: "📚"
  });

  document.getElementById('msg1').innerText = 'Uploaded Successfully!';
  display(notes);
}

function login() {
  let n = document.getElementById('uname').value;
  document.getElementById('msg2').innerText = 'Welcome ' + n + '! Registration Successful.';
}

display(notes);

// ---------- QUIZ ----------

const quizQuestions = [
  {
    question: "1. What is SDG 4 about?",
    options: [
      "Clean Water",
      "Quality Education",
      "Good Health",
      "Climate Action"
    ],
    answer: 1
  },
  {
    question: "2. What is DBMS?",
    options: [
      "Data Book Management System",
      "Database Management System",
      "Digital Base Machine System",
      "Data Backup Management Software"
    ],
    answer: 1
  },
  {
    question: "3. What is the full form of HTML?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Tool Markup Language",
      "Home Text Markup Language"
    ],
    answer: 0
  },
  {
    question: "4. Which is a good study habit?",
    options: [
      "Study only before exam",
      "Copy without understanding",
      "Revise notes daily",
      "Never ask doubts"
    ],
    answer: 2
  },
  {
    question: "5. What does OOP stand for?",
    options: [
      "Object Oriented Programming",
      "Only One Program",
      "Open Operating Process",
      "Object Open Protocol"
    ],
    answer: 0
  },
  {
    question: "6. Why is sharing notes helpful?",
    options: [
      "It wastes time",
      "It helps everyone learn together",
      "It makes exams harder",
      "It is not allowed"
    ],
    answer: 1
  },
  {
    question: "7. What is the main aim of EduShare?",
    options: [
      "Sell expensive notes",
      "Provide free learning for everyone",
      "Hide study materials",
      "Charge for downloads"
    ],
    answer: 1
  },
  {
    question: "8. Which language is used for styling a website?",
    options: [
      "HTML",
      "Python",
      "CSS",
      "Java"
    ],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const resultElement = document.getElementById("quiz-result");
const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;

  resultElement.textContent = "";
  startButton.hidden = true;
  nextButton.hidden = true;

  showQuestion();
}

function showQuestion() {
  selectedAnswer = null;

  const q = quizQuestions[currentQuestion];
  questionElement.textContent = q.question;
  optionsElement.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;

    button.addEventListener("click", () => {
      selectedAnswer = index;

      document.querySelectorAll(".option").forEach(btn => {
        btn.classList.remove("selected");
      });

      button.classList.add("selected");
    });

    optionsElement.appendChild(button);
  });

  resultElement.textContent =
    `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

  nextButton.hidden = false;
  nextButton.textContent =
    currentQuestion === quizQuestions.length - 1
      ? "Show My Result"
      : "Next Question";
}

function nextQuestion() {
  if (selectedAnswer === null) {
    resultElement.textContent = "Please select an answer first.";
    return;
  }

  if (selectedAnswer === quizQuestions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  questionElement.textContent = "Quiz Completed! 🎉";
  optionsElement.innerHTML = "";
  nextButton.hidden = true;

  let message;

  if (score === quizQuestions.length) {
    message = "Excellent! You are a Learning Champion!";
  } else if (score >= 6) {
    message = "Great job! You have good knowledge.";
  } else if (score >= 4) {
    message = "Good effort! Keep learning with EduShare.";
  } else {
    message = "Keep practising! Explore the study materials.";
  }

  resultElement.textContent =
    `Your Score: ${score}/${quizQuestions.length} — ${message}`;

  startButton.hidden = false;
  startButton.textContent = "Restart Quiz";
}

startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);