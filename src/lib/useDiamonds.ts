import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Diamond } from '@/lib/types';

export function useDiamonds() {
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error: err } = await supabase
        .from('diamonds')
        .select('*')
        .order('price_eur', { ascending: true });
      if (cancelled) return;
      if (err) {
        setError('Impossible de charger le catalogue. Veuillez réessayer.');
        setLoading(false);
        return;
      }
      setDiamonds((data ?? []) as Diamond[]);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return { diamonds, loading, error };
}
