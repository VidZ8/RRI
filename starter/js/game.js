/**
 * P16 — starter igra (teden 1)
 * HTML Canvas + vanilla JS, brez knjižnic.
 *
 * Cilj: igralec (modri pravokotnik) + WASD + game loop.
 * Teden 2+: tukaj dodamo sovražnika, trke, strele …
 */
import { attachCanvas, world } from "./world.js";
import { bindInput } from "./input.js";
import { resetPlayer, updatePlayer } from "./player.js";
import { spawnDummyEnemy, updateEnemies } from "./enemies.js";
import { shoot, updateBullets } from "./bullets.js";
import { draw } from "./render.js";

function resetGame() {
  world.player = resetPlayer();
  world.bullets = [];
  world.enemies = [];
  world.shotTimer = 0;
  world.state = "PLAYING";
  spawnDummyEnemy();
}

attachCanvas(document.getElementById("game"));
bindInput(resetGame);
resetGame();

function update(dt) {
  if (world.state !== "PLAYING") return;

  updatePlayer(dt);
  // Kasneje (teden 4+): tukaj posodobiš tudi sovražnike in strele.
  if (world.shotTimer > 0) world.shotTimer -= dt;
  if (world.mouse.down && world.shotTimer <= 0) shoot();
  updateBullets(dt);
  updateEnemies();
}

// --- Game loop (delta time) -----------------------------------------------
let lastTime = 0;

/**
 * Glavna zanka: requestAnimationFrame kliče to funkcijo vsak frejm.
 * @param {number} timestamp — čas iz rAF (ms)
 */
function loop(timestamp) {
  // Prvi frejm: nastavi lastTime, da dt ni ogromen
  if (!lastTime) lastTime = timestamp;

  // dt v sekundah; omejimo, da ob zavihku v ozadju ne "skoči"
  let dt = (timestamp - lastTime) / 1000;
  lastTime = timestamp;
  if (dt > 0.05) dt = 0.05; // max ~20 FPS ekvivalent skoka

  update(dt);
  draw();

  requestAnimationFrame(loop);
}

// Start
requestAnimationFrame(loop);
