import { useState } from 'react';
import { DiamondCard } from '@/components/DiamondCard';
import { useLang } from '@/lib/i18n';
import type { Diamond } from '@/lib/types';

type L = 'fr' | 'en' | 'it';
type Item = { id: string; words: RegExp; label: Record<L, string> };
const item = (id: string, words: RegExp, fr: string, en: string, it: string): Item => ({ id, words, label: { fr, en, it } });

const TYPES = [
  item('ring', /bague|fiancail|alliance|ring|engagement|anello|fidanzament/, 'Bague', 'Ring', 'Anello'),
  item('necklace', /collier|pendentif|necklace|pendant|collana|pendente|ciondolo/, 'Pendentif', 'Pendant', 'Pendente'),
  item('earrings', /boucle|earring|orecchin/, "Boucles d'oreilles", 'Earrings', 'Orecchini'),
  item('bracelet', /bracelet|bracciale/, 'Bracelet', 'Bracelet', 'Bracciale'),
];
const METALS = [
  item('rose', /or rose|rose gold|oro rosa/, 'Or rose 18 carats', '18k rose gold', 'Oro rosa 18 carati'),
  item('white', /or blanc|white gold|oro bianco/, 'Or blanc 18 carats', '18k white gold', 'Oro bianco 18 carati'),
  item('yellow', /or jaune|yellow gold|oro giallo/, 'Or jaune 18 carats', '18k yellow gold', 'Oro giallo 18 carati'),
  item('platinum', /platine?\b|platinum|platino/, 'Platine', 'Platinum', 'Platino'),
];
const COLORS = [
  item('Colorless', /incolore|blanc|colorless|white|bianco/, 'incolore', 'colorless', 'incolore'),
  item('Yellow', /jaune|yellow|giallo/, 'jaune', 'yellow', 'giallo'),
  item('Pink', /\brose\b|pink|\brosa\b/, 'rose', 'pink', 'rosa'),
  item('Blue', /bleu|blue|\bblu\b|azzurro/, 'bleu', 'blue', 'blu'),
  item('Green', /\bverte?\b|green|verde/, 'vert', 'green', 'verde'),
  item('Orange', /orange|arancio/, 'orange', 'orange', 'arancione'),
  item('Brown', /\bbrun|marron|brown|marrone/, 'brun', 'brown', 'marrone'),
  item('Black', /\bnoir|black|\bnero\b/, 'noir', 'black', 'nero'),
  item('Purple', /violet|purple|viola/, 'violet', 'purple', 'viola'),
];
const SHAPES = [
  item('round', /\brond|round|rotond|classi/, 'rond', 'round', 'rotondo'),
  item('oval', /ovale?\b/, 'ovale', 'oval', 'ovale'),
  item('pear', /poire|\bpear|goccia/, 'poire', 'pear', 'goccia'),
  item('cushion', /coussin|cushion|cuscino|vintage/, 'coussin', 'cushion', 'cuscino'),
  item('emerald', /emeraude|emerald|smeraldo|art deco/, 'émeraude', 'emerald', 'smeraldo'),
  item('princess', /princes|carre|square|quadrat/, 'princesse', 'princess', 'princess'),
  item('radiant', /radiant/, 'radiant', 'radiant', 'radiant'),
  item('marquise', /marquise|navette/, 'marquise', 'marquise', 'marquise'),
];

const T = {
  fr: { title: 'Décrivez le bijou dont vous rêvez', hint: 'Exemple : bague de fiançailles en or blanc, diamant rose ovale, 3 carats, budget 8000 $', go: 'Composer mon bijou', yours: 'Votre création', stone: 'diamant', any: 'au choix', budget: 'budget pierre', over: 'Aucune pierre dans ce budget. Voici les plus accessibles.', near: 'Aucune pierre ne réunit tous vos critères. Voici les plus proches.', none: 'Aucune pierre disponible pour le moment.', send: "Demander le devis à l'atelier", note: 'Les prix affichés concernent la pierre seule ; la monture est chiffrée sur devis.' },
  en: { title: 'Describe the jewel you have in mind', hint: 'Example: engagement ring in white gold, oval pink diamond, 3 carats, budget $8000', go: 'Design my jewel', yours: 'Your design', stone: 'diamond', any: 'open', budget: 'stone budget', over: 'No stone within this budget. Here are the most affordable.', near: 'No stone meets every wish. Here are the closest.', none: 'No stone available at the moment.', send: 'Request a quote from the workshop', note: 'Prices shown are for the stone only; the setting is quoted separately.' },
  it: { title: 'Descrivi il gioiello che sogni', hint: 'Esempio: anello di fidanzamento in oro bianco, diamante rosa ovale, 3 carati, budget 8000 $', go: 'Crea il mio gioiello', yours: 'La tua creazione', stone: 'diamante', any: 'a scelta', budget: 'budget pietra', over: 'Nessuna pietra entro questo budget. Ecco le più accessibili.', near: 'Nessuna pietra soddisfa tutti i criteri. Ecco le più vicine.', none: 'Nessuna pietra disponibile al momento.', send: "Richiedi il preventivo all'atelier", note: 'I prezzi indicati riguardano solo la pietra; la montatura è su preventivo.' },
};

