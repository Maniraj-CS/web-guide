const score = document.querySelector('#score');
const highScore = document.querySelector('#high-score');
const timer = document.querySelector('#timer');
const board = document.querySelector('.board');
const startBtn = document.querySelector('.btn-start');
const restartBtn = document.querySelector('.btn-restart');
const gameOverModal = document.querySelector('.game-over');


const blockHight = 30;
const blockWidth = 30;

const columns = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHight);

const blocks = [];
let snacke = [{ x: 1, y: 2 }]; // snake body parts
let direction = 'right';
let intervalId = null;
let food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * columns) };
let time = "00-00";
let highScoreValue = localStorage.getItem('highScore') ? parseInt(localStorage.getItem('highScore')) : 0;
let scoreValue = 0;

highScore.innerText = `${highScoreValue}`;

for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
        const block = document.createElement('div');
        block.classList.add('block');
        board.appendChild(block);
        // block.innerText = `${row},${col}`;
        blocks[`${row}-${col}`] = block;
    }
}

function renderSnake() {

    let head = null;

    blocks[`${food.x}-${food.y}`].classList.add('food');

    if (direction === 'left') {
        head = { x: snacke[0].x, y: snacke[0].y - 1 };
    } else if (direction === 'right') {
        head = { x: snacke[0].x, y: snacke[0].y + 1 };
    } else if (direction === 'up') {
        head = { x: snacke[0].x - 1, y: snacke[0].y };
    } else if (direction === 'down') {
        head = { x: snacke[0].x + 1, y: snacke[0].y };
    }

    if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= columns || time === "05-00") {
        clearInterval(intervalId);
        document.querySelector('.modal').style.display = "block";
        document.querySelector('.start-game').style.display = 'none';
        gameOverModal.style.display = 'block';
        return;
    }

    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove('food');
        food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * columns) };
        blocks[`${food.x}-${food.y}`].classList.add('food');
        snacke.unshift(head);
        scoreValue = snacke.length * 5 - 5;
        score.innerText = `${scoreValue}`;

        if (scoreValue > highScoreValue) {
            highScoreValue = scoreValue;
            localStorage.setItem('highScore', highScoreValue.toString());
        }
    }

    snacke.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    snacke.unshift(head);
    snacke.pop();

    snacke.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.add('fill');
    })
}


startBtn.addEventListener('click', () => {
    document.querySelector('.modal').style.display = 'none';
    intervalId = setInterval(() => {
        renderSnake();
    }, 300);
});

function restartGame() {
    document.querySelector('.modal').style.display = 'none';

    blocks[`${food.x}-${food.y}`].classList.remove('food');
    snacke.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove('fill');
    });

    snacke = [{ x: 1, y: 2 }];
    direction = 'right';
    food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * columns) };
    score.innerText = '0';
    time = "00-00";
    timer.innerText = `00-00`;
    intervalId = setInterval(() => {
        renderSnake();
    }, 300);
}

restartBtn.addEventListener('click', () => {
    restartGame();
});

setInterval(() => {
    let [min, sec] = time.split('-').map(Number);
    sec++;
    if (sec === 60) {
        sec = 0;
        min++;
    }
    time = `${min.toString().padStart(2, '0')}-${sec.toString().padStart(2, '0')}`;
    timer.innerText = time;
}, 1000);


addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        direction = 'left';
    } else if (e.key === 'ArrowRight') {
        direction = 'right';
    } else if (e.key === 'ArrowUp') {
        direction = 'up';
    } else if (e.key === 'ArrowDown') {
        direction = 'down';
    }
});
