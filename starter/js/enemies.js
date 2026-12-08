import {
  CONTACT_DAMAGE,
  ENEMY_COLOR,
  ENEMY_HP,
  ENEMY_SIZE,
  HURT_COOLDOWN,
  POINTS_PER_KILL,
} from "./config.js";
import { aabbOverlap, hitsWall } from "./collision.js";
import { world } from "./world.js";

function randomEdgeSpot() {
  const margin = 10;
  const maxX = world.W - ENEMY_SIZE - margin;
  const maxY = world.H - ENEMY_SIZE - margin;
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

function spawnEnemy() {
  let spot = randomEdgeSpot();
  for (let tries = 0; tries < 30; tries++) {
    const box = { x: spot.x, y: spot.y, w: ENEMY_SIZE, h: ENEMY_SIZE };
    if (isFreeSpot(box)) break;
    spot = randomEdgeSpot();
  }

  world.enemies.push({
    x: spot.x,
    y: spot.y,
    w: ENEMY_SIZE,
    h: ENEMY_SIZE,
    color: ENEMY_COLOR,
    hp: ENEMY_HP,
    maxHp: ENEMY_HP,
    points: POINTS_PER_KILL,
    flashTimer: 0,
  });
}

// Val n ima 2 + n sovražnikov. Nov val pride, ko je arena prazna (enemies.length === 0).
export function spawnWave(n) {
  world.wave = n;
  world.enemies = [];
  const count = 2 + n;
  for (let i = 0; i < count; i++) spawnEnemy();
}

export function updateEnemies() {
  const player = world.player;
  for (let i = 0; i < world.enemies.length; i++) {
    if (aabbOverlap(player, world.enemies[i]) && player.hurtTimer <= 0) {
      player.hp -= CONTACT_DAMAGE;
      player.hurtTimer = HURT_COOLDOWN;
      if (player.hp <= 0) {
        player.hp = 0;
        world.state = "GAME_OVER";
      }
    }
  }
}
