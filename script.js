const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const highScoreElement = document.getElementById("highScore");

const gameOverScreen = document.getElementById("gameOverScreen");
const finalScoreElement = document.getElementById("finalScore");

const gridSize = 20;
const canvasSize = 400;

let snake;
let food;

let direction;
let nextDirection;

let score = 0;

let highScore = localStorage.getItem("snakeHighScore") || 0;

let gameRunning = false;

let gameSpeed = 120;
let gameInterval;

highScoreElement.textContent = highScore;


// Start game
function startGame() {

    snake = [
        {
            x: 200,
            y: 200
        },

        {
            x: 180,
            y: 200
        },

        {
            x: 160,
            y: 200
        }
    ];

    direction = "RIGHT";
    nextDirection = "RIGHT";

    score = 0;

    gameSpeed = 120;

    scoreElement.textContent = score;

    gameOverScreen.style.display = "none";

    createFood();

    gameRunning = true;

    clearInterval(gameInterval);

    gameInterval = setInterval(gameLoop, gameSpeed);
}


// Main game loop
function gameLoop() {

    if (!gameRunning) {
        return;
    }

    direction = nextDirection;

    moveSnake();

    if (checkCollision()) {
        endGame();
        return;
    }

    drawGame();
}


// Move snake
function moveSnake() {

    const head = {
        x: snake[0].x,
        y: snake[0].y
    };


    if (direction === "UP") {
        head.y -= gridSize;
    }

    if (direction === "DOWN") {
        head.y += gridSize;
    }

    if (direction === "LEFT") {
        head.x -= gridSize;
    }

    if (direction === "RIGHT") {
        head.x += gridSize;
    }


    snake.unshift(head);


    // Check food
    if (
        head.x === food.x &&
        head.y === food.y
    ) {

        score++;

        scoreElement.textContent = score;

        createFood();

        increaseSpeed();

    } else {

        snake.pop();

    }
}


// Create food
function createFood() {

    let validPosition = false;

    while (!validPosition) {

        food = {
            x: Math.floor(
                Math.random() *
                (canvasSize / gridSize)
            ) * gridSize,

            y: Math.floor(
                Math.random() *
                (canvasSize / gridSize)
            ) * gridSize
        };


        validPosition = !snake.some(
            segment =>
                segment.x === food.x &&
                segment.y === food.y
        );
    }
}


// Collision detection
function checkCollision() {

    const head = snake[0];


    // Wall collision
    if (
        head.x < 0 ||
        head.x >= canvasSize ||
        head.y < 0 ||
        head.y >= canvasSize
    ) {

        return true;
    }


    // Snake body collision
    for (let i = 1; i < snake.length; i++) {

        if (
            head.x === snake[i].x &&
            head.y === snake[i].y
        ) {

            return true;
        }
    }


    return false;
}


// Draw game
function drawGame() {

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    // Draw food
    ctx.fillStyle = "#ef4444";

    ctx.fillRect(
        food.x,
        food.y,
        gridSize,
        gridSize
    );


    // Draw snake
    snake.forEach(
        (segment, index) => {

            if (index === 0) {
                ctx.fillStyle = "#22c55e";
            } else {
                ctx.fillStyle = "#16a34a";
            }


            ctx.fillRect(
                segment.x,
                segment.y,
                gridSize - 1,
                gridSize - 1
            );
        }
    );
}


// Change direction
function changeDirection(newDirection) {

    if (!gameRunning) {
        return;
    }


    // Prevent 180-degree turns
    if (
        newDirection === "UP" &&
        direction !== "DOWN"
    ) {

        nextDirection = "UP";
    }


    if (
        newDirection === "DOWN" &&
        direction !== "UP"
    ) {

        nextDirection = "DOWN";
    }


    if (
        newDirection === "LEFT" &&
        direction !== "RIGHT"
    ) {

        nextDirection = "LEFT";
    }


    if (
        newDirection === "RIGHT" &&
        direction !== "LEFT"
    ) {

        nextDirection = "RIGHT";
    }
}


// Keyboard controls
document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "ArrowUp" ||
            event.key.toLowerCase() === "w"
        ) {

            changeDirection("UP");
        }


        if (
            event.key === "ArrowDown" ||
            event.key.toLowerCase() === "s"
        ) {

            changeDirection("DOWN");
        }


        if (
            event.key === "ArrowLeft" ||
            event.key.toLowerCase() === "a"
        ) {

            changeDirection("LEFT");
        }


        if (
            event.key === "ArrowRight" ||
            event.key.toLowerCase() === "d"
        ) {

            changeDirection("RIGHT");
        }
    }
);


// Increase game speed
function increaseSpeed() {

    if (score % 5 === 0 && gameSpeed > 50) {

        gameSpeed -= 10;

        clearInterval(gameInterval);

        gameInterval = setInterval(
            gameLoop,
            gameSpeed
        );
    }
}


// End game
function endGame() {

    gameRunning = false;

    clearInterval(gameInterval);

    finalScoreElement.textContent = score;

    gameOverScreen.style.display = "block";


    // Update high score
    if (score > highScore) {

        highScore = score;

        localStorage.setItem(
            "snakeHighScore",
            highScore
        );

        highScoreElement.textContent =
            highScore;
    }
}


// Restart game
function restartGame() {
    startGame();
}


// Start automatically
startGame();
