import { useEffect, useState } from 'react';
import { fetchDiamonds } from '@/lib/api';
import type { Diamond } from '@/lib/types';

export function useDiamonds() {
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchDiamonds('price_eur:asc');
        if (cancelled) return;
        setDiamonds(data);
        setLoading(false);
      } catch {
        if (cancelled) return;
        setError('Impossible de charger le catalogue. Veuillez réessayer.');
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { diamonds, loading, error };
}
