
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth; canvas.height = window.innerHeight;
let keys = {}; window.addEventListener('keydown', e=>keys[e.key]=true);
window.addEventListener('keyup', e=>keys[e.key]=false);

let player = {x:100,y:100,radius:12, speed:3, keys:0};
let keysPos = [{x:300,y:200},{x:500,y:400},{x:700,y:300}];
let exit = {x:900,y:200,width:32,height:32};

function update(){
    if(keys['w']||keys['ArrowUp']) player.y -= player.speed;
    if(keys['s']||keys['ArrowDown']) player.y += player.speed;
    if(keys['a']||keys['ArrowLeft']) player.x -= player.speed;
    if(keys['d']||keys['ArrowRight']) player.x += player.speed;
    // check pickups
    keysPos = keysPos.filter(k=>{
        let d = Math.hypot(player.x-k.x,player.y-k.y);
        if(d<20){ player.keys+=1; /* play pickup sound */ return false;} return true;
    });
}

function draw(){
    ctx.fillStyle="#0c0c10"; ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle="yellow";
    keysPos.forEach(k=>ctx.beginPath(),ctx.arc(k.x,k.y,6,0,Math.PI*2),ctx.fill());
    ctx.fillStyle="red"; ctx.fillRect(exit.x,exit.y,exit.width,exit.height);
    ctx.fillStyle="white"; ctx.beginPath(); ctx.arc(player.x,player.y,player.radius,0,Math.PI*2); ctx.fill();
}

function loop(){ update(); draw(); requestAnimationFrame(loop);}
loop();
