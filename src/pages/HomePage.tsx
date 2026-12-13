import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ArrowRight, Award, Microscope, Gem, Sparkles } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';
import { DiamondCard } from '@/components/DiamondCard';
import { useDiamonds } from '@/lib/useDiamonds';
import { useT } from '@/lib/useT';

const HERO_IMG = 'https://images.pexels.com/photos/28146843/pexels-photo-28146843.jpeg?auto=compress&cs=tinysrgb&w=1800';
const JEWELER_IMG = '/1797095355002.png';

const TRUST = [
  { icon: Award, titleKey: 'trustCert', textKey: 'trustCertText' },
  { icon: Microscope, titleKey: 'trustExpert', textKey: 'trustExpertText' },
  { icon: Truck, titleKey: 'trustDelivery', textKey: 'trustDeliveryText' },
  { icon: RotateCcw, titleKey: 'trustReturn', textKey: 'trustReturnText' },
];

const COLOR_COLLECTIONS = [
  { labelKey: 'collYellows', to: '/collection?colors=Yellow', img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { labelKey: 'collChocolate', to: '/collection?colors=Brown', img: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { labelKey: 'collPinks', to: '/collection?colors=Pink', img: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { labelKey: 'collBlacks', to: '/collection?colors=Black', img: 'https://images.pexels.com/photos/266662/pexels-photo-266662.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

const WHY = [
  { titleKey: 'why1', textKey: 'why1Text' },
  { titleKey: 'why2', textKey: 'why2Text' },
  { titleKey: 'why3', textKey: 'why3Text' },
  { titleKey: 'why4', textKey: 'why4Text' },
];

const JOURNAL_PREVIEW = [
  { titleKey: 'art1Title', img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { titleKey: 'art2Title', img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { titleKey: 'art3Title', img: 'https://images.pexels.com/photos/15777275/pexels-photo-15777275.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

export function HomePage() {
  const { diamonds, loading, error } = useDiamonds();
  const { t } = useT();
  const fancy = diamonds.filter((d) => d.color !== 'Colorless').slice(0, 4);
  const colorless = diamonds.filter((d) => d.color === 'Colorless').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-[#071b12]/65" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b12]/80 via-[#071b12]/35 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-28 md:py-40 text-center">
          <p className="text-[#e6ca8b] text-[12px] uppercase tracking-[0.3em] mb-5">
            {t('heroKicker')}
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight max-w-3xl mx-auto">
            {t('heroTitle')}
          </h1>
          <p className="mt-6 text-stone-200 max-w-xl mx-auto leading-relaxed">
            {t('heroText')}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/collection"
              className="inline-block bg-[#d7b56d] text-[#12261c] text-sm uppercase tracking-[0.16em] rounded-full px-9 py-4 hover:bg-[#ecd39b] transition-colors"
            >
              {t('heroCta1')}
            </Link>
            <Link
              to="/creer-votre-bijou"
              className="inline-block border border-[#e6ca8b]/70 text-white text-sm uppercase tracking-[0.16em] rounded-full px-9 py-4 hover:bg-[#d7b56d] hover:text-[#12261c] transition-colors"
            >
              Créer votre bijou
            </Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST.map(({ icon: Icon, titleKey, textKey }) => (
            <div key={titleKey} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_12px_30px_rgba(19,40,31,0.07)]">
              <Icon size={22} strokeWidth={1.5} className="text-stone-700 mb-3" />
              <p className="text-sm font-medium text-stone-900">{t(titleKey)}</p>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{t(textKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature colorless */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('signatureKicker')}</p>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">{t('colorlessTitle')}</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            {t('colorlessText')}
          </p>
        </div>
        {error ? (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">{error}</p>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {colorless.map((d) => (
              <DiamondCard key={d.id} diamond={d} />
            ))}
          </div>
        )}
        <div className="text-center mt-8">
          <Link to="/collection?activeTab=Colorless" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
            {t('viewAllColorless')} <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Fancy color */}
      <section className="bg-[#f3efe9] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('colorKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">{t('fancyTitle')}</h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              {t('fancyText')}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {COLOR_COLLECTIONS.map((c) => (
              <Link key={c.labelKey} to={c.to} className="group relative rounded-2xl overflow-hidden aspect-[4/5] block">
                <img
                  src={c.img}
                  alt={t(c.labelKey)}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between">
                  <span className="text-white text-sm tracking-[0.1em] uppercase">{t(c.labelKey)}</span>
                  <ArrowRight size={18} className="text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </Link>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {fancy.map((d) => (
                <DiamondCard key={d.id} diamond={d} />
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link to="/collection" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
              Explorer toute la collection Fancy Color <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bespoke */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <img
            src="https://images.pexels.com/photos/12427696/pexels-photo-12427696.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt={t('bespokeAlt')}
            loading="lazy"
            className="w-full h-72 lg:h-[460px] object-cover rounded-3xl"
          />
          <div className="lg:pl-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('bespokeKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-5">
              {t('bespokeTitle')}
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed mb-4">
              {t('bespokeText1')}
            </p>
            <p className="text-stone-600 text-sm leading-relaxed mb-7">
              {t('bespokeText2')}
            </p>
            <Link
              to="/creer-votre-bijou"
              className="inline-flex items-center gap-2 bg-stone-900 text-white text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors"
            >
              <Sparkles size={15} /> {t('heroCta2')}
            </Link>
          </div>
        </div>
      </section>

      {/* Jeweler's note */}
      <section className="bg-[#1c1a17] py-20 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-20 items-center">
            <div className="relative max-w-md mx-auto lg:mx-0 w-full">
              <div className="absolute -inset-3 border border-[#b89b67]/35 rounded-[2rem] translate-x-3 translate-y-3" />
              <div className="relative aspect-[4/5] rounded-[1.75rem] overflow-hidden bg-stone-800">
                <img
                  src={JEWELER_IMG}
                  alt={t('jewelerKicker')}
                  loading="lazy"
                  className="w-full h-full object-cover object-center grayscale-[15%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/35 to-transparent" />
              </div>
            </div>
            <div className="text-stone-100">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#d3b477] mb-4">{t('jewelerKicker')}</p>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight mb-7">{t('jewelerTitle')}</h2>
              <div className="space-y-4 text-stone-300 text-sm leading-relaxed max-w-xl">
                <p>{t('jewelerText1')}</p>
                <p>{t('jewelerText2')}</p>
              </div>
              <blockquote className="border-l border-[#b89b67] pl-5 mt-8 max-w-lg">
                <p className="font-serif text-2xl text-white leading-snug">{t('jewelerQuote')}</p>
              </blockquote>
              <p className="mt-7 text-[11px] uppercase tracking-[0.18em] text-stone-400">{t('jewelerSignature')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('whyKicker')}</p>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{t('whyTitle')}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WHY.map((w, i) => (
            <div key={w.titleKey} className="bg-white border border-stone-200 rounded-2xl p-7 flex gap-4">
              <span className="font-serif text-3xl text-stone-300 leading-none">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm font-medium text-stone-900 mb-1.5">{t(w.titleKey)}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{t(w.textKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4C guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-[#10271d] rounded-3xl px-8 py-14 text-center border border-[#d7b56d]/20">
          <Gem size={26} className="text-[#d7b56d] mx-auto mb-5" strokeWidth={1.5} />
          <h2 className="font-serif text-3xl text-white mb-4">{t('guideTitle')}</h2>
          <p className="text-stone-200 text-sm leading-relaxed max-w-xl mx-auto mb-8">
            {t('guideText')}
          </p>
          <Link
            to="/guide"
            className="inline-block bg-[#d7b56d] text-[#12261c] text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-[#ecd39b] transition-colors"
          >
            {t('guideCta')}
          </Link>
        </div>
      </section>

      {/* Journal preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-2">{t('journalKicker')}</p>
            <h2 className="font-serif text-3xl text-stone-900">{t('journalTitle')}</h2>
          </div>
          <Link to="/journal" className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-600 hover:text-stone-900 transition-colors">
            {t('allArticles')} <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {JOURNAL_PREVIEW.map((a) => (
            <Link key={a.titleKey} to="/journal" className="group block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100">
                <img src={a.img} alt={t(a.titleKey)} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="mt-4 text-sm text-stone-900 leading-snug group-hover:underline underline-offset-4">{t(a.titleKey)}</p>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
