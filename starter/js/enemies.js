import { CONTACT_DAMAGE, HURT_COOLDOWN, KINDS, WAVE_SPEEDUP } from "./config.js";
import { aabbOverlap, hitsWall, moveWithWalls } from "./collision.js";
import { world } from "./world.js";

function randomEdgeSpot(size) {
  const margin = 10;
  const maxX = world.W - size - margin;
  const maxY = world.H - size - margin;
  const side = Math.floor(Math.random() * 4);
  if (side === 0) return { x: margin + Math.random() * (maxX - margin), y: margin };
  if (side === 1) return { x: margin + Math.random() * (maxX - margin), y: maxY };
  if (side === 2) return { x: margin, y: margin + Math.random() * (maxY - margin) };
  return { x: maxX, y: margin + Math.random() * (maxY - margin) };
}

function isFreeSpot(box) {
  if (hitsWall(box)) return false;
  for (let i = 0; i < world.enemies.length; i++) {
    if (aabbOverlap(box, world.enemies[i])) return false;
  }
  const player = world.player;
  const dx = player.x + player.w / 2 - (box.x + box.w / 2);
  const dy = player.y + player.h / 2 - (box.y + box.h / 2);
  return Math.hypot(dx, dy) > 140;
}

function spawnEnemy(kind, wave) {
  const spec = KINDS[kind];
  let spot = randomEdgeSpot(spec.w);
  for (let tries = 0; tries < 30; tries++) {
    const box = { x: spot.x, y: spot.y, w: spec.w, h: spec.h };
    if (isFreeSpot(box)) break;
    spot = randomEdgeSpot(spec.w);
  }

  world.enemies.push({
    kind: kind,
    x: spot.x,
    y: spot.y,
    w: spec.w,
    h: spec.h,
    speed: spec.speed * (1 + WAVE_SPEEDUP * (wave - 1)),
    color: spec.color,
    hp: spec.hp,
    maxHp: spec.hp,
    points: spec.points,
    flashTimer: 0,
  });
}

// Val n ima 2 + n sovražnikov. Nov val pride, ko je arena prazna (enemies.length === 0).
export function spawnWave(n) {
  world.wave = n;
  world.enemies = [];
  const walkers = 2 + n;
  const runners = n > 1 ? n - 1 : 0;
  for (let i = 0; i < walkers; i++) spawnEnemy("walker", n);
  for (let i = 0; i < runners; i++) spawnEnemy("runner", n);
}

export function updateEnemy(e, dt) {
  const player = world.player;
  let dx = player.x + player.w / 2 - (e.x + e.w / 2);
  let dy = player.y + player.h / 2 - (e.y + e.h / 2);
  const len = Math.hypot(dx, dy);
  if (len > 0) {
    dx /= len;
    dy /= len;
  }
  moveWithWalls(e, dx * e.speed * dt, dy * e.speed * dt);

  if (aabbOverlap(player, e) && player.hurtTimer <= 0) {
    player.hp -= CONTACT_DAMAGE;
    player.hurtTimer = HURT_COOLDOWN;
    if (player.hp <= 0) {
      player.hp = 0;
      world.state = "GAME_OVER";
    }
  }
}
