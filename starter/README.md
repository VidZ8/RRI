# Last Stand — P16 teden 5

Top-down zombie survival v brskalniku (HTML Canvas 2D + vanilla JS).

## Zagon

V mapi `starter/` zaženi lokalni strežnik:

```bash
py -m http.server 8080
```

(na Linuxu/macOS `python3 -m http.server 8080`)

Odpri [http://localhost:8080](http://localhost:8080).
Odpiranje `index.html` neposredno (`file://`) ne dela, ker brskalnik tako ne naloži JS modulov.

## Kontrole

| Tipka | Dejanje |
|-------|---------|
| W A S D ali puščice | premik |
| Shift (drži) | sprint (×1.6) |
| P | pavza / nadaljuj |
| miška | merjenje (križec) |
| levi klik (drži) | strel proti miški, cooldown 0.3 s |

## Game loop

`loop` → izračun `dt` → `update(dt)` → `draw()` → `requestAnimationFrame(loop)`.
Uporabljam delta time; `dt` je v sekundah, max dt = 0.05 s (ob vrnitvi z zavihka v ozadju igralec ne skoči).
`update` premika svet samo v stanju `PLAYING`, `draw` samo riše.

## Kaj je novega v tednu 5

- Miška v koordinatah canvasa (`mouseOnCanvas` z `getBoundingClientRect`), križec na poziciji miške.
- Strel proti miški v `js/bullets.js`: smer od središča igralca, enotski vektor, 640 px/s.
- Cooldown 0.3 s (`shotTimer`), krogle izginejo ob robu platna ali ob zidu.
- Zadeti dummy sovražnik za trenutek pobeli.

## Teden 4

- Trki AABB v `js/collision.js`: `aabbOverlap` (detect), `moveWithWalls` (resolve po oseh: najprej x, nato y).
- Tri ovire (zidovi) v `js/config.js`, igralec ne gre skozi in lahko drsi ob zidu.
- Dummy sovražnik `{x, y, w, h}` v `js/enemies.js` (zelen, desno spodaj), še brez hoje. Ob stiku igralec za trenutek posvetli.

## Teden 3

- `update(dt)` v `js/game.js`: `loop` kliče samo `update` in `draw`.
- Stanje igre `world.state` (`PLAYING` / `PAUSED`), izpis stanja zgoraj levo.
- Pavza s tipko P: svet obstane, izpiše se "PAUZA".

## Teden 2

- Koda je razdeljena v `js/` (`config`, `world`, `input`, `player`, `render`, `game`), kot v `demo/js/`.
- Premikanje deluje tudi s puščicami.
- Sprint s Shiftom: hitrost 320 px/s → 512 px/s, diagonala ostane normalizirana.
- Debug napis zgoraj levo: pozicija igralca in "SPRINT".

## Datoteke

| Datoteka | Namen |
|----------|-------|
| `js/config.js` | števila (igralec, sprint, krogle) in ovire `walls` |
| `js/world.js` | skupno stanje: canvas, stanje igre, igralec, sovražniki, tipke |
| `js/input.js` | tipkovnica → `world.keys`, miška → `world.mouse` |
| `js/player.js` | `updatePlayer(dt)` |
| `js/collision.js` | `aabbOverlap`, `hitsWall`, `moveWithWalls`, clamp |
| `js/enemies.js` | dummy sovražnik v `world.enemies` |
| `js/bullets.js` | `shoot`, `updateBullets` |
| `js/render.js` | `draw()` |
| `js/game.js` | zagon, `update(dt)` in game loop |

## Avtor

Vid Završnik
