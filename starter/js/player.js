import { SPRINT_MULTIPLIER } from "./config.js";
import { world } from "./world.js";

// --- Posodobitev igralca --------------------------------------------------
/**
 * Premakne igralca glede na WASD in omeji na rob platna.
 * @param {number} dt — čas od zadnjega frejma v sekundah
 */
export function updatePlayer(dt) {
  const player = world.player;
  const keys = world.keys;
  let dx = 0;
  let dy = 0;

  if (keys.w) dy -= 1;
  if (keys.s) dy += 1;
  if (keys.a) dx -= 1;
  if (keys.d) dx += 1;

  // Diagonalno premikanje: normaliziraj, da ni hitrejše
  if (dx !== 0 || dy !== 0) {
    const len = Math.hypot(dx, dy);
    dx /= len;
    dy /= len;
  }

  const speed = keys.shift ? player.speed * SPRINT_MULTIPLIER : player.speed;

  player.x += dx * speed * dt;
  player.y += dy * speed * dt;

  // Omejitev na platno (clamp)
  player.x = Math.max(0, Math.min(world.W - player.w, player.x));
  player.y = Math.max(0, Math.min(world.H - player.h, player.y));
}
