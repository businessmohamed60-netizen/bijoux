import type { Diamond } from '@/lib/types';

export interface DiscountTier {
  id: string;
  name: string;
  min_amount: number;
  discount_pct: number;
  active: boolean;
  sort: number;
}

export interface PricingRule {
  id: string;
  scope: 'global' | 'category' | 'carat' | 'product';
  category: string | null;
  carat_min: number | null;
  carat_max: number | null;
  stock_id: string | null;
  margin_pct: number;
  min_margin_pct: number | null;
  active: boolean;
}

export type PurchaseType = 'loose' | 'jewelry' | 'mixed';

export interface SimulationResult {
  amount: number;
  tier: DiscountTier | null;
  nextTier: DiscountTier | null;
  discountPct: number;
  saving: number;
  publicValue: number;
  missingForNext: number | null;
  floorApplied: boolean;
  maxDiscountPct: number;
}

export function activeTiers(tiers: DiscountTier[]): DiscountTier[] {
  return tiers
    .filter((t) => t.active)
    .sort((a, b) => a.min_amount - b.min_amount);
}

export function tierForAmount(tiers: DiscountTier[], amount: number): DiscountTier | null {
  const list = activeTiers(tiers);
  let match: DiscountTier | null = null;
  for (const t of list) {
    if (amount >= t.min_amount) match = t;
    else break;
  }
  return match;
}

export function simulate(tiers: DiscountTier[], amount: number): SimulationResult {
  const list = activeTiers(tiers);
  const tier = tierForAmount(tiers, amount);
  const nextTier = tier ? list.find((t) => t.min_amount > tier.min_amount) ?? null : list[0] ?? null;
  const discountPct = tier ? Number(tier.discount_pct) : 0;
  const publicValue = discountPct > 0 ? amount / (1 - discountPct / 100) : amount;
  const saving = publicValue - amount;
  return {
    amount,
    tier,
    nextTier,
    discountPct,
    saving,
    publicValue,
    missingForNext: nextTier ? Math.max(0, nextTier.min_amount - amount) : null,
    floorApplied: false,
    maxDiscountPct: discountPct,
  };
}

// Specificity: product > carat > category > global. First match within a
// specificity level is the one the admin defined last; the more specific
// level always wins over a lower one.
export function marginForStone(rules: PricingRule[], d: Pick<Diamond, 'stock_id' | 'carat'>, category: 'loose' | 'jewelry'): PricingRule | null {
  const active = rules.filter((r) => r.active);
  const byScope = (scope: PricingRule['scope'], pred: (r: PricingRule) => boolean) =>
    active.filter((r) => r.scope === scope && pred(r));
  const pick = (list: PricingRule[]) => list.find((r) => r.scope === 'product' || r.scope === 'carat' ? true : r.category === null || r.category === category) ?? null;

  const product = pick(byScope('product', (r) => r.stock_id === d.stock_id));
  if (product) return product;
  const carat = pick(byScope('carat', (r) => (r.carat_min === null || d.carat >= r.carat_min) && (r.carat_max === null || d.carat <= r.carat_max)));
  if (carat) return carat;
  const cat = pick(byScope('category', (r) => r.category === null || r.category === category));
  if (cat) return cat;
  return pick(byScope('global', () => true));
}

export function partnerPrice(publicPrice: number, cost: number | null, margin: PricingRule | null, discountPct: number): { price: number; floorApplied: boolean; maxDiscountPct: number } {
  const minMargin = margin?.min_margin_pct ?? null;
  const floorPrice = cost !== null && minMargin !== null ? cost * (1 + minMargin / 100) : null;
  const discounted = publicPrice * (1 - discountPct / 100);
  if (floorPrice !== null && discounted < floorPrice) {
    return { price: Math.ceil(floorPrice), floorApplied: true, maxDiscountPct: Math.max(0, (1 - floorPrice / publicPrice) * 100) };
  }
  return { price: Math.ceil(discounted), floorApplied: false, maxDiscountPct: discountPct };
}

export function publicPriceFor(cost: number, margin: PricingRule | null): number {
  const pct = margin?.margin_pct ?? 0;
  return Math.ceil(cost * (1 + pct / 100));
}
