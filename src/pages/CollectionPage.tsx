import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { DiamondCard } from '@/components/DiamondCard';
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

const OVERTONE_KEYS: Record<string, string> = {
  Yellowish: 'ovYellowish',
  Orangish: 'ovOrangish',
  Greenish: 'ovGreenish',
};

const COLORLESS_GRADES = ['D', 'E', 'F'];

const CLARITIES = ['VVS1', 'VVS2', 'VS1', 'VS2'];

const OVERTONES = ['Yellowish', 'Orangish', 'Greenish'];

const COLOR_SWATCH: Record<string, string> = {
  Colorless: '#F5F5F2',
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

function matches(d: Diamond, f: {
  caratsMin: number; caratsMax: number; shapes: string[]; colors: string[]; overtones: string[];
}): boolean {
  if (d.carat < f.caratsMin || d.carat > f.caratsMax) return false;
  if (f.shapes.length > 0 && !f.shapes.includes(d.shape)) return false;
  if (f.colors.length > 0 && !f.colors.includes(d.color)) return false;
  if (f.overtones.length > 0) {
    const ov = (d.overtone ?? '').toLowerCase();
    if (!f.overtones.some((o) => ov.includes(o.toLowerCase()))) return false;
  }
  return true;
}

export function CollectionPage() {
  const { diamonds, loading, error } = useDiamonds();
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const tab = ['Natural', 'Colorless'].includes(params.get('activeTab') ?? '')
    ? (params.get('activeTab') as 'Natural' | 'Colorless')
    : 'Lab Grown';
  const caratsMin = Number(params.get('carats_min')) || MIN_CARAT;
  const caratsMax = Number(params.get('carats_max')) || MAX_CARAT;
  const shapes = params.get('shapes')?.split(',').filter(Boolean) ?? [];
  const colors = params.get('colors')?.split(',').filter(Boolean) ?? [];
  const overtones = params.get('fancy_overtone')?.split(',').filter(Boolean) ?? [];
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null || value === '') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const grades = params.get('grades')?.split(',').filter(Boolean) ?? [];
  const clarities = params.get('clarities')?.split(',').filter(Boolean) ?? [];

  const filtered = useMemo(() => {
    const f = { caratsMin, caratsMax, shapes, colors, overtones };
    let list = diamonds.filter((d) => matches(d, f));
    if (tab === 'Colorless') list = list.filter((d) => d.color === 'Colorless');
    if (tab === 'Lab Grown' || tab === 'Natural') {
      list = list.filter((d) => (tab === 'Natural' ? d.origin === 'Natural' : d.color !== 'Colorless'));
    }
    if (tab === 'Colorless' && grades.length > 0) list = list.filter((d) => grades.includes(d.name.match(/ct ([DEF]) /i)?.[1]?.toUpperCase() ?? ''));
    if (tab === 'Colorless' && clarities.length > 0) list = list.filter((d) => clarities.includes(d.clarity));
    switch (sort) {
      case 'price-asc': return [...list].sort((a, b) => a.price_eur - b.price_eur);
      case 'price-desc': return [...list].sort((a, b) => b.price_eur - a.price_eur);
      case 'carat-desc': return [...list].sort((a, b) => b.carat - a.carat);
      default: return list;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [diamonds, tab, caratsMin, caratsMax, params.get('shapes'), params.get('colors'), params.get('fancy_overtone'), params.get('grades'), params.get('clarities'), sort]);

  const activeFilterCount =
    (shapes.length > 0 ? 1 : 0) +
    (tab === 'Colorless' ? (grades.length > 0 ? 1 : 0) + (clarities.length > 0 ? 1 : 0) : (colors.length > 0 ? 1 : 0) + (overtones.length > 0 ? 1 : 0)) +
    (caratsMin !== MIN_CARAT || caratsMax !== MAX_CARAT ? 1 : 0);

  const resetAll = () => {
    const next = new URLSearchParams();
    next.set('activeTab', tab);
    setParams(next, { replace: true });
  };

  const filterPanel = (
    <div className="space-y-7">
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('carats')}</p>
        <div className="flex items-center gap-3">
          <input
            type="number" min={MIN_CARAT} max={caratsMax} step="0.5"
            value={caratsMin}
            onChange={(e) => setParam('carats_min', e.target.value || null)}
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
            aria-label="Carats minimum"
          />
          <span className="text-stone-400 text-sm">–</span>
          <input
            type="number" min={caratsMin} max={MAX_CARAT} step="0.5"
            value={caratsMax}
            onChange={(e) => setParam('carats_max', e.target.value || null)}
            className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
            aria-label="Carats maximum"
          />
        </div>
        <input
          type="range" min={MIN_CARAT} max={MAX_CARAT} step="0.5"
          value={caratsMax}
          onChange={(e) => setParam('carats_max', e.target.value)}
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
              onClick={() => setParam('shapes', toggleIn(shapes, s.value).join(',') || null)}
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

      {tab === 'Colorless' ? (
        <>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('colorGrade')}</p>
            <div className="flex flex-wrap gap-2">
              {COLORLESS_GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setParam('grades', toggleIn(grades, g).join(',') || null)}
                  className={`text-xs px-3.5 py-2 rounded-full border transition-colors ${
                    grades.includes(g)
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('clarityLabel')}</p>
            <div className="flex flex-wrap gap-2">
              {CLARITIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setParam('clarities', toggleIn(clarities, c).join(',') || null)}
                  className={`text-xs px-3.5 py-2 rounded-full border transition-colors ${
                    clarities.includes(c)
                      ? 'bg-stone-900 text-white border-stone-900'
                      : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
      <div>
        <p className="text-[11px] uppercase tracking-[0.18em] text-stone-500 mb-3">{t('fancyColors')}</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map((c) => (
            <button
              key={c}
              onClick={() => setParam('colors', toggleIn(colors, c).join(',') || null)}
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
              onClick={() => setParam('fancy_overtone', toggleIn(overtones, o).join(',') || null)}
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
        </>
      )}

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

  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">
          {tab === 'Lab Grown' && t('colFancyTitle')}
          {tab === 'Colorless' && t('colColorlessTitle')}
          {tab === 'Natural' && t('colNaturalTitle')}
        </h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          {tab === 'Colorless'
            ? t('colColorlessText')
            : t('colFancyText')}
        </p>
      </section>

      {/* Tabs */}
      <div className="sticky top-16 lg:top-[57px] z-30 bg-white/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <div className="flex">
            {[
              { value: 'Lab Grown', key: 'tabFancy' },
              { value: 'Colorless', key: 'tabColorless' },
              { value: 'Natural', key: 'tabNatural' },
            ].map((tabItem) => (
              <button
                key={tabItem.value}
                onClick={() => setParam('activeTab', tabItem.value)}
                className={`px-5 py-4 text-[13px] uppercase tracking-[0.14em] border-b-2 transition-colors ${
                  tab === tabItem.value
                    ? 'border-stone-900 text-stone-900 font-medium'
                    : 'border-transparent text-stone-500 hover:text-stone-800'
                }`}
              >
                {t(tabItem.key)}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 py-2">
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
                onChange={(e) => setParam('sort', e.target.value)}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex gap-10">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block w-60 shrink-0">
          <div className="sticky top-36">{filterPanel}</div>
        </aside>

        <div className="flex-1">
          <p className="text-xs text-stone-500 mb-5">
            {filtered.length} {filtered.length > 1 ? t('diamonds') : t('diamond')} · {caratsMin} {t('toCarats')} {caratsMax} {t('carats')}
          </p>
          {error ? (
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
          )}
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

      <Newsletter />
    </div>
  );
}
