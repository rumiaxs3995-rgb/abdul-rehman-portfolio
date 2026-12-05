# V3 — repaired photographic rotation

This patch uses only the newly uploaded V3 ZIP as the base. It does not use the V4 video or the V4.1 mask. The original portrait, 15 still-image angle inputs, all page content, layout, other animations and CSS remain unchanged. The delivered renderer retains the original scroll-only, forward/reverse 360-degree effect.

## Changes
- Rebuilt 120 image-sequence frames into 180 frames using forward optical-flow splatting, bidirectional confidence, a solid interpolated silhouette, and nearest foreground sampling for uncovered interior pixels.
- Special collar/tie alignment at the return-to-front transition.
- Original high-resolution front photograph remains unchanged, including the idle front asset. Original anchor images are retained in the project; atlas frames are encoded at WebP quality 96 rather than 91.
- Renderer validates atlas dimensions before use, caps travel at 60 source frames/sec, and preserves time-based easing and exact endpoints. No live crossfade and no video input.
- Both source renderer and shipped JS module were patched; the existing production application bundle and other CSS/JS files are byte-identical to the supplied V3.

## Checks completed
| Check | Result |
|---|---|
| Desktop Chromium, 1366x768 | 247 samples, 168 distinct frame indices, monotonic forward and reverse, endpoints 0→180→0, zero blank opacity samples, no page errors |
| Mobile Chromium emulation, 390x844 | 322 samples, 181 distinct frame indices, monotonic forward and reverse, endpoints 0→180→0, zero blank opacity samples, no page errors |
| Atlas count and dimensions | 15 atlases, 12 tiles each, 180 frames total, 2048x1536 atlas dimensions |
| Internal low-alpha audit | Previous V3: 4,305 pixels over 58 frames, maximum 824 in a frame. Repaired: 7 pixels in one retained anchor, maximum 7. This counts low-alpha pixels between opaque row edges within rows 40–399, with a 5px edge margin; not a general visual quality score. |
| Original photo and other layout files | Byte-identical to submitted V3 |
| JavaScript module syntax | Passed node --check |

A sampled contact sheet and desktop/mobile startup screenshots are included in verification/. Actual application modules were executed offline in Chromium with a local-asset mapping because direct localhost navigation was blocked by the environment. A fresh Vite build and a physical-device test were not performed. The supplied dist can run without npm install.

## Remaining limitations
These are interpolated still images with independently generated side/back views, not a geometry-based 3D portrait. Some residual texture distortion, silhouette variation or collar transitions are possible; the tests do not prove a pixel-perfect or artifact-free 360-degree visual result. A verified multi-view photo set or real 3D scan is necessary to guarantee faithful novel angles. No source video is used.

## Run
Extract to a new folder, stop any old server, then run `node serve.mjs` and open `http://localhost:4173`. Use Ctrl+F5 to avoid cached old atlases.
