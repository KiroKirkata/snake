const game = document.getElementById("game");
const btn = document.getElementById("createSnake");
const scoreBox = document.getElementById("score");

let snake = [];
let food;
let direction = "right";
let score = 0;
let interval;
let selectedElement = null;

/* CREATE SNAKE */
btn.addEventListener("click", () => {
    resetGame();
    createSnake();
    createFood();
    startGame();
});

/* RESET */
function resetGame() {
    game.innerHTML = "";
    snake = [];
    score = 0;
    scoreBox.textContent = "Score: 0";
    clearInterval(interval);
}

/* CREATE SNAKE */
function createSnake() {
    for (let i = 0; i < 3; i++) {
        const part = document.createElement("div");
        part.classList.add("snake");
        if (i === 0) part.classList.add("head");

        part.style.left = `${200 - i * 20}px`;
        part.style.top = `200px`;
        part.setAttribute("draggable", true);

        addElementEvents(part);
        game.appendChild(part);
        snake.push(part);
    }
}

/* CREATE FOOD */
function createFood() {
    food = document.createElement("div");
    food.classList.add("food");
    placeFood();
    game.appendChild(food);

    food.addEventListener("click", () => {
        food.style.background = "orange";
    });
}

function placeFood() {
    food.style.left = `${Math.floor(Math.random() * 20) * 20}px`;
    food.style.top = `${Math.floor(Math.random() * 20) * 20}px`;
}

/* GAME LOOP */
function startGame() {
    interval = setInterval(moveSnake, 200);
}

/* MOVE */
function moveSnake() {
    const head = snake[0];
    let x = parseInt(head.style.left);
    let y = parseInt(head.style.top);

    if (direction === "right") x += 20;
    if (direction === "left") x -= 20;
    if (direction === "up") y -= 20;
    if (direction === "down") y += 20;

    if (x < 0 || y < 0 || x >= 400 || y >= 400) {
        alert("Game Over");
        resetGame();
        return;
    }

    for (let i = snake.length - 1; i > 0; i--) {
        snake[i].style.left = snake[i - 1].style.left;
        snake[i].style.top = snake[i - 1].style.top;
    }

    head.style.left = x + "px";
    head.style.top = y + "px";

    checkFoodCollision();
}

/* COLLISION */
function checkFoodCollision() {
    const head = snake[0];
    if (head.style.left === food.style.left &&
        head.style.top === food.style.top) {

        score += 10;
        scoreBox.textContent = "Score: " + score;
        growSnake();
        placeFood();
    }
}

/* GROW */
function growSnake() {
    const last = snake[snake.length - 1];
    const part = document.createElement("div");
    part.classList.add("snake");
    part.style.left = last.style.left;
    part.style.top = last.style.top;
    part.setAttribute("draggable", true);

    addElementEvents(part);
    game.appendChild(part);
    snake.push(part);
}

/* KEYBOARD */
document.addEventListener("keydown", e => {
    if (e.key === "ArrowUp") direction = "up";
    if (e.key === "ArrowDown") direction = "down";
    if (e.key === "ArrowLeft") direction = "left";
    if (e.key === "ArrowRight") direction = "right";
});

/* EVENTS */
function addElementEvents(el) {

    el.addEventListener("click", () => {
        if (selectedElement) selectedElement.classList.remove("active");
        selectedElement = el;
        el.classList.add("active");
        el.style.background =
            "#" + Math.floor(Math.random() * 16777215).toString(16);
    });

    el.addEventListener("mouseenter", () => {
        el.style.opacity = "0.7";
    });

    el.addEventListener("mouseleave", () => {
        el.style.opacity = "1";
    });

    el.addEventListener("dragstart", e => {
        e.dataTransfer.setData("text/plain", "");
        selectedElement = el;
    });

    game.addEventListener("dragover", e => e.preventDefault());

    game.addEventListener("drop", e => {
        if (!selectedElement) return;
        selectedElement.style.left = e.offsetX - 10 + "px";
        selectedElement.style.top = e.offsetY - 10 + "px";
    });

    let isDragging = false;
    let offsetX, offsetY;

    el.addEventListener("mousedown", e => {
        isDragging = true;
        offsetX = e.offsetX;
        offsetY = e.offsetY;
    });

    document.addEventListener("mousemove", e => {
        if (isDragging && selectedElement === el) {
            el.style.left =
                e.pageX - game.offsetLeft - offsetX + "px";
            el.style.top =
                e.pageY - game.offsetTop - offsetY + "px";
        }
    });

    document.addEventListener("mouseup", () => {
        isDragging = false;
    });
}
