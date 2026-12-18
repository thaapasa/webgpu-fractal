/**
 * Perpendicular Mandelbrot Famous Locations
 *
 * "Perpendicular to reality."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const PERPENDICULAR_MANDELBROT_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Perpendicular Mandelbrot',
    'The whole set: a crescent body with frayed edges, a round bulb and an antenna to the left',
    '1',
    FractalType.PerpendicularMandelbrot,
    -0.5,
    0,
    0.32,
    { cosinePaletteIndex: 2, colorOffset: 0 }
  ),
  createLocation(
    'Seed Pod',
    'A spindle-shaped pod off the edge of the set, its rim lined with spirals and seeds scattered inside',
    '2',
    FractalType.PerpendicularMandelbrot,
    -0.7734996631118647,
    0.12393043736115505,
    250,
    { cosinePaletteIndex: 5 }
  ),
  createLocation(
    'Bird of Prey',
    'Glowing red wings spread wide in a rippling wave',
    '3',
    FractalType.PerpendicularMandelbrotJulia,
    0,
    0,
    0.35,
    {
      cosinePaletteIndex: 4,
      colorOffset: 0.15,
      juliaC: [-1.2870593206662457, 0.022288689289989876],
    }
  ),
  createLocation(
    'Old Dragon',
    'A dragon with frayed, leathery wings and a row of black scales along its back',
    '4',
    FractalType.PerpendicularMandelbrotJulia,
    0,
    0,
    0.3913248754208607,
    {
      cosinePaletteIndex: 5,
      colorOffset: 0.45,
      juliaC: [-1.0197782349577895, -0.13982096184940793],
    }
  ),
  createLocation(
    'Peacock Eyes',
    "Ringed eyes in teal and gold, like the eyespots on a peacock's tail",
    '5',
    FractalType.PerpendicularMandelbrotJulia,
    0,
    -0.8821542839734092,
    2.8,
    { cosinePaletteIndex: 11, juliaC: [0.25987719401314263, -0.17615047146201984] }
  ),
  createLocation(
    'Mask of the Ancients',
    'A mirrored mask of dark lobes framed by spiral lacework',
    '6',
    FractalType.PerpendicularMandelbrotJulia,
    0,
    0,
    0.42,
    { cosinePaletteIndex: 2, colorOffset: -0.1, juliaC: [0.3021983882651174, 0.4025604479726435] }
  ),
];
