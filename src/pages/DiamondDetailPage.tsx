import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ShieldCheck, Truck, RotateCcw, ShoppingBag, Check, ChevronLeft, ChevronDown, Loader2,
  Gem, MessageCircle, Sparkles, ArrowRight, Lock,
} from 'lucide-react';
import { fetchDiamond } from '@/lib/api';
import { formatPrice, formatCarat } from '@/lib/format';
import { fromDiamond } from '@/studio/catalogue';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import { useDiamonds } from '@/lib/useDiamonds';
import { Viewer360 } from '@/components/Viewer360';
import { DiamondCard } from '@/components/DiamondCard';
import type { Diamond } from '@/lib/types';

function Accordion({ title, defaultOpen = false, children }: { title: string; defaultOpen?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-stone-200">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between py-4 text-left"
      >
        <span className="font-serif text-xl text-stone-900">{title}</span>
        <ChevronDown size={18} className={`text-stone-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="pb-5">{children}</div>}
    </div>
  );
}

export function DiamondDetailPage() {
  const { stockId } = useParams<{ stockId: string }>();
  const [diamond, setDiamond] = useState<Diamond | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(true);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { add, has, openCart } = useCart();
  const { t } = useT();
  const { lang } = useLang();
  const navigate = useNavigate();
  const { diamonds: all } = useDiamonds();

  useEffect(() => { window.scrollTo(0, 0); }, [stockId]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setNotFound(false);
    (async () => {
      try {
        const data = await fetchDiamond(stockId ?? '');
        if (cancelled) return;
        if (!data) {
          setNotFound(true);
        } else {
          setDiamond(data);
        }
      } catch {
        if (cancelled) return;
        setNotFound(true);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [stockId]);

  // Barre d'achat fixe : visible uniquement quand le bouton principal est hors écran
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setCtaVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [diamond]);

  const similar = useMemo(() => {
    if (!diamond) return [];
    return all
      .filter((d) => d.stock_id !== diamond.stock_id && d.status === 'available')
      .sort(
        (a, b) =>
          (a.color === diamond.color ? 0 : 1) - (b.color === diamond.color ? 0 : 1) ||
          Math.abs(a.price_eur - diamond.price_eur) - Math.abs(b.price_eur - diamond.price_eur),
      )
      .slice(0, 8);
  }, [all, diamond]);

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
  const viewerImages = (diamond.images_360?.length ?? 0) >= 8 ? diamond.images_360! : images.length > 1 ? [...images, ...images] : images.length === 1 ? [images[0], images[0], images[0], images[0]] : [];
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
  const keyFacts: [string, string][] = [
    [t('specCarat'), formatCarat(diamond.carat)],
    [t('specColor'), diamond.intensity ? `${diamond.intensity} ${diamond.color}` : diamond.color],
    [t('specClarity'), diamond.clarity],
    [t('specCut'), diamond.cut],
  ];

  const sold = diamond.status !== 'available';
  const inCart = has(diamond.stock_id);
  const oldPrice = diamond.old_price_eur ?? 0;
  const saving = oldPrice > diamond.price_eur ? oldPrice - diamond.price_eur : 0;

  const orderNow = () => {
    if (!inCart) add(diamond);
    navigate('/commander');
  };

  const steps = [
    { icon: Lock, title: 'pdpStep1', text: 'pdpStep1Text' },
    { icon: MessageCircle, title: 'pdpStep2', text: 'pdpStep2Text' },
    { icon: ShieldCheck, title: 'pdpStep3', text: 'pdpStep3Text' },
    { icon: Truck, title: 'pdpStep4', text: 'pdpStep4Text' },
  ];

  return (
    <div className={`bg-gradient-to-b from-cream-50 to-white max-w-none ${sold ? '' : 'pb-28 lg:pb-8'}`}>
      <Link to="/collection" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex w-full items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-stone-500 hover:text-stone-900 transition-colors mb-5 sm:mb-8 py-1.5">
        <ChevronLeft size={15} /> {t('backToCollection')}
      </Link>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-14">
        {/* Gallery + 360° viewer */}
        <div className="-mx-4 sm:mx-0 relative lg:self-start lg:sticky lg:top-24 rounded-[28px] overflow-hidden shadow-[0_30px_80px_-30px_rgba(7,27,18,.45)] ring-1 ring-[#d7b56d]/40">
          {!sold && (
            <span className="absolute z-10 top-3 left-4 sm:left-3 inline-flex items-center gap-1.5 bg-[#071b12]/85 backdrop-blur text-[#e6ca8b] text-[10px] uppercase tracking-[0.16em] rounded-full px-3.5 py-2 pointer-events-none">
              <Gem size={12} /> {t('pdpUnique')}
            </span>
          )}
          <Viewer360 images={viewerImages} alt={diamond.name} />
        </div>

        {/* Details */}
        <div className="lg:pt-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500">
            Réf. {diamond.stock_id} · {t('certLabel')} {diamond.certificate_lab} n° {diamond.certificate_number}
          </p>
          <h1 className="font-serif text-[2.4rem] leading-[1.05] md:text-6xl text-[#10271d] mt-3">
            {displayName}
          </h1>

          <div className="mt-5 flex items-baseline flex-wrap gap-x-3 gap-y-1">
            <p className="text-4xl md:text-5xl text-[#10271d] font-serif">{formatPrice(diamond.price_eur)}</p>
            {saving > 0 && (
              <>
                <s className="text-base text-stone-400">{formatPrice(oldPrice)}</s>
                <span className="text-[11px] uppercase tracking-[0.12em] bg-[#d7b56d]/25 text-[#6d6049] rounded-full px-3 py-1">
                  {t('pdpSave')} {formatPrice(saving)}
                </span>
              </>
            )}
          </div>
          <p className="text-xs text-stone-500 mt-1.5">{t('vatIncluded')}</p>

          {/* 4C at a glance */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {keyFacts.map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-[#10271d] border border-[#d7b56d]/30 px-4 py-4 [&_p:first-child]:!text-[#d7b56d] [&_p:last-child]:!text-white">
                <p className="text-[10px] uppercase tracking-[0.16em] text-stone-500">{label}</p>
                <p className="mt-1 text-sm text-stone-900 capitalize leading-snug">{value}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-stone-600 text-sm leading-relaxed">{displayDesc}</p>

          {/* Primary actions */}
          <div className="mt-7" ref={ctaRef}>
            {sold ? (
              <div className="rounded-2xl bg-stone-100 border border-stone-200 p-5">
                <span className="inline-block bg-stone-900/85 text-white text-xs uppercase tracking-[0.14em] rounded-full px-5 py-2">
                  {diamond.status === 'sold' ? t('sold') : t('reserved')}
                </span>
                <p className="mt-3 text-sm text-stone-600">{t('pdpUnavailable')}</p>
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  onClick={orderNow}
                  className="group w-full inline-flex items-center justify-center gap-3 bg-[#12261c] text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-[18px] shadow-[0_14px_30px_rgba(18,38,28,0.28)] hover:bg-[#1b3a2b] active:scale-[0.99] transition-all"
                >
                  {inCart ? t('pdpFinalize') : t('pdpBuyNow')}
                  <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform" />
                </button>
                {inCart ? (
                  <button
                    onClick={openCart}
                    className="w-full inline-flex items-center justify-center gap-2 border border-emerald-700/40 text-emerald-800 bg-emerald-50 text-xs uppercase tracking-[0.14em] rounded-full px-8 py-4"
                  >
                    <Check size={16} /> {t('inSelection')}
                  </button>
                ) : (
                  <button
                    onClick={() => { add(diamond); openCart(); }}
                    className="w-full inline-flex items-center justify-center gap-2 border border-stone-300 text-stone-900 text-xs uppercase tracking-[0.14em] rounded-full px-8 py-4 hover:border-stone-900 transition-colors"
                  >
                    <ShoppingBag size={16} /> {t('addToSelection')}
                  </button>
                )}
                <p className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed pt-1">
                  <Lock size={14} className="mt-0.5 shrink-0 text-[#b89b67]" /> {t('pdpNoPayment')}
                </p>
                <p className="flex items-start gap-2 text-xs text-stone-600 leading-relaxed">
                  <Gem size={14} className="mt-0.5 shrink-0 text-[#b89b67]" /> {t('pdpUniqueText')}
                </p>
              </div>
            )}
          </div>

          {/* Reassurance */}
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

          {/* Accordions */}
          <div className="mt-9 border-t border-stone-200">
            <Accordion title={t('pdpSpecsTitle')} defaultOpen>
              {specs.map(([label, value]) => (
                <div key={label} className="flex items-center justify-between gap-4 py-3 border-b border-stone-100 last:border-0 text-sm">
                  <span className="text-stone-500">{label}</span>
                  <span className="text-stone-900 capitalize text-right">{value}</span>
                </div>
              ))}
            </Accordion>
            <Accordion title={t('pdpCertTitle')}>
              <p className="text-sm text-stone-700">{t('certLabel')} {diamond.certificate_lab} n° {diamond.certificate_number}</p>
              <p className="text-sm text-stone-600 mt-2">{t('certIncluded')}</p>
            </Accordion>
            <Accordion title={t('pdpDeliveryTitle')}>
              <p className="text-sm text-stone-600 leading-relaxed">{t('pdpDeliveryText')}</p>
            </Accordion>
          </div>
        </div>
      </div>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16">
        <h2 className="font-serif text-2xl md:text-3xl text-stone-900 mb-6">{t('pdpHowTitle')}</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="flex lg:block items-start gap-4 bg-white border border-stone-200 rounded-2xl p-5">
              <span className="shrink-0 w-11 h-11 rounded-full bg-[#10271d] text-[#d7b56d] flex items-center justify-center lg:mb-4">
                <Icon size={18} strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.3em] text-stone-400">{String(i + 1).padStart(2, '0')}</p>
                <p className="text-sm font-medium text-stone-900 mt-0.5">{t(title)}</p>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">{t(text)}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Advisor + bespoke */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-3xl border border-stone-200 bg-white p-7">
          <MessageCircle size={22} strokeWidth={1.5} className="text-[#b89b67] mb-3" />
          <h3 className="font-serif text-2xl text-stone-900">{t('pdpAskTitle')}</h3>
          <p className="text-sm text-stone-600 mt-2 mb-5">{t('pdpAskText')}</p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
            {t('advisorFab')} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="rounded-3xl bg-[#10271d] border border-[#d7b56d]/20 p-7">
          <Sparkles size={22} strokeWidth={1.5} className="text-[#d7b56d] mb-3" />
          <h3 className="font-serif text-2xl text-white">{t('pdpBespokeTitle')}</h3>
          <p className="text-sm text-stone-300 mt-2 mb-5">{t('pdpBespokeText')}</p>
          <Link to={fromDiamond(diamond) ? `/studio?diamond=${encodeURIComponent(diamond.stock_id)}` : '/studio'} className="inline-flex items-center gap-2 bg-[#d7b56d] text-[#12261c] text-xs uppercase tracking-[0.16em] rounded-full px-6 py-3 hover:bg-[#ecd39b] transition-colors">
            {t('heroCta2')} <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Similar diamonds */}
      {similar.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 mt-16 pb-12">
          <h2 className="font-serif text-2xl md:text-3xl text-stone-900 mb-6">{t('pdpSimilar')}</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-4 px-4 sm:mx-0 sm:px-0">
            {similar.map((d) => (
              <div key={d.id} className="snap-start shrink-0 w-[250px] sm:w-[280px]">
                <DiamondCard diamond={d} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sticky buy bar (phones & tablets) */}
      {!sold && (
        <div
          className={`lg:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur border-t border-stone-200 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] flex items-center gap-4 transition-transform duration-300 ${ctaVisible ? 'translate-y-full' : 'translate-y-0'}`}
          aria-hidden={ctaVisible}
        >
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.14em] text-stone-500 truncate">{formatCarat(diamond.carat)} · {t('pdpUnique')}</p>
            <p className="text-lg font-medium text-stone-900 leading-tight">{formatPrice(diamond.price_eur)}</p>
          </div>
          <button
            onClick={orderNow}
            tabIndex={ctaVisible ? -1 : 0}
            className="ml-auto shrink-0 inline-flex items-center justify-center gap-2 bg-[#12261c] text-white text-xs uppercase tracking-[0.14em] rounded-full px-7 py-3.5 active:bg-[#1b3a2b]"
          >
            {inCart ? t('pdpFinalize') : t('pdpOrderShort')} <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
