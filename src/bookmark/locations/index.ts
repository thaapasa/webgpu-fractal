/**
 * Famous Locations Module - Curated spots of mathematical beauty
 *
 * "The greatest hits of chaos theory, now properly organized."
 * - Skippy the Magnificent
 */

import { FractalType, getBaseFractalType, isJuliaType } from '../../types';
import { BookmarkState } from '../BookmarkManager';
import { BUFFALO_LOCATIONS } from './buffalo';
import { BURNING_SHIP_LOCATIONS } from './burningShip';
import { CELTIC_LOCATIONS } from './celtic';
import { MANDELBROT_LOCATIONS } from './mandelbrot';
import { MULTIBROT3_LOCATIONS } from './multibrot3';
import { MULTIBROT4_LOCATIONS } from './multibrot4';
import { PERPENDICULAR_BURNING_SHIP_LOCATIONS } from './perpendicularBurningShip';
import { PERPENDICULAR_MANDELBROT_LOCATIONS } from './perpendicularMandelbrot';
import { PHOENIX_LOCATIONS } from './phoenix';
import { TRICORN_LOCATIONS } from './tricorn';
import { TRIPLE_DRAGON_LOCATIONS } from './tripleDragon';
import { FamousLocation } from './types';

// Re-export types and helpers
export { createLocation } from './helpers';
export type { FamousLocation } from './types';

/**
 * Map from base fractal type (even numbers) to their famous locations.
 * Both base and Julia variants of a fractal share the same location list.
 */
const LOCATIONS_BY_FRACTAL: Map<FractalType, FamousLocation[]> = new Map([
  [FractalType.Mandelbrot, MANDELBROT_LOCATIONS],
  [FractalType.BurningShip, BURNING_SHIP_LOCATIONS],
  [FractalType.Tricorn, TRICORN_LOCATIONS],
  [FractalType.Celtic, CELTIC_LOCATIONS],
  [FractalType.Buffalo, BUFFALO_LOCATIONS],
  [FractalType.Phoenix, PHOENIX_LOCATIONS],
  [FractalType.Multibrot3, MULTIBROT3_LOCATIONS],
  [FractalType.Multibrot4, MULTIBROT4_LOCATIONS],
  [FractalType.PerpendicularBurningShip, PERPENDICULAR_BURNING_SHIP_LOCATIONS],
  [FractalType.PerpendicularMandelbrot, PERPENDICULAR_MANDELBROT_LOCATIONS],
  [FractalType.TripleDragon, TRIPLE_DRAGON_LOCATIONS],
]);

/**
 * Get a famous location by its keyboard shortcut for the current fractal type.
 * Locations are shared between base and Julia variants of the same fractal.
 *
 * @param key The keyboard key pressed (1-9)
 * @param currentFractalType The currently selected fractal type
 * @returns The matching location, or undefined if not found
 */
export function getLocationByKey(
  key: string,
  currentFractalType: FractalType
): FamousLocation | undefined {
  // Get the base fractal type (clears the Julia bit)
  const baseType = getBaseFractalType(currentFractalType);
  const locations = LOCATIONS_BY_FRACTAL.get(baseType);

  if (!locations) return undefined;

  return locations.find((loc) => loc.key === key);
}

/**
 * Get all famous locations for a fractal type.
 * Useful for displaying available locations in UI.
 */
export function getLocationsForFractal(fractalType: FractalType): FamousLocation[] {
  const baseType = getBaseFractalType(fractalType);
  return LOCATIONS_BY_FRACTAL.get(baseType) ?? [];
}

/**
 * Find the famous location that the given view shows, if any. The fractal type,
 * the zoom, the centre and the Julia constant must all match; palettes don't
 * count. Small differences are allowed, so a view restored from a URL, where
 * the numbers are rounded, still matches.
 */
export function findLocationForState(state: BookmarkState): FamousLocation | undefined {
  return getLocationsForFractal(state.fractalType).find((loc) => {
    const target = loc.state;
    if (target.fractalType !== state.fractalType) return false;
    if (Math.abs(state.zoom / target.zoom - 1) > 1e-3) return false;
    const tolerance = 1e-3 / target.zoom;
    if (Math.abs(state.centerX - target.centerX) > tolerance) return false;
    if (Math.abs(state.centerY - target.centerY) > tolerance) return false;
    if (!isJuliaType(state.fractalType)) return true;
    return (
      Math.abs(state.juliaC[0] - target.juliaC[0]) < 1e-6 &&
      Math.abs(state.juliaC[1] - target.juliaC[1]) < 1e-6
    );
  });
}

/**
 * Get the count of locations available for the current fractal type.
 */
export function getLocationCount(fractalType: FractalType): number {
  return getLocationsForFractal(fractalType).length;
}

// Re-export individual location arrays for direct access if needed
export {
  BUFFALO_LOCATIONS,
  BURNING_SHIP_LOCATIONS,
  CELTIC_LOCATIONS,
  MANDELBROT_LOCATIONS,
  MULTIBROT3_LOCATIONS,
  MULTIBROT4_LOCATIONS,
  PERPENDICULAR_BURNING_SHIP_LOCATIONS,
  PERPENDICULAR_MANDELBROT_LOCATIONS,
  PHOENIX_LOCATIONS,
  TRICORN_LOCATIONS,
  TRIPLE_DRAGON_LOCATIONS,
};
