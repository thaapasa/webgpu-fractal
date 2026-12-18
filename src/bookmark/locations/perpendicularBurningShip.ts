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
    'Perpendicular Burning Ship Overview',
    'The Perpendicular Burning Ship, half Mandelbrot and half Tricorn',
    '1',
    FractalType.PerpendicularBurningShip,
    -0.5,
    0,
    0.35,
    { cosinePaletteIndex: 4, colorOffset: 0.25 }
  ),
  createLocation(
    'Tulip Bulb',
    'Extrusions resembling tulips near the bottom of the main shape',
    '2',
    FractalType.PerpendicularBurningShip,
    0.303,
    -0.534,
    6.3,
    { cosinePaletteIndex: 10 }
  ),
  createLocation(
    'Battleship',
    'Spaceship-like structure with double turrets all around',
    '3',
    FractalType.PerpendicularBurningShipJulia,
    0,
    0,
    0.45,
    { cosinePaletteIndex: 4, colorOffset: -0.7, juliaC: [-1.02568231965141, -0.128286053018475] }
  ),
  createLocation(
    'Frog Crab',
    'Crablike structure with brain-like spiral patterns within it',
    '4',
    FractalType.PerpendicularBurningShipJulia,
    0,
    0,
    0.37,
    { colorOffset: 0.1, juliaC: [0.30191025227457674, -0.5253550579235958] }
  ),
  createLocation(
    'Spiral Details',
    'Beautiful spiral details without too much clutter',
    '5',
    FractalType.PerpendicularBurningShipJulia,
    -0.2,
    0,
    0.4,
    { cosinePaletteIndex: 5, colorOffset: 0.6, juliaC: [-0.06404194046216194, -0.662960137583706] }
  ),
  createLocation(
    'Migrating Birds',
    'Bird-like shapes flying in formation',
    '6',
    FractalType.PerpendicularBurningShipJulia,
    0.34,
    0,
    0.35,
    { cosinePaletteIndex: 5, colorOffset: 0.4, juliaC: [0.5804003550040334, 0.9094296635818582] }
  ),
  createLocation(
    'Glittering Coral',
    'Brightly gleaming coral-like structures',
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
