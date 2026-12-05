# Abdul Rehman — Cinematic Developer Portfolio, V3

## Open immediately (Windows)
Extract this ZIP into a new folder. Open the folder containing `serve.mjs`. Double-click `START-PORTFOLIO.bat`, or open PowerShell there and run:

```powershell
node serve.mjs
```

Open http://localhost:4173. Stop the server with Ctrl+C. If the previous version is still running, stop it before launching this version. Refresh the browser with Ctrl+F5. No npm installation is needed for the included `dist` preview.

## V3 updates
- Opening shutter retained. Portrait stays front-facing until scroll; scroll down to rotate and up to reverse.
- 120 image-based rotational frames, predecoded atlases, and a single-frame canvas renderer. No automatic spin or overlapping live frame blending.
- Four technology-specific roadmap visual cards, animated trace, icon reveals and hover effects.
- Technical Arsenal technology matrix with animated cards and icons, existing filters retained.
- Featured Projects visual reveals and hover interactions, original project details and links retained.
- Reduced-motion support and static portrait fallback.

## Edit from source

```powershell
npm install
npm run dev
npm run lint
npm run build
```

Source and the runnable distribution have been updated in parallel. Fresh production compilation was not verified here. See `VERIFICATION.md`. The portfolio can be hosted as a static site by serving the included `dist` folder.

`src/data/portfolioData.ts` contains the existing profile and project information. The mobile-phone website URL remains pending; add the actual URL there when available and rebuild. The original supplied front photograph is preserved in `public/images/portrait/abdur-suit-original.jpg`; the other angles are estimates, not genuine photos. Existing illustrative project previews remain identified as such. Contact is an email/WhatsApp workflow rather than a server-backed form.

`src/lib/scrollPortrait.ts` implements rotation. `scripts/prepare-scroll-turntable.py` regenerates the atlases from the existing anchor frames (Pillow, NumPy, OpenCV required). `src/styles/motion-v3.css` and `src/lib/motion-v3.js` provide lower-section animation; equivalent files are included in `dist`.

## V3 portrait repair
This release retains the V3 design and still-image rotation, with a regenerated 180-frame sequence. See `VERIFICATION.md` for tests and limitations. The shipped `dist` is ready to preview with `node serve.mjs`; no install is needed for preview. `scripts/repair-scroll-turntable.py` regenerates the repaired atlas sequence from the existing original anchor assets (Python, Pillow, NumPy and OpenCV required).
