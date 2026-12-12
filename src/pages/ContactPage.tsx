import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Check, Loader2 } from 'lucide-react';

export function ContactPage() {
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState('loading');
    try {
      await new Promise((r) => setTimeout(r, 700));
      setState('done');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">Nous contacter</h1>
        <p className="mt-4 text-stone-600 max-w-xl mx-auto text-sm leading-relaxed">
          Une question sur une pierre, sa qualité ou votre projet ? Nos experts sont
          là pour vous guider dans le choix de votre diamant de laboratoire.
        </p>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-6">
          {[
            { icon: Mail, title: 'E-mail', line1: 'contact@maisonlumiere.fr', line2: 'Réponse sous 24 h ouvrées' },
            { icon: Phone, title: 'WhatsApp', line1: '+33 (0)1 84 60 12 47', line2: '7 j/7, de 9 h à 19 h' },
            { icon: MapPin, title: 'Showroom', line1: '12 rue de la Paix, 75002 Paris', line2: 'Sur rendez-vous uniquement' },
            { icon: Clock, title: 'Rendez-vous', line1: 'Présentation privée des pierres', line2: 'En visio ou en showroom' },
          ].map(({ icon: Icon, title, line1, line2 }) => (
            <div key={title} className="flex gap-4">
              <div className="w-11 h-11 rounded-full bg-[#f3efe9] flex items-center justify-center shrink-0">
                <Icon size={18} className="text-stone-800" />
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500">{title}</p>
                <p className="text-sm text-stone-900 mt-1">{line1}</p>
                <p className="text-xs text-stone-500 mt-0.5">{line2}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-3 bg-white border border-stone-200 rounded-3xl p-8">
          {state === 'done' ? (
            <div className="text-center py-16">
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-5">
                <Check size={26} className="text-emerald-700" />
              </div>
              <h2 className="font-serif text-2xl text-stone-900 mb-2">Message envoyé</h2>
              <p className="text-sm text-stone-600">Notre équipe vous répondra dans les plus brefs délais.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">Nom</label>
                  <input id="name" required className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">E-mail</label>
                  <input id="email" type="email" required className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">Sujet</label>
                <select id="subject" className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-400">
                  <option>Question sur un diamant</option>
                  <option>Création joaillière sur mesure</option>
                  <option>Prendre rendez-vous</option>
                  <option>Autre demande</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">Message</label>
                <textarea id="message" required rows={5} className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400" />
              </div>
              {state === 'error' && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                  Une erreur est survenue. Merci de réessayer.
                </p>
              )}
              <button
                type="submit"
                disabled={state === 'loading'}
                className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors disabled:opacity-60"
              >
                {state === 'loading' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                Envoyer
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
