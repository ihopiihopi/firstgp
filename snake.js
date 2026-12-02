//Variables = const och let
const canvas = document.getElementById('c');
const ctx = canvas.getContext('2d');
const score = document.getElementById('score');
const best = document.getElementById('best');
const overlay = document.getElementById('ov')
let snake, food, direction, next, timer, points;
best.textContent = 0;
score.textContent = 0;

function placeFood() {
    const empty = [];
    for (let y=0; y < 20; y++)
        for (let x = 0; x < 20; x++)
            if(!snake.some(p => p.x === x && p.y === y)) empty.push({x,y});
    food = empty[Math.floor(Math.random() * empty.length)];

}

function draw() {
    ctx.fillStyle = '#1d2b24';
    ctx.fillRect(0, 0, 420, 420);
    ctx.fillStyle = 'tomatpo';
    if (food) ctx.fillRect(food.x * 21, food.y * 21, 20, 20);
    ctx.fillStyle = 'limegreen';
    snakeforEach(p => ctx.fillRect(p.x * 21, p.y * 21, 20, 20));
}

function tick() {
    direction = next;
    const head = {x: snake[0].x + direction.x, y: snake[0].y + direction.y}    
    const eating = food && head.x === food.x && head.y === food.y;
    const body = eating ? snake : snake.slice(0, -1);

}

document.getElementById('start').onclick = () => {
    snake = [{x: 10, y: 10}];
    direction = next = {x:1, y:0}
    points = 0;
    placeFood();
    draw();

}