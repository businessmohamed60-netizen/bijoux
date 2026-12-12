import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Gem, Circle, Sparkles, Ruler, Check, Loader2, ArrowRight } from 'lucide-react';
import { useDiamonds } from '@/lib/useDiamonds';
import { formatPrice } from '@/lib/format';

const STEPS = [
  { icon: Sparkles, title: 'Votre vision, notre expertise, votre devis', text: "Partagez votre projet : nos gemmologues vous conseillent et vous adressent un devis détaillé, sans engagement." },
  { icon: Circle, title: 'Un design perfectionné', text: "Nous réalisons des croquis et validations 3D jusqu'à ce que chaque détail vous ressemble." },
  { icon: Circle, title: 'Un savoir-faire artisanal français', text: "Votre bijou est façonné à la main en France par nos artisans joailliers partenaires." },
  { icon: Ruler, title: 'Une livraison sécurisée', text: "Votre création vous est livrée assurée, avec son écrin et son certificat gemmologique." },
];

const METALS = ['Or blanc 18K', 'Or jaune 18K', 'Or rose 18K', 'Platine 950'];
const JEWEL_TYPES = ['Bague', 'Collier', 'Bracelet', "Boucles d'oreilles", 'Alliances'];
const BUDGETS = ['Moins de 3 000 €', '3 000 – 8 000 €', '8 000 – 20 000 €', 'Plus de 20 000 €'];

export function CreateJewelryPage() {
  const { diamonds } = useDiamonds();
  const [metal, setMetal] = useState<string>(METALS[0]);
  const [jewelType, setJewelType] = useState<string>(JEWEL_TYPES[0]);
  const [budget, setBudget] = useState<string>(BUDGETS[1]);
  const [stone, setStone] = useState<string>('');
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const suggestions = useMemo(
    () => diamonds.filter((d) => d.status === 'available').slice(0, 6),
    [diamonds],
  );

  const selected = diamonds.find((d) => d.stock_id === stone);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState('loading');
    try {
      await new Promise((r) => setTimeout(r, 800));
      setState('done');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Joaillerie personnalisée</p>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">Créez votre bijou</h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Personnalisez une pièce unique autour du diamant de laboratoire de votre
          choix, sans partir de zéro. Or 18K ou platine 950, à votre convenance.
        </p>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-3xl text-stone-900 text-center mb-10">Comment ça se passe</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <div key={title} className="bg-white border border-stone-200 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-3">
                <Icon size={20} strokeWidth={1.5} className="text-stone-800" />
                <span className="font-serif text-2xl text-stone-300">{i + 1}</span>
              </div>
              <p className="text-sm font-medium text-stone-900 mb-1.5">{title}</p>
              <p className="text-xs text-stone-600 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Configurator */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white border border-stone-200 rounded-3xl p-8 md:p-10">
          {state === 'done' ? (
            <div className="text-center py-14">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
                <Check size={26} className="text-emerald-700" />
              </div>
              <h2 className="font-serif text-2xl text-stone-900 mb-2">Demande envoyée</h2>
              <p className="text-sm text-stone-600 max-w-md mx-auto">
                Merci ! Un gemmologue de la Maison revient vers vous sous 24 h ouvrées
                avec votre devis personnalisé et des propositions de design.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-8">
              <h2 className="font-serif text-2xl text-stone-900">Votre configuration</h2>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">Type de bijou</p>
                <div className="flex flex-wrap gap-2">
                  {JEWEL_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setJewelType(t)}
                      className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                        jewelType === t ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-700 hover:border-stone-900'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">Métal précieux</p>
                <div className="flex flex-wrap gap-2">
                  {METALS.map((m) => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => setMetal(m)}
                      className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                        metal === m ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-700 hover:border-stone-900'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">
                  Choisissez votre diamant
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {suggestions.map((d) => (
                    <button
                      type="button"
                      key={d.stock_id}
                      onClick={() => setStone(d.stock_id)}
                      className={`text-left rounded-xl overflow-hidden border-2 transition-all ${
                        stone === d.stock_id ? 'border-stone-900' : 'border-transparent hover:border-stone-300'
                      }`}
                    >
                      <div className="aspect-square bg-stone-100">
                        <img src={d.image_url ?? ''} alt={d.name} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                      <div className="p-3">
                        <p className="text-xs text-stone-900 leading-snug line-clamp-2">{d.name}</p>
                        <p className="text-xs text-stone-500 mt-1">{formatPrice(d.price_eur)}</p>
                      </div>
                    </button>
                  ))}
                </div>
                <p className="text-xs text-stone-500 mt-3">
                  Ou{' '}
                  <Link to="/collection" className="underline underline-offset-2 text-stone-900">
                    parcourez tout le catalogue
                  </Link>{' '}
                  pour choisir une autre pierre.
                </p>
              </div>

              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">Budget</p>
                <div className="flex flex-wrap gap-2">
                  {BUDGETS.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setBudget(b)}
                      className={`text-xs px-4 py-2 rounded-full border transition-colors ${
                        budget === b ? 'bg-stone-900 text-white border-stone-900' : 'border-stone-300 text-stone-700 hover:border-stone-900'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cj-name" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">Nom</label>
                  <input id="cj-name" required className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
                </div>
                <div>
                  <label htmlFor="cj-email" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">E-mail</label>
                  <input id="cj-email" type="email" required className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
                </div>
              </div>
              <div>
                <label htmlFor="cj-msg" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">
                  Décrivez votre vision (facultatif)
                </label>
                <textarea id="cj-msg" rows={4} placeholder="Inspiration, occasion, taille de doigt…" className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-stone-500">
                  {selected
                    ? `Bijou : ${jewelType} · ${metal} · Pierre : ${selected.name}`
                    : 'Sélectionnez une pierre pour affiner votre configuration.'}
                </p>
                <button
                  type="submit"
                  disabled={state === 'loading'}
                  className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-9 py-3.5 hover:bg-stone-700 transition-colors disabled:opacity-60"
                >
                  {state === 'loading' ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
                  Recevoir mon devis
                </button>
              </div>
              {state === 'error' && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                  Une erreur est survenue. Merci de réessayer.
                </p>
              )}
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
