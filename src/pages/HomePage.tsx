import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ArrowRight, Award, Microscope, Gem, Sparkles } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';
import { DiamondCard } from '@/components/DiamondCard';
import { useDiamonds } from '@/lib/useDiamonds';
import { useT } from '@/lib/useT';

const HERO_IMG = '/bijoux-diamvero.webp';
const JEWELER_IMG = '/diamant-diamvero.webp';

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
      <section className="relative overflow-hidden bg-[#071b12]">
        <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-[#d7b56d]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#1e5a43]/30 blur-3xl" />
        <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] min-h-[680px] lg:min-h-[760px]">
          <div className="relative z-10 flex items-center px-6 sm:px-10 lg:px-16 xl:px-24 py-20 lg:py-28">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-3 border border-[#d7b56d]/45 rounded-full px-4 py-2 mb-7 bg-[#0b2519]/70 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#d7b56d] shadow-[0_0_12px_#d7b56d]" />
                <span className="text-[#e6ca8b] text-[10px] uppercase tracking-[0.24em]">{t('bestLabGrown')}</span>
              </div>
              <p className="text-[#d7b56d] text-[11px] uppercase tracking-[0.3em] mb-5">{t('heroKicker')}</p>
              <h1 className="font-serif text-[3.25rem] sm:text-6xl xl:text-7xl text-white leading-[0.98] tracking-[-0.02em]">
                {t('heroTitle')}
              </h1>
              <p className="mt-7 text-stone-300 max-w-lg leading-relaxed text-sm sm:text-base">{t('heroText')}</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/collection"
                  className="group inline-flex items-center justify-center gap-3 bg-[#d7b56d] text-[#12261c] text-xs uppercase tracking-[0.16em] rounded-full px-7 py-4 hover:bg-[#ecd39b] transition-all hover:-translate-y-0.5"
                >
                  {t('heroCta1')} <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/creer-votre-bijou"
                  className="inline-flex items-center justify-center border border-[#e6ca8b]/60 text-white text-xs uppercase tracking-[0.16em] rounded-full px-7 py-4 hover:bg-white hover:text-[#12261c] transition-all"
                >
                  {t('heroCta2')}
                </Link>
              </div>
              <div className="mt-12 flex items-center gap-8 text-[10px] uppercase tracking-[0.16em] text-stone-400">
                <span className="flex items-center gap-2"><Gem size={15} className="text-[#d7b56d]" /> {t('heroDetail1')}</span>
                <span className="hidden sm:flex items-center gap-2"><Award size={15} className="text-[#d7b56d]" /> {t('heroDetail2')}</span>
              </div>
            </div>
          </div>
          <div className="relative min-h-[420px] lg:min-h-0 overflow-hidden">
            <img src={HERO_IMG} alt="DIAM’VERO Fine Jewelry" className="absolute inset-0 w-full h-full object-cover object-center lg:object-[58%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071b12] via-[#071b12]/10 to-transparent lg:via-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b12]/55 via-transparent to-[#071b12]/10" />
            <div className="absolute bottom-7 right-6 sm:right-10 border border-white/25 bg-[#071b12]/45 backdrop-blur-md px-5 py-4 text-right">
              <p className="font-serif text-xl text-white">DIAM’VERO</p>
              <p className="text-[9px] tracking-[0.3em] text-[#e6ca8b] uppercase mt-1">Fine Jewelry · Milano</p>
            </div>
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

      {/* Global presence */}
      <section className="bg-[#0b1810] py-20 md:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#d3b477] mb-3">{t('presenceKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('presenceTitle')}</h2>
            <p className="text-stone-300 text-sm leading-relaxed">{t('presenceText')}</p>
          </div>
          <div className="relative">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#d7b56d]/30 to-transparent hidden lg:block" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-10">
              {[
                'cityParis', 'cityMadrid', 'cityMilan', 'cityTokyo', 'cityNewYork',
                'cityMonaco', 'cityToronto', 'cityDubai', 'cityAntwerp', 'cityGeneva',
              ].map((key, i) => (
                <div key={key} className="text-center group">
                  <span className="block mx-auto w-2.5 h-2.5 rounded-full bg-[#d7b56d] mb-3 shadow-[0_0_10px_rgba(215,181,109,0.7)] group-hover:scale-125 transition-transform" />
                  <p className="text-white text-sm tracking-[0.14em] uppercase">{t(key)}</p>
                  <p className="text-[10px] text-stone-400 uppercase tracking-[0.18em] mt-1">{String(i + 1).padStart(2, '0')}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
