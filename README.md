# gtredlink.github.io

Landing page for **Sillage** and **Redoutable**, two custom firmwares for the
**M-VAVE FM-1**, with the [fm1-emu](https://github.com/joakimeriksson/fm1-emu)
WebAssembly simulator embedded so visitors can try both without hardware.

- **Sillage** — generative ambient / lo-fi / cinematic firmware.  
  <https://github.com/gtredlink/sillage>
- **Redoutable** — block-based live-coding firmware, 8 tracks, 64 voices.  
  <https://github.com/gtredlink/redoutable>

The page is plain HTML, CSS and JavaScript. No build step, no dependencies, no
tracking.

## Preview locally

```sh
./preview.sh          # http://localhost:8080/
```

`python3 -m http.server` serves `.wasm` as `application/wasm` on recent Python
versions. If your browser refuses the simulator, use any static server that
maps `.wasm` correctly (GitHub Pages does).

## Publish on GitHub Pages

The intended home is the user site **`gtredlink.github.io`**:

1. Create an empty public repository named `gtredlink.github.io` on GitHub.
2. From this folder:
   ```sh
   git init
   git add .
   git commit -m "site: Sillage & Redoutable FM-1 landing page"
   git branch -M main
   git remote add origin git@github.com:gtredlink/gtredlink.github.io.git
   git push -u origin main
   ```
3. In the repository: **Settings → Pages → Build and deployment**.
   Source: **Deploy from a branch**, branch **`main`**, folder **`/ (root)`**.
4. Wait for the first deployment, then open <https://gtredlink.github.io/>.

The site also works from a project page (`https://gtredlink.github.io/<repo>/`)
because every path is relative, but the canonical URLs and the Open Graph image
in `index.html` assume the user site. Update those if you use another URL.

## Structure

```
.
├── index.html                 # landing page (French, with an EN toggle)
├── assets/
│   ├── css/style.css
│   ├── js/i18n.js             # FR/EN copy
│   ├── js/app.js              # language, gallery, simulator
│   ├── fonts/                 # Barlow Semi Condensed (SIL OFL 1.1)
│   └── img/{sillage,redoutable}/
├── downloads/                 # .fwsc builds + SHA256SUMS
├── sim/                       # fm1-emu web simulator (MIT) + both packages
│   ├── index.html             # lightly rebranded, otherwise upstream
│   ├── custom.css             # embed framing
│   ├── firmwares.json         # the two catalog entries
│   └── *.wasm, *.js, ...
├── og.png                     # social preview (1200×630)
├── favicon.svg
├── .nojekyll                  # serve files as-is
└── preview.sh
```

## Updating a firmware

When a new build is ready:

1. Copy the new `.fwsc` to `downloads/` **and** to `sim/`, keeping a versioned
   filename, for example:
   ```sh
   cp ~/Documents/sillage/build/sillage-2.1.0.fwsc downloads/
   cp ~/Documents/sillage/build/sillage-2.1.0.fwsc sim/
   ```
2. Update the matching entry in `sim/firmwares.json` (`version`, `about`,
   `package`) and the version badges/links in `index.html`.
3. Regenerate the checksums:
   ```sh
   cd downloads && sha256sum *.fwsc > SHA256SUMS
   ```
4. Refresh the screenshots from each repo's `docs/screens/` into
   `assets/img/<firmware>/`, and the social image if the branding changed.
5. Commit and push.

The simulator code itself lives upstream at
[joakimeriksson/fm1-emu](https://github.com/joakimeriksson/fm1-emu) (MIT). To
refresh it, copy the upstream `web-sim/` files into `sim/`, then re-apply the
rebranding in `sim/index.html` and keep `sim/custom.css`, `sim/firmwares.json`
and the `.fwsc` packages.

## Editing the copy

All visible text is in French in `index.html` and is swapped by
`assets/js/i18n.js`. Elements carry `data-i18n="key"` (text) or
`data-i18n-html="key"` (small HTML snippets). Add a key to both the `fr` and
`en` tables to keep the two languages in sync.

The language choice is stored in `localStorage` under `gtredlink.lang`; the
page defaults to French.

## Credits and licences

- **Sillage** and **Redoutable** — © 2026 gtredlink, **GPL-3.0-only**.
  Source and licensing notes are in each repository.
- **fm1-emu** — © 2026 Joakim Eriksson, **MIT**. The simulator files in `sim/`
  are reused unchanged except for the page header/footer and the catalog.
- **Barlow Semi Condensed** — SIL Open Font License 1.1, see
  `assets/fonts/Barlow-OFL.txt`.
- **M-VAVE** and **FM-1** are trademarks of their respective owners. This is
  an independent community project, not affiliated with or endorsed by M-VAVE.
