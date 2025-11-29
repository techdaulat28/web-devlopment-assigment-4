// Quiz Game in JavaScript (Console Based)

// Array of Questions & Answers
const quiz = [
  { question: "What is the capital of India?", answer: "delhi" },
  { question: "What is 5 + 3?", answer: "8" },
  { question: "Who invented JavaScript?", answer: "brendan eich" },
  { question: "What is the full form of HTML?", answer: "hypertext markup language" },
  { question: "Which language is used for styling web pages?", answer: "css" }
];

let score = 0; // To track score

// Function to start quiz
function startQuiz() {
  alert("Welcome to the Quiz Game! Let's begin.");

  for (let i = 0; i < quiz.length; i++) {
    let userAnswer = prompt(quiz[i].question);

    // Process input
    userAnswer = userAnswer.trim().toLowerCase();

    // Check answer
    if (userAnswer === quiz[i].answer) {
      alert("Correct! 🎉");
      score++;
    } else {
      alert("Wrong ❌  | Correct answer: " + quiz[i].answer);
    }
  }

  // Final score
  alert(`Quiz Finished! Your Final Score: ${score} / ${quiz.length}`);
}

// Call the function to start quiz
startQuiz();
