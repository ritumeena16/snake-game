    "use strict";

    // selectors
    const board = document.querySelector(".board");

    const startBtn = document.querySelector(".btn-start");
    const restartBtn = document.querySelector(".btn-restart");

    const modal = document.querySelector(".modal");

    const startGame = document.querySelector(".start-game");
    const gameOver = document.querySelector(".game-over");

    const scoreElement = document.querySelector("#score");
    const highScoreElement = document.querySelector("#high-score");
    const timeElement = document.querySelector("#time");

    const muteBtn = document.querySelector("#mute-btn");
    const muteIcon = muteBtn.querySelector("i");
    const pauseBtn = document.querySelector("#pause-btn");
    const pauseIcon = pauseBtn.querySelector("i");

    //load the sound files
     const eatFoodSound = new Audio("./eat.mp3");
     const gameOverSound = new Audio("./game-over.mp3");

    //time score high speed ko initialize
    let time = '00-00';
    let score = 0;
    let highScore = localStorage.getItem("highScore")? JSON.parse(localStorage.getItem("highScore")): 0;
    let speed = 300;

    //innerText 
    highScoreElement.innerText = highScore;

    // block-dimensions - grid calculation
    const blockWidth = 30;
    const blockHeight = 30;

    // to find number of rows and columns
    const cols = Math.floor(board.clientWidth/blockWidth);
    const rows = Math.floor(board.clientHeight/blockHeight);

     //snake ki default position
    let snake = [
        {
            x:1,
            y:2
        },
    ]

    //initially 
    let isIntervalId = null;

    let timerId = null;

    let isMuted = false;

    let isPaused = false;

    //default direction

    let direction = 'down';

    //makes blank array to contains the coordinates of each block
    const blocks = [];

    let food;

    function updateFoodPosition(){
        let onSnake;
        do{
             //array of object for snake
            food = {
                x:Math.floor(Math.random()*rows),
                y:Math.floor(Math.random()*cols)
            }
            onSnake=snake.some((seg)=> seg.x===food.x && seg.y===food.y);
        }while(onSnake);
    }

    function setupMuteBtn(){
    muteBtn.addEventListener("click", function(){
        isMuted = !isMuted;
        if(isMuted){
        muteIcon.classList.replace("ri-volume-up-line", "ri-volume-mute-line");
        }
        else{
            muteIcon.classList.replace("ri-volume-mute-line", "ri-volume-up-line");
        }

        muteBtn.blur();
    });
    }

    function setupPauseBtn(){
     pauseBtn.addEventListener("click", function(){
 
        if(modal.style.display !== "none") return;

        isPaused = !isPaused;
        if(isPaused){
            clearInterval(isIntervalId);
            clearInterval(timerId);
            pauseIcon.classList.replace("ri-pause-circle-line", "ri-play-circle-line");
        }
        else{
            startGameLoop();
            pauseIcon.classList.replace("ri-play-circle-line", "ri-pause-circle-line");
        }

        pauseBtn.blur();
     });
    }

    function resetPauseState(){
        isPaused = false;
        pauseIcon.classList.replace("ri-play-circle-line", "ri-pause-circle-line");
    }

    function PlayGameOverSound(){
        if(isMuted) return;
        gameOverSound.currentTime = 0;
        gameOverSound.play();
     }

     function PlayEatFoodSound(){
        if(isMuted) return;
        eatFoodSound.currentTime = 0;
        eatFoodSound.play();
     }

   function appendBlocks(){
   for(let row=0; row<rows; row++){
        for(let col = 0; col<cols; col++){

        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block; //coordinates for each rows and columns

    }
    }
   }

     function handleGameOver(){
            clearInterval(isIntervalId);//clear
            clearInterval(timerId);
            modal.style.display = "flex";//modal
            startGame.style.display = "none";//none
            gameOver.style.display = "flex";//flex
            PlayGameOverSound();
        }

    function startGameLoop(){

    isIntervalId = setInterval(()=>{
        
        render();

    },speed);

    //destructuring
    timerId = setInterval(()=>{

    let [min, sec] = time.split("-").map(Number);

    if(sec===59){
        min+=1;
        sec = 0;
    } 
    else{
        sec += 1;
    }

    time = `${String(min).padStart(2,'0')}-${String(sec).padStart(2,'0')}`;

    timeElement.innerText = time;

    },1000);

    }

    //frame per second 
    function render(){
    
    //make one variable
    let head = null;

        //add classList for food first time
        blocks[`${food.x}-${food.y}`].classList.add("food");

        //check the snake direction
        if(direction === 'left'){
        head = {x:snake[0].x, y:snake[0].y-1};
        }

        else if(direction === 'right'){
            head = {x:snake[0].x, y:snake[0].y+1};
        }

        else if(direction === 'down'){
            head = {x:snake[0].x+1, y:snake[0].y};
        }

        else if(direction === 'up'){
            head = {x:snake[0].x-1, y:snake[0].y};
        }
        

        snake.forEach((element) => {
        blocks[`${element.x}-${element.y}`].classList.remove("fill");
        });

        if(head.x<0 || head.x>=rows || head.y<0 || head.y>=cols){
            handleGameOver();
            return;
        }

        if(snake.some((seg)=> seg.x === head.x && seg.y===head.y)){
         handleGameOver();
         return;
        }

        //food consume logic
        if(head.x === food.x && head.y === food.y){

        blocks[`${food.x}-${food.y}`].classList.remove("food");//dissapear

        updateFoodPosition();

        PlayEatFoodSound();

        blocks[`${food.x}-${food.y}`].classList.add("food");//new coorfdinates

        snake.unshift(head);

        score += 10;

        scoreElement.innerText = score;

        if(score>highScore){
            highScore = score;
            localStorage.setItem("highScore", JSON.stringify(highScore));
            highScoreElement.innerText = highScore;
        }

        //speed logic
        if(speed>80){
            speed-=15;
            clearInterval(isIntervalId);
            isIntervalId = setInterval(render, speed);
        }

        }

        else
        {
        snake.unshift(head);

        snake.pop();
       }

        snake.forEach((element) => {
        blocks[`${element.x}-${element.y}`].classList.add("fill");
        });

    }

    function setStartAndRestartBtns(){

    startBtn.addEventListener("click", function(){

    modal.style.display = "none";

    unlockMobileAudio();
        
    startGameLoop();

    });

    restartBtn.addEventListener("click", restartGame);
    }

    function restartGame(){

        //before recalculation of new state first we have to clear previous state
        blocks[`${food.x}-${food.y}`].classList.remove("food");

        snake.forEach((segment)=>{
            blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
        });

        clearInterval(isIntervalId);
        clearInterval(timerId);

        score = 0;
        time = `00-00`;
        speed = 300;
        direction = 'down';

        scoreElement.innerText = score;
        highScoreElement.innerText = highScore;
        timeElement.innerText = time;

        modal.style.display = "none";

        resetPauseState();

        //recalculation
        snake = [
            {
                x:1,y:2
            },
        ]

        updateFoodPosition();

        startGameLoop();
    }

    function pressKey(){

         addEventListener("keydown", (e)=>{

        if(isPaused) return;

        if(e.key === "ArrowLeft" && direction!=="right"){
        direction = 'left';
        }
        else if(e.key === "ArrowRight" && direction!=="left"){
        direction = 'right';
        }
        else if(e.key === "ArrowDown" && direction!=="up"){
        direction = 'down'
        }
        else if(e.key === "ArrowUp" && direction!=="down"){
        direction = 'up';
        }

    });
    }
    
    function unlockMobileAudio(){

    eatFoodSound.volume = 0;
    gameOverSound.volume = 0;

    eatFoodSound.play().then(()=>{
        eatFoodSound.pause();//pause the sound
        eatFoodSound.currentTime = 0;//rewind the sound to start
        eatFoodSound.volume = 1; //reset the sound
    }).catch(()=>{});

    gameOverSound.play().then(()=>{
    gameOverSound.pause();//pause the sound
    gameOverSound.currentTime = 0;//rewind the sound to start
    gameOverSound.volume = 1; //reset the sound
    }).catch(()=>{});

   }

    let touchStartX = 0;
    let touchStartY = 0;

    function setTouchControls(){
    
    board.addEventListener("touchstart", (e)=>{
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
    },
    {
    passive:true
    }
    );

    board.addEventListener("touchend", (e)=>{
        if(isPaused) return;

        let touchEndX = e.changedTouches[0].screenX;
        let touchEndY = e.changedTouches[0].screenY;

        let diffX = touchEndX - touchStartX;
        let diffY = touchEndY - touchStartY;
        
        if(Math.abs(diffX)<30 && Math.abs(diffY)<30) return;

        if(Math.abs(diffX)> Math.abs(diffY)){
            if(diffX>0 && direction!=='left'){
                direction = 'right';
            }
            else if(diffX<0 && direction!=='right'){
                direction = 'left';
            }
        }

        else{
            if(diffY>0 && direction!=='up'){
                direction = 'down';
            }
            else if(diffY<0 && direction!=='down'){
                direction = 'up';
            }
        }
    },
    {
        passive:true
    }
    )

    }

    function init(){
        appendBlocks();
        updateFoodPosition();
        setStartAndRestartBtns();
        setupMuteBtn();
        setupPauseBtn();
        pressKey();
        setTouchControls();
    }

    init();
