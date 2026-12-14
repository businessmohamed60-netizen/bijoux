import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, ChevronLeft, Loader2, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import { formatPrice, formatCarat } from '@/lib/format';
import { submitOrder, generateOrderReference } from '@/lib/supabase';

export function CheckoutPage() {
  const { items, remove, total, clear } = useCart();
  const { t } = useT();
  const { lang } = useLang();
  const navigate = useNavigate();
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [reference, setReference] = useState('');

  const itemsSnapshot = useMemo(
    () =>
      items.map(({ diamond }) => ({
        stock_id: diamond.stock_id,
        name: lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name,
        carat: diamond.carat,
        price_eur: diamond.price_eur,
      })),
    [items, lang],
  );

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState('loading');
    try {
      const ref = generateOrderReference();
      await submitOrder({
        reference: ref,
        full_name: String(form.get('full_name') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? '') || null,
        message: String(form.get('message') ?? '') || null,
        items: itemsSnapshot,
        total_eur: total,
      });
      setReference(ref);
      setState('done');
      clear();
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-6">
          <Check size={30} className="text-emerald-700" />
        </div>
        <h1 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">{t('orderDoneTitle')}</h1>
        <p className="text-stone-600 text-sm leading-relaxed max-w-lg mx-auto">
          {t('orderDoneText')}
        </p>
        <p className="mt-6 inline-block bg-[#f3efe9] rounded-full px-6 py-3 text-sm text-stone-900 tracking-[0.12em]">
          {t('orderRefLabel')} <strong>{reference}</strong>
        </p>
        <div className="mt-9">
          <Link
            to="/collection"
            className="inline-block bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors"
          >
            {t('discoverDiamonds')}
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-stone-900 mb-4">{t('orderTitle')}</h1>
        <p className="text-stone-600 text-sm mb-8">{t('emptySelection')}</p>
        <button
          onClick={() => navigate(-1)}
          className="text-sm underline underline-offset-4 text-stone-900"
        >
          {t('backToCollection')}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-stone-500 hover:text-stone-900 transition-colors mb-8"
      >
        <ChevronLeft size={15} /> {t('backToCollection')}
      </button>

      <h1 className="font-serif text-3xl md:text-4xl text-stone-900 mb-3">{t('orderTitle')}</h1>
      <p className="text-stone-600 text-sm leading-relaxed max-w-xl mb-10">{t('orderIntro')}</p>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        {/* Summary */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-stone-200 rounded-3xl p-7">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-5">{t('yourSelection')}</h2>
            <div className="space-y-4">
              {items.map(({ diamond }) => (
                <div key={diamond.stock_id} className="flex gap-4 items-center">
                  <img
                    src={diamond.image_url ?? ''}
                    alt={diamond.name}
                    className="w-14 h-14 rounded-lg object-cover bg-stone-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-stone-900 truncate">
                      {lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name}
                    </p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {formatCarat(diamond.carat)} · {t('detailRef')} {diamond.stock_id}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-stone-900">{formatPrice(diamond.price_eur)}</p>
                    <button
                      onClick={() => remove(diamond.stock_id)}
                      className="text-[11px] text-stone-400 hover:text-red-600 underline underline-offset-2 transition-colors"
                    >
                      {t('remove')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between text-sm border-t border-stone-200 mt-6 pt-5">
              <span className="text-stone-600">{t('subtotal')}</span>
              <span className="font-medium text-stone-900">{formatPrice(total)}</span>
            </div>
            <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-4">
              <ShieldCheck size={14} />
              {t('cartNote')}
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-3">
          <form onSubmit={submit} className="bg-white border border-stone-200 rounded-3xl p-8 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="full_name" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">
                  {t('cName')} *
                </label>
                <input
                  id="full_name" name="full_name" required maxLength={120}
                  className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">
                  {t('cEmail')} *
                </label>
                <input
                  id="email" name="email" type="email" required maxLength={180}
                  className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
                />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">
                {t('cWhatsapp')}
              </label>
              <input
                id="phone" name="phone" type="tel" maxLength={40}
                className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs uppercase tracking-[0.14em] text-stone-500 block mb-2">
                {t('describeVision')}
              </label>
              <textarea
                id="message" name="message" rows={4} maxLength={2000}
                className="w-full border border-stone-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
              />
            </div>

            {state === 'error' && (
              <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">
                {t('cError')}
              </p>
            )}

            <button
              type="submit"
              disabled={state === 'loading'}
              className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-4 hover:bg-stone-700 transition-colors disabled:opacity-60"
            >
              {state === 'loading' ? <Loader2 size={16} className="animate-spin" /> : null}
              {t('requestQuote')}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
