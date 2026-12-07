# gtredlink.github.io

Landing page for **Sillage** and **Redoutable**, two custom firmwares for the
**M-VAVE FM-1**, with native WebAssembly demos so visitors can try both without
hardware.

- **Sillage**: generative ambient / lo-fi / cinematic firmware.  
  <https://github.com/gtredlink/sillage>
- **Redoutable**: block-based live-coding firmware, 8 tracks, 64 voices.
  Work in progress, inspired by Strudel, Sonic Pi, Loopmaster and FoxDot.  
  <https://github.com/gtredlink/redoutable>

The page also has desktop-player instructions for Windows, Linux and Apple
Silicon macOS, for playing the real `.fwsc` on a computer.

The page is plain HTML, CSS and JavaScript. No build step, no dependencies, no
tracking.

The landing page's simulator card opens the full-screen player in a new tab.
Both firmwares run from a native WebAssembly host build, with no CPU
emulation: **Sillage** in `sillage-demo/`, built from Sillage's `web/emu`, and
**Redoutable** in `redoutable-demo/`, built from Redoutable's `host/` and
`web/emu`. Each demo has a phone-sized touch surface and a how-to-play section
below the controls. The `.fwsc` downloads stay available on both firmware
cards.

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
2. This folder is already a git repository with one commit and an `origin`
   remote pointing at `git@github.com:gtredlink/gtredlink.github.io.git`.
   Push it:
   ```sh
   git branch -M main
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
├── index.html                 # landing page (English by default, FR auto-detect + toggle)
├── assets/
│   ├── css/style.css
│   ├── js/i18n.js             # FR/EN copy
│   ├── js/app.js              # language, gallery, simulator
│   ├── fonts/                 # Barlow Semi Condensed (SIL OFL 1.1)
│   └── img/{sillage,redoutable}/
├── downloads/                 # .fwsc builds + SHA256SUMS
├── sillage-demo/              # native Sillage 2.0.0 host build (GPL-3.0)
├── redoutable-demo/           # native Redoutable 0.2.0 host build (GPL-3.0)
├── og.png                     # social preview (1200×630)
├── favicon.svg
├── .nojekyll                  # serve files as-is
└── preview.sh
```

## Updating a firmware

When a new build is ready:

1. Copy the new `.fwsc` to `downloads/`, keeping a versioned filename, for
   example:
   ```sh
   cp ~/Documents/sillage/build/sillage-2.1.0.fwsc downloads/
   ```
2. Update the version badges/links in `index.html`, and rebuild the matching
   native demo (below).
3. Regenerate the checksums:
   ```sh
   cd downloads && sha256sum *.fwsc > SHA256SUMS
   ```
4. Refresh the screenshots from each repo's `docs/screens/` into
   `assets/img/<firmware>/`, and the social image if the branding changed.
5. Commit and push.

## Rebuilding the Sillage native demo

The Sillage tab uses the Emscripten host build, not the `.fwsc` emulator:

```sh
source ~/emsdk/emsdk_env.sh
cd ~/Documents/sillage
OM_VERSION=2.0.0 sh web/emu/build.sh
```

Copy `build/emu/omni.wasm` and `build/emu/worklet.js` into `sillage-demo/` under
versioned names (`omni-2.0.0.wasm`, `worklet-2.0.0.js`, referenced by the page). When refreshing `sillage-demo/index.html`, keep the compact
gtredlink wrapper (the extra `<style>`, the native header and the removed
marketing guide/footer). Copying the raw page would bring back the Niagara
Drift landing page. The page is GPL-3.0 (Sillage and Niagara Drift).

## Rebuilding the Redoutable native demo

Redoutable has its own host build in `~/Documents/redoutable/host` and a web
wrapper in `~/Documents/redoutable/web/emu`:

```sh
source ~/emsdk/emsdk_env.sh
cd ~/Documents/redoutable
./host/build_host.sh          # native smoke test: build/host/red_host
./web/emu/build.sh            # WebAssembly: build/emu/red.wasm
```

Copy `build/emu/red.wasm` and `build/emu/worklet.js` into `redoutable-demo/`
under versioned names (`red-0.2.0.wasm`, `worklet-0.2.0.js`, referenced by the
page), and copy `web/emu/index.html` to `redoutable-demo/index.html`.

## Editing the copy

The static HTML is in English. `assets/js/i18n.js` holds the French and
English copy; elements carry `data-i18n="key"` (text) or `data-i18n-html="key"`
(small HTML snippets). Add a key to both the `fr` and `en` tables to keep the
two languages in sync.

On a first visit the page looks at the browser's primary language
(`navigator.languages[0]`): French if it starts with `fr`, English otherwise.
A manual toggle overrides that and is stored in `localStorage` under
`gtredlink.lang`. Clear that key to return to automatic detection.

## Credits and licences

- **Sillage** and **Redoutable**: © 2026 gtredlink, **GPL-3.0-only**.
  Source and licensing notes are in each repository.
- **fm1-emu**: © 2026 Joakim Eriksson, **MIT**. Used only for the optional
  desktop player linked from the page, not for the browser demos.
- **Sillage native demo**: Sillage © 2026 gtredlink, **GPL-3.0-only**; its
  host panel and simulator are from **Niagara Drift** by Evan Yerburgh,
  **GPL-3.0-only**, built with **Emscripten**. The `sillage-demo/` page is a
  compact wrapper around that build.
- **Redoutable native demo**: Redoutable © 2026 gtredlink, **GPL-3.0-only**,
  built with **Emscripten**.
- **Barlow Semi Condensed**: SIL Open Font License 1.1, see
  `assets/fonts/Barlow-OFL.txt`.
- **M-VAVE** and **FM-1** are trademarks of their respective owners. This is
  an independent community project, not affiliated with or endorsed by M-VAVE.
