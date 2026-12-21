
export function getUI() {
  const id = name => document.getElementById(name);

  return {
    overlay: id("overlay"),
    overlayTitle: id("overlayTitle"),
    overlayText: id("overlayText"),
    startButton: id("startButton"),
    pauseButton: id("pauseButton"),
    restartButton: id("restartButton"),
    statusText: id("statusText"),
    levelLabel: id("levelLabel"),
    powerLabel: id("powerLabel"),
    powerBar: id("powerBar"),
    gustLabel: id("gustLabel"),
    timeLabel: id("timeLabel")
  };
}
