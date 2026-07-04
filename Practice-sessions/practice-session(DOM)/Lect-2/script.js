let game=document.querySelector(".game")
let bird=document.querySelector(".birdpng")




let birdtop=200;

let gravity=2;


setInterval(()=>{
    birdtop=birdtop+gravity;
bird.style.top=birdtop + "px";

},20)

document.addEventListener("keydown",(e)=>{
    if(e.code=="Space"){
    birdtop=birdtop-60
    bird.style.top=birdtop+"px"    
    }


})


function createPipe(){
    if(isGameOver==true)return 
    const pipeTop=document.createElement("div")
    const pipeBottom=document.createElement("div")
    pipeTop.classList.add("pipe")
    pipeBottom.classList.add("pipe");
    let gap=100;

    let gameHeight=game.clientHeight;
    let= maxHeight=gameHeight-gap-60

let topPipeHeight=Math.random()*maxHeight+40
let bottomPipeHeight=maxHeight-topPipeHeight-gap;
pipeTop.style.height=topPipeHeight+ "px"
pipeBottom.style.height=bottomPipeHeight+"px"
game.append(pipeTop,pipeBottom)

pipeTop.style.top=0 + "px"
pipeBottom.style.bottom=0 + "px"

let pipeLeft=game.clientWidth;
pipeTop.style.left=pipeLeft +"px"
pipeBottom.style.left=pipeLeft +"px"
let pipeMove = setInterval(() => {

    pipeLeft -= 2;
    pipeTop.style.left = pipeLeft + "px";
    pipeBottom.style.left = pipeLeft + "px";

    let birdRect = bird.getBoundingClientRect();
    let topRect = pipeTop.getBoundingClientRect();
    let bottomRect = pipeBottom.getBoundingClientRect();

    if (
        birdRect.left < topRect.right &&
        birdRect.right > topRect.left &&
        (
            birdRect.top < topRect.bottom ||
            birdRect.bottom > bottomRect.top
        )
    ) {
        clearInterval(pipeMove);
        gameOver();
    }

    if (pipeLeft < -40) {
        pipeTop.remove();
        pipeBottom.remove();
        clearInterval(pipeMove);
    }

},20);

}          
setInterval(()=>{
    createPipe()
},3000)

let isGameOver = false;

function gameOver(){

    if(isGameOver) return;

    isGameOver = true;

    alert("Game Over");

    location.reload();
}