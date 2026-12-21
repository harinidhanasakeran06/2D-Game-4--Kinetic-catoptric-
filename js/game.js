
import { LEVELS } from "./levels.js";

import {
  clamp,
  beamHitsReceiver,
  gustState
} from "./mechanics.js";

import {
  createDust,
  updateDust
} from "./effects.js";

import { drawScene } from "./renderer.js";

export class Game {
  constructor(canvas, ui) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.ui = ui;

    this.levelIndex = 0;
    this.keys = new Set();

    this.resetState();

    this.last = 0;
    this.frame = this.frame.bind(this);

    requestAnimationFrame(this.frame);
  }

  get level() {
    return LEVELS[this.levelIndex];
  }

  resetState() {
    this.tilt = -12;
    this.rotation = 0;
    this.momentum = 55;
    this.power = 0;

    this.time = this.level.time;
    this.elapsed = 0;

    this.gust = "CALM";
    this.hit = false;

    this.running = false;
    this.paused = false;
    this.finished = false;
    this.dragging = false;

    this.dust = createDust();
  }

  start() {
    this.running = true;
    this.paused = false;
    this.finished = false;

    this.ui.overlay.classList.add("hidden");
    this.ui.pauseButton.textContent = "Pause";
    this.ui.statusText.textContent =
      "The mechanism turns. Find the receiver.";
  }

  restart() {
    this.resetState();
    this.start();
    this.refreshHud();
  }

  startNextLevel() {
    this.levelIndex = 1;

    this.resetState();

    this.ui.overlayTitle.textContent = "THE HOLLOW GALE";
    this.ui.overlayText.textContent = this.level.description;
    this.ui.startButton.textContent = "Start Level 2";

    this.ui.overlay.classList.remove("hidden");
    this.refreshHud();
  }

  toggleMirror() {
    if (!this.running || this.paused) return;

    this.rotation = (this.rotation + 45) % 360;

    this.momentum = clamp(
      this.momentum + 10,
      0,
      100
    );

    this.ui.statusText.textContent =
      `Mirror rotated to ${this.rotation} degrees.`;
  }

  togglePause() {
    if (!this.running || this.finished) return;

    this.paused = !this.paused;

    this.ui.pauseButton.textContent =
      this.paused ? "Resume" : "Pause";

    this.ui.statusText.textContent =
      this.paused ? "Paused." : "The mechanism is moving again.";
  }

  aim(event) {
    const rect = this.canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) *
      960 / rect.width;

    const y = (event.clientY - rect.top) *
      540 / rect.height;

    this.tilt = clamp(
      Math.atan2(y - 350, x - 220) * 180 / Math.PI,
      -65,
      65
    );
  }

  finish(win) {
    this.running = false;
    this.finished = true;

    this.ui.overlayTitle.textContent =
      win ? "LIGHT RESTORED" : "THE WIND HAS DIED";

    this.ui.overlayText.textContent = win
      ? (this.levelIndex === 0
        ? "Receiver charged. The next chamber is waiting."
        : "You survived the Hollow Gale and restored the receiver.")
      : "The timer or crank momentum ran out before the receiver charged. Try again.";

    this.ui.startButton.textContent =
      win && this.levelIndex === 0
        ? "Continue to Level 2"
        : "Restart Level";

    this.ui.statusText.textContent =
      win
        ? "Receiver successfully charged."
        : "The chamber has gone dark.";

    this.ui.overlay.classList.remove("hidden");
  }

  update(dt) {
    if (!this.running || this.paused) return;

    this.elapsed += dt;
    this.time -= dt;

    this.gust = gustState(this.level, this.elapsed);

    // Reflector controls
    if (this.keys.has("arrowleft")) {
      this.tilt = clamp(this.tilt - dt * 42, -65, 65);
    }

    if (this.keys.has("arrowright")) {
      this.tilt = clamp(this.tilt + dt * 42, -65, 65);
    }

    // Crank momentum controls
    if (this.keys.has("w") || this.keys.has("arrowup")) {
      this.momentum = clamp(this.momentum + dt * 42, 0, 100);
    }

    if (this.keys.has("s") || this.keys.has("arrowdown")) {
      this.momentum = clamp(this.momentum - dt * 28, 0, 100);
    }

    const lull = this.gust === "LULL";

    this.momentum = clamp(
      this.momentum -
      (lull ? this.level.windDrain : this.level.windDrain * 0.18) * dt,
      0,
      100
    );

    if (!lull && this.momentum > 20) {
      this.momentum = clamp(
        this.momentum + this.level.windRecover * dt,
        0,
        100
      );
    }

    // Beam alignment
    this.hit = beamHitsReceiver(
      this.tilt + this.rotation,
      this.level.receiver,
      this.momentum
    );

    // Receiver charging
    if (this.hit) {
      this.power = clamp(
        this.power + dt * (this.momentum / 100) * 30,
        0,
        100
      );
    } else {
      this.power = clamp(
        this.power - dt * 1.5,
        0,
        100
      );
    }

    updateDust(
      this.dust,
      dt,
      this.elapsed,
      this.momentum
    );

    // Win and lose conditions
    if (this.time <= 0 || this.momentum <= 0) {
      this.finish(false);
    } else if (this.power >= 100) {
      this.finish(true);
    }

    this.refreshHud();
  }

  refreshHud() {
    this.ui.levelLabel.textContent =
      `0${this.levelIndex + 1} / 02`;

    this.ui.powerLabel.textContent =
      `${Math.floor(this.power)}%`;

    this.ui.powerBar.style.width =
      `${this.power}%`;

    this.ui.timeLabel.textContent =
      Math.max(0, Math.ceil(this.time));

    this.ui.gustLabel.textContent = this.gust;

    this.ui.gustLabel.style.color =
      this.gust === "LULL" ? "#e36b63" : "#d8e66b";
  }

  frame(now) {
    const dt = Math.min(
      (now - this.last) / 1000 || 0,
      0.05
    );

    this.last = now;

    this.update(dt);
    drawScene(this.ctx, this);

    requestAnimationFrame(this.frame);
  }
}
