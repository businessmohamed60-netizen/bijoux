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

export default function Diamonds() {
  const [all, setAll] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [visible, setVisible] = useState(PAGE_SIZE)

  const [shape, setShape] = useState('')
  const [caratMin, setCaratMin] = useState('')
  const [caratMax, setCaratMax] = useState('')
  const [color, setColor] = useState('')
  const [clarity, setClarity] = useState('')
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

  const diamonds = useMemo(() => {
    return all
      .filter((p) => p.category === 'bague')
      .filter((p) => (shape ? p.shape === shape : true))
      .filter((p) => (caratMin ? (p.carat ?? 0) >= parseFloat(caratMin) : true))
      .filter((p) => (caratMax ? (p.carat ?? 0) <= parseFloat(caratMax) : true))
      .filter((p) => (color ? p.color === color : true))
      .filter((p) => (clarity ? p.clarity === clarity : true))
      .filter((p) => (priceMin ? p.price >= parseFloat(priceMin) : true))
      .filter((p) => (priceMax ? p.price <= parseFloat(priceMax) : true))
  }, [all, shape, caratMin, caratMax, color, clarity, priceMin, priceMax])

  const hasFilters = shape || caratMin || caratMax || color || clarity || priceMin || priceMax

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
        <div className="filters">
          <select value={shape} onChange={(e) => setShape(e.target.value)} aria-label="Forme">
            <option value="">Toutes les formes</option>
            {SHAPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <select value={caratMin} onChange={(e) => setCaratMin(e.target.value)} aria-label="Carat minimum">
            <option value="">Carat min</option>
            {[0.5, 1, 1.5, 2, 3].map((c) => (
              <option key={c} value={c}>
                {c} ct et +
              </option>
            ))}
          </select>
          <select value={caratMax} onChange={(e) => setCaratMax(e.target.value)} aria-label="Carat maximum">
            <option value="">Carat max</option>
            {[1, 1.5, 2, 3, 5].map((c) => (
              <option key={c} value={c}>
                jusqu'à {c} ct
              </option>
            ))}
          </select>
          <select value={color} onChange={(e) => setColor(e.target.value)} aria-label="Couleur">
            <option value="">Couleur (toutes)</option>
            {Object.entries(COLOR_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
          <select value={clarity} onChange={(e) => setClarity(e.target.value)} aria-label="Pureté">
            <option value="">Pureté (toutes)</option>
            {Object.keys(CLARITY_LABELS).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
          <div className="price-range">
            <input
              type="number"
              placeholder="Prix min €"
              value={priceMin}
              onChange={(e) => setPriceMin(e.target.value)}
              aria-label="Prix minimum"
            />
            <span style={{ color: 'var(--muted)' }}>–</span>
            <input
              type="number"
              placeholder="Prix max €"
              value={priceMax}
              onChange={(e) => setPriceMax(e.target.value)}
              aria-label="Prix maximum"
            />
          </div>
          {hasFilters && (
            <button
              className="btn btn-outline btn-sm"
              onClick={() => {
                setShape('')
                setCaratMin('')
                setCaratMax('')
                setColor('')
                setClarity('')
                setPriceMin('')
                setPriceMax('')
              }}
            >
              Réinitialiser
            </button>
          )}
          <span className="count">{diamonds.length} pierre{diamonds.length !== 1 ? 's' : ''}</span>
        </div>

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
            <div className="diamond-grid">
              {diamonds.slice(0, visible).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {visible < diamonds.length && (
              <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
                <button className="btn btn-outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                  Voir plus de diamants
                </button>
              </div>
            )}
          </>
        )}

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
