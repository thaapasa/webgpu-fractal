/**
 * Mandelbrot Famous Locations
 *
 * "The original, the classic, the Mandelbrot."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const MANDELBROT_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Mandelbrot',
    'The whole set: main cardioid, period-2 bulb and the antenna',
    '1',
    FractalType.Mandelbrot,
    -0.5,
    0,
    0.4
  ),
  createLocation(
    'Seahorse Valley',
    'Curled seahorse tails between the cardioid and the period-2 bulb',
    '2',
    FractalType.Mandelbrot,
    -0.7581249305506096,
    0.11244273987387937,
    36.41989684959737,
    { cosinePaletteIndex: 5, colorOffset: 0.05 }
  ),
  createLocation(
    'Elephant Valley',
    'Rows of curled trunks near the cusp of the main cardioid',
    '3',
    FractalType.Mandelbrot,
    0.2746341335933571,
    0.0066936145282295205,
    212.15493874953236,
    { cosinePaletteIndex: 3, colorOffset: -0.1 }
  ),
  createLocation(
    'Seahorse Tail',
    'One spiral arm winding inwards, deep in Seahorse Valley',
    '4',
    FractalType.Mandelbrot,
    -0.743733589978665,
    0.130905227502858,
    350,
    { cosinePaletteIndex: 5, colorOffset: 0.15 }
  ),
  createLocation(
    'Spiral Galaxy',
    'Spiral arms around a bright core, below the real axis in Seahorse Valley',
    '5',
    FractalType.Mandelbrot,
    -0.7615484049386866,
    -0.08478444765887823,
    1506.4927460380957,
    { cosinePaletteIndex: 4, colorOffset: 0.05 }
  ),
  createLocation(
    'Douady Rabbit',
    'The rabbit Julia set up close, with three lobes meeting at each junction',
    '6',
    FractalType.MandelbrotJulia,
    0,
    0,
    0.6,
    { cosinePaletteIndex: 4, colorOffset: 0.2, juliaC: [-0.123, 0.745] }
  ),
  createLocation(
    'Dragon Julia',
    'Coiled dragon spirals, with c just outside the period-2 bulb',
    '7',
    FractalType.MandelbrotJulia,
    0,
    0,
    0.45,
    { cosinePaletteIndex: 3, colorOffset: -0.5, juliaC: [-0.8, 0.156] }
  ),
  createLocation(
    'Twin Spiral Julia',
    'Two large spirals, with c in Seahorse Valley',
    '8',
    FractalType.MandelbrotJulia,
    0,
    0,
    0.5,
    { cosinePaletteIndex: 8, colorOffset: 0.65, juliaC: [-0.75, 0.11] }
  ),
  createLocation(
    'Broken Cauliflower',
    'The cauliflower Julia set breaking apart, with c just past the cusp',
    '9',
    FractalType.MandelbrotJulia,
    0,
    0,
    0.41791083585808675,
    { cosinePaletteIndex: 5, colorOffset: 0.1, juliaC: [0.285, 0.01] }
  ),
];
