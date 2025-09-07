import { config } from "./config.js";

export class Energy {
  constructor() {
    this.value = 0;
  }

  add(amount) {
    this.value = Math.min(this.value + amount, config.energyMax);
  }

  consume() {
    if (this.value >= config.energyMax) {
      this.value = 0;
      return true; // ability triggered
    }
    return false;
  }

  draw(ctx) {
    ctx.fillStyle = "grey";
    ctx.fillRect(5, 100, 100, 10);
    ctx.fillStyle = "cyan";
    ctx.fillRect(5, 100, (this.value/config.energyMax)*100, 10);
  }
}
