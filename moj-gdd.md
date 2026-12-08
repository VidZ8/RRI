# Game Design Document — predloga (P16)

Izpolni med tednom 1 in dopolnjuj skozi semester.  
Tedni 01–08 (skupna baza): **Top-down Zombie Survival** (alternativa: **Dungeon Escape**).  
Projektna faza: **lastna igra** — posodobi ta GDD (ali naredi novega), da se ujema s tem, kar res oddajaš.

---

## 1. Osnovni podatki

| Polje | Vsebina |
|-------|---------|
| Naslov igre | Last Stand |
| Avtor / ekipa | Vid Završnik |
| Žanr | top-down survival |
| Platforma | brskalnik (HTML5 Canvas + JS) |
| Ciljna dolžina ene seje | npr. 3–10 min |
| Datum / verzija GDD | v0.1 |

## 2. Elevator pitch (2–3 stavki)

Top-down Survival Game: premikaš se z WASD, ciljaš z miško in preživiš čim več valov nasprotnikov. Igra je kratka, hitra in pri vsakem poskusu se ti beleži score.

## 3. Fantazija / tema

- Svet in ton (npr. mesto ponoči, podzemlje …):
- Referenčne igre (2–3):
- Zakaj Canvas / ta sklop mehanik ustreza temi:

## 4. Jedrne mehanike

Za vsako mehaniko: **vhod → pravilo → feedback**.

| # | Mehanika | Vhod | Pravilo | Feedback |
|---|----------|------|---------|----------|
| 1 | Premikanje | WASD ali puščice, Shift za sprint | 320 px/s (sprint ×1.6 = 512 px/s), diagonala normalizirana, ne gre čez rob canvasa | player se gladko premika po zaslonu, med sprintom se izpiše "SPRINT" |
| 2 | Streljanje | miška (merjenje) + levi klik, drži za neprekinjeno streljanje | krogla 8 × 8 px leti 640 px/s od središča igralca v smeri kazalca, med streli je 0,3 s cooldowna, krogla izgine ob robu, zidu ali zadetku | rumena krogla, križec na poziciji miške, zadeti zombi za trenutek pobeli (zvok strela kasneje) |
| 3 | Škoda / HP | stik z zombijem | igralec ima 50 HP, ob stiku izgubi 10 HP, nato je 1 s nepremagljiv (`HURT_COOLDOWN`) | palica HP v HUD se skrajša (pod 40 % postane rdeča), igralec je med nepremagljivostjo rdeč |
| 4 | Valovi / napredek | ko premagamo zadnjega nasprotnika | ko je arena prazna (`enemies.length === 0`), čez 3 s pride val n+1; val n ima 2 + n sovražnikov (val 1: 3, val 2: 4, val 3: 5 …), ki se pojavijo na robu platna, ne v zidu in ne blizu igralca | med čakanjem napis „Val 2 čez 3 s“ z odštevanjem, v HUD se zviša številka vala |
| 5 | Točke | premagan nasprotnik | sovražnik ima 2 HP (2 zadetka), ob uničenju +10 točk (`POINTS_PER_KILL`); hitrejši tip (+25) pride v tednu 8 | „+10“ se pokaže nad premaganim nasprotnikom, score v HUD se poveča |

## 5. Igralec

- Velikost / hitrost (začetne vrednosti): 32 × 32 px, 320 px/s, sprint ×1.6
- Zdravje: 50 HP, −10 HP ob stiku s sovražnikom, 1 s nepremagljivosti po zadetku
- Orožje / cooldown: pištola, krogla 640 px/s, cooldown 0,3 s
- Omejitve:

## 6. Sovražniki / ovire

| Tip | Vedenje | HP | Hitrost | Nagrada (score) |
|-----|---------|----|--------|-----------------|
| walker | zaenkrat stoji (sledenje v tednu 8) | 2 | 0 (teden 8) | 10 |
| runner | sledi hitro | | | |
| *(opcijsko)* | | | | |

Za **Dungeon Escape**: namesto valov opiši sobe, ključe, izhod.

**Arena (mapa):** platno 800 × 450 px, rob platna je meja sveta. Na njem so 3 ovire (zidovi): vodoravni zgoraj levo (200 × 28), navpični desno (28 × 180) in vodoravni spodaj (200 × 28). Igralec skozi ovire ne gre, ob njih lahko drsi.

## 7. Napredek in težavnost

