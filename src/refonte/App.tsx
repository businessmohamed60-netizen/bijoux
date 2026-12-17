import Hero from './components/Hero';
import Collection from './components/Collection';
import { SurMesure, Bijoutier, Pourquoi, Science, Guide4C } from './components/Maison';
import { Parcours, Philosophie, Journal, Villes, FaqContact } from './components/Extras';
import Ambassadrice from './components/Ambassadrice';
import { useShell } from './Shell';

/** Contenu de la page d'accueil. Le menu, le pied de page et le conseiller sont dans Shell.tsx (communs à tout le site). */
export default function App() {
  const { lang, selectedIds, toggle, search } = useShell();
  return (
    <div className="bg-cream-50 font-body text-forest-950 antialiased">
      <Hero lang={lang} />
      <Ambassadrice lang={lang} />
      <Collection selected={selectedIds} onToggle={toggle} search={search} />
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
