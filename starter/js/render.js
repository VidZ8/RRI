import { world } from "./world.js";

// --- Risanje --------------------------------------------------------------
export function draw() {
  const ctx = world.ctx;
  const player = world.player;

  // Počisti platno (temno ozadje — dopolnjuje CSS)
  ctx.fillStyle = "#1a1d23";
  ctx.fillRect(0, 0, world.W, world.H);

  // Igralec
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.w, player.h);

  // Majhen "obraz" / smer — samo vizualni hint (opcijsko)
  ctx.fillStyle = "#93c5fd";
  ctx.fillRect(player.x + 8, player.y + 8, 6, 6);
  ctx.fillRect(player.x + 18, player.y + 8, 6, 6);

  ctx.fillStyle = "#9aa0a6";
  ctx.font = "14px system-ui, sans-serif";
  ctx.textBaseline = "top";
  let text = "x: " + Math.round(player.x) + "  y: " + Math.round(player.y);
  if (world.keys.shift) text += "  SPRINT";
  ctx.fillText(text, 10, 10);
}
