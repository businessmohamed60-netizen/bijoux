import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setState('loading');
    try {
      await new Promise((r) => setTimeout(r, 600));
      setState('done');
    } catch {
      setState('idle');
    }
  };

  return (
    <section className="bg-[#f3efe9] py-16 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="font-serif text-3xl text-stone-900 mb-3">Newsletter</h2>
        <p className="text-stone-600 text-sm leading-relaxed mb-8">
          Entrez dans l'univers de la Maison Lumière et recevez nos dernières
          créations, nos inspirations joaillières et nos sélections de diamants
          de laboratoire soigneusement choisies.
        </p>
        {state === 'done' ? (
          <p className="inline-flex items-center gap-2 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-full px-5 py-2.5">
            <Check size={16} /> Merci, votre inscription est confirmée.
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse e-mail"
              className="flex-1 bg-white border border-stone-300 rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
            <button
              type="submit"
              disabled={state === 'loading'}
              className="bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-7 py-3 hover:bg-stone-700 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {state === 'loading' && <Loader2 size={15} className="animate-spin" />}
              S'inscrire
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
