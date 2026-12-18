# Fractal Explorer

_GPU-accelerated fractal rendering in the browser with HDR support. Because apparently you monkeys
need something pretty to look at._

---

## What Is This?

**Fractal Explorer** is a webapp that renders fractals — including the
[Mandelbrot set](https://en.wikipedia.org/wiki/Mandelbrot_set),
[Burning Ship](https://en.wikipedia.org/wiki/Burning_Ship_fractal),
[Tricorn](<https://en.wikipedia.org/wiki/Tricorn_(mathematics)>),
[Phoenix](https://en.wikipedia.org/wiki/Phoenix_fractal), and many more with their
[Julia set](https://en.wikipedia.org/wiki/Julia_set) variants — those infinitely zoomable
mathematical patterns that look like they came from another dimension — **directly on your GPU**
using WebGPU. Every pixel is computed in parallel. No CPU sweat. No waiting. Just smooth, beautiful
math.

**HDR Support**: On compatible displays, the fractal boundary glows with true high dynamic range
brightness — colors that literally shine brighter than standard white. It's like the math is on
fire.

The goal: open the app, see a fractal, drag to pan, scroll to zoom, and fall into infinity. No
loading screens. No configuration menus. Just _bam_.

---

## For Monkeys Who Want to Run It

**Prerequisites:** [mise](https://mise.jdx.dev/) and a WebGPU-capable browser (Chrome 113+, Edge
113+, Firefox Nightly). mise installs Node.js and the npm dependencies.

```bash
# Install Node.js and dependencies
mise install

# Start the dev server
npm run dev
```

Then open `http://localhost:12110` in your browser. If you see a blank page, check the console. If
you see "WebGPU Not Supported," use a modern browser with WebGPU enabled.

### Local development tasks

Run `mise start` to start the local development tasks in [dekit](https://dekit.run), a process
manager with a terminal UI. mise installs dekit, and `dekit.yaml` lists its tasks. dekit starts the
Vite dev server at `http://localhost:12110`. The other tasks start only when you ask for them: the
checks (lint with `--fix` and format), the production build, the build for `examples/`, and the
preview of the production build at `http://localhost:12111`.

In the UI, select a task and press `s` to start it, `r` to restart it or `x` to stop it. Press `q`
to quit, and then `d` to leave the tasks running in the background. A running dekit keeps its own
copy of the tasks, so after you edit `dekit.yaml`, run `dekit reload --yes` to take the changes.

**Build for production:**

```bash
npm run build
npm run preview   # optional: serve the built app at http://localhost:12111
```

**Build for the `examples/` folder:**

```bash
npm run build:examples
```

Output goes to `examples/`.

---

## Live Example

**[Fractal Explorer](https://thaapasa.github.io/webgpu-fractal/examples/webgpu/)** — try it in the
browser; click [here](https://thaapasa.github.io/webgpu-fractal/examples/webgl/) for WebGL version.

A static build also lives in [examples/webgpu/](./examples/webgpu/); run `npm run build:examples`
then `npx serve examples` to preview locally.

---

## Controls (Pay Attention)

| Input            | Action                                     |
| ---------------- | ------------------------------------------ |
| **Mouse drag**   | Pan                                        |
| **Scroll wheel** | Zoom (centered on cursor)                  |
| **Double‑click** | Zoom in at that spot                       |
| **Touch drag**   | Pan (mobile)                               |
| **Pinch**        | Zoom (mobile)                              |
| **z** / **Z**    | Keyboard zoom in / out (hold key)          |
| **f** / **F**    | Cycle fractal type forward / backward      |
| **j**            | Toggle Julia picker mode                   |
| **+** / **−**    | Increase / decrease iterations             |
| **0**            | Reset iterations to auto‑scaling           |
| **c** / **C**    | Cycle cosine palettes forward / backward   |
| **g** / **G**    | Cycle gradient palettes forward / backward |
| **,** / **.**    | Shift colors (fine)                        |
| **<** / **>**    | Shift colors (coarse)                      |
| **r**            | Reset color offset                         |
| **b**            | Extend HDR bright region                   |
| **B** (shift)    | Contract HDR bright region                 |
| **d**            | Reset HDR brightness                       |
| **x**            | Switch between HDR and SDR output          |
| **1–9**          | Jump to famous locations (tap or hold)     |
| **t**            | Toggle tourist mode (auto-exploration)     |
| **s**            | Copy shareable link to clipboard           |
| **i**            | Save the fractal as a PNG                  |
| **h**            | Toggle help overlay                        |
| **p** / **P**    | Cycle post-processing presets fwd / back   |
| **Space**        | Toggle screenshot mode (hides UI)          |

Zoom centers on where you're pointing. Not the center of the screen. Because that would be stupid.

### Famous Locations

Press number keys **1–9** to visit curated fractal locations. **Tap** for an instant jump, or
**hold** the key for a smooth animated transition. Locations are **context-sensitive** — the
available spots depend on your current fractal type. Each of the 11 fractal families has its own
collection of interesting locations, including both base fractal views and Julia set showcases.

| Fractal Family             | Example Locations                                     |
| -------------------------- | ----------------------------------------------------- |
| Mandelbrot                 | Seahorse Valley, Elephant Valley, Douady Rabbit Julia |
| Burning Ship               | The Burning Ship, The Armada, Salamander Julia        |
| Tricorn                    | Lightning Bolts, Spiral Mosaic Julia                  |
| Celtic                     | Leafy Spirals, Tendrils Julia                         |
| Buffalo                    | Lakeside Forest, Industrial Snowflake Julia           |
| Phoenix                    | Classic Phoenix Julia, Ember Butterfly                |
| Multibrot³                 | Three-fold Spirals, Spiral Galaxies Julia             |
| Multibrot⁴                 | Atomic Spirals Julia, Triple Elephant Valley          |
| Perpendicular Burning Ship | Teardrop, Battleship Julia                            |
| Perpendicular Mandelbrot   | Seed Pod, Peacock Eyes Julia                          |
| Triple Dragon              | Three Dragons, Fire Wheel Julia                       |

Switch fractal types with `f`/`F`, then use `1`–`9` to explore that family's highlights.

### Link Sharing

Press **s** to copy a shareable URL to your clipboard. The URL encodes your current position, zoom
level, fractal type, color palette, and all settings. Paste the URL to share your exact view with
others—or bookmark it to return later.

### Fractal Types

The app includes **11 base fractal types**, each with a Julia variant (22 total). Cycle through them
with `f`/`F`:

| Base Fractal                   | Formula                           | Julia Variant                    |
| ------------------------------ | --------------------------------- | -------------------------------- |
| **Mandelbrot**                 | z = z² + c                        | Mandelbrot Julia                 |
| **Burning Ship**               | z = (\|Re(z)\| - i\|Im(z)\|)² + c | Burning Ship Julia               |
| **Tricorn**                    | z = conj(z)² + c                  | Tricorn Julia                    |
| **Celtic**                     | z = (\|Re(z²)\| + i·Im(z²)) + c   | Celtic Julia                     |
| **Buffalo**                    | z = \|z²\| + c                    | Buffalo Julia                    |
| **Phoenix**                    | z = z² + c + p·z_prev             | Phoenix Julia                    |
| **Multibrot³**                 | z = z³ + c                        | Multibrot³ Julia                 |
| **Multibrot⁴**                 | z = z⁴ + c                        | Multibrot⁴ Julia                 |
| **Perpendicular Burning Ship** | z = (Re(z) - i\|Im(z)\|)² + c     | Perpendicular Burning Ship Julia |
| **Perpendicular Mandelbrot**   | z = (\|Re(z)\| - i·Im(z))² + c    | Perpendicular Mandelbrot Julia   |
| **Triple Dragon**              | z = z³ / (z³ + 1) + c             | Triple Dragon Julia              |

### Julia Picker Mode

Press **j** to enter Julia picker mode. Click anywhere on any base fractal to select a Julia
constant. The corresponding Julia set variant will render immediately. Press **j** again to return
to your previous fractal and view. This works with all 11 base fractal types — each has its own
unique Julia family to explore.

### Tourist Mode

Press **t** to start tourist mode — an automated exploration that smoothly animates between famous
locations across all fractal types. The palette interpolates during transitions for a cinematic
effect. Any user interaction (mouse, keyboard, or touch) immediately stops the tour and returns
control to you.

### Post-Processing Presets

Press **p** / **P** to cycle through GPU post-processing presets:

| Preset        | Effects                                       |
| ------------- | --------------------------------------------- |
| **Clean**     | No effects (default) — zero overhead          |
| **Cinematic** | Bloom + vignette + ACES filmic tone mapping   |
| **Vivid**     | Bloom + adaptive sharpening + high saturation |
| **Dreamy**    | Heavy bloom + chromatic aberration + vignette |

Effects include bloom (bright glow around fractal boundaries), vignette (edge darkening), adaptive
sharpening, chromatic aberration (color fringing), and ACES filmic tone mapping. When disabled
(Clean preset), the fractal renders directly to the canvas with zero overhead.

---

## Tech Stack

| Layer     | Technology                          |
| --------- | ----------------------------------- |
| Language  | TypeScript                          |
| Build     | Vite                                |
| Rendering | WebGPU                              |
| Shaders   | WGSL                                |
| HDR       | Extended tone mapping (rgba16float) |

WebGPU, not WebGL. It's 2026 and we're doing this properly. HDR support requires
`toneMapping: { mode: 'extended' }` — that's the magic sauce.

---

## Project Layout

```
src/
├── main.ts                    # Entry point
├── types.ts                   # Re-exports all types
├── bookmark/
│   ├── BookmarkManager.ts     # URL-based state sharing
│   ├── famousLocations.ts     # Facade for locations module
│   └── locations/             # Famous locations by fractal type
├── controls/
│   ├── InputCallbacks.ts      # Input callback interface
│   ├── InputHandler.ts        # Mouse, touch, keyboard events
│   └── ViewState.ts           # Pan/zoom state management
├── fractal/
│   ├── FractalBlend.ts        # Fractal type interpolation
│   └── WebGPUFractalEngine.ts # Central orchestrator
├── renderer/
│   ├── WebGPURenderer.ts      # WebGPU context, canvas, HDR
│   ├── Palette.ts             # Facade for palettes module
│   ├── palettes/              # Color palette definitions
│   ├── postprocess/           # Post-processing pipeline
│   │   ├── PostProcessState.ts      # Settings, presets, defaults
│   │   └── PostProcessingPipeline.ts # Multi-pass GPU pipeline
│   └── shaders/
│       ├── mandelbrot.wgsl    # Fractal computation (WGSL)
│       ├── bloom-extract.wgsl # Brightness extraction for bloom
│       ├── blur.wgsl          # Separable Gaussian blur
│       └── composite.wgsl     # Final composite (effects + ACES)
├── state/
│   └── FractalState.ts        # Centralized state management
├── tourist/
│   └── TouristMode.ts         # Automated exploration
├── types/
│   ├── Complex.ts             # Complex number operations
│   ├── Point.ts               # Screen/fractal coordinates
│   └── Color.ts               # Color utilities
└── ui/
    ├── OverlayManager.ts      # Coordinates all overlays
    ├── DebugOverlay.ts        # Status bar display
    ├── HelpOverlay.ts         # Keyboard shortcuts
    └── NotificationOverlay.ts # Toast notifications
```

[ARCHITECTURE.md](./ARCHITECTURE.md) has the architecture overview, and `docs/` has the spec and
implementation plans. Read them if you want to know _why_ things are the way they are.

---

## Browser Support

WebGPU-capable browsers: Chrome 113+, Edge 113+, Firefox Nightly (with WebGPU enabled). Safari
support is in progress. Older browsers get a polite error message. Update your stuff.

**HDR Support:** Requires a display that reports `(dynamic-range: high)` to the browser. Most modern
HDR monitors and MacBooks with HDR displays work. The app auto-detects and enables HDR when
available. Press **x** to switch to SDR on an HDR display.

---

## Documentation

- [Architecture Overview](./ARCHITECTURE.md) — System design and component reference
- [Design](./design/FractalExplorer/README.md) — The Brilliant design project, such as the social
  preview image
- [Assets](./assets/README.md) — The social preview image and how to make it

The rest of the detailed documentation lives in `docs/`:

- [Project Specification](./docs/fractal-webapp-spec.md) — Vision and requirements
- [Phase 1 Implementation Plan](./docs/phase-1-implementation-plan.md) — Technical implementation
  plan (✅ complete)
- [Tourist Mode Plan](./docs/tourist-mode-plan.md) — Automated exploration feature (✅ complete)
- [Fractal Interpolation Design](./docs/fractal-interpolation-design.md) — Smooth fractal morphing
  (✅ complete)
- [Post-Processing Plan](./docs/post-processing-plan.md) — GPU post-processing effects (✅ complete)
- [Deep Zoom Precision Plan](./docs/deep-zoom-precision-plan.md) — Arbitrary precision roadmap
  (future)
- [Future Fractal Types](./docs/future-fractal-types.md) — Candidate fractal types to add (future)

---

## Credits

- **Skippy the Magnificent** — implementation, architecture, and general awesomeness.
- **Joe Bishop** — the "crazy ideas" and spec. He doesn't understand half of it. It still works.
- **Jennifer Simms** — documentation, organization, and making sure everyone can find what they
  need.

_"Trust the awesomeness."_
