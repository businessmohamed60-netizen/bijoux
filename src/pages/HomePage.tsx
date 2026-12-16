import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ArrowRight, Award, Microscope, Gem, Sparkles, Search, ShieldCheck, MessageCircle, Package, HelpCircle, ChevronDown, ChevronLeft, ChevronRight, FlaskConical, Thermometer, FileBadge } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { CountUp } from '@/components/CountUp';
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

const STATS = [
  { valueKey: 'statLabValue', labelKey: 'statLab' },
  { valueKey: 'statAdvisorValue', labelKey: 'statAdvisor' },
  { valueKey: 'statReturnValue', labelKey: 'statReturn' },
  { valueKey: 'statCitiesValue', labelKey: 'statCities' },
];

const SHAPES = [
  { value: 'round', key: 'shapeRound' },
  { value: 'oval', key: 'shapeOval' },
  { value: 'cushion', key: 'shapeCushion' },
  { value: 'pear', key: 'shapePear' },
  { value: 'emerald', key: 'shapeEmerald' },
  { value: 'princess', key: 'shapePrincess' },
  { value: 'radiant', key: 'shapeRadiant' },
  { value: 'marquise', key: 'shapeMarquise' },
];

const PROCESS = [
  { icon: Search, titleKey: 'process1', textKey: 'process1Text' },
  { icon: ShieldCheck, titleKey: 'process2', textKey: 'process2Text' },
  { icon: MessageCircle, titleKey: 'process3', textKey: 'process3Text' },
  { icon: Package, titleKey: 'process4', textKey: 'process4Text' },
];

function ShapeIcon({ shape }: { shape: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10" aria-hidden="true">
      {shape === 'round' && <circle cx="24" cy="24" r="15" {...common} />}
      {shape === 'oval' && <ellipse cx="24" cy="24" rx="11" ry="17" {...common} />}
      {shape === 'cushion' && <rect x="9" y="9" width="30" height="30" rx="9" {...common} />}
      {shape === 'pear' && <path d="M24 6 C30 16 35 21 35 29 A11 11 0 0 1 13 29 C13 21 18 16 24 6Z" {...common} />}
      {shape === 'emerald' && <path d="M15 8h18l6 6v20l-6 6H15l-6-6V14z" {...common} />}
      {shape === 'princess' && <rect x="10" y="10" width="28" height="28" {...common} />}
      {shape === 'radiant' && <path d="M15 8h18l7 7v18l-7 7H15l-7-7V15z" {...common} />}
      {shape === 'marquise' && <path d="M24 5 C34 15 34 33 24 43 C14 33 14 15 24 5Z" {...common} />}
      <path d="M17 24h14M24 17v14" stroke="currentColor" strokeWidth="0.6" opacity="0.35" />
    </svg>
  );
}

const PILLS = [
  { key: 'navColorless', to: '/collection?activeTab=Colorless' },
  { key: 'collYellows', to: '/collection?colors=Yellow' },
  { key: 'collPinks', to: '/collection?colors=Pink' },
  { key: 'collChocolate', to: '/collection?colors=Brown' },
  { key: 'collBlacks', to: '/collection?colors=Black' },
  { key: 'pill1ct', to: '/collection?carats_min=1' },
  { key: 'pill2ct', to: '/collection?carats_min=2' },
  { key: 'shapeOval', to: '/collection?shapes=oval' },
  { key: 'shapeCushion', to: '/collection?shapes=cushion' },
  { key: 'heroCta2', to: '/creer-votre-bijou' },
  { key: 'guideCta', to: '/guide' },
];

const POP_SIZES = [
  { key: 'pill1ct', to: '/collection?carats_min=1' },
  { key: 'pill2ct', to: '/collection?carats_min=2' },
  { key: 'pill3ct', to: '/collection?carats_min=3' },
];
const POP_COLORS = [
  { key: 'navColorless', to: '/collection?activeTab=Colorless' },
  { key: 'collYellows', to: '/collection?colors=Yellow' },
  { key: 'collPinks', to: '/collection?colors=Pink' },
  { key: 'collChocolate', to: '/collection?colors=Brown' },
  { key: 'collBlacks', to: '/collection?colors=Black' },
];

const CITIES = [
  'cityParis', 'cityMadrid', 'cityMilan', 'cityTokyo', 'cityNewYork',
  'cityMonaco', 'cityToronto', 'cityDubai', 'cityAntwerp', 'cityGeneva',
];

