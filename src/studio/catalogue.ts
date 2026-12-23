import type { Diamond } from '@/lib/types';
import { MAX_CARAT, MIN_CARAT, type CutId, type RingConfig, type StoneId } from './config';

/** Formes du catalogue que le moteur 3D sait modéliser. */
const CUTS: Record<string, CutId> = { round: 'round', oval: 'oval', emerald: 'emerald' };
const STONES: Record<string, StoneId> = {
  Colorless: 'diamond', Yellow: 'yellow', Pink: 'pink', Blue: 'blue', Green: 'green',
  Orange: 'orange', Brown: 'brown', Black: 'black', Purple: 'purple',
};

/** Réglages du studio correspondant à une pierre du catalogue, ou null si non modélisable. */
export function fromDiamond(diamond: Diamond): Pick<RingConfig, 'cut' | 'stone' | 'carats'> | null {
  const cut = CUTS[diamond.shape.toLowerCase()];
  const stone = STONES[diamond.color];
  const carats = Number(diamond.carat);
  if (!cut || !stone || !(carats >= MIN_CARAT && carats <= MAX_CARAT)) return null;
  return { cut, stone, carats };
}
