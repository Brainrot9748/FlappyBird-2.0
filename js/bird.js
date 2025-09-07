// import { config } from "./config.js";

// export class Bird {
//   constructor(x, y, img) {
//     this.x = x;
//     this.y = y;
//     this.width = config.birdWidth;
//     this.height = config.birdHeight;
//     this.img = img;
//     this.velocityY = 0;
//     this.hasShield = false;
//   }

//   update() {
//     this.velocityY += config.gravity;
//     this.y = Math.max(this.y + this.velocityY, 0);
//   }

//   jump() {
//     this.velocityY = config.jumpStrength;
//   }

//   draw(ctx) {
//     ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
//   }
// }
import { config } from "./config.js";

export class Bird {
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.width = config.birdWidth;
    this.height = config.birdHeight;
    this.img = img;
    this.velocityY = 0;
    this.hasShield = false; // NEW
  }

  update() {
    this.velocityY += config.gravity;
    this.y = Math.max(this.y + this.velocityY, 0);
  }

  jump() {
    this.velocityY = config.jumpStrength;
  }

  draw(ctx) {
    // draw shield glow if active
    if (this.hasShield) {
      ctx.strokeStyle = "cyan";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(
        this.x + this.width / 2,
        this.y + this.height / 2,
        this.width,
        0,
        2 * Math.PI
      );
      ctx.stroke();
    }

    ctx.drawImage(this.img, this.x, this.y, this.width, this.height);
  }
}
