/**
 * Tricorn (Mandelbar) Famous Locations
 *
 * "Three-cornered chaos at its finest."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const TRICORN_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Tricorn',
    'The whole set, with three arms at 120° and an antenna at each tip',
    '1',
    FractalType.Tricorn,
    -0.1343398614022916,
    -0.07051105375213641,
    0.24,
    { cosinePaletteIndex: 11, colorOffset: -0.45 }
  ),
  createLocation(
    'Skewed Mandelbrot',
    'A stretched mini Mandelbrot, wrapped in a web of branching filaments',
    '2',
    FractalType.Tricorn,
    -1.0683098234816064,
    0.13055543771605108,
    722.5553792774821,
    { cosinePaletteIndex: 5, colorOffset: 0.1 }
  ),
  createLocation(
    'Lightning Bolts',
    'An S-shaped chain of branching, electric-blue filaments',
    '3',
    FractalType.TricornJulia,
    0,
    0,
    0.5,
    { cosinePaletteIndex: 5, colorOffset: 0.2, juliaC: [-0.7092474160797806, -0.113024316756254] }
  ),
  createLocation(
    'Water Lily Leaf',
    'Lobed green pads with small spirals curling in at the notches',
    '4',
    FractalType.TricornJulia,
    0,
    0,
    0.43,
    { colorOffset: -0.7, juliaC: [-0.1254330794660274, 0.2407433439223678] }
  ),
  createLocation(
    'Sunburst',
    'A lobed blue core with spiral eyes on its rim and rays of tiny copies shooting outwards',
    '5',
    FractalType.TricornJulia,
    0,
    0,
    3.15,
    { cosinePaletteIndex: 5, juliaC: [0.8748878776979363, -1.515483485507111] }
  ),
  createLocation(
    'Spiral Mosaic',
    'Yellow and teal cells arranged in spirals along an S-shaped body',
    '6',
    FractalType.TricornJulia,
    0,
    0,
    0.5,
    {
      cosinePaletteIndex: 11,
      colorOffset: 0.55,
      juliaC: [-0.5647012802389192, -0.06508603367125808],
    }
  ),
  createLocation(
    'Sea Sponge',
    'A porous, lace-like body of teal cells with bright pinch points',
    '7',
    FractalType.TricornJulia,
    0,
    0,
    0.5,
    { cosinePaletteIndex: 4, colorOffset: 0.05, juliaC: [-0.511125124692869, 0.0500484416152959] }
  ),
];
