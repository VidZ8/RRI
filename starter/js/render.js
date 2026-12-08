import { walls } from "./config.js";
import { aabbOverlap } from "./collision.js";
import { world } from "./world.js";

// --- Risanje --------------------------------------------------------------
export function draw() {
  const ctx = world.ctx;
  const player = world.player;

  // Počisti platno (temno ozadje — dopolnjuje CSS)
  ctx.fillStyle = "#1a1d23";
  ctx.fillRect(0, 0, world.W, world.H);

  for (let i = 0; i < walls.length; i++) {
    const wall = walls[i];
    ctx.fillStyle = "#5c6370";
    ctx.fillRect(wall.x, wall.y, wall.w, wall.h);
  }

  let touchingEnemy = false;
  for (let i = 0; i < world.enemies.length; i++) {
    const e = world.enemies[i];
    ctx.fillStyle = e.flashTimer > 0 ? "#ffffff" : e.color;
    ctx.fillRect(e.x, e.y, e.w, e.h);
    if (aabbOverlap(player, e)) touchingEnemy = true;
  }

  // Igralec
  ctx.fillStyle = touchingEnemy ? "#fecaca" : player.color;
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // Majhen "obraz" / smer — samo vizualni hint (opcijsko)
  ctx.fillStyle = "#93c5fd";
  ctx.fillRect(player.x + 8, player.y + 8, 6, 6);
  ctx.fillRect(player.x + 18, player.y + 8, 6, 6);

  ctx.fillStyle = "#fbbf24";
  for (let i = 0; i < world.bullets.length; i++) {
    const b = world.bullets[i];
    ctx.fillRect(b.x, b.y, b.w, b.h);
  }

  ctx.strokeStyle = "#e8eaed";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(world.mouse.x - 6, world.mouse.y);
  ctx.lineTo(world.mouse.x + 6, world.mouse.y);
  ctx.moveTo(world.mouse.x, world.mouse.y - 6);
  ctx.lineTo(world.mouse.x, world.mouse.y + 6);
  ctx.stroke();

  ctx.fillStyle = "#9aa0a6";
  ctx.font = "14px system-ui, sans-serif";
  ctx.textBaseline = "top";
  let text = "x: " + Math.round(player.x) + "  y: " + Math.round(player.y);
  if (world.keys.shift) text += "  SPRINT";
  ctx.fillText(text, 10, 10);
  ctx.fillText(world.state, 10, 28);

  if (world.state === "PAUSED") {
    ctx.fillStyle = "rgba(15, 17, 21, 0.6)";
    ctx.fillRect(0, 0, world.W, world.H);
    ctx.fillStyle = "#e8eaed";
    ctx.font = "700 42px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("PAVZA", world.W / 2, world.H / 2 - 16);
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillStyle = "#9aa0a6";
    ctx.fillText("P — nadaljuj", world.W / 2, world.H / 2 + 24);
    ctx.textAlign = "left";
  }
}
