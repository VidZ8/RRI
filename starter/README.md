# Last Stand — P16 teden 8 (skupna baza)

Top-down zombie survival v brskalniku (HTML Canvas 2D + vanilla JS, brez knjižnic).
Preživi čim več valov zombijev, ki te lovijo, in zberi čim več točk.

## Zagon

V mapi `starter/` zaženi lokalni strežnik:

```bash
py -m http.server 8080
```

(na Linuxu/macOS `python3 -m http.server 8080`)

Odpri [http://localhost:8080](http://localhost:8080).
Odpiranje `index.html` neposredno (`file://`) ne dela, ker brskalnik tako ne naloži JS modulov.

## Kako igrati

| Tipka | Dejanje |
|-------|---------|
| W A S D ali puščice | premik |
| Shift (drži) | sprint (×1.6) |
| miška | merjenje (križec) |
| levi klik (drži) | strel proti miški, cooldown 0.3 s |
| P | pavza / nadaljuj |
| R | igraj znova |

- Imaš 50 HP. Stik z zombijem odvzame 10 HP, nato si 1 s nepremagljiv.
- **Walker** (zelen, velik): počasen, 2 HP, +10 točk.
- **Runner** (rdeč, majhen): hiter, 1 HP, +25 točk. Pojavi se od vala 2 naprej.
- Ko pobiješ vse zombije, čez 3 s pride nov val z več in malo hitrejšimi zombiji.
- Ko HP pade na 0, je konec igre (endless survival, zmage ni).

## Teden 8 baza

Skupna baza tednov 1–8: game loop z delta time in stanji (`PLAYING`, `PAUSED`, `GAME_OVER`), premik s sprintom in trki AABB z ovirami, strel proti miški s cooldownom, HP s `hurtTimer` in restartom, točke, valovi in HUD. Ta teden so dodani še zombiji, ki sledijo igralcu (seek), in dva tipa zombijev z različno hitrostjo, HP, barvo in točkami.

## Znane omejitve

- Ni pathfindinga: zombiji gredo naravnost proti igralcu, zato se ob zidu ustavijo ali drsijo ob njem, dokler igralec ne gre okoli.
- Zombiji se med sabo lahko prekrivajo.
- Ni zvoka, menija in spritov (samo pravokotniki).
- Odvisno od pozicije se lahko krogla pri zelo nizkem FPS (pod ~20) zgreši tanko oviro.

## Datoteke

| Datoteka | Namen |
|----------|-------|
| `js/config.js` | števila (igralec, sprint, krogle, HP), ovire `walls`, tipa `KINDS` |
| `js/world.js` | skupno stanje: canvas, stanje igre, igralec, sovražniki, krogle, točke, val, tipke, miška |
| `js/input.js` | tipkovnica → `world.keys`, miška → `world.mouse`, P, R |
| `js/player.js` | `resetPlayer`, `updatePlayer(dt)`, `hurtTimer` |
| `js/collision.js` | `aabbOverlap`, `hitsWall`, `moveWithWalls`, clamp |
| `js/bullets.js` | `shoot`, `updateBullets`, zadetek in točke |
| `js/enemies.js` | `spawnWave(n)`, `updateEnemy` (seek + škoda ob stiku) |
| `js/render.js` | `draw()`: svet, HUD, pavza, konec igre |
| `js/game.js` | `resetGame`, `update(dt)` in game loop |

## Zgodovina po tednih

- **Teden 8:** seek za vse zombije (`updateEnemy`), dva tipa (walker, runner), runnerji od vala 2, hitrost +5 % na val.
- **Teden 7:** točke (+10), valovi (2 + n sovražnikov, nov val 3 s po prazni areni), HUD.
- **Teden 6:** 50 HP, škoda 10 ob stiku, `hurtTimer` 1 s, `GAME_OVER`, R za restart.
- **Teden 5:** strel proti miški, cooldown 0.3 s, krogle izginejo ob robu in zidu.
- **Teden 4:** trki AABB, 3 ovire, prvi (dummy) sovražnik.
- **Teden 3:** `update(dt)`, stanje igre, pavza s P, max dt = 0.05 s.
- **Teden 2:** razdelitev v `js/`, puščice, sprint s Shiftom.

## Avtor

Vid Završnik
