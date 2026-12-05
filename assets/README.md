# Assets

Images for presenting the project elsewhere. The app never loads these files directly.

## Social preview images

`social/` has the images that represent the project when someone shares a link to it:

- `webgpu-fractal-github.jpg` is the social preview of the GitHub repository, at 1280 × 640. Upload
  it under the repository's **Settings > Social preview**.
- `webgpu-fractal-linkedin-repo.jpg` is the image for the repository link of the project on
  LinkedIn, at 1200 × 627.
- `webgpu-fractal-linkedin-site.jpg` is the image for the live site link of the project on LinkedIn,
  at 1200 × 627.

The sources are frames in the Brilliant canvas `Social/Social Preview` in `design/FractalExplorer/`:

| Image                              | Frame                        |
| ---------------------------------- | ---------------------------- |
| `webgpu-fractal-github.jpg`        | `GitHub`                     |
| `webgpu-fractal-linkedin-repo.jpg` | `LinkedIn repo`              |
| `webgpu-fractal-linkedin-site.jpg` | `LinkedIn site · Mandelbrot` |

The canvas also has `LinkedIn site · Triple Dragon`, another option for the live site image. To
update an image, export its frame as JPEG at the size above.
