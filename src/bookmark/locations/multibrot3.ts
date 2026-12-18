/**
 * Multibrot³ Famous Locations (z³ + c)
 *
 * "Three-fold symmetry, thrice the beauty."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const MULTIBROT3_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Multibrot³',
    'The whole set: two round lobes back to back, with smaller bulbs at the top and bottom',
    '1',
    FractalType.Multibrot3,
    0,
    0,
    0.35,
    { cosinePaletteIndex: 5, colorOffset: 0.35 }
  ),
  createLocation(
    'The Bulb',
    'A round bulb on the edge of a main lobe, with branching arms reaching outwards',
    '2',
    FractalType.Multibrot3,
    0.5852686308492299,
    0.27,
    6,
    { colorOffset: 0.1 }
  ),
  createLocation(
    'Three-fold Spirals',
    'Three black eyes ringed by gold spirals, in three-fold symmetry',
    '3',
    FractalType.Multibrot3Julia,
    0,
    0,
    0.4,
    { cosinePaletteIndex: 10, colorOffset: 0.15, juliaC: [0.5448826747676219, 0.26362559338015445] }
  ),
  createLocation(
    'Triskelion',
    'Three curling arms of foamy blue spirals, like a triskelion',
    '4',
    FractalType.Multibrot3Julia,
    0,
    0,
    0.434,
    { cosinePaletteIndex: 5, colorOffset: 0.1, juliaC: [-0.45963436785036077, 0.03389484474578987] }
  ),
  createLocation(
    'Double Elephant Valley',
    'Elephant trunks curling in pairs below each bulb along the edge',
    '5',
    FractalType.Multibrot3,
    0.42814685603247177,
    0.012748071569601296,
    77,
    { cosinePaletteIndex: 3, colorOffset: 0 }
  ),
  createLocation(
    'Rainbow Whirlpool',
    'A rainbow strand winding into a tight whirlpool, seen up close',
    '6',
    FractalType.Multibrot3Julia,
    0.3695408370900379,
    0.3371264555793177,
    2.274691481464049,
    {
      cosinePaletteIndex: 0,
      colorOffset: 0,
      juliaC: [0.5277614770068884, 0.15853942850341446],
      maxIterationsOverride: 2124,
    }
  ),
  createLocation(
    'Spiral Galaxies',
    'The Rainbow Whirlpool set from afar: faint blue spirals in a dark, three-armed body',
    '7',
    FractalType.Multibrot3Julia,
    0,
    0,
    0.4,
    {
      paletteType: 'gradient',
      juliaC: [0.5277614770068884, 0.15853942850341446],
      maxIterationsOverride: 1152,
    }
  ),
];
