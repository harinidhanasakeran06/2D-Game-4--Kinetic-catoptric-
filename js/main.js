
import { Game } from "./game.js";
import { bindInput } from "./input.js";
import { getUI } from "./ui.js";

const canvas = document.getElementById("gameCanvas");

const ui = getUI();

const game = new Game(canvas, ui);

bindInput(canvas, game);

ui.startButton.addEventListener("click", () => {

  if (
    game.finished &&
    game.levelIndex === 0 &&
    ui.startButton.textContent.includes("Continue")
  ) {
    game.startNextLevel();
    return;
  }

  if (game.finished && game.levelIndex === 1) {
    game.levelIndex = 0;
  }

  game.restart();
});

ui.pauseButton.addEventListener("click", () => {
  game.togglePause();
});

ui.restartButton.addEventListener("click", () => {

  if (game.finished && game.levelIndex === 1) {
    game.levelIndex = 0;
  }

  game.restart();
});
