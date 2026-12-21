
export function createDust(count = 60) {
  return Array.from({ length: count }, () => ({
    x: Math.random() * 960,
    y: Math.random() * 390,
    a: 0.08 + Math.random() * 0.25,
    s: 1 + Math.random() * 2
  }));
}

export function updateDust(dust, dt, elapsed, momentum) {
  for (const particle of dust) {
    particle.x -= dt * (8 + momentum * 0.13);
    particle.y += Math.sin(
      elapsed + particle.x * 0.02
    ) * dt * 3;

    if (particle.x < 0) {
      particle.x = 960;
      particle.y = Math.random() * 390;
    }
  }
}
