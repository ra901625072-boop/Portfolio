import { lerp } from './scrollState';

/**
 * Frame-rate-independent exponential smoothing factor.
 * Guarantees identical perceived damping across 60Hz, 90Hz, 120Hz, and 144Hz monitors.
 *
 * `rate` ≈ stiffness per second:
 * - ~4.0  = ultra-plush slow glide (camera parallax, direction flywheel)
 * - ~7.5  = silky medium settle (HeroNameWave, mouse repulsion)
 * - ~12.0 = crisp responsive follow (CustomCursor ring)
 */
export function damp(current: number, target: number, rate: number, dtSec: number): number {
  const safeDt = Math.min(0.05, Math.max(0, dtSec));
  return lerp(current, target, 1 - Math.exp(-rate * safeDt));
}
