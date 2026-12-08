# Last Stand — P16 teden 2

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

## Kaj je novega glede na teden 1

- Koda je razdeljena v `js/` (`config`, `world`, `input`, `player`, `render`, `game`), kot v `demo/js/`.
- Premikanje deluje tudi s puščicami.
- Sprint s Shiftom: hitrost 320 px/s → 512 px/s, diagonala ostane normalizirana.
- Debug napis zgoraj levo: pozicija igralca in "SPRINT".

## Datoteke

| Datoteka | Namen |
|----------|-------|
| `js/config.js` | števila (hitrost, sprint, velikost, barva) |
| `js/world.js` | skupno stanje: canvas, igralec, tipke |
| `js/input.js` | tipkovnica → `world.keys` |
| `js/player.js` | `updatePlayer(dt)` |
| `js/render.js` | `draw()` |
| `js/game.js` | zagon in game loop |

## Avtor

Vid Završnik
