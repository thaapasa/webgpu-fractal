/**
 * Perpendicular Burning Ship Famous Locations
 *
 * "Half Mandelbrot, half Tricorn, all attitude."
 * - Skippy the Magnificent
 */

import { FractalType } from '../../types';
import { createLocation } from './helpers';
import { FamousLocation } from './types';

export const PERPENDICULAR_BURNING_SHIP_LOCATIONS: FamousLocation[] = [
  createLocation(
    'Perpendicular Burning Ship',
    'The whole set: a swan-like body with a long neck rising to the right and a thin antenna to the left',
    '1',
    FractalType.PerpendicularBurningShip,
    -0.5,
    0,
    0.35,
    { cosinePaletteIndex: 4, colorOffset: 0.25 }
  ),
  createLocation(
    'Teardrop',
    'A black teardrop bulb on the edge of the set, trailing a branching filament',
    '2',
    FractalType.PerpendicularBurningShip,
    0.303,
    -0.534,
    6.3,
    { cosinePaletteIndex: 10 }
  ),
  createLocation(
    'Battleship',
    'A long, glowing warship with twin turrets along its hull',
    '3',
    FractalType.PerpendicularBurningShipJulia,
    0,
    0,
    0.45,
    { cosinePaletteIndex: 4, colorOffset: -0.7, juliaC: [-1.02568231965141, -0.128286053018475] }
  ),
  createLocation(
    'Gecko',
    'A green body with four splayed legs and star-shaped toes, seen from above',
    '4',
    FractalType.PerpendicularBurningShipJulia,
    0,
    0,
    0.37,
    { colorOffset: 0.1, juliaC: [0.30191025227457674, -0.5253550579235958] }
  ),
  createLocation(
    'Breaking Waves',
    'Two blue waves curling into spirals inside a golden body',
    '5',
    FractalType.PerpendicularBurningShipJulia,
    -0.2,
    0,
    0.4,
    { cosinePaletteIndex: 5, colorOffset: 0.6, juliaC: [-0.06404194046216194, -0.662960137583706] }
  ),
  createLocation(
    'Migrating Birds',
    'Small white birds flying across a glowing orange body with a blue fringe',
    '6',
    FractalType.PerpendicularBurningShipJulia,
    0.34,
    0,
    0.35,
    { cosinePaletteIndex: 5, colorOffset: 0.4, juliaC: [0.5804003550040334, 0.9094296635818582] }
  ),
  createLocation(
    'Golden Paisley',
    'A gold diamond decorated with mirrored paisley spirals',
    '7',
    FractalType.PerpendicularBurningShipJulia,
    0,
    0,
    0.5,
    {
      cosinePaletteIndex: 11,
      colorOffset: -0.4,
      juliaC: [-0.45427582797825017, 0.06920415224913506],
    }
  ),
];
