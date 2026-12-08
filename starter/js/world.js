export const world = {
  canvas: null,
  ctx: null,
  W: 0,
  H: 0,
  state: "PLAYING",
  player: null,
  enemies: [],
  bullets: [],
  shotTimer: 0,
  score: 0,
  popups: [],
  wave: 0,
  waveTimer: 0,
  mouse: { x: 0, y: 0, down: false },
  // true = tipka je trenutno pritisnjena
  keys: { w: false, a: false, s: false, d: false, shift: false },
};

export function attachCanvas(canvas) {
  // --- Platno ---------------------------------------------------------------
  world.canvas = canvas;
  world.ctx = canvas.getContext("2d");
  world.W = canvas.width;
  world.H = canvas.height;
  world.mouse.x = world.W / 2;
  world.mouse.y = world.H / 2;
}
