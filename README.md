# I love you Alena — a rose written in typography
Procedural WebGL (Three.js r170) piece: ~26k (≈11k on phones) text fragments, each an instanced quad sampled from a glyph atlas of "I love you Alena" in 32 languages (the name always stays "Alena"). Petals, stem, leaves and sepals are parametric surfaces; every fragment is oriented along its surface. Intro: scattered pink/green text → assembly → macro shots → final bloom. Drag/touch to rotate, wheel/pinch to zoom, Replay and Sound buttons (sound is a generated soft piano waltz, off by default).

## Run
`npx serve .` (or any static server; ES modules need http, not file://).

## Deploy (no build step; three.js is vendored in `vendor/`)
- **GitHub Pages:** push, Settings → Pages → deploy from branch, root `/`.
- **Netlify / Cloudflare Pages:** build command empty, publish directory `/` (root).
All paths are relative, so subfolder hosting works. `npm run vendor` re-copies three.js after `npm i`.