function analyse(text: string) {
  const s = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const find = (list: Item[], src: string) => list.find((i) => i.words.test(src));
  const metal = find(METALS, s);
  const rest = metal ? s.replace(metal.words, ' ') : s;
  const num = (m: RegExpMatchArray | null) => (m ? Number(m[1].replace(/[\s.,](?=\d{3})/g, '').replace(',', '.')) : 0);
  const amount = '(\\d{1,3}(?:[\\s.,]\\d{3})+|\\d+)';
  const k = rest.match(/(\d+(?:[.,]\d+)?)\s*k(?![a-z])/);
  const budget = k
    ? num(k) * 1000
    : num(rest.match(new RegExp(amount + '\\s*(?:\\$|€|usd|eur)')) ?? rest.match(new RegExp('(?:budget|max|moins de|under|meno di|€)\\D{0,6}' + amount)));
  const carat = num(rest.match(/(\d+(?:[.,]\d+)?)\s*(?:carat|ct\b)/));
  return { type: find(TYPES, rest), metal, color: find(COLORS, rest), shape: find(SHAPES, rest), budget, carat };
}

export function SmartAdvisor({ diamonds }: { diamonds: Diamond[] }) {
  const { lang } = useLang();
  const t = T[lang];
  const [text, setText] = useState('');
  const [wish, setWish] = useState<ReturnType<typeof analyse> | null>(null);

  let picks: Diamond[] = [];
  let warning = '';
  if (wish) {
    const stock = diamonds.filter((d) => d.status === 'available');
    const affordable = wish.budget ? stock.filter((d) => d.price_eur <= wish.budget) : stock;
    const score = (d: Diamond) =>
      (wish.color?.id === d.color ? 10 : 0) + (wish.shape?.id === d.shape ? 6 : 0) - (wish.carat ? Math.abs(d.carat - wish.carat) : 0);
    picks = affordable.length
      ? [...affordable].sort((a, b) => score(b) - score(a) || a.price_eur - b.price_eur).slice(0, 3)
      : [...stock].sort((a, b) => a.price_eur - b.price_eur).slice(0, 3);
    const exact = (d: Diamond) =>
      (!wish.color || wish.color.id === d.color) && (!wish.shape || wish.shape.id === d.shape) && (!wish.carat || Math.abs(d.carat - wish.carat) <= 0.5);
    warning = !picks.length ? t.none : !affordable.length ? t.over : !picks.some(exact) ? t.near : '';
  }

  const summary = wish
    ? [
        wish.type?.label[lang], wish.metal?.label[lang],
        `${t.stone} ${wish.color?.label[lang] ?? t.any}, ${wish.shape?.label[lang] ?? t.any}`,
        wish.carat ? `${wish.carat} ct` : '', wish.budget ? `${t.budget} ${wish.budget} USD` : '',
      ].filter(Boolean).join(' · ')
    : '';
  const mail = `mailto:contact@diamvero.com?subject=${encodeURIComponent("DIAM'VERO – " + t.yours)}&body=${encodeURIComponent(
    `${text}\n\n${summary}\n${picks.map((d) => d.stock_id).join(', ')}`
  )}`;

  return (
    <section className="bg-[#071b12] px-4 py-12 text-stone-100">
      <form className="mx-auto max-w-3xl" onSubmit={(e) => { e.preventDefault(); if (text.trim()) setWish(analyse(text)); }}>
        <label htmlFor="wish" className="block text-center font-serif text-3xl">{t.title}</label>
        <textarea id="wish" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder={t.hint}
          className="mt-5 w-full rounded-xl border border-[#d7b56d]/50 bg-white p-4 text-base text-stone-900" />
        <button type="submit" disabled={!text.trim()} className="mt-3 w-full rounded-full bg-[#d7b56d] py-3 text-sm font-medium text-[#071b12] disabled:opacity-50">{t.go}</button>
      </form>
      {wish && (
        <div className="mx-auto mt-8 max-w-5xl" aria-live="polite">
          <p className="text-center font-serif text-xl text-[#e6ca8b]">{summary}</p>
          {warning && <p className="mt-2 text-center text-sm">{warning}</p>}
          <div className="mt-6 grid grid-cols-1 gap-5 text-stone-900 sm:grid-cols-3">
            {picks.map((d) => <DiamondCard key={d.id} diamond={d} />)}
          </div>
          <p className="mt-4 text-center text-xs text-stone-300">{t.note}</p>
          <p className="mt-4 text-center"><a href={mail} className="inline-block rounded-full border border-[#d7b56d] px-6 py-3 text-sm">{t.send}</a></p>
        </div>
      )}
    </section>
  );
}
