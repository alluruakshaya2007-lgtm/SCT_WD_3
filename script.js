// ================================
// QUIZ QUESTIONS
// ================================

const quizData = [

{
    type:"single",
    question:"Which planet is known as the Red Planet?",
    options:["Earth","Mars","Venus","Jupiter"],
    answer:"Mars"
},

{
    type:"multiple",
    question:"Select Programming Languages.",
    options:["Python","Java","HTML","C++"],
    answer:["Python","Java","C++"]
},

{
    type:"fill",
    question:"The capital city of India is ______.",
    answer:"Delhi"
},

{
    type:"single",
    question:"Who is known as the Father of Computers?",
    options:[
        "Charles Babbage",
        "Albert Einstein",
        "Isaac Newton",
        "Alan Turing"
    ],
    answer:"Charles Babbage"
},

{
    type:"multiple",
    question:"Select Prime Numbers.",
    options:["2","4","5","7"],
    answer:["2","5","7"]
},

{
    type:"fill",
    question:"Water freezes at _____ °C.",
    answer:"0"
},

{
    type:"single",
    question:"Which is the largest ocean on Earth?",
    options:[
        "Atlantic Ocean",
        "Indian Ocean",
        "Pacific Ocean",
        "Arctic Ocean"
    ],
    answer:"Pacific Ocean"
},

{
    type:"multiple",
    question:"Which of these are web browsers?",
    options:[
        "Chrome",
        "Firefox",
        "Excel",
        "Edge"
    ],
    answer:["Chrome","Firefox","Edge"]
},

{
    type:"fill",
    question:"The chemical symbol of Gold is ____.",
    answer:"Au"
},

{
    type:"single",
    question:"How many continents are there?",
    options:["5","6","7","8"],
    answer:"7"
}

];

// ================================
// VARIABLES
// ================================

let current = 0;
let score = 0;

let timer;
let timeLeft = 15;
let totalTimeSpent = 0;

let userAnswers = [];

const question = document.getElementById("question");
const options = document.getElementById("options");

loadQuestion();

// ================================
// LOAD QUESTION
// ================================

function loadQuestion(){

    let q = quizData[current];

    document.getElementById("questionCount").innerHTML =
    `Question ${current+1} of ${quizData.length}`;

    document.getElementById("progressBar").style.width =
    `${(current/quizData.length)*100}%`;

    question.innerText = q.question;

    options.innerHTML = "";

    // ------------------------
    // SINGLE CHOICE
    // ------------------------

    if(q.type === "single"){

        q.options.forEach(option=>{

            let btn = document.createElement("button");

            btn.classList.add("option");

            btn.innerText = option;

            btn.onclick = ()=>{

                document
                .querySelectorAll(".option")
                .forEach(b=>b.classList.remove("selected"));

                btn.classList.add("selected");

            };

            options.appendChild(btn);

        });

    }

    // ------------------------
    // MULTIPLE CHOICE
    // ------------------------

    else if(q.type === "multiple"){

        q.options.forEach(option=>{

            let label = document.createElement("label");

            label.innerHTML =

            `
            <input
            type="checkbox"
            value="${option}">

            ${option}
            `;

            options.appendChild(label);

            options.appendChild(document.createElement("br"));
            options.appendChild(document.createElement("br"));

        });

    }

    // ------------------------
    // FILL IN THE BLANK
    // ------------------------

    else{

        options.innerHTML =

        `
        <input
        type="text"
        id="fillAnswer"
        placeholder="Type your answer here">
        `;

    }

    startTimer();

}

// ================================
// TIMER
// ================================

function startTimer(){

    clearInterval(timer);

    timeLeft = 15;

    document.getElementById("timer").textContent =
    timeLeft;

    timer = setInterval(()=>{

        timeLeft--;

        totalTimeSpent++;

        document.getElementById("timer").textContent =
        timeLeft;

        if(timeLeft <= 0){

            clearInterval(timer);

            current++;

            if(current < quizData.length){

                loadQuestion();

            }

            else{

                showResult();

            }

        }

    },1000);

}
// =========================================
// NEXT BUTTON
// =========================================

document
.getElementById("nextBtn")
.addEventListener("click", nextQuestion);

