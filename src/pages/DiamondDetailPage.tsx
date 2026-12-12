import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, ShoppingBag, Check, ChevronLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { formatPrice, formatCarat } from '@/lib/format';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import type { Diamond } from '@/lib/types';
import { useEffect } from 'react';

export function DiamondDetailPage() {
  const { stockId } = useParams<{ stockId: string }>();
  const [diamond, setDiamond] = useState<Diamond | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  const { add, has, openCart } = useCart();
  const { t } = useT();
  const { lang } = useLang();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    (async () => {
      const { data, error } = await supabase
        .from('diamonds')
        .select('*')
        .eq('stock_id', stockId ?? '')
        .maybeSingle();
      if (cancelled) return;
      if (error || !data) {
        setNotFound(true);
      } else {
        setDiamond(data as Diamond);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [stockId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 flex justify-center">
        <Loader2 className="animate-spin text-stone-400" size={32} />
      </div>
    );
  }

  if (notFound || !diamond) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <h1 className="font-serif text-3xl text-stone-900 mb-4">{t('notFoundTitle')}</h1>
        <p className="text-stone-600 mb-8">{t('notFoundText')}</p>
        <Link to="/collection" className="inline-block bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors">
          {t('viewCollection')}
        </Link>
      </div>
    );
  }

  const images = [diamond.image_url, diamond.image_url_2].filter(Boolean) as string[];
  const displayName = lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name;
  const displayDesc = lang === 'en' && diamond.description_en ? diamond.description_en : diamond.description;
  const specs: [string, string][] = [
    [t('specShape'), diamond.shape],
    [t('specCarat'), formatCarat(diamond.carat)],
    [t('specColor'), `${diamond.intensity} ${diamond.color}${diamond.overtone ? ` ${diamond.overtone}` : ''}`],
    [t('specClarity'), diamond.clarity],
    [t('specCut'), diamond.cut],
    [t('specPolish'), diamond.polish],
    [t('specSymmetry'), diamond.symmetry],
    [t('specFluor'), diamond.fluorescence],
    [t('specMeasurements'), diamond.measurements ?? '—'],
    [t('specOrigin'), diamond.origin],
  ];

  const sold = diamond.status !== 'available';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <Link to="/collection" className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-stone-500 hover:text-stone-900 transition-colors mb-8">
        <ChevronLeft size={15} /> {t('backToCollection')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
        {/* Gallery */}
        <div>
          <div className="rounded-3xl overflow-hidden bg-stone-100 aspect-square">
            <img src={images[activeImg] ?? ''} alt={diamond.name} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {images.map((img, i) => (
                <button
                  key={img}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors ${
                    activeImg === i ? 'border-stone-900' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
            Réf. {diamond.stock_id} · {t('certLabel')} {diamond.certificate_lab} n° {diamond.certificate_number}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-stone-900 mt-3 leading-tight">
            {displayName}
          </h1>
          <p className="mt-5 text-2xl text-stone-900 font-medium">{formatPrice(diamond.price_eur)}</p>
          <p className="text-xs text-stone-500 mt-1">{t('vatIncluded')}</p>

          <p className="mt-6 text-stone-600 text-sm leading-relaxed">{displayDesc}</p>

          <div className="mt-8">
            {sold ? (
              <span className="inline-block bg-stone-200 text-stone-600 text-sm uppercase tracking-[0.14em] rounded-full px-8 py-4">
                {diamond.status === 'sold' ? t('sold') : t('reserved')}
              </span>
            ) : has(diamond.stock_id) ? (
              <button
                onClick={openCart}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-700 text-white text-sm uppercase tracking-[0.14em] rounded-full px-10 py-4 hover:bg-emerald-800 transition-colors"
              >
                <Check size={17} /> {t('inSelection')}
              </button>
            ) : (
              <button
                onClick={() => {
                  add(diamond);
                  setAdded(true);
                  openCart();
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-10 py-4 hover:bg-stone-700 transition-colors"
              >
                <ShoppingBag size={17} /> {t('addToSelection')}
              </button>
            )}
          </div>

          {/* Spec table */}
          <div className="mt-10 border-t border-stone-200">
            {specs.map(([label, value]) => (
              <div key={label} className="flex items-center justify-between py-3.5 border-b border-stone-200 text-sm">
                <span className="text-stone-500">{label}</span>
                <span className="text-stone-900 capitalize">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { icon: ShieldCheck, key: 'certIncluded' },
              { icon: Truck, key: 'secureDelivery' },
              { icon: RotateCcw, key: 'changeMind' },
            ].map(({ icon: Icon, key }) => (
              <div key={key} className="flex items-start gap-2.5 bg-[#f3efe9] rounded-xl p-4">
                <Icon size={17} className="text-stone-700 mt-0.5 shrink-0" />
                <p className="text-xs text-stone-700 leading-relaxed">{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
