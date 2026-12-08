import { world } from "./world.js";

// --- Tipkovnica -----------------------------------------------------------
function dirFromKey(key) {
  const k = key.toLowerCase();
  if (k === "w" || k === "arrowup") return "w";
  if (k === "a" || k === "arrowleft") return "a";
  if (k === "s" || k === "arrowdown") return "s";
  if (k === "d" || k === "arrowright") return "d";
  return null;
}

function mouseOnCanvas(e) {
  const canvas = world.canvas;
  const rect = canvas.getBoundingClientRect();
  world.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
  world.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
}

export function bindInput(resetGame) {
  window.addEventListener("keydown", (e) => {
    const dir = dirFromKey(e.key);
    if (dir) {
      world.keys[dir] = true;
      e.preventDefault(); // prepreči scroll strani pri tipkah
    }
    if (e.key === "Shift") world.keys.shift = true;
    if (e.key.toLowerCase() === "p" && !e.repeat) {
      if (world.state === "PLAYING") world.state = "PAUSED";
      else if (world.state === "PAUSED") world.state = "PLAYING";
    }
    if (e.key.toLowerCase() === "r" && !e.repeat) resetGame();
  });

  window.addEventListener("keyup", (e) => {
    const dir = dirFromKey(e.key);
    if (dir) world.keys[dir] = false;
    if (e.key === "Shift") world.keys.shift = false;
  });

  const canvas = world.canvas;
  canvas.addEventListener("mousemove", mouseOnCanvas);
  canvas.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    mouseOnCanvas(e);
    world.mouse.down = true;
  });
  window.addEventListener("mouseup", () => {
    world.mouse.down = false;
  });
}
