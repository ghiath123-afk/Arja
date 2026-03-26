// Pricing logic — centralized for consistency across product page, cart, checkout.

export const PATCH_UNIT_PRICE = 5;

export function calculateTotal(basePrice: number, patchCount: number): number {
  return basePrice + patchCount * PATCH_UNIT_PRICE;
}

export function formatPrice(cents: number): string {
  return `$${cents}`;
}

// Discount tiers for bulk patch purchases (future)
export const PATCH_DISCOUNT_TIERS = [
  { minPatches: 3, discount: 0 },
  { minPatches: 5, discount: 0.1 },
  { minPatches: 8, discount: 0.15 },
] as const;

export function getPatchDiscount(patchCount: number): number {
  let discount = 0;
  for (const tier of PATCH_DISCOUNT_TIERS) {
    if (patchCount >= tier.minPatches) {
      discount = tier.discount;
    }
  }
  return discount;
}
