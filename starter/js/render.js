import { WAVE_DELAY, walls } from "./config.js";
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

  for (let i = 0; i < world.enemies.length; i++) {
    const e = world.enemies[i];
    ctx.fillStyle = e.flashTimer > 0 ? "#ffffff" : e.color;
    ctx.fillRect(e.x, e.y, e.w, e.h);
    if (e.maxHp > 1) {
      ctx.fillStyle = "#111";
      ctx.fillRect(e.x, e.y - 6, e.w, 4);
      ctx.fillStyle = "#86efac";
      ctx.fillRect(e.x, e.y - 6, e.w * (e.hp / e.maxHp), 4);
    }
  }

  // Igralec
  ctx.fillStyle = player.hurtTimer > 0 ? "#f87171" : player.color;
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

  ctx.fillStyle = "#fbbf24";
  ctx.font = "700 16px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  for (let i = 0; i < world.popups.length; i++) {
    const p = world.popups[i];
    ctx.fillText(p.text, p.x, p.y);
  }
  ctx.textAlign = "left";

  ctx.strokeStyle = "#e8eaed";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(world.mouse.x - 6, world.mouse.y);
  ctx.lineTo(world.mouse.x + 6, world.mouse.y);
  ctx.moveTo(world.mouse.x, world.mouse.y - 6);
  ctx.lineTo(world.mouse.x, world.mouse.y + 6);
  ctx.stroke();

  ctx.font = "14px system-ui, sans-serif";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(0, 0, 0, 0.45)";
  ctx.fillRect(4, 4, 250, 66);
  ctx.fillStyle = "#e8eaed";
  ctx.fillText("HP", 10, 10);
  const barX = 36;
  const barY = 11;
  const barW = 160;
  const barH = 14;
  const hpRatio = player.hp / player.maxHp;
  ctx.fillStyle = "#2a2e35";
  ctx.fillRect(barX, barY, barW, barH);
  ctx.fillStyle = hpRatio > 0.4 ? "#4ade80" : "#f87171";
  ctx.fillRect(barX, barY, barW * hpRatio, barH);
  ctx.fillStyle = "#e8eaed";
  ctx.fillText(player.hp + " / " + player.maxHp, barX + barW + 8, 10);
  ctx.fillText("Točke " + world.score, 10, 31);
  ctx.fillText("Val " + world.wave, 10, 50);

  ctx.fillStyle = "#9aa0a6";
  let text = "x: " + Math.round(player.x) + "  y: " + Math.round(player.y);
  if (world.keys.shift) text += "  SPRINT";
  ctx.fillText(text, 10, 78);
  ctx.fillText(world.state, 10, 96);

  if (world.state === "PLAYING" && world.enemies.length === 0) {
    const left = Math.ceil(WAVE_DELAY - world.waveTimer);
    ctx.fillStyle = "#e8eaed";
    ctx.font = "700 32px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Val " + (world.wave + 1) + " čez " + left + " s", world.W / 2, 60);
    ctx.textAlign = "left";
  }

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

  if (world.state === "GAME_OVER") {
    ctx.fillStyle = "rgba(15, 17, 21, 0.72)";
    ctx.fillRect(0, 0, world.W, world.H);
    ctx.fillStyle = "#e8eaed";
    ctx.font = "700 42px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KONEC IGRE", world.W / 2, world.H / 2 - 16);
    ctx.font = "18px system-ui, sans-serif";
    ctx.fillStyle = "#9aa0a6";
    ctx.fillText("Točke " + world.score + "    Val " + world.wave, world.W / 2, world.H / 2 + 24);
    ctx.fillText("R — igraj znova", world.W / 2, world.H / 2 + 52);
    ctx.textAlign = "left";
  }
}
