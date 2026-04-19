import type { LucideIcon } from 'lucide-react';
import { Droplets, Sparkles, Syringe, Leaf } from 'lucide-react';

export type ServiceKey = 'facials' | 'laser' | 'injectables' | 'consults';

export const SERVICES: { key: ServiceKey; Icon: LucideIcon }[] = [
  { key: 'facials', Icon: Droplets },
  { key: 'laser', Icon: Sparkles },
  { key: 'injectables', Icon: Syringe },
  { key: 'consults', Icon: Leaf },
];
