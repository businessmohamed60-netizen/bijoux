import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Refonte from '@/refonte/App';

/** Page d'accueil = contenu de la refonte. Le menu et le pied de page (communs à tout le site) sont dans RefonteShell. */
export function HomePage() {
  const { hash } = useLocation();
  // Arrivée depuis une autre page avec une ancre (/#collection) : on descend jusqu'à la section
  useEffect(() => {
    if (!hash) return;
    let n = 0;
    const t = setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++n > 20) { clearInterval(t); el?.scrollIntoView(); }
    }, 100);
    return () => clearInterval(t);
  }, [hash]);
  return <Refonte />;
}
