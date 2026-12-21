
import { REFLECTOR } from "./constants.js";

export const clamp = (v, min, max) =>
  Math.max(min, Math.min(max, v));

export function gustState(level, elapsed) {
  if (!level.gustCycle) return "CALM";

  const phase = elapsed % level.gustCycle;

  if (phase < 2.5) return "LULL";
  if (phase < 4.3) return "BUILDING";

  return "WIND";
}

export function beamHitsReceiver(angleDeg, receiver, momentum) {
  const angle = angleDeg * Math.PI / 180;

  const dx = Math.cos(angle);
  const dy = Math.sin(angle);

  const vx = receiver.x - REFLECTOR.x;
  const vy = receiver.y - REFLECTOR.y;

  const along = vx * dx + vy * dy;
  const cross = Math.abs(vx * dy - vy * dx);

  return along > 0 &&
    along < 900 &&
    cross < 27 &&
    momentum > 10;
}
