export function setupInput(bird, restartFn) {
  document.addEventListener("keydown", e => {
    if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyX") {
      bird.jump();
      if (restartFn) restartFn();
    }
  });

  const restartBtn = document.getElementById("restartBtn");
  restartBtn.onclick = restartFn;
}
