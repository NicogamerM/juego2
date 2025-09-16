letscore = 0;
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

let box = 20;

let snake = [{ x: 9 * box, y: 10 * box }];

let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let dir;

document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft" && dir !== "RIGHT") dir = "LEFT";
  if (e.key === "ArrowUp" && dir !== "DOWN") dir = "UP";
  if (e.key === "ArrowRight" && dir !== "LEFT") dir = "RIGHT";
  if (e.key === "ArrowDown" && dir !== "UP") dir = "DOWN";
});

function draw() {

  ctx.fillStyle = "#222";
  ctx.fillRect(0, 0, 400, 400);


  for (let i = 0; i < snake.length; i++) {
    ctx.fillStyle = i === 0 ? "lime" : "green";
    ctx.fillRect(snake[i].x, snake[i].y, box, box);
  }

  ctx.fillStyle = "red";
  ctx.fillRect(food.x, food.y, box, box);

  let headX = snake[0].x;
  let headY = snake[0].y;

  if (dir === "LEFT") headX -= box;
  if (dir === "UP") headY -= box;
  if (dir === "RIGHT") headX += box;
  if (dir === "DOWN") headY += box;

  if (headX === food.x && headY === food.y) {
    food = {
      x: Math.floor(Math.random() * 20) * box,
      y: Math.floor(Math.random() * 20) * box
    };
  } else {
    snake.pop();
  }

  let newHead = { x: headX, y: headY };

  if (
    headX < 0 || headY < 0 ||
    headX >= 400 || headY >= 400 ||
    snake.some(s => s.x === headX && s.y === headY)
  ) {
    clearInterval(game); 
    alert("¡Game Over!");
  }

  snake.unshift(newHead);
}


let game = setInterval(draw, 100);
