import { useEffect, useState, type FormEvent } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import { useT } from '@/lib/useT';
import { simulate, type DiscountTier } from '@/lib/partnerPricing';

const DEMO: DiscountTier[] = [['Argent', 2000, 8], ['Or', 10000, 15], ['Platine', 30000, 22]].map(([name, min, pct], i) => ({
  id: String(i + 1), name: String(name), min_amount: Number(min), discount_pct: Number(pct), active: true, sort: i,
}));

const TEXT = {
  fr: { title: 'Devenez marchand de diamants', intro: 'Revendez des diamants de laboratoire certifiés DIAM’VERO avec des remises qui progressent selon votre investissement.', sim: 'Simulez votre remise', amount: 'Montant à investir (€)', tier: 'Palier', none: 'Aucune remise', disc: 'Remise', value: 'Valeur au prix public', save: 'Économie', next: 'Encore {x} pour le palier {n}', note: 'Simulation indicative, sous réserve de validation.', apply: 'Déposer votre candidature', company: 'Société', contact_name: 'Nom du contact', email: 'E-mail', phone: 'Téléphone', country: 'Pays', message: 'Votre projet', consent: 'J’accepte d’être recontacté au sujet de ma demande.', send: 'Envoyer', ok: 'Merci, votre demande a bien été envoyée.', err: 'Envoi impossible. Réessayez plus tard.' },
  en: { title: 'Become a diamond merchant', intro: 'Resell DIAM’VERO certified lab-grown diamonds with discounts that grow with your investment.', sim: 'Simulate your discount', amount: 'Amount to invest (€)', tier: 'Tier', none: 'No discount', disc: 'Discount', value: 'Retail value', save: 'You save', next: '{x} more to reach {n}', note: 'Indicative simulation, subject to approval.', apply: 'Apply now', company: 'Company', contact_name: 'Contact name', email: 'Email', phone: 'Phone', country: 'Country', message: 'Your project', consent: 'I agree to be contacted about my application.', send: 'Send', ok: 'Thank you, your application has been sent.', err: 'Could not send. Please try again later.' },
  it: { title: 'Diventa mercante di diamanti', intro: 'Rivendi diamanti da laboratorio certificati DIAM’VERO con sconti che crescono con il tuo investimento.', sim: 'Simula il tuo sconto', amount: 'Importo da investire (€)', tier: 'Livello', none: 'Nessuno sconto', disc: 'Sconto', value: 'Valore al pubblico', save: 'Risparmio', next: 'Ancora {x} per il livello {n}', note: 'Simulazione indicativa, soggetta ad approvazione.', apply: 'Invia la candidatura', company: 'Azienda', contact_name: 'Referente', email: 'E-mail', phone: 'Telefono', country: 'Paese', message: 'Il tuo progetto', consent: 'Accetto di essere ricontattato per la mia richiesta.', send: 'Invia', ok: 'Grazie, la richiesta è stata inviata.', err: 'Invio non riuscito. Riprova più tardi.' },
};

export function MerchantPage() {
  const { lang } = useT();
  const x = TEXT[lang];
  const [tiers, setTiers] = useState(DEMO);
  const [amount, setAmount] = useState(10000);
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');

  useEffect(() => {
    if (!import.meta.env.DEV) apiGet<DiscountTier[]>('/api/index.php?action=partner_tiers').then(setTiers).catch(() => {});
  }, []);

  const r = simulate(tiers, amount);
  const eur = (n: number) => new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  const field = 'w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm';
  const box = 'bg-white rounded-3xl border border-[#d7b56d]/30 p-6';

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState('busy');
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      if (!import.meta.env.DEV) await apiPost('/api/index.php?action=partner_request', { ...data, investment: amount });
      setState('ok');
    } catch {
      setState('err');
    }
  }

  return (
    <div>
      <section className="bg-[#071b12] text-[#f4e7c3] text-center px-4 py-16">
        <h1 className="font-serif text-4xl sm:text-5xl">{x.title}</h1>
        <p className="max-w-xl mx-auto mt-4 text-white/80">{x.intro}</p>
      </section>
      <div className="max-w-6xl mx-auto px-4 py-10 grid lg:grid-cols-2 gap-6 items-start">
        <section className={`${box} space-y-4`}>
          <h2 className="font-serif text-2xl">{x.sim}</h2>
          <label className="block text-sm">{x.amount}
            <input type="number" min={0} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={field} />
          </label>
          <input type="range" aria-label={x.amount} min={0} max={50000} step={500} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full accent-emerald-900" />
          <dl className="grid grid-cols-2 gap-3">
            {[[x.tier, r.tier?.name ?? x.none], [x.disc, `${r.discountPct} %`], [x.value, eur(r.publicValue)], [x.save, eur(r.saving)]].map(([k, v]) => (
              <div key={k} className="rounded-2xl bg-[#f8f6f0] p-3"><dt className="text-xs text-stone-500">{k}</dt><dd className="font-serif text-2xl">{v}</dd></div>
            ))}
          </dl>
          {r.nextTier && <p className="text-sm text-emerald-900">{x.next.replace('{x}', eur(r.missingForNext ?? 0)).replace('{n}', r.nextTier.name)}</p>}
          <p className="text-xs text-stone-500">{x.note}</p>
        </section>
        <section className={box}>
          <h2 className="font-serif text-2xl mb-4">{x.apply}</h2>
          {state === 'ok' ? <p role="status">{x.ok}</p> : (
            <form onSubmit={send} className="space-y-3">
              {(['company', 'contact_name', 'email', 'phone', 'country'] as const).map((k) => (
                <input key={k} name={k} required type={k === 'email' ? 'email' : 'text'} placeholder={x[k]} aria-label={x[k]} className={field} />
              ))}
              <textarea name="message" rows={3} placeholder={x.message} aria-label={x.message} className={field} />
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
              <label className="flex gap-2 text-sm"><input type="checkbox" required /> {x.consent}</label>
              {state === 'err' && <p role="alert" className="text-sm text-red-700">{x.err}</p>}
              <button disabled={state === 'busy'} className="w-full bg-emerald-900 text-white rounded-xl py-3 disabled:opacity-50">{x.send}</button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
