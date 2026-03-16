
let gameseq=[];

let userseq=[];
let started=false;
let level=0;
let h2=document.querySelector("h2");
let h3=document.querySelector("h3");
let h1=document.querySelector("h1");
let btns=["red","yellow","green","purple"];
let startbtn= document.querySelector("#srt-btn");
let startscreen=document.querySelector("#Startgame");
startbtn.addEventListener("click",function(){
   if(started==false){
         startscreen.classList.add("hidden");
    console.log("game started");
    started=true;
    levelup();
  }
})

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`Level ${level}`;
    let randIdx=Math.floor(Math.random()*3);
    let randcolor=btns[randIdx];
    let randbtn=document.querySelector(`.${randcolor}`);
    btnFlash(randbtn);
    gameseq.push(randcolor);
    console.log(gameseq);
    btnFlash(randbtn);
}
function checkAns(idx){
   if(userseq[idx]===gameseq[idx]){
    if(userseq.length===gameseq.length){
      h3.innerHTML=`HIGHSCORE:${level}`;
      setTimeout(levelup, 1000);
    }
   }else{
     startscreen.classList.remove("hidden");
    startbtn.innerHTML=`<b>try again</b>`;
    h1.innerHTML=`GAME OVER!! `;
    h1.style.color="red";
    h3.innerHTML=`HIGHSCORE:${level}`;
      document.querySelector("body").style.backgroundColor="red";
      h2.style.color="#8B0000";
    setTimeout(function(){
      document.querySelector("body").style.backgroundColor="white";
    },150);
    reset();
   }
  
}
function btnpress(){
  console.log(this);
  let btn=this;
  btnFlash(btn);
  usercolor=btn.getAttribute("id");
  console.log(usercolor);
  userseq.push(usercolor);
  checkAns(userseq.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for( btn of allbtns){
  btn.addEventListener("click",btnpress);
}
 
function reset(){
  started=false;
  gameseq=[];
  userseq=[];
  level=0;
}