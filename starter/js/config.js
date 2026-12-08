export const PLAYER_SPEED = 320; // piksli na sekundo (delta-time)
export const PLAYER_SIZE = 32;
export const PLAYER_COLOR = "#00FFFF";
export const SPRINT_MULTIPLIER = 1.6;
export const PLAYER_MAX_HP = 50;
export const CONTACT_DAMAGE = 10;
export const HURT_COOLDOWN = 1.0;
export const KINDS = {
  walker: { w: 32, h: 32, speed: 60, hp: 2, color: "#4a7c59", points: 10 },
  runner: { w: 22, h: 22, speed: 150, hp: 1, color: "#d44545", points: 25 },
};
export const WAVE_SPEEDUP = 0.05;
export const WAVE_DELAY = 3;

export const walls = [
  { x: 140, y: 150, w: 200, h: 28 },
  { x: 600, y: 120, w: 28, h: 180 },
  { x: 300, y: 360, w: 200, h: 28 },
];

export const BULLET_SPEED = 640;
export const BULLET_COOLDOWN = 0.3;
export const BULLET_SIZE = 8;