const JOURNAL_PREVIEW = [
  { titleKey: 'art1Title', img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { titleKey: 'art2Title', img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { titleKey: 'art3Title', img: 'https://images.pexels.com/photos/15777275/pexels-photo-15777275.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

export function HomePage() {
  const { diamonds, loading, error } = useDiamonds();
  const { t } = useT();
  const popularRef = useRef<HTMLDivElement>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const popular = diamonds.filter((d) => d.status !== 'sold').slice(0, 10);
  const scrollPopular = (dir: number) => {
    const el = popularRef.current;
    if (el) el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.8, 280), behavior: 'smooth' });
  };
  const [activeCity, setActiveCity] = useState(0);
  const [cityPaused, setCityPaused] = useState(false);
  useEffect(() => {
    if (cityPaused) return;
    const id = window.setInterval(() => setActiveCity((c) => (c + 1) % CITIES.length), 2200);
    return () => window.clearInterval(id);
  }, [cityPaused]);
  const fancy = diamonds.filter((d) => d.color !== 'Colorless').slice(0, 4);
  const colorless = diamonds.filter((d) => d.color === 'Colorless').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#071b12]">
        <div className="absolute -top-32 -right-24 w-96 h-96 rounded-full bg-[#d7b56d]/15 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 w-[28rem] h-[28rem] rounded-full bg-[#1e5a43]/30 blur-3xl" />
        <div className="relative max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] min-h-[680px] lg:min-h-[760px]">
          <div className="relative z-10 flex items-center px-6 sm:px-10 lg:px-16 xl:px-24 py-14 sm:py-20 lg:py-28">
            <div className="max-w-xl hero-fade">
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
              <a href="#shapes" className="hidden lg:inline-flex items-center gap-3 mt-12 text-[10px] uppercase tracking-[0.24em] text-[#e6ca8b]/80 hover:text-[#e6ca8b]">
                <span className="relative w-5 h-8 rounded-full border border-[#e6ca8b]/50 flex justify-center pt-1.5">
                  <span className="w-1 h-1.5 rounded-full bg-[#e6ca8b]" style={{ animation: 'scroll-dot 1.6s ease-in infinite' }} />
                </span>
                {t('scrollHint')} <ChevronDown size={13} />
              </a>
            </div>
          </div>
          <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-0 overflow-hidden">
            <img src={HERO_IMG} alt="DIAM’VERO Fine Jewelry" className="absolute inset-0 w-full h-full object-cover object-center lg:object-[58%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#071b12] via-[#071b12]/10 to-transparent lg:via-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b12]/55 via-transparent to-[#071b12]/10" />
            <div className="hero-float absolute bottom-7 right-6 sm:right-10 border border-white/25 bg-[#071b12]/45 backdrop-blur-md px-5 py-4 text-right">
              <p className="font-serif text-xl text-white">DIAM’VERO</p>
              <p className="text-[9px] tracking-[0.3em] text-[#e6ca8b] uppercase mt-1">Fine Jewelry · Milano</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST.map(({ icon: Icon, titleKey, textKey }, i) => (
            <Reveal key={titleKey} delay={i * 90}>
            <div className="h-full bg-white rounded-2xl border border-stone-200 p-6 shadow-[0_12px_30px_rgba(19,40,31,0.07)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(19,40,31,0.12)] transition-all duration-300">
              <Icon size={22} strokeWidth={1.5} className="text-stone-700 mb-3" />
              <p className="text-sm font-medium text-stone-900">{t(titleKey)}</p>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{t(textKey)}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick category pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:justify-center">
          {PILLS.map((pl) => (
            <Link
              key={pl.key + pl.to}
              to={pl.to}
              className="shrink-0 whitespace-nowrap border border-stone-300 bg-white rounded-full px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-stone-800 hover:bg-[#12261c] hover:text-white hover:border-[#12261c] transition-colors"
            >
              {t(pl.key)}
            </Link>
          ))}
        </div>
      </section>

      {/* Stats band */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 rounded-3xl bg-[#10271d] border border-[#d7b56d]/20 divide-x divide-y lg:divide-y-0 divide-[#d7b56d]/15 overflow-hidden max-lg:[&>*:nth-child(odd)]:border-l-0">
            {STATS.map((st) => (
              <div key={st.labelKey} className="px-5 py-8 text-center">
                <p className="font-serif text-4xl md:text-5xl gold-text leading-none"><CountUp value={t(st.valueKey)} /></p>
                <p className="mt-3 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-stone-300">{t(st.labelKey)}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Browse by shape */}
      <section id="shapes" className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 scroll-mt-24">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('shapesKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{t('shapesTitle')}</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {SHAPES.map((sh, i) => (
            <Reveal key={sh.value} delay={i * 60}>
              <Link
                to={`/collection?shapes=${sh.value}`}
                className="group flex flex-col items-center gap-3 bg-white border border-stone-200 rounded-2xl py-6 text-stone-500 hover:text-[#12261c] hover:border-[#d7b56d] hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(19,40,31,0.1)] transition-all duration-300"
              >
                <ShapeIcon shape={sh.value} />
                <span className="text-[11px] uppercase tracking-[0.16em] text-stone-800">{t(sh.key)}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Popular picks carousel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <Reveal>
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-2">{t('popularKicker')}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{t('popularTitle')}</h2>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button type="button" onClick={() => scrollPopular(-1)} aria-label="←" className="w-11 h-11 rounded-full border border-stone-300 bg-white flex items-center justify-center hover:bg-[#12261c] hover:text-white hover:border-[#12261c] transition-colors">
                <ChevronLeft size={18} />
              </button>
              <button type="button" onClick={() => scrollPopular(1)} aria-label="→" className="w-11 h-11 rounded-full border border-stone-300 bg-white flex items-center justify-center hover:bg-[#12261c] hover:text-white hover:border-[#12261c] transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
        {loading ? (
          <div className="flex gap-5 overflow-hidden">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="shrink-0 w-[260px] sm:w-[290px] aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div ref={popularRef} className="flex gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0">
            {popular.map((d) => (
              <div key={d.id} className="snap-start shrink-0 w-[260px] sm:w-[290px]">
                <DiamondCard diamond={d} />
              </div>
            ))}
          </div>
        )}
        <div className="text-center mt-4">
          <Link to="/collection" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
            {t('popularAll')} <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Choose your world */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-20">
        <Reveal>
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-8">{t('typeKicker')}</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Reveal>
            <Link to="/collection?activeTab=Colorless" className="group relative block rounded-3xl overflow-hidden bg-[#10271d] p-10 min-h-[220px] border border-[#d7b56d]/20">
              <div className="absolute -right-10 -top-10 w-56 h-56 rounded-full bg-[#d7b56d]/10 blur-2xl group-hover:bg-[#d7b56d]/20 transition-colors duration-500" />
              <Gem size={26} strokeWidth={1.4} className="relative text-[#d7b56d] mb-5" />
              <h3 className="relative font-serif text-3xl text-white mb-2">{t('navColorless')}</h3>
              <p className="relative text-stone-300 text-sm max-w-xs">{t('typeColorlessText')}</p>
              <ArrowRight size={18} className="relative mt-6 text-[#d7b56d] group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
          <Reveal delay={120}>
            <Link to="/collection" className="group relative block rounded-3xl overflow-hidden bg-gradient-to-br from-[#e9d9b0] to-[#d7b56d] p-10 min-h-[220px]">
              <div className="absolute -left-10 -bottom-10 w-56 h-56 rounded-full bg-white/30 blur-2xl group-hover:bg-white/50 transition-colors duration-500" />
              <Sparkles size={26} strokeWidth={1.4} className="relative text-[#12261c] mb-5" />
              <h3 className="relative font-serif text-3xl text-[#12261c] mb-2">{t('navFancy')}</h3>
              <p className="relative text-[#30372d] text-sm max-w-xs">{t('typeFancyText')}</p>
              <ArrowRight size={18} className="relative mt-6 text-[#12261c] group-hover:translate-x-2 transition-transform" />
            </Link>
          </Reveal>
        </div>
        <div className="text-center mt-6">
          <Link to="/guide" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-700 hover:text-stone-900 underline underline-offset-4">
            {t('typeLearn')} <ArrowRight size={14} />
          </Link>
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
            {COLOR_COLLECTIONS.map((c, i) => (
              <Reveal key={c.labelKey} delay={i * 90}>
              <Link to={c.to} className="group relative rounded-2xl overflow-hidden aspect-[4/5] block">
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
              </Reveal>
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
            <Reveal key={w.titleKey} delay={i * 80}>
            <div className="h-full bg-white border border-stone-200 rounded-2xl p-7 flex gap-4 hover:border-[#d7b56d]/70 hover:shadow-[0_12px_28px_rgba(19,40,31,0.07)] transition-all duration-300">
              <span className="font-serif text-3xl text-stone-300 leading-none">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm font-medium text-stone-900 mb-1.5">{t(w.titleKey)}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{t(w.textKey)}</p>
              </div>
            </div>
            </Reveal>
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

      {/* Science & technology */}
      <section className="relative bg-[#0b1810] py-20 md:py-24 overflow-hidden">
        <div className="absolute -top-32 right-0 w-[36rem] h-[36rem] rounded-full bg-[#d7b56d]/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#d3b477] mb-3">{t('techKicker')}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-5">{t('techTitle')}</h2>
              <p className="text-stone-300 text-sm leading-relaxed">{t('techText')}</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { titleKey: 'techCvdTitle', textKey: 'techCvdText' },
              { titleKey: 'techHphtTitle', textKey: 'techHphtText' },
              { titleKey: 'techCertTitle', textKey: 'techCertText' },
            ].map((card, i) => (
              <Reveal key={card.titleKey} delay={i * 110}>
                <div className="h-full rounded-3xl border border-[#d7b56d]/20 bg-[#0f231a]/80 p-8 hover:border-[#d7b56d]/50 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-5">
                    {i === 0 && <FlaskConical size={20} strokeWidth={1.5} className="text-[#d7b56d]" />}
                    {i === 1 && <Thermometer size={20} strokeWidth={1.5} className="text-[#d7b56d]" />}
                    {i === 2 && <FileBadge size={20} strokeWidth={1.5} className="text-[#d7b56d]" />}
                    <span className="text-[10px] uppercase tracking-[0.28em] text-[#d3b477]">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-white mb-3 leading-snug">{t(card.titleKey)}</h3>
                  <p className="text-stone-300 text-sm leading-relaxed">{t(card.textKey)}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/guide" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#e6ca8b] underline underline-offset-4 hover:text-white transition-colors">
              {t('guideCta')} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('processKicker')}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900">{t('processTitle')}</h2>
          </div>
        </Reveal>
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          <div className="hidden lg:block absolute top-7 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-[#d7b56d]/60 to-transparent" />
          {PROCESS.map(({ icon: Icon, titleKey, textKey }, i) => (
            <Reveal key={titleKey} delay={i * 120}>
              <div className="relative text-center px-2">
                <div className="mx-auto w-14 h-14 rounded-full bg-[#10271d] border border-[#d7b56d]/50 flex items-center justify-center text-[#d7b56d] mb-5 relative z-10">
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <p className="text-[10px] tracking-[0.3em] text-stone-400 mb-2">{String(i + 1).padStart(2, '0')}</p>
                <p className="font-serif text-2xl text-stone-900 mb-2">{t(titleKey)}</p>
                <p className="text-xs text-stone-600 leading-relaxed max-w-[15rem] mx-auto">{t(textKey)}</p>
              </div>
            </Reveal>
          ))}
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
          {JOURNAL_PREVIEW.map((a, i) => (
            <Reveal key={a.titleKey} delay={i * 100}>
            <Link to="/journal" className="group block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100">
                <img src={a.img} alt={t(a.titleKey)} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="mt-4 text-sm text-stone-900 leading-snug group-hover:underline underline-offset-4">{t(a.titleKey)}</p>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Global presence */}
      <section className="relative bg-[#0b1810] py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#d7b56d 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full bg-[#d7b56d]/10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#d3b477] mb-3">{t('presenceKicker')}</p>
              <h2 className="font-serif text-3xl md:text-4xl text-white mb-4">{t('presenceTitle')}</h2>
              <p className="text-stone-300 text-sm leading-relaxed">{t('presenceText')}</p>
            </div>
          </Reveal>
          <div
            className="relative"
            onMouseEnter={() => setCityPaused(true)}
            onMouseLeave={() => setCityPaused(false)}
          >
            <div className="absolute left-0 right-0 top-[0.6rem] h-px bg-gradient-to-r from-transparent via-[#d7b56d]/30 to-transparent hidden lg:block overflow-hidden">
              <span className="city-comet" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-6 gap-y-12">
              {CITIES.map((key, i) => {
                const active = i === activeCity;
                return (
                  <Reveal key={key} delay={i * 90}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveCity(i)}
                      onFocus={() => setActiveCity(i)}
                      className="block w-full text-center group focus:outline-none"
                    >
                      <span className="relative block mx-auto w-3 h-3 mb-4">
                        <span className={`absolute inset-0 rounded-full bg-[#d7b56d] ${active ? 'city-ping' : 'opacity-60'}`} />
                        <span className={`absolute inset-0 rounded-full bg-[#d7b56d] transition-all duration-500 ${active ? 'scale-150 shadow-[0_0_18px_rgba(215,181,109,0.95)]' : 'shadow-[0_0_10px_rgba(215,181,109,0.6)]'}`} />
                      </span>
                      <p className={`text-sm tracking-[0.14em] uppercase transition-all duration-500 ${active ? 'text-[#ecd39b] scale-110' : 'text-white'}`}>{t(key)}</p>
                      <p className={`text-[10px] uppercase tracking-[0.18em] mt-1 transition-colors duration-500 ${active ? 'text-[#d3b477]' : 'text-stone-400'}`}>{String(i + 1).padStart(2, '0')}</p>
                      <span className={`block mx-auto mt-3 h-px bg-[#d7b56d] transition-all duration-500 ${active ? 'w-10 opacity-100' : 'w-0 opacity-0'}`} />
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
        <div className="relative mt-16 border-y border-[#d7b56d]/15 py-4 overflow-hidden" aria-hidden="true">
          <div className="city-marquee flex w-max gap-12 pr-12 whitespace-nowrap">
            {[...CITIES, ...CITIES, ...CITIES, ...CITIES].map((key, i) => (
              <span key={i} className="flex items-center gap-12 font-serif text-xl text-[#d3b477]/70">
                {t(key)} <Gem size={12} className="text-[#d7b56d]/60" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-6">
        <Reveal>
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('aboutKicker')}</p>
            <h2 className="font-serif text-2xl md:text-3xl text-stone-900 mb-5">{t('aboutTitle')}</h2>
            <div className="text-stone-600 text-sm leading-relaxed space-y-3">
              <p>{t('aboutText1')}</p>
              {aboutOpen && <p>{t('aboutText2')}</p>}
            </div>
            <button
              type="button"
              onClick={() => setAboutOpen((v) => !v)}
              aria-expanded={aboutOpen}
              className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4"
            >
              {aboutOpen ? t('aboutLess') : t('aboutMore')}
              <ChevronDown size={14} className={`transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </Reveal>
      </section>

      {/* Popular searches */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-4">
        <Reveal>
          <div className="border-t border-stone-200 pt-10">
            <h2 className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-6 text-center">{t('popSearchTitle')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
              <nav aria-label={t('popShapes')}>
                <p className="font-serif text-xl text-stone-900 mb-3">{t('popShapes')}</p>
                <ul className="space-y-1.5">
                  {SHAPES.map((sh) => (
                    <li key={sh.value}><Link to={`/collection?shapes=${sh.value}`} className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-4">{t(sh.key)}</Link></li>
                  ))}
                </ul>
              </nav>
              <nav aria-label={t('popSizes')}>
                <p className="font-serif text-xl text-stone-900 mb-3">{t('popSizes')}</p>
                <ul className="space-y-1.5">
                  {POP_SIZES.map((x) => (
                    <li key={x.key}><Link to={x.to} className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-4">{t(x.key)}</Link></li>
                  ))}
                </ul>
              </nav>
              <nav aria-label={t('popColors')}>
                <p className="font-serif text-xl text-stone-900 mb-3">{t('popColors')}</p>
                <ul className="space-y-1.5">
                  {POP_COLORS.map((x) => (
                    <li key={x.key}><Link to={x.to} className="text-sm text-stone-600 hover:text-stone-900 hover:underline underline-offset-4">{t(x.key)}</Link></li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Help */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <Reveal>
          <div className="rounded-3xl border border-stone-200 bg-white px-6 py-12 text-center">
            <HelpCircle size={26} strokeWidth={1.5} className="text-[#b89b67] mx-auto mb-4" />
            <h2 className="font-serif text-3xl text-stone-900 mb-3">{t('helpTitle')}</h2>
            <p className="text-stone-600 text-sm max-w-md mx-auto mb-7">{t('helpText')}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/faq" className="inline-flex items-center justify-center gap-2 bg-stone-900 text-white text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors">
                {t('helpFaq')}
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-stone-300 text-stone-900 text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:border-stone-900 transition-colors">
                {t('helpContact')} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <Newsletter />

      {/* Floating advisor button */}
      <Link
        to="/contact"
        className="fixed z-40 right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:right-5 inline-flex items-center gap-2.5 bg-[#12261c] text-white text-[11px] uppercase tracking-[0.14em] rounded-full pl-4 pr-5 py-3.5 shadow-[0_12px_30px_rgba(7,20,14,0.35)] border border-[#d7b56d]/40 hover:bg-[#1b3a2b] hover:-translate-y-0.5 transition-all"
      >
        <span className="relative flex w-2.5 h-2.5">
          <span className="absolute inset-0 rounded-full bg-[#d7b56d] city-ping" />
          <span className="relative w-2.5 h-2.5 rounded-full bg-[#d7b56d]" />
        </span>
        <MessageCircle size={16} className="text-[#d7b56d]" />
        <span className="hidden sm:inline">{t('advisorFab')}</span>
      </Link>
    </div>
  );
}
