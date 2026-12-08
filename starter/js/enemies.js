import { CONTACT_DAMAGE, HURT_COOLDOWN } from "./config.js";
import { aabbOverlap } from "./collision.js";
import { world } from "./world.js";

export function spawnDummyEnemy() {
  world.enemies.push({
    x: 720,
    y: 380,
    w: 32,
    h: 32,
    color: "#4a7c59",
    flashTimer: 0,
  });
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
