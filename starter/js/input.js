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

export function bindInput() {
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
  });

  window.addEventListener("keyup", (e) => {
    const dir = dirFromKey(e.key);
    if (dir) world.keys[dir] = false;
    if (e.key === "Shift") world.keys.shift = false;
  });
}
