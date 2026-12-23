import { describe, expect, it } from 'vitest';
import { SEED_DIAMONDS } from '@/lib/seedData';
import { fromDiamond } from './catalogue';
import { defaultConfig, encodeConfig, decodeConfig, settingPrice } from './config';
import { buildRingDesign } from './geometry/buildDesign';

describe('studio ↔ catalogue', () => {
  it('builds every modellable catalogue stone in every single-stone style', () => {
    const usable = SEED_DIAMONDS.map(fromDiamond).filter((v) => v !== null);
    expect(usable.length).toBeGreaterThan(0);
    for (const stone of usable) for (const style of ['classic', 'solitaire', 'halo'] as const) {
      expect(buildRingDesign({ ...defaultConfig, ...stone, style }).report.errors).toBe(0);
    }
  });
  it('keeps a shared link intact and prices the setting only', () => {
    const config = { ...defaultConfig, style: 'halo' as const, cut: 'oval' as const, stone: 'pink' as const, engraving: 'Été ♥' };
    expect(decodeConfig(encodeConfig(config))).toEqual(config);
    expect(settingPrice({ ...config, carats: 8 })).toBe(settingPrice(config));
  });
});
