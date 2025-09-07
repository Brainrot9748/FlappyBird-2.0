import { config } from "./config.js";
import { Bird } from "./bird.js";
import { Pipe } from "./pipes.js";
import { Coin } from "./coins.js";
import { Energy } from "./energy.js";
import { Score } from "./score.js";
import { detectCollision } from "./utils.js";
import { setupInput } from "./input.js";

let board, ctx;
let birdImg, topPipeImg, bottomPipeImg;

// game objects
let bird;
let pipes = [];
let coins = [];
let energy;
let scoreManager;

// physics
let velocityX = config.baseVelocityX;
let gameOver = false;
let started = false; // wait until first flap

// setup
window.onload = () => {
  board = document.getElementById("board");
  board.width = config.boardWidth;
  board.height = config.boardHeight;
  ctx = board.getContext("2d");

  // load images
  birdImg = new Image();
  birdImg.src = "../assets/flappybird.png";

  topPipeImg = new Image();
  topPipeImg.src = "../assets/toppipe.png";

  bottomPipeImg = new Image();
  bottomPipeImg.src = "../assets/bottompipe.png";

  // initialize
  bird = new Bird(config.boardWidth / 8, config.boardHeight / 2, birdImg);
  energy = new Energy();
  scoreManager = new Score();

  // input
  setupInput(bird, () => {
    if (!started && !gameOver) started = true;
    if (gameOver) restartGame();
  });

  // pipe spawner
  setInterval(() => {
    if (started && !gameOver) placePipes();
  }, 1500);

  // game loop
  requestAnimationFrame(update);
};

// main loop
function update() {
  requestAnimationFrame(update);

  if (gameOver) return;

  ctx.clearRect(0, 0, board.width, board.height);

  // update bird
  if (started) {
    bird.update();
  }
  bird.draw(ctx);

  if (started && bird.y > board.height) {
    gameOver = true;
  }

  // update pipes
  let shieldUsedThisFrame = false; // FIX: track shield use
  for (let pipe of pipes) {
    pipe.update(velocityX);
    pipe.draw(ctx);

    if (!pipe.passed && bird.x > pipe.x + pipe.width) {
      scoreManager.distance += 0.5; // each pipe set counts as +1
      pipe.passed = true;
    }

    if (!shieldUsedThisFrame && detectCollision(bird, pipe)) {
      if (bird.hasShield) {
        bird.hasShield = false;       // consume shield
        shieldUsedThisFrame = true;   // avoid second collision in same frame
        flashScreen();                // feedback
        // new Audio("../assets/sounds/shield_break.wav").play(); // optional
      } else {
        gameOver = true;
        break;
      }
    }
  }

  // update coins
  for (let coin of coins) {
    coin.update(velocityX);
    if (!coin.collected) coin.draw(ctx);

    if (!coin.collected && detectCollision(bird, coin)) {
      coin.collected = true;
      scoreManager.coins++;
      energy.add(config.coinEnergyGain);
    }
  }

  // clear old pipes & coins
  while (pipes.length > 0 && pipes[0].x < -config.pipeWidth) pipes.shift();
  while (coins.length > 0 && coins[0].x < -config.coinSize) coins.shift();

  // difficulty progression
  if (scoreManager.distance > 10) velocityX = -3;
  if (scoreManager.distance > 20) velocityX = -4;
  if (scoreManager.distance > 40) velocityX = -5;

  // unlock shield ability when energy full
  if (energy.value >= config.energyMax && !bird.hasShield) {
    bird.hasShield = true;   // activate shield
    energy.value = 0;        // reset energy
  }

  // draw UI
  scoreManager.draw(ctx);
  energy.draw(ctx);

  // check game over
  if (gameOver) {
    ctx.fillStyle = "red";
    ctx.font = "30px sans-serif";
    let total = scoreManager.total();
    ctx.fillText("GAME OVER", 80, 200);
    ctx.fillText("Final Score: " + total, 60, 250);
    scoreManager.updateHighScore();

    document.getElementById("restartBtn").style.display = "block";
  }
}

// pipe generator
function placePipes() {
  let randomPipeY = -config.pipeHeight / 4 - Math.random() * (config.pipeHeight / 2);

  let topPipe = new Pipe(config.boardWidth, randomPipeY, topPipeImg);
  let bottomPipe = new Pipe(
    config.boardWidth,
    randomPipeY + config.pipeHeight + config.openingSpace,
    bottomPipeImg
  );

  pipes.push(topPipe, bottomPipe);

  // add coin in opening
  let coin = new Coin(
    config.boardWidth + config.pipeWidth / 2,
    randomPipeY + config.pipeHeight + config.openingSpace / 2
  );
  coins.push(coin);
}

// restart
function restartGame() {
  bird.x = config.boardWidth / 8;
  bird.y = config.boardHeight / 2;
  bird.velocityY = 0;
  bird.hasShield = false;

  pipes = [];
  coins = [];
  energy = new Energy();
  scoreManager = new Score();
  velocityX = config.baseVelocityX;
  gameOver = false;
  started = false;

  document.getElementById("restartBtn").style.display = "none";
}

// helper: flash screen when shield breaks
function flashScreen() {
  ctx.fillStyle = "rgba(0, 255, 255, 0.3)";
  ctx.fillRect(0, 0, board.width, board.height);
}
