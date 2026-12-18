/**
 * Buffalo Famous Locations
 *
 * "The Buffalo fractal, majestic and wild."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const BUFFALO_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Buffalo',
    'The whole set, with a crumbling top edge, a glowing rim and small trees along the antenna',
    '1',
    FractalType.Buffalo,
    -0.7,
    0.6,
    0.4,
    { cosinePaletteIndex: 2, colorOffset: 0.45 }
  ),
  createLocation(
    'Lakeside Forest',
    'Fractal trees standing along the real axis, reflected in the water below',
    '2',
    FractalType.Buffalo,
    -1.75,
    0.13,
    2.4,
    { colorOffset: 0 }
  ),
  createLocation(
    'Industrial Snowflake',
    'Frost-fern branches growing from a grid of textured pipes',
    '3',
    FractalType.BuffaloJulia,
    0.45,
    0,
    0.85,
    { cosinePaletteIndex: 4, colorOffset: -0.1, juliaC: [-1.62727125821226, 0.00873720402364775] }
  ),
  createLocation(
    'Frilled Cushion',
    'A soft, square body with frilly fringes at its four corners',
    '4',
    FractalType.BuffaloJulia,
    0,
    0,
    0.5,
    { cosinePaletteIndex: 8, colorOffset: -0.75, juliaC: [0.2745030250648227, 0.1797320656871218] }
  ),
  createLocation(
    'Rose Window',
    'Glowing red lacework in a fourfold pattern, like a cathedral rose window',
    '5',
    FractalType.BuffaloJulia,
    0,
    0,
    0.5,
    { cosinePaletteIndex: 4, colorOffset: 0.25, juliaC: [-0.5828307625231954, -0.3049842077590671] }
  ),
  createLocation(
    'Seed Pods',
    'Four mirrored pods, each a spiral of seed-shaped cells, with c just past the cusp',
    '6',
    FractalType.BuffaloJulia,
    0,
    0,
    0.6,
    {
      cosinePaletteIndex: 3,
      colorOffset: -0.75,
      juliaC: [0.3056228373702423, -0.007698961937716242],
    }
  ),
];
