
let balls=document.querySelector("#panel-bottom");
function Bubbles(){
    let ball="";
    for(let i=1;i<=252;i++){
        ball += `<div id="bubble">${Math.floor(Math.random()*21)+0}</div>`;
    }
    balls.innerHTML = ball;
}


let timervalue = document.querySelector("#timerValue");
let time=20;
function timers(){
    let setTime = setInterval(function(){
        if(time>=0){
            timervalue.textContent=time;
           time--;
        
    }else{
        clearInterval(setTime);
        balls.innerHTML =`<h1>Game Over. Your Score is ${score}</h1>`;
    }
    },1000);
    
}



let hintValue = document.querySelector("#hitVal");
function newHit(){
    hintValue.textContent = Math.floor(Math.random()*20);
}

let scoreValue = document.querySelector("#scoreCard");
let score=0;
function increaseScore(){
    score +=5;
    scoreValue.textContent=score;
}


balls.addEventListener("click",function(val){
    let value =Number(val.target.textContent);
    if( hintValue.textContent==value ){
        increaseScore();
        Bubbles();
        newHit();
    }
})



Bubbles();
timers();
newHit();


let btn = document.querySelector(".btn");
btn.addEventListener("click",()=>{
    location.reload();
})


let button = document.querySelector(".back");
button.addEventListener("click",()=>{
    window.location.href = "Bubble_shooter.html";
})



