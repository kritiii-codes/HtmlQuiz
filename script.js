const startButton = document.getElementById('start-btn');
const nextButton = document.getElementById('next-btn');
const questionContainerElement = document.getElementById('question-container');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const rightAnswersElement = document.getElementById('right-answers');

let shuffledQuestions, currentQuestionIndex;
let quizScore = 0;

startButton.addEventListener('click', startGame);

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});

function startGame() {
    startButton.classList.add('hide');
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    quizScore = 0;
    rightAnswersElement.innerText = quizScore;
    questionContainerElement.classList.remove('hide');
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach((answer) => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    clearStatusClass(document.body);
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === 'true';

    setStatusClass(document.body, correct);
    Array.from(answerButtonsElement.children).forEach((button) => {
        setStatusClass(button, button.dataset.correct === 'true');
    });

    if (correct) {
        quizScore++;
        rightAnswersElement.innerText = quizScore;
    }

    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove('hide');
    } else {
        startButton.innerText = 'Restart';
        startButton.classList.remove('hide');
    }
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

const questions = [
    {
        question: 'Which HTML tag is used to create a hyperlink?',
        answers: [
            { text: '<link>', correct: false },
            { text: '<a>', correct: true },
            { text: '<href>', correct: false },
            { text: '<url>', correct: false }
        ]
    },
    {
        question: 'Which HTML element defines the largest heading by default?',
        answers: [
            { text: '<h6>', correct: false },
            { text: '<head>', correct: false },
            { text: '<h1>', correct: true },
            { text: '<header>', correct: false }
        ]
    },
    {
        question: 'Which attribute specifies an image path in an <img> tag?',
        answers: [
            { text: 'href', correct: false },
            { text: 'link', correct: false },
            { text: 'path', correct: false },
            { text: 'src', correct: true }
        ]
    },
    {
        question: 'Which CSS property changes the text color of an element?',
        answers: [
            { text: 'color', correct: true },
            { text: 'text-color', correct: false },
            { text: 'font-color', correct: false },
            { text: 'background-color', correct: false }
        ]
    },
    {
        question: 'How do you select an element with id="navbar" in CSS?',
        answers: [
            { text: '.navbar', correct: false },
            { text: '#navbar', correct: true },
            { text: '*navbar', correct: false },
            { text: 'navbar()', correct: false }
        ]
    },
    {
        question: 'Which CSS property controls spacing outside an element border?',
        answers: [
            { text: 'padding', correct: false },
            { text: 'margin', correct: true },
            { text: 'border-spacing', correct: false },
            { text: 'gap', correct: false }
        ]
    },
    {
        question: 'Which keyword declares a block-scoped variable that can be reassigned in JavaScript?',
        answers: [
            { text: 'const', correct: false },
            { text: 'let', correct: true },
            { text: 'static', correct: false },
            { text: 'define', correct: false }
        ]
    },
    {
        question: 'Which method selects the first element matching a CSS selector in JavaScript?',
        answers: [
            { text: 'document.querySelector()', correct: true },
            { text: 'document.getElement()', correct: false },
            { text: 'document.findBySelector()', correct: false },
            { text: 'document.selectAll()', correct: false }
        ]
    },
    {
        question: 'What does === check in JavaScript?',
        answers: [
            { text: 'Value equality only', correct: false },
            { text: 'Reference equality only', correct: false },
            { text: 'Both value and data type equality', correct: true },
            { text: 'Variable assignment', correct: false }
        ]
    },
    {
        question: 'Which array method adds a new element to the end of an array in JavaScript?',
        answers: [
            { text: 'push()', correct: true },
            { text: 'pop()', correct: false },
            { text: 'shift()', correct: false },
            { text: 'append()', correct: false }
        ]
    }
];