- Score: +10 za vsakega uničenega sovražnika, ob R se ponastavi na 0
- Valovi / sobe: val 1 ima 3 sovražnike, vsak naslednji enega več (2 + n); nov val 3 s po tem, ko je arena prazna
- Kako se otežuje: več sovražnikov na val (+1 na val); v tednu 8 še hitrejši tip (runner) in sledenje igralcu
- Win condition (če obstaja) / lose condition: zmage ni (endless survival), cilj je čim več točk in valov; lose: ko HP pade na 0, se igra ustavi in prikaže "KONEC IGRE" s končnimi točkami in valom; s tipko R začneš znova brez osvežitve strani

## 8. Stanja igre

- `MENU` → `PLAYING` → `GAME_OVER` (in morebiti `PAUSE`): zdaj obstajata `PLAYING` in `PAUSED` (tipka P); `MENU` in `GAME_OVER` prideta kasneje
- Kaj vidi igralec v vsakem stanju: `PLAYING` — igra teče, stanje izpisano zgoraj levo; `PAUSED` — svet stoji, čez je napis "PAUZA"

## 9. UI / HUD

- Med igro (HP, score, val …): zgoraj levo na temnem pravokotniku palica HP, točke in val; med valovi odštevanje na sredini zgoraj
- Meni / game over: "KONEC IGRE", končne točke in val, "R — igraj znova"
- Dostopnost (kontrast, velikost besedila):

## 10. Asseti

| Asset | Opis | Vir / licenca | Status |
|-------|------|---------------|--------|
| sprite igralec | | | |
| sprite sovražnik | | | |
| SFX strel | | | |
| … | | | |

## 11. Tehnični okvir

- Datoteke: `index.html`, `style.css`, `game.js`, `assets/`
- Brez Phaser / Three.js (dogovor predmeta)
- Znane omejitve:

## 12. Lastna igra (projektna faza)

Po tednu 8: lastna igra, ne dodatni tedni polisha skupne baze kot glavni cilj. Glej `projekt/BRIEF.md`.

- Izhodišče: baza tedna 8 / nova Canvas igra:
- Ideja / pitch:
- Zakaj je doable v preostanku semestra:
- Merilo “končano” (vertical slice + demo):
- Asseti (sprite/zvok, vir, licenca):

## 13. Tveganja in plan B

- Kaj lahko odpade, če zmanjka časa:
- Minimalni igrivi rez (MVP):

## 14. Dnevnik sprememb GDD

| Datum | Spremeba |
|-------|----------|
| | Prva verzija |
| 8. 12. 2026 | Teden 2: puščice, sprint s Shiftom, številke v §4 in §5 |
| 8. 12. 2026 | Teden 3: stanje igre PLAYING / PAUSED (§8) |
| 8. 12. 2026 | Teden 4: arena s 3 ovirami (§6), dummy sovražnik |
| 8. 12. 2026 | Teden 5: streljanje proti miški (§4, §5) |
| 8. 12. 2026 | Teden 6: HP 50, škoda 10, hurt cooldown 1 s, GAME_OVER + R (§4, §5, §7) |
| 8. 12. 2026 | Teden 7: točke, valovi (2 + n), HUD (§4, §6, §7, §9) |
| | |

## AI refleksija (teden 1)

| Mehanika | Kaj je rekel AI (1 stavek) | Moja razlaga (2–4 stavki) | V GDD? |
|----------|----------------------------|---------------------------|--------|
| Streljanje | Krogla leti v smeri kazalca, med streli je 0,3 s cooldowna, ob zadetku zombi za trenutek pobeli in se sliši zvok strela. | Ko kklikneš levi klik iz igralca v smeri miške leti krogla ob zadetku nasprotnika ali roba izgine | ne |
| Škoda / HP | Igralec ima 3 srca, ob stiku z zombijem izgubi eno, nato je 1 s nepremagljiv, zaslon pa utripne rdeče. | Ko nasprotnik naredi stik s igralcom, igralec igubi HP oziroma nekaj točk svojega žviljenja npr. -10 od 50 | da |
| Valovi | Ko pade zadnji zombi, čez 3 s pride nov val z več in hitrejšimi zombiji, prikaže se velik napis „Val 3“ z odštevanjem. | Ko premagas zadnjega nasprotnika se začne nov val, nekje na HUD ti kaže in zviša številko vala | da |

---

*Oddaja: ta GDD + povezava do repozitorija. Posodobi pred demom lastne igre (`projekt/`).*
