import { config } from "./config.js";

export class Score {
  constructor() {
    this.distance = 0;
    this.coins = 0;
    this.highScore = localStorage.getItem("flappyHighScore") || 0;
  }

  total() {
    return Math.floor(this.distance) + (this.coins * config.scoreCoinMultiplier);
  }

  updateHighScore() {
    if (this.total() > this.highScore) {
      this.highScore = this.total();
      localStorage.setItem("flappyHighScore", this.highScore);
    }
  }

  draw(ctx) {
    ctx.fillStyle = "white";
    ctx.font = "20px sans-serif";
    ctx.fillText(`Distance: ${Math.floor(this.distance)}`, 5, 40);
    ctx.fillText(`Coins: ${this.coins}`, 5, 70);
    ctx.fillText(`Best: ${this.highScore}`, 200, 40);
  }
}