function nextQuestion(){

    clearInterval(timer);

    let q = quizData[current];

    let correct = false;

    let userAnswer = "";

    // -------------------------
    // SINGLE CHOICE
    // -------------------------

    if(q.type === "single"){

        let selected =
        document.querySelector(".selected");

        if(selected){

            userAnswer =
            selected.innerText;

            if(userAnswer === q.answer){

                correct = true;

            }

        }
        else{

            userAnswer = "No Answer";

        }

    }

    // -------------------------
    // MULTIPLE CHOICE
    // -------------------------

    else if(q.type === "multiple"){

        let checked =
        Array.from(
        document.querySelectorAll(
        'input[type="checkbox"]:checked'
        ))
        .map(c=>c.value);

        userAnswer =
        checked.length
        ? checked.join(", ")
        : "No Answer";

        let selectedAnswers =
        [...checked].sort();

        let correctAnswers =
        [...q.answer].sort();

        correct =
        JSON.stringify(selectedAnswers)
        ===
        JSON.stringify(correctAnswers);

    }

    // -------------------------
    // FILL IN THE BLANK
    // -------------------------

    else{

        let value =
        document
        .getElementById("fillAnswer")
        .value
        .trim();

        userAnswer =
        value === ""
        ? "No Answer"
        : value;

        correct =
        value.toLowerCase() ===
        q.answer.toLowerCase();

    }

    // -------------------------
    // UPDATE SCORE
    // -------------------------

    if(correct){

        score++;

    }

    // -------------------------
    // SAVE ANSWER
    // -------------------------

    userAnswers.push({

        question:
        q.question,

        yourAnswer:
        userAnswer,

        correctAnswer:
        Array.isArray(q.answer)
        ? q.answer.join(", ")
        : q.answer,

        isCorrect:
        correct

    });

    // -------------------------
    // NEXT QUESTION
    // -------------------------

    current++;

    if(current < quizData.length){

        loadQuestion();

    }

    else{

        showResult();

    }

}
// =========================================
// SHOW RESULT
// =========================================

function showResult(){

    clearInterval(timer);

    document.querySelector(".quiz-card")
    .classList.add("hidden");

    document.getElementById("resultCard")
    .classList.remove("hidden");

    let totalQuestions = quizData.length;

    let correctAnswers = score;

    let wrongAnswers = totalQuestions - score;

    let percentage =
    ((score / totalQuestions) * 100).toFixed(0);

    document.getElementById("score").innerHTML =
    `${score} / ${totalQuestions}`;

    document.getElementById("totalQuestions").textContent =
    totalQuestions;

    document.getElementById("correctAnswers").textContent =
    correctAnswers;

    document.getElementById("wrongAnswers").textContent =
    wrongAnswers;

    document.getElementById("percentage").textContent =
    percentage + "%";

    document.getElementById("timeTaken").textContent =
    totalTimeSpent + " sec";

    let performance = "";
    let quote = "";

    if(percentage >= 90){

        performance = "🏆 Quiz Master";

        quote =
        "Excellent work! Keep challenging yourself and continue learning every day.";

        document.getElementById("celebration")
        .classList.remove("hidden");

    }

    else if(percentage >= 75){

        performance = "🌟 Excellent";

        quote =
        "Great job! Success comes from consistent effort and practice.";

        document.getElementById("celebration")
        .classList.remove("hidden");

    }

    else if(percentage >= 50){

        performance = "👍 Good Job";

        quote =
        "Good attempt! Every quiz helps you improve your knowledge.";

    }

    else{

        performance = "📚 Keep Practicing";

        quote =
        "Don't give up! Every mistake is a step toward success.";

    }

    document.getElementById("performanceMsg").textContent =
    performance;

    document.getElementById("quote").textContent =
    quote;

}

// =========================================
// REVIEW ANSWERS
// =========================================

document.getElementById("reviewBtn")
.addEventListener("click", ()=>{

    const reviewList =
    document.getElementById("reviewList");

    reviewList.innerHTML = "";

    userAnswers.forEach((item,index)=>{

        let card =
        document.createElement("div");

        card.className = "review-card";

        card.innerHTML =

        `
        <h3>Question ${index+1}</h3>

        <p><strong>${item.question}</strong></p>

        <p>
        <strong>Your Answer:</strong>
        ${item.yourAnswer}
        </p>

        <p>
        <strong>Correct Answer:</strong>
        ${item.correctAnswer}
        </p>

        <p class="${
            item.isCorrect
            ? "correct"
            : "wrong"
        }">

        ${
            item.isCorrect
            ? "✅ Correct"
            : "❌ Wrong"
        }

        </p>

        <hr>

        `;

        reviewList.appendChild(card);

    });

    document.getElementById("reviewSection")
    .classList.remove("hidden");

});

// =========================================
// DARK / LIGHT MODE
// =========================================

document.getElementById("toggleTheme")
.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    let btn =
    document.getElementById("toggleTheme");

    if(document.body.classList.contains("light")){

        btn.innerHTML = "🌙";

    }

    else{

        btn.innerHTML = "☀️";

    }

});