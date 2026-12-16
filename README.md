# Ratbeat 🐀🎵

**A rat-radio rhythm game in a single 437 KB HTML file** — made for the Ratspeak 1MB Game Challenge.

![Ratbeat](media/thumbnail.png)

▶ **Play in your browser: https://tokio0x.github.io/ratbeat/**
(or download [`index.html`](index.html) and open it — no install, no server, works offline)
🎬 **Trailer:** [media/ratbeat-promo.mp4](media/ratbeat-promo.mp4) (30 s)

## Features

- **69 songs in 7 genres** — Xmas, Classic, Stage, Folk, Kids, Japan, Variety. Every song is a public-domain composition, re-arranged and **synthesized live in the browser**. There are no audio files.
- **3 difficulties** on a 3D note highway, with holds, combos and a full-combo celebration.
- **5 dress-up 3D rats** (Pip, Mochi, Chip, Byte, Coco) — hats, faces, shirts, neckwear and fur colours. The rats are drawn by a WebGL shader, not images.
- **Auto play** — a robot rat plays the song for you (scores are not saved).
- A painted backdrop for each genre, a Christmas theme with snow, real or chiptune instruments, and settings for speed, offset and hit sounds.

| Gameplay | Full combo | Ending |
|---|---|---|
| ![](media/gameplay.png) | ![](media/full-combo.png) | ![](media/ending.png) |

## Controls

| Key | Action |
|---|---|
| D F J K / tap | Hit the 4 lanes |
| ↑ ↓ / ← → | Pick a song / category |
| A | Auto play (in the difficulty popup) |
| Esc | Pause / back |

## Size budget

The challenge limit is 1 MiB with no external files. The whole game is one `index.html` of **437 KB (42.7 %)**:
code, songs, shader, font subset and 8 small WebP images (backdrops and the dance sprite sheet), all inline.

## Build

The sources are in `src/`. Node 18+ only, no dependencies:

```bash
node build.mjs          # → index.html (fails if over 1 MiB)
```

Developer tools (not part of the game):

- `node tools/serve.mjs` → http://127.0.0.1:8797 — the asset studio that paints the backdrops and dance frames into `src/assets/`.
- `node build.mjs --promo`, then `/promo` on the same server — the trailer. `tools/promo-rec.mjs` records it headlessly; convert with
  `ffmpeg -i promo/promo.webm -c:v libx264 -crf 18 -c:a aac -movflags +faststart ratbeat-promo.mp4`.

## License

[MIT](LICENSE) © 2026 tokky. Music: public domain. Font: Rounded M+ 1c (M+ FONTS LICENSE).
