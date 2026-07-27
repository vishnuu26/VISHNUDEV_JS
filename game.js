const player=document.querySelector(".child");
const arrow1=document.querySelector(".arrow1");
const scoreE=document.querySelector(".score");
const scoreValue=document.querySelector(".scoreValue");
let playery=180;
let arrowx= 0;
let arrowy=180;
let random;
let score = 0 ;
setInterval(()=> {
    arrowx+=25;
    if (arrowx>700) {
        arrowx=0;
        score++;
        random=Math.floor(Math.random()*300)+25;
        arrowy=random;
    }
    
    arrow1.style.left = arrowx + "px";
    arrow1.style.top = arrowy + "px";
    const a=arrow1.getBoundingClientRect();
    if(a.left<player.getBoundingClientRect().right && a.right>player.getBoundingClientRect().left && a.top<player.getBoundingClientRect().bottom && a.bottom>player.getBoundingClientRect().top) {
        alert("Game Over");
        restartGame();
    }
  
    scoreValue.innerHTML = score;
    
},100)

document.addEventListener("keydown", (e) => {
    if (e.key==="ArrowUp") {
        playery -= 25;
        if(playery < 0) {
            playery = 0;
        }
    } 
    if (e.key==="ArrowDown") {
        playery += 25;
        if(playery > 360) {
            playery = 360;
        }
    }
    player.style.top = playery + "px";
});
function restartGame() {
    playery = 180;
    arrowx = 0;
    arrowy = 180;
    player.style.top = playery + "px";
    arrow1.style.left = arrowx + "px";
    arrow1.style.top = arrowy + "px";
    score = 0;
    score.textContent = score;
}