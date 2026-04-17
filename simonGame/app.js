//step1 -> By pressing any key in the keyboard the game starts
//step2 -> The button flashes and it becomes Level 1
//Now the screen remain as it is until the user presses a button
//Now when the user starts the game he/she have to track the userSequence[] and the gameSequence[] which is running in the background
//step3 -> when the suer presses the button then we check two cases(if the sequence is same then we do level up, otherwise we show the user that he/she pressed the wrong button and the game is over.)
let gameSeq = [];
let userSeq = [];

let btns = ["green", "red", "yellow", "blue"];

let started = false;
let level = 0;
let h2 = document.querySelector('h2');

document.addEventListener('keypress', function(){
    if(started == false){
    console.log("game started");
    started = true;

    levelUp();
    }
});

//to flash a button
function btnFlash(btn){
    btn.classList.add('flash');
    setTimeout(function(){
        btn.classList.remove('flash');
    }, 250);
}

function userFlash(btn){
    btn.classList.add('userFlash');
    setTimeout(function(){
        btn.classList.remove('userFlash');
    }, 250);
}

function levelUp(){
    userSeq =[];
    level++;
    h2.innerText = `Level ${level}`;

    //random button flash
    let randIndx = Math.floor(Math.random()*3);
    let randColor = btns[randIndx];
    let randBtn = document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    console.log(gameSeq);
    btnFlash(randBtn);
}

function checkAns(idx){
    //console.log("curr level : ", level);
    if(userSeq[idx] == gameSeq[idx]){
        if(userSeq.length == gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }else{
        h2.innerHTML = `Game Over! Your score was <b>${level}</b>.<br>
        Press any key to start again.`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "white";
        },200);
        reset();
    }
} 

function btnPress(){
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute('id');
    console.log(userColor);
    userSeq.push(userColor);

    checkAns(userSeq.length-1);
}

let allBtns = document.querySelectorAll('.btn');
for(btn of allBtns){
    btn.addEventListener('click', btnPress);
}

function reset(){
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;

}
