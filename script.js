const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks Text Language",
            "Hyper Tool Language"
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Java", "Python", "CSS", "C++"],
        answer: "CSS"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "float"],
        answer: "var"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

function loadQuestion() {

    const q = quizData[currentQuestion];

    question.textContent = q.question;

    options.innerHTML = "";

    q.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.className =
            "w-full p-2 border rounded hover:bg-gray-200";

        button.addEventListener("click", () => {

            selectedAnswer = option;

            document.querySelectorAll("#options button")
                .forEach(btn =>
                    btn.classList.remove("bg-green-300")
                );

            button.classList.add("bg-green-300");
        });

        options.appendChild(button);
    });
}

loadQuestion();

nextBtn.addEventListener("click", () => {

    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === quizData[currentQuestion].answer) {
        score++;
    }

    selectedAnswer = "";
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {

    question.style.display = "none";
    options.style.display = "none";
    nextBtn.style.display = "none";

    result.classList.remove("hidden");

    result.innerHTML = `
        <h2 class="text-xl font-bold">Quiz Finished!</h2>
        <p class="mt-2">Score: ${score}/${quizData.length}</p>
    `;
}
