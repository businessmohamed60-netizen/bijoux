export type MetalId = 'yellow-gold' | 'rose-gold' | 'white-gold' | 'platinum'
export type StoneId =
  | 'diamond' | 'yellow' | 'pink' | 'blue' | 'green' | 'orange' | 'brown' | 'black' | 'purple'
  | 'sapphire' | 'emerald'
export type CutId = 'round' | 'oval' | 'emerald'
export type RingStyleId = 'classic' | 'solitaire' | 'halo' | 'eternity'

export type RingConfig = {
  version: 2
  style: RingStyleId
  metal: MetalId
  stone: StoneId
  cut: CutId
  carats: number
  engraving: string
  size: number
  /** Motifs en relief, format compact (voir motifs/model.ts). */
  motifs?: string
}

export type StoneDimensionsMm = {
  length: number
  width: number
  depth: number
  crownHeight: number
  pavilionDepth: number
  girdleThickness: number
}

export type CastingProfile = {
  id: string
  label: string
  linearShrinkage: number
  finishingAllowanceMm: number
  minimumDetailMm: number
  minimumOpeningMm: number
}

export type AlloyProfile = {
  id: MetalId
  label: string
  color: string
  densityGcm3: number
  price: number
  casting: CastingProfile
  workshopMinimumShankMm: number
}
