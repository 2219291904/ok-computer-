https://2219291904.github.io/ok-computer-/

# OK, COMPUTER · Digital Museum of Computing Culture (English / 中文 Bilingual Edition)

An interactive web museum exploring 16 milestones of computing history (1843–2026), blending an *OK Computer*-inspired overpass light-trail aesthetic with Pop Art halftone print design. Defaults to **English**, with a one-click **EN / 中文** switcher in the top navigation bar.

## Online Access
- **Live Public URL**: https://2219291904.github.io/ok-computer-/
- **GitHub Repository**: https://github.com/2219291904/ok-computer-
- Accessible on both desktop and mobile browsers without login.

## Runtime Environment
- Any modern desktop or mobile browser (Chrome, Edge, Safari, Firefox) supporting HTML5, CSS3, ES Modules, Canvas 2D, and Web Audio API.
- Zero backend required; zero external CDN dependencies.

## Dependency Installation
- **No dependencies required** (`npm install` is not needed; there is no `node_modules` folder or build step).

## How to Run Locally
Unzip the archive and start any static HTTP server in the project root directory (required because browsers enforce CORS for ES Modules over `file://`):

- **Using Python 3**:
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080` in your browser.
- **Using VS Code**: Open the folder in VS Code and click **Go Live** (Live Server extension) on `index.html`.
- **Using Node.js**:
  ```bash
  npx serve .
  ```

## Project Structure
- `index.html` — Main entry point (intro boarding pass, sticky era timeline, 4 galleries, dossier modal, pioneer fax terminal)
- `src/css/style.css` — OK Computer × Pop Art styling & mobile responsive layout
- `src/js/exhibits.js` — 4 themed gates × 16 English exhibits (Time, Figures, Event, Significance & Then-vs-Now comparison)
- `src/js/artworks.js` — 16 custom local SVG illustrations (zero broken images)
- `src/js/traffic.js` — Overpass highway traffic Canvas + scroll-triggered `010101` binary flow
- `src/js/audio.js` — Built-in Web Audio ambient highway sound & tactile click synthesizer (ON by default)
- `src/js/terminal.js` — Cross-era fax chat terminal with 5 computing pioneers
- `docs/` — Process documentation (`agent.md`, `spec.md`, `ui-spec.md`, `state.md`)
