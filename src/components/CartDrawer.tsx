import { Link } from 'react-router-dom';
import { X, Trash2, ShieldCheck } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import { formatPrice } from '@/lib/format';
import { useScrollLock } from '@/lib/useScrollLock';

export function CartDrawer() {
  const { items, isOpen, closeCart, remove, total } = useCart();
  const { t } = useT();
  const { lang } = useLang();
  useScrollLock(isOpen);

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeCart}
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col pb-[env(safe-area-inset-bottom,0px)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-200">
          <h2 className="font-serif text-xl text-stone-900">{t('yourSelection')}</h2>
          <button onClick={closeCart} className="p-2.5 -mr-2 text-stone-500 hover:text-stone-900" aria-label={t('close')}>
            <X size={20} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-stone-500 text-sm">{t('emptySelection')}</p>
            <Link
              to="/collection"
              onClick={closeCart}
              className="text-sm uppercase tracking-[0.14em] text-stone-900 underline underline-offset-4"
            >
              {t('discoverDiamonds')}
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map(({ diamond }) => (
                <div key={diamond.stock_id} className="flex gap-4 items-center">
                  <img
                    src={diamond.image_url ?? ''}
                    alt={diamond.name}
                    className="w-16 h-16 rounded object-cover bg-stone-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-stone-900 truncate">{lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name}</p>
                    <p className="text-xs text-stone-500 mt-0.5">
                      {formatPrice(diamond.price_eur)} · {t('detailRef')} {diamond.stock_id}
                    </p>
                  </div>
                  <button
                    onClick={() => remove(diamond.stock_id)}
                    className="p-2 text-stone-400 hover:text-red-600 transition-colors"
                    aria-label={t('remove')}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            <div className="border-t border-stone-200 px-6 py-5 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-stone-600">{t('subtotal')}</span>
                <span className="font-medium text-stone-900">{formatPrice(total)}</span>
              </div>
              <p className="text-xs text-stone-500 flex items-center gap-1.5">
                <ShieldCheck size={14} />
                {t('cartNote')}
              </p>
              <Link
                to="/commander"
                onClick={closeCart}
                className="block text-center w-full bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full py-3.5 hover:bg-stone-700 transition-colors"
              >
                {t('checkoutCta')}
              </Link>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
