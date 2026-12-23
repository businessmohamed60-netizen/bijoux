import type { RingStyleId } from '../config';

type P = [number, number];
const poly = (n: number, r: (i: number) => number = () => 0.5): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = Math.PI / 2 + (i / n) * Math.PI * 2;
    return [Math.cos(a) * r(i), Math.sin(a) * r(i)];
  });

/** Formes dans un carré unité centré ; y vers le haut. */
export const SHAPES: { outline: P[]; hole?: P[] }[] = [
  { outline: poly(32), hole: poly(32, () => 0.3) },
  { outline: poly(4), hole: poly(4, () => 0.27) },
  { outline: poly(3), hole: poly(3, () => 0.24) },
  { outline: poly(6), hole: poly(6, () => 0.32) },
  { outline: poly(16, (i) => (i % 2 ? 0.22 : 0.5)) },
  { outline: poly(8, (i) => (i % 2 ? 0.13 : 0.5)) },
  { outline: [[-0.5, 0.05], [0, 0.4], [0.5, 0.05], [0.5, -0.25], [0, 0.1], [-0.5, -0.25]] },
  { outline: [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.3, 0.5], [-0.3, -0.1], [0.1, -0.1], [0.1, 0.1], [-0.1, 0.1], [-0.1, 0.3], [0.3, 0.3], [0.3, -0.3], [-0.5, -0.3]] },
];

export type Motif = { kind: number; angle: number; z: number; size: number; rot: number };
export const MAX_MOTIFS = 24;
export const PRICE_PER_MOTIF = 40; // USD, indicatif

export const parseMotifs = (value?: string): Motif[] =>
  typeof value !== 'string' ? [] : value.split('~').slice(0, MAX_MOTIFS).flatMap((part) => {
    const [kind, angle, z, size, rot] = part.split('_').map(Number);
    const ok = SHAPES[kind] && [angle, z, size, rot].every(Number.isFinite) && size >= 1.6 && size <= 5 && Math.abs(z) <= 3;
    return ok ? [{ kind, angle, z, size, rot }] : [];
  });

export const writeMotifs = (list: Motif[]) =>
  list.map((m) => [m.kind, +m.angle.toFixed(1), +m.z.toFixed(2), m.size, m.rot].join('_')).join('~') || undefined;

/** Arc libre (degrés) : hors tête et hors pavage. */
export const freeArc = (style: RingStyleId): P | null =>
  style === 'eternity' ? null : style === 'classic' ? [125, 415] : [178, 362];

export function clampMotif(m: Motif, [from, to]: P, width: number, radius: number): Motif {
  const size = Math.min(m.size, width - 0.6);
  const margin = ((size * 0.6) / radius) * (180 / Math.PI);
  const limit = Math.max(0, (width - size) / 2 - 0.2);
  return { ...m, size, angle: Math.min(to - margin, Math.max(from + margin, m.angle)), z: Math.min(limit, Math.max(-limit, m.z)) };
}
