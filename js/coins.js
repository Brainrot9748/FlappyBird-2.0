import { config } from "./config.js";

export class Coin {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.width = config.coinSize;
    this.height = config.coinSize;
    this.collected = false;
  }

  update(velocityX) {
    this.x += velocityX;
  }

  draw(ctx) {
    if (!this.collected) {
      ctx.fillStyle = "gold";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.width/2, 0, 2 * Math.PI);
      ctx.fill();
    }
  }
}
