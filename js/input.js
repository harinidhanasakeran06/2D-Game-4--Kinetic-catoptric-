
export function bindInput(canvas, game) {
  const keys = game.keys;

  window.addEventListener("keydown", event => {
    const key = event.key.toLowerCase();

    if (
      ["arrowleft", "arrowright", "arrowup",
       "arrowdown", " "].includes(key)
    ) {
      event.preventDefault();
    }

    keys.add(key);

    if (key === " " && !event.repeat) {
      game.toggleMirror();
    }

    if (key === "p" && !event.repeat) {
      game.togglePause();
    }

    if (key === "r") {
      game.restart();
    }
  });

  window.addEventListener("keyup", event => {
    keys.delete(event.key.toLowerCase());
  });

  canvas.addEventListener("pointerdown", event => {
    game.dragging = true;
    canvas.setPointerCapture(event.pointerId);
    game.aim(event);
  });

  canvas.addEventListener("pointermove", event => {
    if (game.dragging) {
      game.aim(event);
    }
  });

  canvas.addEventListener("pointerup", () => {
    game.dragging = false;
  });

  canvas.addEventListener("pointercancel", () => {
    game.dragging = false;
  });
}
