/**
 * Celtic Famous Locations
 *
 * "Celtic knotwork, mathematically generated."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const CELTIC_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Celtic',
    'The whole set: a black arrowhead pointing right, with branching filigree and an antenna to the left',
    '1',
    FractalType.Celtic,
    -0.5,
    0,
    0.25,
    { cosinePaletteIndex: 10, colorOffset: 0.05 }
  ),
  createLocation(
    'Lichen',
    'Crusty clusters of tiny rosettes, spreading like lichen on rock',
    '2',
    FractalType.Celtic,
    -0.7803221774980102,
    0.1635662989215261,
    120,
    { cosinePaletteIndex: 10, colorOffset: 0.25, maxIterationsOverride: 10000 }
  ),
  createLocation(
    'Leafy Spirals',
    'Spiral eyes framed by leaf-veined lobes, with c at the cusp near 0.25',
    '3',
    FractalType.CelticJulia,
    0,
    0,
    0.55,
    {
      cosinePaletteIndex: 7,
      colorOffset: 0.1,
      juliaC: [0.25345198072532704, 0.0001580704105713714],
    }
  ),
  createLocation(
    'Tendrils',
    'A branching X of fuzzy tendrils, fading into a pale fog',
    '4',
    FractalType.CelticJulia,
    -0.1649932591722856,
    -0.033582161161888655,
    0.28,
    { cosinePaletteIndex: 5, juliaC: [-0.4530201342281876, -0.8993288590604025] }
  ),
  createLocation(
    'Live Wire',
    'Glowing green filaments branching across the view, braided at each junction',
    '5',
    FractalType.CelticJulia,
    0.2,
    -0.3,
    0.55,
    { colorOffset: 0.2, juliaC: [-0.6378073937333775, 1.2082886796996293] }
  ),
  createLocation(
    'Sandstone',
    'A grainy, sand-coloured mosaic of rings and channels around small black holes',
    '6',
    FractalType.CelticJulia,
    0,
    0,
    0.52,
    { cosinePaletteIndex: 10, colorOffset: 0.3, juliaC: [-0.7610237673309276, 0.12050023730653406] }
  ),
  createLocation(
    'Petri Dish',
    'Colonies of orange cells and black spores spreading outwards in every direction',
    '7',
    FractalType.CelticJulia,
    0,
    0,
    0.55,
    {
      cosinePaletteIndex: 10,
      colorOffset: 0.45,
      juliaC: [-1.056655765809614, -0.16855216053399263],
    }
  ),
];
