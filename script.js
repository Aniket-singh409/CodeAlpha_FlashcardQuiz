const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML stands for HyperText Markup Language."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used to style and design web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript is a programming language used to make web pages interactive."
    },
    {
        question: "What is a computer?",
        answer: "A computer is an electronic device that processes data."
    }
];

let currentCard = 0;

const questionElement = document.getElementById("question");
const answerElement = document.getElementById("answer");
const showAnswerButton = document.getElementById("showAnswer");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");

function displayCard() {
    questionElement.textContent = flashcards[currentCard].question;
    answerElement.textContent = flashcards[currentCard].answer;

    answerElement.classList.add("hidden");
    showAnswerButton.textContent = "Show Answer";
}

showAnswerButton.addEventListener("click", function () {
    answerElement.classList.toggle("hidden");

    if (answerElement.classList.contains("hidden")) {
        showAnswerButton.textContent = "Show Answer";
    } else {
        showAnswerButton.textContent = "Hide Answer";
    }
});

nextButton.addEventListener("click", function () {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    displayCard();
});

previousButton.addEventListener("click", function () {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
});

displayCard();
const addCardButton = document.getElementById("addCard");
const addForm = document.getElementById("addForm");
const saveCardButton = document.getElementById("saveCard");

const newQuestion = document.getElementById("newQuestion");
const newAnswer = document.getElementById("newAnswer");

addCardButton.addEventListener("click", function () {
    addForm.classList.toggle("hidden");
});

saveCardButton.addEventListener("click", function () {
    const questionText = newQuestion.value.trim();
    const answerText = newAnswer.value.trim();

    if (questionText === "" || answerText === "") {
        alert("Please enter both question and answer.");
        return;
    }

    flashcards.push({
        question: questionText,
        answer: answerText
    });

    newQuestion.value = "";
    newAnswer.value = "";

    addForm.classList.add("hidden");

    currentCard = flashcards.length - 1;
    displayCard();
});
const editCardButton = document.getElementById("editCard");

editCardButton.addEventListener("click", function () {
    const newQuestion = prompt(
        "Edit Question:",
        flashcards[currentCard].question
    );

    const newAnswer = prompt(
        "Edit Answer:",
        flashcards[currentCard].answer
    );

    if (newQuestion !== null && newAnswer !== null) {
        flashcards[currentCard].question = newQuestion;
        flashcards[currentCard].answer = newAnswer;

        displayCard();
    }
});
const deleteCardButton = document.getElementById("deleteCard");

deleteCardButton.addEventListener("click", function () {
    if (flashcards.length === 1) {
        alert("At least one flashcard is required.");
        return;
    }

    flashcards.splice(currentCard, 1);

    if (currentCard >= flashcards.length) {
        currentCard = flashcards.length - 1;
    }

    displayCard();
});