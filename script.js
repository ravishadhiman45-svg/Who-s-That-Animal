let questionTimer;
let timeLeft = 40;
let arr=["pic1.png","pic2.png","pic3.png","pic4.png","pic5.png"];
const startButton = document.querySelector("#startButton")
let questionText = document.querySelector("#question-text");
let start = startButton.addEventListener('click',function(){
    // console.log(" start button clicked");
    document.querySelector(".screen").style.display ="none";
    document.querySelector("#countDownScreen").classList.remove("screen-hidden");
    countDownstart();
})

function countDownstart(){
    let number = parseInt(document.querySelector("#count").innerText);
    // console.log(typeof(number));
    if(number>=0){
        let time= setInterval(() => {
            number = number-1;
            document.querySelector("#count").innerText = number;
            if (number<=0){
                clearInterval(time);
                quizStarts();
            }
        },1000);    

    }
}

function quizStarts(){
    document.querySelector(".screen").style.display ="none";
    document.querySelector("#countDownScreen").style.display ="none";
    document.querySelector("#quizScreen").classList.remove("screen-hidden");
    fetch_mcqs()
}

let questions;
async function fetch_mcqs(){
    try{
        console.log("fetching apis")
        let response = await fetch("https://opentdb.com/api.php?amount=10&category=27&difficulty=easy&type=multiple")
        let data = await response.json();
        questions= data.results.slice(0,5);
        console.log(questions);
        questions.sort(() => Math.random() - 0.5);
        showQuestions();
         }catch(error){
                    console.log(error);
    }
}

let correctQuestionIndex =0;
function showQuestions(){
    if(correctQuestionIndex<questions.length){
        const questionObj = questions[correctQuestionIndex];
        document.querySelector("#question-text").innerHTML = questionObj.question;
        const optionContainer = document.querySelector("#options");
        optionContainer.innerHTML="";
        let options = [...questionObj.incorrect_answers,questionObj.correct_answer];
        options.sort(()=>Math.random()-0.5);
        options.forEach(option=>{
            let btn = document.createElement("button");
            btn.innerHTML= option;
            btn.classList.add("option-btn");
            btn.onclick=()=> checkAnswer(option,questionObj.correct_answer);
            optionContainer.appendChild(btn);
        });
        let src_code = Math.floor(Math.random()*5);
        document.querySelector("#animal-img").src=arr[src_code];
        console.log(src_code);
        resetTimer();
    }else{
        showFinalScreen();
    }
}
let correctScores=0;
let incorrectScores=0;

function checkAnswer(selected,correct){
    clearInterval(questionTimer); 
    if (selected == correct){
        document.querySelector("#resultAnswer").innerHTML="CORRECT 😊"
        correctScores ++;
        console.log("correct answer");
    }else{
        console.log("incorrect answer");
        document.querySelector("#resultAnswer").innerHTML="INCORRECT 😔"
        incorrectScores++;
    }
    showScores();
    correctQuestionIndex++;
    showQuestions();
}

function showScores(){
    document.querySelector("#correct-score").innerText= correctScores;
    document.querySelector("#wrong-score").innerText= incorrectScores;
}

function resetTimer(){
    clearInterval(questionTimer);
    timeLeft=40;
    let timer = document.querySelector("#timer");
    timer.innerHTML=`Time : ${timeLeft}s`;
    questionTimer=setInterval(()=>{
        timeLeft--;
        timer.innerHTML=`Time : ${timeLeft}s`;
        if(timeLeft<=0){
            clearInterval(questionTimer);
            timer.innerHTML="Time up!!!";

            if(correctQuestionIndex < questions.length - 1){
                correctQuestionIndex++;
                showQuestions();
            } else {
                showFinalScreen();
            }
        }
    },1000)
}
function showFinalScreen(){
    clearInterval(questionTimer);
    document.querySelector("#quizScreen").style.display="none";
    document.querySelector("#startWindow").style.display="none";
    document.querySelector("#countDownScreen").style.display="none";
    document.querySelector("#result-screen").classList.remove("screen-hidden");
    document.querySelector("#final-correct-score").innerHTML= correctScores;
    document.querySelector("#final-incorrect-score").innerHTML= incorrectScores;

}
let restart_btn = document.querySelector("#restart-btn");

// restart_btn.onclick = function () {
//     // Reset Scores
//     correctScores = 0;
//     incorrectScores = 0;
//     correctQuestionIndex = 0;
//     timeLeft = 40;

//     // Reset UI elements
//     document.querySelector("#correct-score").innerText = correctScores;
//     document.querySelector("#wrong-score").innerText = incorrectScores;
//     document.querySelector("#resultAnswer").innerText = "";

//     // Hide all screens & show start screen
//     document.querySelector("#result-screen").classList.add("screen-hidden");
//     document.querySelector("#countDownScreen").classList.add("screen-hidden");
//     document.querySelector("#startWindow").style.display = "block";
//     document.querySelector("#startWindow").classList.remove("screen-hidden");
//     document.querySelector("#startWindow").style.display = "flex";  // Ensure it's visible


//     // Reset Timer UI
//     document.querySelector("#timer").innerHTML = `Time : ${timeLeft}s`;

//     // Fetch new questions
//     // setTimeout(fetch_mcqs, 5000);
//     countDownstart();
// };
