---
name: sprout-illustration
description: Generate complex Sprout illustrations for the Xiaohongshu journal visual direction. Use when the user asks for richer artwork, journal illustrations, hero pictures, stage vignettes, or when simple SVG doodles are not enough.
---

# Sprout illustration

Use this when Sprout needs drawn artwork: journal scenes, stage vignettes, deadline stamps as pictures, or any illustration more complex than a small inline SVG.

## Command

```bash
node scripts/generate-illustration.mjs --provider auto --aspect 4:3 --out .tmp/illustrations/hero.png --prompt "..."
```

`--provider` can be `auto`, `gemini`, `grok`, or `muse`.

`auto` uses the first available key:

1. `GEMINI_API_KEY` → `gemini-3-pro-image`, then flash image models
2. `XAI_API_KEY` → `grok-imagine-image-2.0`
3. `MODEL_API_KEY` or `MUSE_API_KEY` → `muse-image-2.0`

Never print or commit keys. `.env*` is gitignored.

If Gemini returns quota exceeded, try Grok or Muse when those keys exist. If no project key works, use the session image tool and save the file under `.tmp/illustrations/`.

## Visual rules

- Direction: warm, cute, designed Xiaohongshu maternity journal. Cream paper, washi tape, gouache, colored pencil, soft window light.
- Keep the existing journal layout and dividers. Replace only the pictures.
- No rounded-card UI inside the illustration. No fake screenshots. No watermark.
- Do not put Chinese, Japanese, or English sentences in the image. Lettering in generated pictures is unreliable. Put real copy in HTML.
- Prefer one rich scene over many tiny icons.
- Save working files under `.tmp/illustrations/`. Copy a chosen asset into `public/` only after the user accepts the picture.

## Prompt shape

Describe subject, setting, materials, palette, lighting, and framing. Example:

> Detailed gouache illustration on cream journal paper: an open maternity notebook, peach washi tape, a small ceramic cup with a two-leaf sprout, dried flowers, knitted baby socks, a crescent moon, warm window light, Xiaohongshu journal aesthetic, no text, no watermark.
