let questions = [
    {
        question: "What is 2 + 2 ?",
        options: ["3", "4", "5", "6"],
        answer: "4"
    },
    {
        question: "What is capital of Morocco ?",
        options: ["Rabat", "Casablanca", "Fes", "Marrakech"],
        answer: "Rabat"
    },
    {
        question: "What is 5 * 3 ?",
        options: ["15", "10", "20", "25"],
        answer: "15"
    }
];

let currentIndex = 0;
let score = 0;


function loadQuestion(){

    let q = questions[currentIndex];

    document.getElementById("question").innerText = q.question;

    let options = document.getElementsByClassName("option");

    for(let i = 0; i < options.length; i++){
        options[i].innerText = q.options[i];
    }
}

loadQuestion();


function checkAnswer(btn){

    if(btn.innerText === questions[currentIndex].answer){
        score++;
        document.getElementById("score").innerText = "Score: " + score;
    }
}


function nextQuestion(){

    currentIndex++;

    if(currentIndex < questions.length){
        loadQuestion();
    }else{
        document.getElementById("question").innerText = "Quiz Finished!";
    }
}