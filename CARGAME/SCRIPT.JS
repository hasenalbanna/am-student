const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const player = {
  x: canvas.width / 2 - 20,
  y: canvas.height - 80,
  width: 40,
  height: 80,
  speed: 5
};

let enemies = [];
let coins = [];
let score = 0;
let distance = 0;
let gameRunning = true;

const restartButton = document.getElementById("restartButton");
const scoreDisplay = document.getElementById("score");
const distanceDisplay = document.getElementById("distance");

// Load images
const playerImg = new Image();
playerImg.src = "racer.png";
const enemyImg = new Image();
enemyImg.src = "obs1.png";
const coinImg = new Image();
coinImg.src = "obs2.png";

// Game Functions
function spawnEnemy() {
  const enemy = {
    x: Math.random() * (canvas.width - 40),
    y: -100,
    width: 40,
    height: 80,
    speed: 3 + Math.random() * 2
  };
  enemies.push(enemy);
}

function spawnCoin() {
  const coin = {
    x: Math.random() * (canvas.width - 20),
    y: -100,
    width: 20,
    height: 20,
    speed: 2
  };
  coins.push(coin);
}

function update() {
  if (!gameRunning) return;

  distance += 1;
  distanceDisplay.textContent = distance;

  // Move player
  // Move player with arrow keys including up and down
if (keys.ArrowLeft && player.x > 0) {
  player.x -= player.speed;
}
if (keys.ArrowRight && player.x < canvas.width - player.width) {
  player.x += player.speed;
}
if (keys.ArrowUp && player.y > 0) {
  player.y -= player.speed;
}
if (keys.ArrowDown && player.y < canvas.height - player.height) {
  player.y += player.speed;
}

  // Move enemies and check for collision
  enemies.forEach((enemy, index) => {
    enemy.y += enemy.speed;
    if (enemy.y > canvas.height) enemies.splice(index, 1);
    if (isCollision(player, enemy)) endGame();
  });

  // Move coins and check for collection
  coins.forEach((coin, index) => {
    coin.y += coin.speed;
    if (coin.y > canvas.height) coins.splice(index, 1);
    if (isCollision(player, coin)) {
      score += 10;
      scoreDisplay.textContent = score;
      coins.splice(index, 1);
    }
  });

  // Spawn enemies and coins at intervals
  if (distance % 120 === 0) spawnEnemy();
  if (distance % 180 === 0) spawnCoin();
}

function isCollision(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw player car
  ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);

  // Draw enemies
  enemies.forEach((enemy) => {
    ctx.drawImage(enemyImg, enemy.x, enemy.y, enemy.width, enemy.height);
  });

  // Draw coins
  coins.forEach((coin) => {
    ctx.drawImage(coinImg, coin.x, coin.y, coin.width, coin.height);
  });
}

function gameLoop() {
  update();
  draw();
  if (gameRunning) requestAnimationFrame(gameLoop);
}

function endGame() {
  gameRunning = false;
  restartButton.classList.add("show");
  alert("Game Over! Final Score: " + score);
}

function restartGame() {
  player.x = canvas.width / 2 - 20;
  player.y = canvas.height - 80;
  enemies = [];
  coins = [];
  score = 0;
  distance = 0;
  gameRunning = true;
  restartButton.classList.remove("show");
  scoreDisplay.textContent = score;
  distanceDisplay.textContent = distance;
  gameLoop();
}

// Event Listeners
let keys = {};
window.addEventListener("keydown", (e) => (keys[e.key] = true));
window.addEventListener("keyup", (e) => (keys[e.key] = false));

// Start the game loop
gameLoop();
