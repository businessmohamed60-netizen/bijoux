import { useMemo, useState } from 'react';
import Collection from '@/refonte/Collection';
import { SurMesure, Bijoutier, Pourquoi, Science, Guide4C } from '@/refonte/Maison';
import { Parcours, Philosophie, Journal, Villes, FaqContact } from '@/refonte/Extras';
import Hero from '@/refonte/Hero';
import type { Diamond } from '@/refonte/data';

export function HomePage() {
  const [selection, setSelection] = useState<Diamond[]>([]);
  const [search, setSearch] = useState('');
  const selected = useMemo(() => selection.map((d) => d.id), [selection]);
  const toggle = (d: Diamond) => setSelection((prev) => prev.some((x) => x.id === d.id) ? prev.filter((x) => x.id !== d.id) : [...prev, d]);
  return (
    <div className="refonte-home">
      <Hero lang="fr" />
      <Collection selected={selected} onToggle={toggle} search={search} />
      <SurMesure />
      <Bijoutier />
      <Pourquoi />
      <Science />
      <Guide4C />
      <Parcours />
      <Philosophie />
      <Journal />
      <Villes />
      <FaqContact />
    </div>
  );
}
