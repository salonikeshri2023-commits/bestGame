
const rowCout = 21;
const colCount = 19;
const tileSize = 32;
const boardWidth = colCount*tileSize;
const boardHeight = rowCout*tileSize;
let context;
let boards;


// Image
let blueGhost;
let orangeGhost;
let pinkGhost;
let redGhost;
let pacManUp;
let pacManDown;
let pacManLeft;
let pacManRight;
let wallImage;




const walls = new Set();
const foods = new Set();
const ghosts = new Set();
let pacman;


const direction = ['U','D','L','R'];

let score =0;
let lives =2;
let gameOver = false;

window.onload = function() {
    boards = document.querySelector("canvas");
    boards.height =boardHeight;
    boards.width = boardWidth;
    context = boards.getContext("2d");

    loadImage();
    Map();
    for(let ghost of ghosts.values()){
        const newDir = direction[Math.floor(Math.random()*4)];
        ghost.updateDirection(newDir);
}


    update();
    document.addEventListener("keyup",movePacman);

};

function loadImage(){
    wallImage = new Image();
    wallImage.src="wall.jpg.png";



    blueGhost = new Image();
    blueGhost.src="blue.jpg.png";

    orangeGhost = new Image();
    orangeGhost.src="orange.jpg.png";

    pinkGhost =new Image();
    pinkGhost.src="pinkGhost.jpg.png";

    redGhost = new Image();
    redGhost.src="redGhost.jpg.png";



    pacManUp =new Image();
    pacManUp.src="pacmanUp.jpg.png";

    pacManDown =new Image();
    pacManDown.src="pacmanDown.jpg.png";

    pacManLeft =new Image();
    pacManLeft.src="pacmanLeft.jpg.png";

    pacManRight =new Image();
    pacManRight.src="pacmanRight.jpg.png";

};

const map = [
    "XXXXXXXXXXXXXXXXXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X                 X",
    "X XX X XXXXX X XX X",
    "X    X       X    X",
    "XXXX XXXX XXXX XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXrXX X XXXX",
    "X       bpo       X",
    "XXXX X XXXXX X XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXXXX X XXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X  X     P     X  X",
    "XX X X XXXXX X X XX",
    "X    X   X   X    X",
    "X XXXXXX X XXXXXX X",
    "X                 X",
    "XXXXXXXXXXXXXXXXXXX" 
    

];




function Map(){
    walls.clear();
    foods.clear();
    ghosts.clear();
    
    for(let i=0;i<rowCout;i++){
        for(let j=0;j<colCount;j++){
            const row = map[i];
            const  mapChar = row[j]; 

            const x=j*tileSize;
            const y= i*tileSize;


            if(mapChar == 'X'){
                const wall = new Block(wallImage,x,y,tileSize,tileSize,);
                walls.add(wall);
            }else if(mapChar == 'b'){
                const ghost = new Block(blueGhost,x,y,tileSize,tileSize);
                ghosts.add(ghost);
            }else if(mapChar == 'o'){
                const ghost = new Block(orangeGhost,x,y,tileSize,tileSize);
                ghosts.add(ghost);
            }else if(mapChar == 'p'){
                const ghost = new Block(pinkGhost,x,y,tileSize,tileSize);
                ghosts.add(ghost);
            }else if(mapChar == 'r'){
                const ghost = new Block(redGhost,x,y,tileSize,tileSize);
                ghosts.add(ghost);
            }else if(mapChar == 'P'){
                pacman = new Block(pacManRight,x,y,tileSize,tileSize);
            }else if(mapChar == ' '){
                const food = new Block(null,x + 14,y + 14,4,4);
                foods.add(food);
            }
        }
    }
}



function update(){
    if(gameOver){
        return;
    }
    move();
    draw();
    setTimeout(update,50);
}

function draw(){
    context.clearRect(0,0,boards.width,boards.height);
    context.drawImage(pacman.image, pacman.x, pacman.y, pacman.width, pacman.height);

    for(let ghost of ghosts.values()){
        context.drawImage(ghost.image,ghost.x,ghost.y,ghost.width,ghost.height);
    }

    for(let wall of walls.values()){
        context.drawImage(wall.image,wall.x,wall.y,wall.width,wall.height);
    }
    context.fillStyle = "white";
    for(let food of foods.values()){
        context.fillRect(food.x,food.y,food.width,food.height);
    }


    // score
    context.fillStyle = "white";
    context.font="20px sans-serif";
    if(gameOver){
        context.fillText("Game Over: " +String(score),tileSize/2,tileSize/2);
    }else{
        context.fillText("X" + String(lives) + " " + String(score),tileSize/2,tileSize/2)
    }
}



