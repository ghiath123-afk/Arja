export type TierKey = 'essentials' | 'advanced' | 'signature';

export type Tier = {
  key: TierKey;
  price: number;
  currency: string;
  popular?: boolean;
  includesCount: number;
  accent: 'soft' | 'terracotta' | 'dark';
};

export const TIERS: Tier[] = [
  {
    key: 'essentials',
    price: 699,
    currency: 'AED',
    includesCount: 4,
    accent: 'soft',
  },
  {
    key: 'advanced',
    price: 1499,
    currency: 'AED',
    popular: true,
    includesCount: 5,
    accent: 'terracotta',
  },
  {
    key: 'signature',
    price: 2999,
    currency: 'AED',
    includesCount: 6,
    accent: 'dark',
  },
];
