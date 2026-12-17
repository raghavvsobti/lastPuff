/**
 * Which craving lies (screen 2.2a) a user sees, and in what order. Rules from the dev note
 * under the 2.2a table in content/full_scripts.md. Lie numbers are 1-based table rows.
 */
import { DAY } from './time';

export interface LieRules {
  products: readonly string[];
  /** True in the Tools deck (not in the Day 2 lesson). */
  tools?: boolean;
  /** Time of the last logged slip, if any. */
  lastSlipAt?: number;
  now?: number;
}

const VAPE_ONLY_HIDDEN = 8;
const VAPER_ONLY = [16, 17];
const SHISHA_FIRST = 11;
const HIDDEN_AFTER_SLIP = [2, 15];

/** Returns the 1-based lie numbers to show, in order. */
export function liesFor(count: number, r: LieRules): number[] {
  const p = r.products;
  const vapes = p.includes('vapes');
  const vapeOnly = p.length > 0 && p.every((x) => x === 'vapes');
  const recentSlip = Boolean(r.tools) && r.lastSlipAt !== undefined && (r.now ?? Date.now()) - r.lastSlipAt < 7 * DAY;
  let list = Array.from({ length: count }, (_, i) => i + 1).filter((n) => {
    if (n === VAPE_ONLY_HIDDEN && vapeOnly) return false;
    if (VAPER_ONLY.includes(n) && !vapes) return false;
    if (recentSlip && HIDDEN_AFTER_SLIP.includes(n)) return false;
    return true;
  });
  if ((p.includes('shisha') || p.includes('midwakh')) && list.includes(SHISHA_FIRST)) {
    list = [SHISHA_FIRST, ...list.filter((n) => n !== SHISHA_FIRST)];
  }
  return list;
}
