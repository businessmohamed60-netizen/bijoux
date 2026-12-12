import { useEffect, useMemo, useState } from 'react'
import { supabase, SHAPES, type Product } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const PAGE_SIZE = 12

const COLOR_LABELS: Record<string, string> = {
  D: 'D — Absolument incolore',
  E: 'E — Exceptionnel',
  F: 'F — Excellent',
  G: 'G — Très bien',
  H: 'H — Bien',
}

const CLARITY_LABELS: Record<string, string> = {
  FL: 'FL — sans défaut',
  VVS1: 'VVS1 — très très légères inclusions',
  VVS2: 'VVS2 — très très légères inclusions',
  VS1: 'VS1 — très légères inclusions',
  VS2: 'VS2 — très légères inclusions',
  SI1: 'SI1 — légères inclusions',
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'carat-desc' | 'carat-asc'

const SORT_LABELS: Record<SortKey, string> = {
  featured: 'Nos recommandations',
  'price-asc': 'Prix croissant',
  'price-desc': 'Prix décroissant',
  'carat-desc': 'Carat décroissant',
  'carat-asc': 'Carat croissant',
}

export default function Diamonds() {
  const [all, setAll] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(PAGE_SIZE)
  const [sort, setSort] = useState<SortKey>('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const [shape, setShape] = useState('')
  const [caratMin, setCaratMin] = useState('')
  const [caratMax, setCaratMax] = useState('')
  const [color, setColor] = useState('')
  const [clarity, setClarity] = useState('')
  const [cut, setCut] = useState('')
  const [priceMin, setPriceMin] = useState('')
  const [priceMax, setPriceMax] = useState('')

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .then(({ data }) => {
        setAll(data ?? [])
        setLoading(false)
      })
  }, [])

  const activeCount = [shape, caratMin, caratMax, color, clarity, cut, priceMin, priceMax].filter(Boolean).length

  function resetFilters() {
    setShape('')
    setCaratMin('')
    setCaratMax('')
    setColor('')
    setClarity('')
    setCut('')
    setPriceMin('')
    setPriceMax('')
    setVisible(PAGE_SIZE)
  }

  const diamonds = useMemo(() => {
    const filtered = all
      .filter((p) => p.category === 'bague')
      .filter((p) => (shape ? p.shape === shape : true))
      .filter((p) => (caratMin ? (p.carat ?? 0) >= parseFloat(caratMin) : true))
      .filter((p) => (caratMax ? (p.carat ?? 0) <= parseFloat(caratMax) : true))
      .filter((p) => (color ? p.color === color : true))
      .filter((p) => (clarity ? p.clarity === clarity : true))
      .filter((p) => (cut ? p.cut_grade === cut : true))
      .filter((p) => (priceMin ? p.price >= parseFloat(priceMin) : true))
      .filter((p) => (priceMax ? p.price <= parseFloat(priceMax) : true))

    switch (sort) {
      case 'price-asc':
        return [...filtered].sort((a, b) => a.price - b.price)
      case 'price-desc':
        return [...filtered].sort((a, b) => b.price - a.price)
      case 'carat-desc':
        return [...filtered].sort((a, b) => (b.carat ?? 0) - (a.carat ?? 0))
      case 'carat-asc':
        return [...filtered].sort((a, b) => (a.carat ?? 0) - (b.carat ?? 0))
      default:
        return filtered
    }
  }, [all, shape, caratMin, caratMax, color, clarity, cut, priceMin, priceMax, sort])

  return (
    <>
      <section className="page-hero">
        <div
          className="hero-bg"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/31459470/pexels-photo-31459470.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          }}
        />
        <div className="hero-content">
          <p className="hero-kicker">Diamants certifiés</p>
          <h1>Choisissez votre diamant</h1>
          <p>
            Filtrez par forme, poids, couleur, pureté et budget pour trouver la pierre
            qui vous ressemble.
          </p>
        </div>
      </section>

      <div className="page">
        <div className="catalog-toolbar">
          <button
            className="btn btn-outline btn-sm filters-toggle"
            onClick={() => setFiltersOpen((o) => !o)}
            aria-expanded={filtersOpen}
          >
            Filtres {activeCount > 0 && `(${activeCount})`}
          </button>
          <label className="sort-label">
            <span>Trier par</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)}>
              {(Object.keys(SORT_LABELS) as SortKey[]).map((k) => (
                <option key={k} value={k}>
                  {SORT_LABELS[k]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="catalog-layout">
          <aside className={`catalog-filters ${filtersOpen ? 'open' : ''}`}>
            <div className="filter-head">
              <span>Filtrer</span>
              {activeCount > 0 && (
                <button className="filter-reset" onClick={resetFilters}>
                  Réinitialiser
                </button>
              )}
            </div>

            <FilterGroup title="Forme">
              <div className="shape-grid">
                {SHAPES.map((s) => (
                  <button
                    key={s}
                    className={`shape-chip ${shape === s ? 'active' : ''}`}
                    onClick={() => setShape(shape === s ? '' : s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </FilterGroup>

            <FilterGroup title="Poids (carat)">
              <div className="range-row">
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Min"
                  value={caratMin}
                  onChange={(e) => setCaratMin(e.target.value)}
                  aria-label="Carat minimum"
                />
                <span>–</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Max"
                  value={caratMax}
                  onChange={(e) => setCaratMax(e.target.value)}
                  aria-label="Carat maximum"
                />
              </div>
            </FilterGroup>

            <FilterGroup title="Couleur">
              <div className="grade-grid">
                {Object.keys(COLOR_LABELS).map((c) => (
                  <button
                    key={c}
                    className={`grade-chip ${color === c ? 'active' : ''}`}
                    onClick={() => setColor(color === c ? '' : c)}
                    title={COLOR_LABELS[c]}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </FilterGroup>

            <FilterGroup title="Pureté">
              <div className="grade-grid">
                {Object.keys(CLARITY_LABELS).map((c) => (
                  <button
                    key={c}
                    className={`grade-chip ${clarity === c ? 'active' : ''}`}
                    onClick={() => setClarity(clarity === c ? '' : c)}
                    title={CLARITY_LABELS[c]}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </FilterGroup>

            <FilterGroup title="Taille (coupe)">
              <select value={cut} onChange={(e) => setCut(e.target.value)}>
                <option value="">Toutes</option>
                <option>Excellent</option>
                <option>Très bonne</option>
                <option>Bonne</option>
              </select>
            </FilterGroup>

            <FilterGroup title="Budget (€)">
              <div className="range-row">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  aria-label="Prix minimum"
                />
                <span>–</span>
                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  aria-label="Prix maximum"
                />
              </div>
            </FilterGroup>
          </aside>

          <div className="catalog-results">
            {loading ? (
              <div className="loading">
                <div className="spinner" />
                Chargement
              </div>
            ) : diamonds.length === 0 ? (
              <div className="empty">
                <h3>Aucun diamant ne correspond à ces critères</h3>
                <p>Élargissez votre budget ou réinitialisez les filtres.</p>
              </div>
            ) : (
              <>
                <p className="results-count">
                  {diamonds.length} pierre{diamonds.length !== 1 ? 's' : ''} trouvée
                  {diamonds.length !== 1 ? 's' : ''}
                </p>
                <div className="diamond-grid">
                  {diamonds.slice(0, visible).map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
                {visible < diamonds.length && (
                  <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                    <button
                      className="btn btn-outline"
                      onClick={() => setVisible((v) => v + PAGE_SIZE)}
                    >
                      Voir plus de diamants
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        <section className="section">
          <div className="section-head">
            <h2>Comment choisir ?</h2>
            <span className="sub">Les 4C, notre métier</span>
          </div>
          <div className="grid-3">
            {[
              ['Carat', 'Le poids de la pierre. Un carat pèse 0,20 g — mais la taille perçue dépend aussi de la coupe.'],
              ['Couleur', 'De D (incolore absolu, le plus rare) à Z. Plus la note est haute, plus la pierre est blanche.'],
              ['Pureté', 'FL (sans défaut) à SI (légères inclusions). Les inclusions sont le pouce de la pierre.'],
              ['Taille', 'La coupe révèle l’éclat : brillant, ovale, poire, princesse, émeraude, coussin.'],
            ].map(([t, d]) => (
              <div key={t} className="value-card">
                <div className="icon">◇</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="filter-group">
      <p className="filter-title">{title}</p>
      {children}
    </div>
  )
}
