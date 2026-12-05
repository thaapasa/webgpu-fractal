# Brilliant design

This folder is a [Brilliant](https://brilliant.design) project. To edit it, open the folder in the
Brilliant app. Each `.bl` file is one canvas. Edit the canvases in the app, not as text, because the
app overwrites the files.

The app draws the fractal on a full-screen WebGPU canvas, and its only other UI is a few text
overlays. The design is mostly for the images that present the project, such as the social preview
of the GitHub repository.

## Structure

- `Styles/default.ds`: the theme. It holds the design tokens.
- `Components/`: the master components.
  - `Overlays` holds the overlays in `src/ui/`, such as the help overlay and the FPS counter.
- `Social/`: the images that present the project elsewhere. The exported files go to the `assets/`
  folder at the repo root, see `assets/README.md`.
- `Assets/`: the images that the canvases use. `Assets/screenshots/` has screenshots of the app,
  such as the Mandelbrot set and Julia sets of other fractal types. They are half-size lossless WebP
  files with the ICC profile of the original display, so the color fades stay exact.
- `Explorations/`: design explorations, such as alternatives for a new feature. They are not kept in
  sync with the code and aren't a source for it.

## Images

To replace an image in `Assets/`, save it under a new name. Brilliant caches images by path, so a
new file under an old name keeps showing the old image.

To take a new screenshot, open the app, find the view, and press `Space` to hide the overlays.

## Keeping the design and the code in sync

The design follows the code by name:

- The app has no CSS variables. The colors and fonts of the overlays are in
  `src/styles/overlays.css`, and the theme uses the same values.
- A master component has the same name as its overlay class in `src/ui/`, such as `HelpOverlay`.
- The sample texts are the texts of the app, such as the key bindings in the help overlay.

When you change an overlay in the code, change the design to match, and the other way round.
