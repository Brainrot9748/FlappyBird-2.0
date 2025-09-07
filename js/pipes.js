import { config } from "./config.js";

export class Pipe {
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.width = config.pipeWidth;
    this.height = config.pipeHeight;
    this.img = img;
    this.passed = false;
  }

  update(velocityX) {
    this.x += velocityX;
  }

  draw(ctx) {
    ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
  }
}
