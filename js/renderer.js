
import { REFLECTOR } from "./constants.js";

export function drawScene(ctx, game) {
  const w = 960;
  const h = 540;

  const bg = ctx.createLinearGradient(0, 0, 0, h);
  bg.addColorStop(0, "#1b302b");
  bg.addColorStop(1, "#080e10");

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Background clockwork
  ctx.strokeStyle = "#31463c";
  ctx.lineWidth = 2;

  for (let i = 0; i < 9; i++) {
    const x = 35 + i * 112;
    const y = 105 + (i % 2) * 25;

    ctx.beginPath();
    ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.stroke();

    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;

      ctx.beginPath();
      ctx.moveTo(x + Math.cos(a) * 29, y + Math.sin(a) * 29);
      ctx.lineTo(x + Math.cos(a) * 37, y + Math.sin(a) * 37);
      ctx.stroke();
    }
  }

  // Floor
  ctx.fillStyle = "#17231f";
  ctx.fillRect(0, 400, w, 140);

  ctx.strokeStyle = "#405449";
  ctx.beginPath();
  ctx.moveTo(0, 400);
  ctx.lineTo(w, 400);
  ctx.stroke();

  // Solar receiver
  const receiver = game.level.receiver;

  ctx.fillStyle = "#d8e66b";
  ctx.fillRect(receiver.x - 20, receiver.y - 12, 40, 25);

  ctx.fillStyle = "#26372d";
  ctx.fillRect(receiver.x - 13, receiver.y - 6, 26, 13);

  ctx.fillStyle = "#d8e66b";
  ctx.fillRect(receiver.x - 4, receiver.y - 24, 8, 12);

  // Reflector base
  ctx.fillStyle = "#708579";
  ctx.fillRect(211, 355, 18, 45);
  ctx.fillRect(180, 396, 80, 8);

  // Reflector dish
  const angle = game.tilt + game.rotation;

  ctx.save();
  ctx.translate(REFLECTOR.x, REFLECTOR.y);
  ctx.rotate(angle * Math.PI / 180);

  ctx.strokeStyle = "#d5e3d5";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.moveTo(-95, 0);
  ctx.quadraticCurveTo(0, 66, 95, 0);
  ctx.stroke();

  ctx.fillStyle = "#688477";
  ctx.beginPath();
  ctx.moveTo(-88, 0);
  ctx.quadraticCurveTo(0, 58, 88, 0);
  ctx.fill();

  ctx.restore();

  // Momentum crank
  ctx.strokeStyle = "#9eafa2";
  ctx.lineWidth = 5;

  ctx.beginPath();
  ctx.arc(365, 355, 34, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(365, 355);
  ctx.lineTo(390, 329);
  ctx.stroke();

  ctx.fillStyle = "#d8e66b";
  ctx.beginPath();
  ctx.arc(390, 329, 6, 0, Math.PI * 2);
  ctx.fill();

  // Light beam
  const radians = angle * Math.PI / 180;

  const endX = REFLECTOR.x + Math.cos(radians) * 700;
  const endY = REFLECTOR.y + Math.sin(radians) * 700;

  ctx.save();

  ctx.globalAlpha = game.hit ? 0.95 : 0.42;
  ctx.strokeStyle = game.hit ? "#f4ef9c" : "#c9d8a5";
  ctx.lineWidth = game.hit ? 8 : 3;
  ctx.shadowColor = "#e8f28b";
  ctx.shadowBlur = game.hit ? 25 : 8;

  ctx.beginPath();
  ctx.moveTo(REFLECTOR.x, REFLECTOR.y);
  ctx.lineTo(endX, endY);
  ctx.stroke();

  ctx.restore();

  // Level 2 moving wind shutters
  if (game.levelIndex === 1) {
    for (let i = 0; i < 4; i++) {
      const x = 490 + i * 78;
      const y = 150 + Math.sin(game.elapsed * 2 + i) * 22;

      ctx.fillStyle =
        game.gust === "LULL" ? "#8c4e51" : "#34463d";

      ctx.fillRect(x, y, 15, 230);
    }
  }

  // Dust particles
  for (const p of game.dust) {
    ctx.fillStyle = `rgba(205,220,160,${p.a})`;
    ctx.fillRect(p.x, p.y, p.s, p.s);
  }

  // Game labels
  ctx.fillStyle = "#9aab9e";
  ctx.font = "12px monospace";

  ctx.fillText("PARABOLIC REFLECTOR", 125, 435);
  ctx.fillText("MOMENTUM CRANK", 320, 435);
  ctx.fillText("SOLAR RECEIVER", 750, 245);

  ctx.fillStyle = "#d8e66b";

  ctx.fillText(`TILT ${Math.round(game.tilt)}°`, 130, 465);
  ctx.fillText(`MIRROR ${game.rotation}°`, 320, 465);
  ctx.fillText(`MOMENTUM ${Math.round(game.momentum)}%`, 320, 485);

  if (game.gust === "LULL") {
    ctx.fillStyle = "#e36b63";
    ctx.font = "bold 25px monospace";
    ctx.fillText("WIND LULL", 420, 80);
  }
}
