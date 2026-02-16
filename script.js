let num1, num2, correctAnswer, currentOperation = 'multiply';
let scores = {
    multiply: 0,
    add: 0,
    subtract: 0,
    divide: 0
};
let pastAnswers = {
    multiply: [],
    add: [],
    subtract: [],
    divide: []
};

const questionElement = document.getElementById('question');
const answerInput = document.getElementById('answer');
const scoreElement = document.getElementById('score');
const feedbackElement = document.getElementById('feedback');

function setOperation(op) {
    currentOperation = op;
    
    // Update button styling
    document.querySelectorAll('.op-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update scores display
    updateScoreDisplay();
    
    // Generate new question for the operation
    generateQuestion();
}

function generateQuestion() {
    // Generate two random numbers based on operation
    if (currentOperation === 'divide') {
        // For division, ensure clean results
        let divisor = Math.floor(Math.random() * 12) + 1;
        let result = Math.floor(Math.random() * 12) + 1;
        num1 = divisor * result;
        num2 = divisor;
        correctAnswer = result;
        questionElement.innerText = `${num1} ÷ ${num2}`;
    } else {
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        
        if (currentOperation === 'multiply') {
            correctAnswer = num1 * num2;
            questionElement.innerText = `${num1} × ${num2}`;
        } else if (currentOperation === 'add') {
            correctAnswer = num1 + num2;
            questionElement.innerText = `${num1} + ${num2}`;
        } else if (currentOperation === 'subtract') {
            correctAnswer = num1 - num2;
            questionElement.innerText = `${num1} − ${num2}`;
        }
    }
    
    answerInput.value = '';
    answerInput.focus();
}

function updateScoreDisplay() {
    scoreElement.innerText = scores[currentOperation];
    document.getElementById('score-multiply').innerText = scores.multiply;
    document.getElementById('score-add').innerText = scores.add;
    document.getElementById('score-subtract').innerText = scores.subtract;
    document.getElementById('score-divide').innerText = scores.divide;
}

function checkAnswer() {
    const userAnswer = parseInt(answerInput.value);

    if (userAnswer === correctAnswer) {
        scores[currentOperation]++;
        feedbackElement.innerText = "Correct! 🎉";
        feedbackElement.style.color = "#27ae60";
        pastAnswers[currentOperation].push({
            question: questionElement.innerText,
            answer: userAnswer,
            correct: true
        });
    } else {
        feedbackElement.innerText = `Wrong! It was ${correctAnswer}.`;
        feedbackElement.style.color = "#e74c3c";
        pastAnswers[currentOperation].push({
            question: questionElement.innerText,
            userAnswer: userAnswer,
            correctAnswer: correctAnswer,
            correct: false
        });
    }

    updateScoreDisplay();
    generateQuestion();
}

// Allow pressing "Enter" to submit
answerInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        checkAnswer();
    }
});

// Start the first question
generateQuestion();
