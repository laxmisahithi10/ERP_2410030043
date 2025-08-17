let flashcards = [
  { question: "What is FEDF?", answer: "The process of creating the user interface and user experience of a website or web application. " },
  { question: "What is OS?", answer: "An Operating System (OS) is the fundamental software that manages a computer's hardware and software resources and provides common services for computer programs" },
  { question: "What is OOPS?", answer: "It is a programming paradigm that organizes software design around the concept of objects, which are instances of classes." },
  { question: "What is AI?", answer: "It refers to the ability of computer systems to perform tasks that typically require human intelligence, such as learning, problem-solving, and decision-making. " }
];

let currentCard = 0;
let showingAnswer = false;

function flipCard() {
  let card = document.getElementById("card-text");
  if (showingAnswer) {
    card.textContent = flashcards[currentCard].question;
    showingAnswer = false;
  } else {
    card.textContent = flashcards[currentCard].answer;
    showingAnswer = true;
  }
}

function nextCard() {
  currentCard = (currentCard + 1) % flashcards.length;
  document.getElementById("card-text").textContent = flashcards[currentCard].question;
  showingAnswer = false;
}
