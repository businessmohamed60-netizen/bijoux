import { useEffect, useMemo, useState } from 'react'
import { supabase, CATEGORIES, type Product } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const CATEGORY_LABELS: Record<string, string> = {
  bague: 'Bagues',
  collier: 'Colliers',
  boucles: 'Boucles d’oreilles',
  bracelet: 'Bracelets',
}

export default function Jewelry() {
  const [all, setAll] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('')

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .then(({ data }) => {
        setAll(data ?? [])
        setLoading(false)
      })
  }, [])

  const jewelry = useMemo(
    () => all.filter((p) => (category ? p.category === category : true)),
    [all, category],
  )

  return (
    <>
      <section className="page-hero">
        <div
          className="hero-bg"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/29503018/pexels-photo-29503018.jpeg?auto=compress&cs=tinysrgb&w=1600)',
          }}
        />
        <div className="hero-content">
          <p className="hero-kicker">Bijoux</p>
          <h1>La collection</h1>
          <p>
            Bagues, colliers, boucles d’oreilles et bracelets — des pièces d’exception
            pensées pour traverser le temps.
          </p>
        </div>
      </section>

      <div className="page">
        <div className="filters">
          {['', ...CATEGORIES].map((c) => (
            <button
              key={c || 'all'}
              className={`btn btn-sm ${category === c ? 'btn-gold' : 'btn-outline'}`}
              onClick={() => setCategory(c)}
            >
              {c === '' ? 'Tout voir' : CATEGORY_LABELS[c]}
            </button>
          ))}
          <span className="count">
            {jewelry.length} pièce{jewelry.length !== 1 ? 's' : ''}
          </span>
        </div>

        {loading ? (
          <div className="loading">
            <div className="spinner" />
            Chargement
          </div>
        ) : jewelry.length === 0 ? (
          <div className="empty">
            <h3>Aucune pièce dans cette catégorie</h3>
            <p>Revenez bientôt, la collection s’étoile au fil des saisons.</p>
          </div>
        ) : (
          <div className="product-grid">
            {jewelry.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
