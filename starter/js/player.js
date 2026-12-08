import {
  PLAYER_COLOR,
  PLAYER_MAX_HP,
  PLAYER_SIZE,
  PLAYER_SPEED,
  SPRINT_MULTIPLIER,
} from "./config.js";
import { moveWithWalls } from "./collision.js";
import { world } from "./world.js";

// --- Igralec --------------------------------------------------------------
// Kasneje: sprite namesto fillRect; hitrost boš uravnaval v vajah.
export function resetPlayer() {
  return {
    x: world.W / 2 - PLAYER_SIZE / 2,
    y: world.H / 2 - PLAYER_SIZE / 2,
    w: PLAYER_SIZE,
    h: PLAYER_SIZE,
    speed: PLAYER_SPEED,
    color: PLAYER_COLOR,
    hp: PLAYER_MAX_HP,
    maxHp: PLAYER_MAX_HP,
    hurtTimer: 0,
  };
}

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

  moveWithWalls(player, dx * speed * dt, dy * speed * dt);
  if (player.hurtTimer > 0) player.hurtTimer -= dt;
}
