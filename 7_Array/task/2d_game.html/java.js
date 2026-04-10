const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
x:180,
y:550,
width:40,
height:40,
speed:6
};

let blocks = [];
let score = 0;
let gameOver = false;

let keys = {};

document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function spawnBlock(){

blocks.push({
x:Math.random()*360,
y:-40,
width:40,
height:40,
speed:3 + Math.random()*2
});

}

setInterval(spawnBlock,1000);

function update(){

if(gameOver) return;

if(keys["ArrowLeft"] && player.x > 0){
player.x -= player.speed;
}

if(keys["ArrowRight"] && player.x < canvas.width - player.width){
player.x += player.speed;
}

blocks.forEach(block => {

block.y += block.speed;

if(
player.x < block.x + block.width &&
player.x + player.width > block.x &&
player.y < block.y + block.height &&
player.y + player.height > block.y
){
gameOver = true;
alert("Game Over! Score: " + score);
location.reload();
}

if(block.y > canvas.height){
score++;
document.getElementById("score").innerText = score;
}

});

}

function draw(){

ctx.clearRect(0,0,canvas.width,canvas.height);

ctx.fillStyle="cyan";
ctx.fillRect(player.x,player.y,player.width,player.height);

ctx.fillStyle="red";

blocks.forEach(block=>{
ctx.fillRect(block.x,block.y,block.width,block.height);
});

}

function gameLoop(){

update();
draw();

requestAnimationFrame(gameLoop);

}

gameLoop();