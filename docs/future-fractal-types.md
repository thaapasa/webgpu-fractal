# Future fractal types

_"Eleven families of chaos, and the monkeys want more. Fine. Here is the shopping list."_ _- Skippy
the Magnificent_

The explorer covers the z² family of absolute-value variations (Mandelbrot, Burning Ship, Tricorn,
Celtic, Buffalo, and both Perpendicular variants), plus Multibrot³, Multibrot⁴, Phoenix, and Triple
Dragon. This document lists well-known fractal types that are missing, as candidates for later work.
None of them are planned yet.

## Candidates that fit the current shader

Each of these is one more branch in the iteration loop of `mandelbrot.wgsl`. None of them belong to
the z² family, so the `FractalBlend` system can't morph into them. Mark them as non-blendable, like
Phoenix and Triple Dragon.

If you add one, start with Nova or Magnet. Both have a parameter set and Julia variants, so they fit
the pairing of base type and Julia variant, and both give plenty of new famous locations.

### Nova fractal

The map is z → z − (z³ − 1) / (3z²) + c, which is Newton's method with c added at each step. The
parameter set contains small Newton-like copies, and each c gives a Julia variant.

Nova orbits converge instead of escaping. Reuse the convergence test and the smooth convergence
coloring that Triple Dragon already has.

### Magnet fractals

Magnet type I and type II are rational maps that come from a model of magnetism in physics. The
parameter set looks like a distorted Mandelbrot set and has a lot of variety. Each c gives a Julia
variant. Triple Dragon already shows how to handle a rational map and its poles in the shader.

### Newton fractal

Newton's method for the roots of a polynomial such as z³ − 1. Each pixel is colored by the root it
converges to and by how fast it gets there. It is the best-known fractal that the explorer doesn't
have. It has no c, so it is a single picture with no Julia variant, and it doesn't fit the pairing
of base type and Julia variant. Nova covers much of the same look.

### Transcendental fractals

Maps such as c·sin(z) and e^z + c give organic, ribbon-like shapes that no polynomial map produces.
Their values grow very fast, so the usual escape radius doesn't work. They need their own escape
test, usually one on |Im(z)|.

### Lambda fractal

The map is z → λ·z(1 − z), the logistic map on the complex plane. Its Julia sets look like the
Mandelbrot ones, but its parameter set contains two Mandelbrot sets facing each other.

## Smaller additions

- More absolute-value variations from Kalles Fraktaler, such as Mandelbar Celtic, Heart, and the
  higher-power Burning Ships. They are cheap to add and blend with the z² family, but they look
  close to the types that the explorer already has.
- A Multibrot with an adjustable power, including fractional powers. This generalizes Multibrot³ and
  Multibrot⁴ rather than adding a new kind of fractal.

## Out of scope for the current renderer

These need a different pipeline, not a branch in the fractal shader:

- Lyapunov fractals
- Iterated function systems (IFS) and fractal flames
- 3D fractals such as the Mandelbulb
