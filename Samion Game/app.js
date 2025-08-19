let gameSequence=[];
let userSequnce=[];
let btns=["yellow","red" ,"purple","green"];

let start=false;
let level=0;
let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start==false){
        start=true;
        levelup();
    }
    console.log("game is start");
})



function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
          btn.classList.remove("flash");
    },1000)
    
}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
          btn.classList.remove("userflash");
    },1000)
    
}


function levelup(){
    userSequnce=[];
    level++; 
    h2.innerText=`level ${level}`;
    let randomidx=Math.floor(Math.random()*3);
    let randomCOlor=btns[randomidx];
    let randbtn=document.querySelector(`.${randomCOlor}`)
    gameSequence.push(randomCOlor);

    gameflash(randbtn);
}
 function checkAns(idx){
    
   
    if(userSequnce[idx]===gameSequence[idx]){
        if(userSequnce.length===gameSequence.length){
            setTimeout(levelup(),1000);
        }

    } 
    else{
        h2.innerHTML=`Game Over! Your score was <br>${level}</br> <br> Press any to start `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
                document.querySelector("body").style.backgroundColor="white";
        },150)
        rest();
    }
}

function btnpress(){
   let btn=this;
   userflash(btn);
   userColor=btn.getAttribute("id");
   
   userSequnce.push(userColor);


   checkAns(userSequnce.length-1);
}
let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
function rest(){
    start=false;
    userSequnce=[];
    gameSequence=[];
    level=0;
}