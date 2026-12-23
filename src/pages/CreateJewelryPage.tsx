import { useMemo, useState } from 'react';
import { useScrollLock } from '@/lib/useScrollLock';
import { Link } from 'react-router-dom';
import { ShieldCheck, Gem, Truck, RotateCcw, ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { DiamondCard } from '@/components/DiamondCard';
import { SmartAdvisor } from '@/components/SmartAdvisor';
import { Newsletter } from '@/components/Newsletter';
import { useDiamonds } from '@/lib/useDiamonds';
import { useT } from '@/lib/useT';
import type { Diamond } from '@/lib/types';

const SHAPES = [
  { value: 'cushion', key: 'shapeCushion' },
  { value: 'round', key: 'shapeRound' },
  { value: 'oval', key: 'shapeOval' },
  { value: 'pear', key: 'shapePear' },
  { value: 'emerald', key: 'shapeEmerald' },
  { value: 'princess', key: 'shapePrincess' },
  { value: 'radiant', key: 'shapeRadiant' },
  { value: 'marquise', key: 'shapeMarquise' },
];

const COLORS = ['Yellow', 'Pink', 'Blue', 'Green', 'Orange', 'Brown', 'Black', 'Purple'];

const COLOR_KEYS: Record<string, string> = {
  Yellow: 'colorYellow',
  Pink: 'colorPink',
  Blue: 'colorBlue',
  Green: 'colorGreen',
  Orange: 'colorOrange',
  Brown: 'colorBrown',
  Black: 'colorBlack',
  Purple: 'colorPurple',
};

const OVERTONES = ['Yellowish', 'Orangish', 'Greenish'];

const OVERTONE_KEYS: Record<string, string> = {
  Yellowish: 'ovYellowish',
  Orangish: 'ovOrangish',
  Greenish: 'ovGreenish',
};

const COLOR_SWATCH: Record<string, string> = {
  Yellow: '#F5D453',
  Pink: '#EFA9BE',
  Blue: '#8FB8D8',
  Green: '#9DC98A',
  Orange: '#E8964F',
  Brown: '#9C6B3E',
  Black: '#2B2B2B',
  Purple: '#B08BC9',
};

const SORTS = [
  { value: 'featured', key: 'sortFeatured' },
  { value: 'price-asc', key: 'sortPriceAsc' },
  { value: 'price-desc', key: 'sortPriceDesc' },
  { value: 'carat-desc', key: 'sortCaratDesc' },
];

const MIN_CARAT = 2;
const MAX_CARAT = 10;

function toggleIn(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function matches(d: Diamond, f: { caratsMin: number; caratsMax: number; shapes: string[]; colors: string[]; overtones: string[] }): boolean {
  if (d.carat < f.caratsMin || d.carat > f.caratsMax) return false;
  if (f.shapes.length > 0 && !f.shapes.includes(d.shape)) return false;
  if (f.colors.length > 0 && !f.colors.includes(d.color)) return false;
  if (f.overtones.length > 0) {
    const ov = (d.overtone ?? '').toLowerCase();
    if (!f.overtones.some((o) => ov.includes(o.toLowerCase()))) return false;
  }
  return true;
}

const TRUST = [
  { icon: Gem, titleKey: 'trustCertTitle', textKey: 'trustCertText' },
  { icon: ShieldCheck, titleKey: 'trustExpertiseTitle', textKey: 'trustExpertiseText' },
  { icon: Truck, titleKey: 'trustDeliveryTitle', textKey: 'trustDeliveryText' },
  { icon: RotateCcw, titleKey: 'trustReturnTitle', textKey: 'trustReturnText' },
];

const FAQ_ITEMS = [
  { q: 'faqQ1', a: 'faqA1' },
  { q: 'faqQ2', a: 'faqA2' },
  { q: 'faqQ4', a: 'faqA4' },
  { q: 'faqQ7', a: 'faqA7' },
  { q: 'faqQ9', a: 'faqA9' },
];

export function CreateJewelryPage() {
  const { diamonds, loading, error } = useDiamonds();
  const { t } = useT();
  const [caratsMin, setCaratsMin] = useState(MIN_CARAT);
  const [caratsMax, setCaratsMax] = useState(MAX_CARAT);
  const [shapes, setShapes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [overtones, setOvertones] = useState<string[]>([]);
  const [sort, setSort] = useState('featured');
  const [filtersOpen, setFiltersOpen] = useState(false);
  useScrollLock(filtersOpen);

  const filtered = useMemo(() => {
    const f = { caratsMin, caratsMax, shapes, colors, overtones };
    const list = diamonds.filter((d) => d.color !== 'Colorless' && matches(d, f));
    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price_eur - b.price_eur);
      case 'price-desc': return [...list].sort((a, b) => b.price_eur - a.price_eur);
      case 'carat-desc': return [...list].sort((a, b) => b.carat - a.carat);
      default: return list;
    }
  }, [diamonds, caratsMin, caratsMax, shapes, colors, overtones, sort]);

  const activeFilterCount =
    (shapes.length > 0 ? 1 : 0) + (colors.length > 0 ? 1 : 0) + (overtones.length > 0 ? 1 : 0) +
    (caratsMin !== MIN_CARAT || caratsMax !== MAX_CARAT ? 1 : 0);

  const resetAll = () => {
    setCaratsMin(MIN_CARAT);
    setCaratsMax(MAX_CARAT);
    setShapes([]);
    setColors([]);
    setOvertones([]);
  };

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('carats')}</p>
        <div className="flex items-center gap-3">
          <input
            type="number" min={MIN_CARAT} max={caratsMax} step="0.5"
            value={caratsMin}
            onChange={(e) => setCaratsMin(Number(e.target.value) || MIN_CARAT)}
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
            aria-label="Carats minimum"
          />
          <span className="text-stone-400 text-sm">–</span>
          <input
            type="number" min={caratsMin} max={MAX_CARAT} step="0.5"
            value={caratsMax}
            onChange={(e) => setCaratsMax(Number(e.target.value) || MAX_CARAT)}
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
            aria-label="Carats maximum"
          />
        </div>
        <input
          type="range" min={MIN_CARAT} max={MAX_CARAT} step="0.5"
          value={caratsMax}
          onChange={(e) => setCaratsMax(Number(e.target.value))}
          className="w-full mt-4 accent-stone-900"
          aria-label="Carats maximum (curseur)"
        />
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('shapes')}</p>
        <div className="flex flex-wrap gap-2">
          {SHAPES.map((s) => (
            <button
              key={s.value}
              onClick={() => setShapes(toggleIn(shapes, s.value))}
              className={`text-xs px-3.5 py-2 rounded-full border transition-colors ${
                shapes.includes(s.value)
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900'
              }`}
            >
              {t(s.key)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('fancyColors')}</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setColors(toggleIn(colors, c))}
              className={`flex items-center gap-2 text-xs px-3 py-2 rounded-full border transition-colors ${
                colors.includes(c)
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900'
              }`}
            >
              <span className="w-3.5 h-3.5 rounded-full border border-stone-300" style={{ backgroundColor: COLOR_SWATCH[c] }} />
              {t(COLOR_KEYS[c])}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('overtones')}</p>
        <div className="flex flex-wrap gap-2">
          {OVERTONES.map((o) => (
            <button
              key={o}
              onClick={() => setOvertones(toggleIn(overtones, o))}
              className={`text-xs px-3.5 py-2 rounded-full border transition-colors ${
                overtones.includes(o)
                  ? 'bg-stone-900 text-white border-stone-900'
                  : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900'
              }`}
            >
              {t(OVERTONE_KEYS[o])}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={resetAll}
          className="w-full text-xs uppercase tracking-[0.14em] border border-stone-300 rounded-full py-2.5 text-stone-700 hover:border-stone-900 transition-colors"
        >
          {t('resetFilters')}
        </button>
      )}
    </div>
  );

  const grid = error ? (
    <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">{error}</p>
  ) : loading ? (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
      ))}
    </div>
  ) : filtered.length === 0 ? (
    <div className="text-center py-24">
      <p className="text-stone-600">{t('noResults')}</p>
      <button onClick={resetAll} className="mt-4 text-sm underline underline-offset-4 text-stone-900">
        {t('resetFilters')}
      </button>
    </div>
  ) : (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {filtered.map((d) => (
        <DiamondCard key={d.id} diamond={d} />
      ))}
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#f3efe9] py-16 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 uppercase">{t('createKicker')}</h1>
          <h2 className="mt-6 font-serif text-2xl text-stone-900">{t('colFancyTitle')}</h2>
          <p className="mt-4 text-stone-600 text-sm leading-relaxed">
            {t('colFancyText')}
          </p>
          <p className="mt-4 text-stone-600 text-sm leading-relaxed">
            {t('createText')}
          </p>
          <p className="mt-6 text-sm text-stone-700">
            {t('fancyGuidesLabel')}{' '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('guideKicker')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('fourCsTitle')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('certTitle')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('caratWord')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('colorWord')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('clarityWord')}</Link>
            {' · '}
            <Link to="/guide" className="underline underline-offset-4 hover:text-stone-900">{t('cutWord')}</Link>
          </p>
        </div>
      </section>

      {/* Hero banner image */}
      <section className="w-full">
        <img
          src="https://images.pexels.com/photos/5276885/pexels-photo-5276885.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt={t('colFancyTitle')}
          className="w-full h-72 md:h-[420px] object-cover"
        />
      </section>

      <section className="px-4 py-10 text-center bg-forest-900">
        <Link to="/studio" className="inline-block bg-[#d7b56d] text-[#12261c] text-xs uppercase tracking-[0.18em] rounded-full px-8 py-4">
          Studio 3D →
        </Link>
      </section>

      <SmartAdvisor diamonds={diamonds} />

      {/* Filter bar */}
      <div className="sticky top-[77px] z-30 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <p className="py-4 text-[13px] uppercase tracking-[0.14em] text-stone-900 font-medium">
            {t('colFancyTitle')}
          </p>
          <div className="flex items-center gap-2 py-2 shrink-0 pl-2">
            <button
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden flex items-center gap-2 text-xs uppercase tracking-[0.12em] border border-stone-300 rounded-full px-4 py-2"
            >
              <SlidersHorizontal size={14} />
              {t('filters')}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
            <div className="relative hidden sm:block">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none bg-transparent border border-stone-300 rounded-full pl-4 pr-9 py-2 text-xs uppercase tracking-[0.12em] text-stone-700 focus:outline-none focus:border-stone-900"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>{t(s.key)}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters + grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex gap-10">
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-36">{filterPanel}</div>
        </aside>
        <div className="flex-1">
          <p className="text-xs text-stone-500 mb-5">
            {filtered.length} {filtered.length > 1 ? t('diamonds') : t('diamond')} · {caratsMin} {t('toCarats')} {caratsMax} {t('carats')}
          </p>
          {grid}
        </div>
      </div>

      {/* Mobile filter drawer */}
      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[88%] max-w-sm bg-white overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-6">
              <p className="font-serif text-xl text-stone-900">{t('filters')}</p>
              <button onClick={() => setFiltersOpen(false)} aria-label={t('close')} className="p-1 text-stone-500">
                <X size={20} />
              </button>
            </div>
            {filterPanel}
            <button
              onClick={() => setFiltersOpen(false)}
              className="w-full mt-8 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full py-3"
            >
              {t('viewResults')} {filtered.length} {filtered.length > 1 ? t('diamonds') : t('diamond')}
            </button>
          </div>
        </div>
      )}

      {/* Trust band */}
      <section className="bg-stone-900 text-white py-14 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRUST.map(({ icon: Icon, titleKey, textKey }) => (
            <div key={titleKey}>
              <Icon size={22} strokeWidth={1.5} className="mb-3 text-[#d4b46a]" />
              <p className="text-[11px] uppercase tracking-[0.16em] mb-2">{t(titleKey)}</p>
              <p className="text-xs text-stone-300 leading-relaxed">{t(textKey)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Advice */}
      <section className="bg-[#f3efe9] py-14 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <img
            src="https://images.pexels.com/photos/5442447/pexels-photo-5442447.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt={t('faqAdviceTitle')}
            loading="lazy"
            className="w-full h-64 md:h-80 object-cover rounded-2xl"
          />
          <div className="text-center md:text-left">
            <h2 className="font-serif text-2xl text-stone-900">{t('faqAdviceTitle')}</h2>
            <p className="mt-3 text-sm text-stone-600 leading-relaxed">
              {t('faqAdviceText')}{' '}
              <Link to="/contact" className="font-medium underline underline-offset-4 text-stone-900">
                {t('adviceCta')}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="font-serif text-3xl text-stone-900 text-center">{t('faqTitle')}</h2>
        <p className="mt-3 text-sm text-stone-600 text-center leading-relaxed">{t('faqText')}</p>
        <div className="mt-10 divide-y divide-stone-200 border-y border-stone-200">
          {FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex items-center justify-between cursor-pointer list-none text-sm text-stone-900 font-medium">
                {t(item.q)}
                <ChevronDown size={16} className="shrink-0 text-stone-500 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 text-sm text-stone-600 leading-relaxed">{t(item.a)}</p>
            </details>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
