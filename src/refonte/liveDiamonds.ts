import { useEffect, useState } from 'react';
import { fetchDiamonds } from '@/lib/api';
import type { Diamond as SiteDiamond } from '@/lib/types';
import type { Diamond } from './lib/data';

/** Passerelle entre le catalogue réel du site (base de données via l'API) et le format
 *  d'affichage de la refonte. Aucune donnée fictive n'est ajoutée ici. */

const SHAPE_FR: Record<string, string> = {
  round: 'Ronde', oval: 'Ovale', cushion: 'Coussin', pear: 'Poire',
  emerald: 'Émeraude', princess: 'Princesse', radiant: 'Radiant', marquise: 'Marquise',
};
const TINTS: Record<string, [string, string]> = {
  Colorless: ['#cfe4e2', '#7fa5a8'], Yellow: ['#fbe38a', '#e8b73c'], Pink: ['#f9c3d2', '#e07d9a'],
  Brown: ['#c99a68', '#8a5f30'], Black: ['#4a4a52', '#17171c'], Blue: ['#bcd7f5', '#5f8fd0'],
  Green: ['#b5e3c2', '#5fb47e'], Orange: ['#f8c28a', '#e08a3c'], Purple: ['#d6bdf0', '#8a5fc0'],
};

export function toRefonteDiamond(d: SiteDiamond): Diamond {
  const fancy = d.color !== 'Colorless';
  const [tint, tint2] = TINTS[d.color] ?? TINTS.Colorless;
  return {
    id: d.stock_id,
    ref: d.stock_id,
    shape: SHAPE_FR[d.shape] ?? d.shape.charAt(0).toUpperCase() + d.shape.slice(1),
    carat: Number(d.carat),
    color: fancy ? [d.intensity, d.overtone, d.color].filter(Boolean).join(' ') : 'Colorless',
    clarity: d.clarity,
    cut: d.cut,
    price: Number(d.price_eur),
    universe: fancy ? 'fancy' : 'incolore',
    tint, tint2,
    badge: d.badge ?? undefined,
    tech: d.origin,
    measure: d.measurements ?? '—',
    polish: d.polish,
    symmetry: d.symmetry,
    raw: d,
  };
}

export function useLiveDiamonds() {
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let cancelled = false;
    fetchDiamonds('price_eur:asc')
      .then(rows => { if (!cancelled) setDiamonds(rows.filter(r => r.status !== 'sold').map(toRefonteDiamond)); })
      .catch(() => { if (!cancelled) setError(true); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);
  return { diamonds, loading, error };
}