function move(){
    pacman.x +=pacman.velocityX;
    pacman.y +=pacman.velocityY;

    for(let wall of walls.values()){
        if(collision(pacman,wall)){
            pacman.x -= pacman.velocityX;
            pacman.y -= pacman.velocityY;
            break;
        }
    }

    for(let ghost of ghosts.values()){

        if(collision(ghost,pacman)){
            lives -= 1;
            if(lives == 0){
                gameOver = true;
                return;
            }
            resetPosition();
        }

        if(ghost.y == tileSize*9 && ghost.direction!='U' && ghost.direction !='D'){
            ghost.updateDirection('U');
        }

        ghost.x +=ghost.velocityX;
        ghost.y +=ghost.velocityY;
        for(let wall of walls.values()){
            if(collision(ghost,wall)){
                ghost.x -=ghost.velocityX;
                ghost.y -=ghost.velocityY;
                const newDir = direction[Math.floor(Math.random()*4)];
                ghost.updateDirection(newDir);
            }
        }
    }


    // food
    let foodEaten =null;
    for(let food of foods.values()){
        if(collision(pacman,food)){
            foodEaten=food;
            score +=5;
            break
        }
    }
    foods.delete(foodEaten);


    // next-level
    if(foods.size== 0){
        map();
        resetPosition();

    }

}






function movePacman(e){
    if(gameOver){
        map();
        resetPosition();
        lives=2;
        score=0;
        gameOver=false;
        update();
        return;
    }


    if(e.code == "ArrowUp"  || e.code == "KeyW"){
        pacman.updateDirection('U');
    }
    else if(e.code == "ArrowDown"  || e.code == "KeyS"){
        pacman.updateDirection('D');
    }
    else if(e.code == "ArrowLeft"  || e.code == "KeyA"){
        pacman.updateDirection('L');
    }
    else if(e.code == "ArrowRight"  || e.code == "KeyD"){
        pacman.updateDirection('R');
    }


    // paceman image direction
    if(pacman.direction == 'U'){
        pacman.image = pacManUp;
    }
    else if(pacman.direction == 'D'){
        pacman.image = pacManDown;
    }
    else if(pacman.direction == 'R'){
        pacman.image = pacManRight;
    }
    else if(pacman.direction == 'L'){
        pacman.image = pacManLeft;
    }
}



function collision(a, b) {
    return a.x < b.x + b.width &&   //a's top left corner doesn't reach b's top right corner
           a.x + a.width > b.x &&   //a's top right corner passes b's top left corner
           a.y < b.y + b.height &&  //a's top left corner doesn't reach b's bottom left corner
           a.y + a.height > b.y;    //a's bottom left corner passes b's top left corner
}




function resetPosition(){
    pacman.reSets();
    pacman.velocityX=0;
    pacman.velocityY=0;

    for(let ghost of ghosts.values()){
        ghost.reSets();
        const newDir = direction[Math.floor(Math.random()*4)];
        ghost.updateDirection(newDir);
    }
}


class Block{
    constructor(image,x,y,width,height){
        this.image=image;
        this.x=x;
        this.y=y;
        this.width=width;
        this.height=height;

        this.startX = x;
        this.startY=y;

        this.direction ='R';
        this.velocityX=0;
        this.velocityY=0;

    }

    updateDirection(direction){
        const prevDirection = this.direction;
        this.direction=direction;
        this.updateVelocity();
        this.x += this.velocityX;
        this.y += this.velocityY;

        for(let wall of walls.values()){
            if(collision(this,wall)){
                this.x -= this.velocityX;
                this.y -= this.velocityY;
                this.direction = prevDirection;
                this.updateVelocity();
                return;

            }
        }

        
    }


    updateVelocity(){
        if(this.direction == 'U'){
            this.velocityX=0;
            this.velocityY= -tileSize/4;
        }
        else if(this.direction == 'D'){
            this.velocityX=0;
            this.velocityY= tileSize/4;
        }
        else if(this.direction == 'L'){
            this.velocityX=-tileSize/4;
            this.velocityY=0;
        }
        else if(this.direction == 'R'){
            this.velocityX=tileSize/4;
            this.velocityY=0;
        }
    }

    reSets() {
            this.x =this.startX;
            this.y = this.startY;
        }
}

let btn = document.querySelector("#btn");
btn.addEventListener("click",()=>{
    location.reload();
});


let back=document.querySelector(".back");
back.addEventListener("click",()=>{
    window.location.href="Bubble_shooter.html"
});


