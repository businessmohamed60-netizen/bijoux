import { useState } from 'react';
import { Check, Loader2 } from 'lucide-react';
import { useT } from '@/lib/useT';
import { subscribeNewsletter } from '@/refonte/content';

export function Newsletter() {
  const { t } = useT();
  const [email, setEmail] = useState('');
  const [state, setState] = useState<'idle' | 'loading' | 'done'>('idle');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setState('loading');
    try {
      await subscribeNewsletter(email);
      setState('done');
    } catch {
      setState('idle');
    }
  };

  return (
    <section className="refonte relative overflow-hidden bg-forest-950 px-4 py-20">
      <span className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,106,.2), transparent 62%)' }} />
      <div className="relative mx-auto max-w-2xl text-center">
        <h2 className="mb-3 font-display text-4xl text-cream-50">{t('nlTitle')}</h2>
        <p className="mb-8 text-[15px] font-light leading-relaxed text-cream-100/75">{t('nlText')}</p>
        {state === 'done' ? (
          <p className="inline-flex items-center gap-2 text-sm text-gold-300 bg-white/5 border border-gold-500/40 rounded-full px-5 py-2.5">
            <Check size={16} /> {t('nlThanks')}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('nlPlaceholder')}
              className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-cream-50 placeholder:text-cream-100/50 outline-none focus:border-gold-500"
            />
            <button
              type="submit"
              disabled={state === 'loading'}
              className="bg-gold-500 text-forest-950 text-[12px] font-medium uppercase tracking-[0.16em] rounded-full px-7 py-3.5 hover:bg-gold-400 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {state === 'loading' && <Loader2 size={15} className="animate-spin" />}
              {t('nlButton')}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
