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
