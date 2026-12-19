/**
 * The silhouette of the tree. Shared by the foliage builder, the fairy-light
 * spiral and the photo positions so that everything sits on the same shape.
 */
export const TIERS = [
  { baseY: 1.35, height: 2.05, radius: 3.15, lobes: 7, phase: 0.25, twist: 0.055 },
  { baseY: 2.3, height: 1.95, radius: 2.68, lobes: 8, phase: 1.15, twist: -0.05 },
  { baseY: 3.25, height: 1.85, radius: 2.22, lobes: 7, phase: 2.05, twist: 0.06 },
  { baseY: 4.2, height: 1.75, radius: 1.78, lobes: 6, phase: 0.62, twist: -0.055 },
  { baseY: 5.1, height: 1.65, radius: 1.36, lobes: 6, phase: 1.75, twist: 0.06 },
  { baseY: 5.98, height: 1.5, radius: 0.96, lobes: 5, phase: 2.6, twist: -0.06 },
  { baseY: 6.8, height: 1.3, radius: 0.58, lobes: 5, phase: 0.95, twist: 0.07 },
].map((tier) => ({ ...tier, topY: tier.baseY + tier.height }));

export const TREE_TOP_Y = TIERS[TIERS.length - 1].topY;

const RADIUS_POWER = 0.92;

export function tierRadiusAt(tier, y) {
  if (y < tier.baseY || y > tier.topY) return 0;
  const t = (tier.topY - y) / tier.height;
  return tier.radius * Math.pow(Math.max(0, t), RADIUS_POWER);
}

/** Outer envelope radius of the foliage at a given height. */
export function treeRadiusAt(y) {
  let max = 0;
  for (const tier of TIERS) {
    const r = tierRadiusAt(tier, y);
    if (r > max) max = r;
  }
  return max;
}

/** Largest envelope radius in a vertical interval (used to keep photos clear of branches). */
export function treeMaxRadiusBetween(y0, y1) {
  if (y1 < y0) [y0, y1] = [y1, y0];
  let max = 0;
  for (const tier of TIERS) {
    if (y1 < tier.baseY || y0 > tier.topY) continue;
    // Radius grows downward, so the widest point in the overlap is its lowest y.
    const low = Math.max(y0, tier.baseY);
    const r = tierRadiusAt(tier, low);
    if (r > max) max = r;
  }
  return max;
}
