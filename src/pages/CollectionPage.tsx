import { money } from '@/lib/currency';
import { useMemo, useState } from 'react';
import { useScrollLock } from '@/lib/useScrollLock';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown, LayoutGrid, List, BadgeCheck, Truck, ShieldCheck } from 'lucide-react';
import { DiamondCard } from '@/components/DiamondCard';
import { Newsletter } from '@/components/Newsletter';
import { useDiamonds } from '@/lib/useDiamonds';
import { useT } from '@/lib/useT';
import { formatPrice, formatCarat } from '@/lib/format';
import type { Diamond } from '@/lib/types';

function DiamondTable({ diamonds }: { diamonds: Diamond[] }) {
  const { t } = useT();
  const th = 'px-5 py-4 text-[10px] uppercase tracking-[0.2em] text-gold-300 font-medium whitespace-nowrap';
  return (
    <div className="overflow-x-auto rounded-[26px] border border-cream-200 bg-white shadow-[0_10px_36px_rgba(7,27,18,.06)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-forest-900 text-left">
            <th className={th}>{t('shapes')}</th>
            <th className={th}>{t('carats')}</th>
            <th className={th}>{t('fancyColors')}</th>
            <th className={th}>{t('clarityLabel')}</th>
            <th className={th}>{t('specCut')}</th>
            <th className={`${th} text-right`}>{t('colPrice')}</th>
          </tr>
        </thead>
        <tbody>
          {diamonds.map((d) => (
            <tr key={d.id} className="border-t border-cream-200 transition-colors hover:bg-cream-50">
              <td className="px-5 py-3">
                <Link to={`/diamond/${d.stock_id}`} className="group flex items-center gap-3">
                  <img src={d.image_url ?? ''} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-2xl object-cover" />
                  <span className="font-display text-xl text-forest-950 group-hover:text-forest-700">{SHAPES.find((x) => x.value === d.shape) ? t(SHAPES.find((x) => x.value === d.shape)!.key) : d.shape}</span>
                </Link>
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-forest-800">{formatCarat(d.carat)}</td>
              <td className="px-5 py-3 text-forest-800">{d.color === 'Colorless' ? t('colorColorless') : `${d.intensity} ${COLOR_KEYS[d.color] ? t(COLOR_KEYS[d.color]) : d.color}`}{d.overtone ? ` ${OVERTONE_KEYS[d.overtone] ? t(OVERTONE_KEYS[d.overtone]) : d.overtone}` : ''}</td>
              <td className="px-5 py-3 text-forest-800">{d.clarity}</td>
              <td className="px-5 py-3 text-forest-800">{d.cut}</td>
              <td className="whitespace-nowrap px-5 py-3 text-right">
                <Link to={`/diamond/${d.stock_id}`} className="font-display text-xl font-semibold text-forest-950 hover:text-forest-700">
                  {formatPrice(d.price_eur)}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-cream-200 pt-6 first:border-0 first:pt-0">
      <p className="mb-3.5 text-[10px] uppercase tracking-[0.24em] text-gold-600">{title}</p>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] uppercase tracking-[0.1em] transition-all ${
        active
          ? 'border-forest-900 bg-forest-900 text-gold-300'
          : 'border-cream-200 bg-white text-forest-800 hover:border-gold-500'
      }`}
    >
      {children}
    </button>
  );
}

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
const MAX_PRICE = 30000;

function toggleIn(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

function matches(d: Diamond, f: {
  caratsMin: number; caratsMax: number; shapes: string[]; colors: string[]; overtones: string[]; priceMax: number | null;
}): boolean {
  if (d.carat < f.caratsMin || d.carat > f.caratsMax) return false;
  if (f.shapes.length > 0 && !f.shapes.includes(d.shape)) return false;
  if (f.colors.length > 0 && !f.colors.includes(d.color)) return false;
  if (f.overtones.length > 0) {
    const ov = (d.overtone ?? '').toLowerCase();
    if (!f.overtones.some((o) => ov.includes(o.toLowerCase()))) return false;
  }
  if (f.priceMax !== null && d.price_eur > f.priceMax) return false;
  return true;
}

export function CollectionPage() {
  const { diamonds, loading, error } = useDiamonds();
  const { t } = useT();
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  useScrollLock(filtersOpen);

  const tab = ['Natural', 'Colorless'].includes(params.get('activeTab') ?? '')
    ? (params.get('activeTab') as 'Natural' | 'Colorless')
    : 'Lab Grown';
  const caratsMin = Number(params.get('carats_min')) || MIN_CARAT;
  const caratsMax = Number(params.get('carats_max')) || MAX_CARAT;
  const shapes = params.get('shapes')?.split(',').filter(Boolean) ?? [];
  const colors = params.get('colors')?.split(',').filter(Boolean) ?? [];
  const overtones = params.get('fancy_overtone')?.split(',').filter(Boolean) ?? [];
  const priceMax = params.get('price_max') ? Number(params.get('price_max')) : null;
  const view = params.get('view') === 'table' ? 'table' : 'grid';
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
    const f = { caratsMin, caratsMax, shapes, colors, overtones, priceMax };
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
  }, [diamonds, tab, caratsMin, caratsMax, params.get('shapes'), params.get('colors'), params.get('fancy_overtone'), params.get('grades'), params.get('clarities'), params.get('price_max'), sort]);

  const activeFilterCount =
    (shapes.length > 0 ? 1 : 0) +
    (tab === 'Colorless' ? (grades.length > 0 ? 1 : 0) + (clarities.length > 0 ? 1 : 0) : (colors.length > 0 ? 1 : 0) + (overtones.length > 0 ? 1 : 0)) +
    (caratsMin !== MIN_CARAT || caratsMax !== MAX_CARAT ? 1 : 0) +
    (priceMax !== null ? 1 : 0);

  const resetAll = () => {
    const next = new URLSearchParams();
    next.set('activeTab', tab);
    setParams(next, { replace: true });
  };

  const numInput = 'w-full rounded-xl border border-cream-200 bg-cream-50 px-3 py-2.5 text-sm text-forest-950 outline-none focus:border-gold-500';

  const filterPanel = (
    <div className="space-y-6">
      <Section title={t('carats')}>
        <div className="flex items-center gap-3">
          <input
            type="number" min={MIN_CARAT} max={caratsMax} step="0.5"
            value={caratsMin}
            onChange={(e) => setParam('carats_min', e.target.value || null)}
            className={numInput}
            aria-label={t('caratsMin')}
          />
          <span className="text-forest-700/50">–</span>
          <input
            type="number" min={caratsMin} max={MAX_CARAT} step="0.5"
            value={caratsMax}
            onChange={(e) => setParam('carats_max', e.target.value || null)}
            className={numInput}
            aria-label={t('caratsMax')}
          />
        </div>
        <input
          type="range" min={MIN_CARAT} max={MAX_CARAT} step="0.5"
          value={caratsMax}
          onChange={(e) => setParam('carats_max', e.target.value)}
          className="mt-5 w-full"
          aria-label={t('caratsMax')}
        />
      </Section>

      <Section title={t('priceMax')}>
        <input
          type="range" min={1000} max={MAX_PRICE} step={500}
          value={priceMax ?? MAX_PRICE}
          onChange={(e) => setParam('price_max', e.target.value === String(MAX_PRICE) ? null : e.target.value)}
          className="w-full"
          aria-label={t('priceMax')}
        />
        <p className="mt-2.5 font-display text-xl text-forest-950">≤ {money(priceMax ?? MAX_PRICE)}</p>
      </Section>

      <Section title={t('shapes')}>
        <div className="flex flex-wrap gap-2">
          {SHAPES.map((sh) => (
            <Chip key={sh.value} active={shapes.includes(sh.value)} onClick={() => setParam('shapes', toggleIn(shapes, sh.value).join(',') || null)}>
              {t(sh.key)}
            </Chip>
          ))}
        </div>
      </Section>

      {tab === 'Colorless' ? (
        <>
          <Section title={t('colorGrade')}>
            <div className="flex flex-wrap gap-2">
              {COLORLESS_GRADES.map((g) => (
                <Chip key={g} active={grades.includes(g)} onClick={() => setParam('grades', toggleIn(grades, g).join(',') || null)}>{g}</Chip>
              ))}
            </div>
          </Section>
          <Section title={t('clarityLabel')}>
            <div className="flex flex-wrap gap-2">
              {CLARITIES.map((c) => (
                <Chip key={c} active={clarities.includes(c)} onClick={() => setParam('clarities', toggleIn(clarities, c).join(',') || null)}>{c}</Chip>
              ))}
            </div>
          </Section>
        </>
      ) : (
        <>
          <Section title={t('fancyColors')}>
            <div className="flex flex-wrap gap-2">
              {COLORS.map((c) => (
                <Chip key={c} active={colors.includes(c)} onClick={() => setParam('colors', toggleIn(colors, c).join(',') || null)}>
                  <span className="h-3.5 w-3.5 rounded-full border border-black/10" style={{ backgroundColor: COLOR_SWATCH[c] }} />
                  {t(COLOR_KEYS[c])}
                </Chip>
              ))}
            </div>
          </Section>
          <Section title={t('overtones')}>
            <div className="flex flex-wrap gap-2">
              {OVERTONES.map((o) => (
                <Chip key={o} active={overtones.includes(o)} onClick={() => setParam('fancy_overtone', toggleIn(overtones, o).join(',') || null)}>
                  {t(OVERTONE_KEYS[o])}
                </Chip>
              ))}
            </div>
          </Section>
        </>
      )}

      {activeFilterCount > 0 && (
        <button
          onClick={resetAll}
          className="w-full rounded-full border border-forest-900/25 py-3 text-[11px] uppercase tracking-[0.16em] text-forest-900 transition-colors hover:bg-forest-900 hover:text-gold-300"
        >
          {t('resetFilters')}
        </button>
      )}
    </div>
  );

  // Pastilles des filtres actifs, retirables une à une
  const activeChips: { key: string; label: string; clear: () => void }[] = [
    ...shapes.map((v) => ({ key: 's' + v, label: t(SHAPES.find((x) => x.value === v)?.key ?? v), clear: () => setParam('shapes', shapes.filter((x) => x !== v).join(',') || null) })),
    ...colors.map((v) => ({ key: 'c' + v, label: t(COLOR_KEYS[v] ?? v), clear: () => setParam('colors', colors.filter((x) => x !== v).join(',') || null) })),
    ...overtones.map((v) => ({ key: 'o' + v, label: t(OVERTONE_KEYS[v] ?? v), clear: () => setParam('fancy_overtone', overtones.filter((x) => x !== v).join(',') || null) })),
    ...(tab === 'Colorless' ? grades.map((v) => ({ key: 'g' + v, label: v, clear: () => setParam('grades', grades.filter((x) => x !== v).join(',') || null) })) : []),
    ...(tab === 'Colorless' ? clarities.map((v) => ({ key: 'q' + v, label: v, clear: () => setParam('clarities', clarities.filter((x) => x !== v).join(',') || null) })) : []),
    ...(priceMax !== null ? [{ key: 'p', label: `≤ ${money(priceMax)}`, clear: () => setParam('price_max', null) }] : []),
    ...(caratsMin !== MIN_CARAT || caratsMax !== MAX_CARAT ? [{ key: 'ct', label: `${caratsMin}–${caratsMax} ct`, clear: () => { const n = new URLSearchParams(params); n.delete('carats_min'); n.delete('carats_max'); setParams(n, { replace: true }); } }] : []),
  ];

  const tabs = [
    { value: 'Lab Grown', key: 'tabFancy' },
    { value: 'Colorless', key: 'tabColorless' },
    { value: 'Natural', key: 'tabNatural' },
  ];

  const countLabel = `${filtered.length} ${filtered.length > 1 ? t('diamonds') : t('diamond')}`;

  return (
    <div className="refonte bg-cream-50 font-body text-forest-950">
      {/* En-tête */}
      <section className="relative overflow-hidden bg-forest-950 px-4 pb-20 pt-16 text-center sm:pb-24 sm:pt-20">
        <span className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(201,168,106,.22), transparent 60%), radial-gradient(ellipse at 85% 100%, rgba(20,80,58,.55), transparent 55%)' }} />
        <div className="relative mx-auto max-w-3xl">
          <p className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.34em] text-gold-400">
            <span className="inline-block h-px w-8 bg-gold-500" />
            {t('colKicker')}
            <span className="inline-block h-px w-8 bg-gold-500" />
          </p>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] text-cream-50 sm:text-6xl">
            {tab === 'Lab Grown' && t('colFancyTitle')}
            {tab === 'Colorless' && t('colColorlessTitle')}
            {tab === 'Natural' && t('colNaturalTitle')}
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-[15px] font-light leading-relaxed text-cream-100/75">
            {tab === 'Colorless' ? t('colColorlessText') : t('colFancyText')}
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-cream-100/80">
            <li className="inline-flex items-center gap-2"><BadgeCheck size={15} className="text-gold-400" /> {t('colTrustCert')}</li>
            <li className="inline-flex items-center gap-2"><Truck size={15} className="text-gold-400" /> {t('colTrustDelivery')}</li>
            <li className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-gold-400" /> {t('colTrustPay')}</li>
          </ul>
        </div>
      </section>

      {/* Barre d'outils : onglets, tri, vue, filtres */}
      <div className="sticky top-[100px] z-30 -mt-7 px-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-cream-200 bg-white/95 p-2 shadow-[0_14px_40px_rgba(7,27,18,.12)] backdrop-blur">
          <div className="no-scrollbar flex min-w-0 gap-1 overflow-x-auto">
            {tabs.map((tabItem) => (
              <button
                key={tabItem.value}
                onClick={() => setParam('activeTab', tabItem.value)}
                className={`shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] transition-all sm:px-5 sm:text-[12px] ${
                  tab === tabItem.value ? 'bg-forest-900 text-gold-300' : 'text-forest-800 hover:bg-cream-100'
                }`}
              >
                {t(tabItem.key)}
              </button>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="hidden items-center overflow-hidden rounded-full border border-cream-200 md:flex">
              <button onClick={() => setParam('view', null)} className={`p-2.5 transition-colors ${view === 'grid' ? 'bg-forest-900 text-gold-300' : 'text-forest-700 hover:text-forest-950'}`} aria-label={t('gridView')}>
                <LayoutGrid size={14} />
              </button>
              <button onClick={() => setParam('view', 'table')} className={`p-2.5 transition-colors ${view === 'table' ? 'bg-forest-900 text-gold-300' : 'text-forest-700 hover:text-forest-950'}`} aria-label={t('tableView')}>
                <List size={14} />
              </button>
            </div>
            <div className="relative hidden sm:block">
              <select
                value={sort}
                onChange={(e) => setParam('sort', e.target.value)}
                className="cursor-pointer appearance-none rounded-full border border-cream-200 bg-white py-2.5 pl-4 pr-9 text-[11px] uppercase tracking-[0.1em] text-forest-900 outline-none focus:border-gold-500"
              >
                {SORTS.map((o) => (<option key={o.value} value={o.value}>{t(o.key)}</option>))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-forest-700" />
            </div>
            <button
              onClick={() => setFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full bg-forest-900 px-4 py-2.5 text-[11px] uppercase tracking-[0.12em] text-cream-50 lg:hidden"
            >
              <SlidersHorizontal size={14} className="text-gold-300" />
              {t('filters')}{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 pb-24 pt-10 sm:px-6 lg:gap-10">
        {/* Filtres (bureau) */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-[190px] max-h-[calc(100vh-210px)] overflow-y-auto rounded-[26px] border border-cream-200 bg-white p-6 shadow-[0_10px_36px_rgba(7,27,18,.05)]">
            <p className="mb-6 flex items-center gap-2 font-display text-2xl text-forest-950">
              <SlidersHorizontal size={16} className="text-gold-600" /> {t('filters')}
            </p>
            {filterPanel}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="mr-2 text-[11px] uppercase tracking-[0.2em] text-forest-700/70">
              {countLabel} · {caratsMin} {t('toCarats')} {caratsMax} {t('carats')}
            </p>
            {activeChips.map((c) => (
              <button
                key={c.key}
                onClick={c.clear}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-500/50 bg-gold-300/20 py-1.5 pl-3 pr-2 text-[11px] uppercase tracking-[0.08em] text-forest-900 hover:bg-gold-300/40"
              >
                {c.label} <X size={12} />
              </button>
            ))}
          </div>

          <div className="mt-6">
            {error ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>
            ) : loading ? (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="overflow-hidden rounded-[26px] border border-cream-200 bg-white">
                    <div className="aspect-[5/4] animate-pulse bg-cream-100" />
                    <div className="space-y-3 p-5">
                      <div className="h-3 w-1/3 animate-pulse rounded bg-cream-100" />
                      <div className="h-6 w-2/3 animate-pulse rounded bg-cream-100" />
                      <div className="h-12 animate-pulse rounded-2xl bg-cream-100" />
                      <div className="h-10 animate-pulse rounded-full bg-cream-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="rounded-[28px] border border-dashed border-gold-500/60 bg-white py-20 text-center">
                <p className="font-display text-2xl text-forest-950">{t('noResults')}</p>
                <button onClick={resetAll} className="mt-4 text-sm text-forest-800 underline underline-offset-4">
                  {t('resetFilters')}
                </button>
              </div>
            ) : view === 'table' ? (
              <DiamondTable diamonds={filtered} />
            ) : (
              <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6">
                {filtered.map((d) => (
                  <DiamondCard key={d.id} diamond={d} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Filtres (mobile) */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-forest-950/60 backdrop-blur-sm" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 flex w-[90%] max-w-sm flex-col bg-white">
            <div className="flex items-center justify-between border-b border-cream-200 px-6 py-5">
              <p className="font-display text-2xl text-forest-950">{t('filters')}</p>
              <button onClick={() => setFiltersOpen(false)} aria-label={t('close')} className="p-1 text-forest-700">
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="mb-6 sm:hidden">
                <Section title={t('sort')}>
                  <select value={sort} onChange={(e) => setParam('sort', e.target.value)} className={numInput}>
                    {SORTS.map((o) => (<option key={o.value} value={o.value}>{t(o.key)}</option>))}
                  </select>
                </Section>
              </div>
              {filterPanel}
            </div>
            <div className="border-t border-cream-200 p-5">
              <button
                onClick={() => setFiltersOpen(false)}
                className="w-full rounded-full bg-forest-900 py-3.5 text-[12px] uppercase tracking-[0.16em] text-gold-300"
              >
                {t('viewResults')} {countLabel}
              </button>
            </div>
          </div>
        </div>
      )}

      <Newsletter />
    </div>
  );
}
