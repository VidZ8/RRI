import { PLAYER_COLOR, PLAYER_SIZE, PLAYER_SPEED } from "./config.js";

export const world = {
  canvas: null,
  ctx: null,
  W: 0,
  H: 0,
  state: "PLAYING",
  player: null,
  enemies: [],
  // true = tipka je trenutno pritisnjena
  keys: { w: false, a: false, s: false, d: false, shift: false },
};

export function attachCanvas(canvas) {
  // --- Platno ---------------------------------------------------------------
  world.canvas = canvas;
  world.ctx = canvas.getContext("2d");
  world.W = canvas.width;
  world.H = canvas.height;

  // --- Igralec --------------------------------------------------------------
  // Kasneje: sprite namesto fillRect; hitrost boš uravnaval v vajah.
  world.player = {
    x: world.W / 2 - PLAYER_SIZE / 2,
    y: world.H / 2 - PLAYER_SIZE / 2,
    w: PLAYER_SIZE,
    h: PLAYER_SIZE,
    speed: PLAYER_SPEED,
    color: PLAYER_COLOR,
  };
}
