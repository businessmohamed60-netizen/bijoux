import { alloys } from './materials'
import { gemstones } from './gemstones'
import type { CutId, RingConfig, RingStyleId, StoneId } from './types'

export const cuts: Record<CutId, { label: string; multiplier: number; facets: number }> = {
  round: { label: 'Brillant', multiplier: 1, facets: 58 },
  oval: { label: 'Ovale', multiplier: 1.08, facets: 58 },
  emerald: { label: 'Émeraude', multiplier: 1.12, facets: 57 },
}

export const ringStyles: Record<RingStyleId, { setting: number }> = {
  classic: { setting: 0 },
  solitaire: { setting: 390 },
  halo: { setting: 520 },
  eternity: { setting: 1200 },
}

export const RING_SIZES = [44, 46, 48, 50, 52, 54, 56, 58, 60, 62, 64, 66]
export const MIN_CARAT = 0.3
export const MAX_CARAT = 10

export const defaultConfig: RingConfig = {
  version: 2,
  style: 'solitaire',
  metal: 'yellow-gold',
  stone: 'diamond',
  cut: 'round',
  carats: 2,
  engraving: '',
  size: 54,
}

/** Monture seule, en USD (devise de base du site). Montants INDICATIFS à ajuster par l'atelier.
 *  Le prix de la pierre vient toujours du catalogue. */
export function settingPrice(config: RingConfig) {
  const engraving = config.engraving.trim() ? 90 : 0
  const motifs = config.motifs ? config.motifs.split('~').length * 40 : 0
  return motifs + alloys[config.metal].price + ringStyles[config.style].setting + engraving
}

export function encodeConfig(config: RingConfig) {
  return btoa(encodeURIComponent(JSON.stringify(config)))
}

function isStyle(value: unknown): value is RingStyleId {
  return typeof value === 'string' && value in ringStyles
}

function isLegacyStyle(value: unknown) {
  return value === 'three-stone'
}

function isStone(value: unknown): value is StoneId {
  return typeof value === 'string' && value in gemstones
}

function isCut(value: unknown): value is CutId {
  return typeof value === 'string' && value in cuts
}

export function parseConfig(value: unknown): RingConfig | null {
  if (!value || typeof value !== 'object') return null
  const parsed = value as Partial<RingConfig>
  if (
    typeof parsed.metal !== 'string' ||
    !(parsed.metal in alloys) ||
    !isStone(parsed.stone) ||
    !isCut(parsed.cut) ||
    typeof parsed.carats !== 'number' ||
    !Number.isFinite(parsed.carats) ||
    parsed.carats < MIN_CARAT ||
    parsed.carats > MAX_CARAT ||
    typeof parsed.size !== 'number' ||
    !RING_SIZES.includes(parsed.size) ||
    typeof parsed.engraving !== 'string' ||
    (parsed.style !== undefined &&
      !isStyle(parsed.style) &&
      !isLegacyStyle(parsed.style))
  ) {
    return null
  }
  return migrateConfig(parsed)
}

export function migrateConfig(value: unknown): RingConfig {
  const parsed = value && typeof value === 'object' ? (value as Partial<RingConfig>) : {}
  return {
    ...defaultConfig,
    ...parsed,
    version: 2,
    style: isStyle(parsed.style) ? parsed.style : defaultConfig.style,
    metal:
      typeof parsed.metal === 'string' && parsed.metal in alloys
        ? (parsed.metal as RingConfig['metal'])
        : defaultConfig.metal,
    stone: isStone(parsed.stone) ? parsed.stone : defaultConfig.stone,
    cut: isCut(parsed.cut) ? parsed.cut : defaultConfig.cut,
    carats:
      typeof parsed.carats === 'number' && parsed.carats >= MIN_CARAT && parsed.carats <= MAX_CARAT
        ? parsed.carats
        : defaultConfig.carats,
    size:
      typeof parsed.size === 'number' && RING_SIZES.includes(parsed.size)
        ? parsed.size
        : defaultConfig.size,
    engraving:
      typeof parsed.engraving === 'string'
        ? parsed.engraving.slice(0, 24)
        : defaultConfig.engraving,
  }
}

export function decodeConfig(value: string | null): RingConfig | null {
  if (!value) return null
  try {
    return parseConfig(JSON.parse(decodeURIComponent(atob(value))))
  } catch {
    return null
  }
}
