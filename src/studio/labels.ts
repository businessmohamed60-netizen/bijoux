import type { CutId, MetalId, RingStyleId, StoneId } from './config';

type L = [fr: string, en: string, it: string];

export const STYLE_LABELS: Record<RingStyleId, L> = {
  classic: ['Solitaire épuré', 'Classic solitaire', 'Solitario classico'],
  solitaire: ['Solitaire pavé', 'Pavé solitaire', 'Solitario pavé'],
  halo: ['Halo', 'Halo', 'Halo'],
  eternity: ['Tour complet', 'Eternity', 'Eternity'],
};
export const METAL_LABELS: Record<MetalId, L> = {
  'yellow-gold': ['Or jaune 18k', '18k yellow gold', 'Oro giallo 18k'],
  'rose-gold': ['Or rose 18k', '18k rose gold', 'Oro rosa 18k'],
  'white-gold': ['Or blanc 18k', '18k white gold', 'Oro bianco 18k'],
  platinum: ['Platine 950', 'Platinum 950', 'Platino 950'],
};
export const STONE_LABELS: Record<StoneId, L> = {
  diamond: ['Diamant incolore', 'Colorless diamond', 'Diamante incolore'],
  yellow: ['Diamant jaune', 'Yellow diamond', 'Diamante giallo'],
  pink: ['Diamant rose', 'Pink diamond', 'Diamante rosa'],
  blue: ['Diamant bleu', 'Blue diamond', 'Diamante blu'],
  green: ['Diamant vert', 'Green diamond', 'Diamante verde'],
  orange: ['Diamant orange', 'Orange diamond', 'Diamante arancione'],
  brown: ['Diamant chocolat', 'Chocolate diamond', 'Diamante cioccolato'],
  black: ['Diamant noir', 'Black diamond', 'Diamante nero'],
  purple: ['Diamant violet', 'Purple diamond', 'Diamante viola'],
  sapphire: ['Saphir bleu', 'Blue sapphire', 'Zaffiro blu'],
  emerald: ['Émeraude', 'Emerald', 'Smeraldo'],
};
export const CUT_LABELS: Record<CutId, L> = {
  round: ['Rond', 'Round', 'Rotondo'],
  oval: ['Ovale', 'Oval', 'Ovale'],
  emerald: ['Émeraude', 'Emerald', 'Smeraldo'],
};
