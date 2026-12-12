import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { supabase, formatPrice, type Product } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const CATEGORY_LABELS: Record<string, string> = {
  bague: 'Bague',
  collier: 'Collier',
  boucles: 'Boucles d’oreilles',
  bracelet: 'Bracelet',
}

export default function ProductPage() {
  const { id } = useParams<{ id: string }>()
  const [product, setProduct] = useState<Product | null>(null)
  const [related, setRelated] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => {
        if (!data) {
          setNotFound(true)
        } else {
          setProduct(data)
          supabase
            .from('products')
            .select('*')
            .eq('category', data.category)
            .neq('id', data.id)
            .limit(4)
            .then(({ data: rel }) => setRelated(rel ?? []))
        }
        setLoading(false)
      })
  }, [id])

  if (loading) {
    return (
      <div className="page">
        <div className="loading">
          <div className="spinner" />
          Chargement
        </div>
      </div>
    )
  }

  if (notFound || !product) {
    return (
      <div className="page">
        <div className="empty">
          <h3>Produit introuvable</h3>
          <p>
            <Link to="/">Retour à la boutique</Link>
          </p>
        </div>
      </div>
    )
  }

  const specs: Array<[string, string]> = []
  if (product.category) specs.push(['Catégorie', CATEGORY_LABELS[product.category] ?? product.category])
  if (product.shape) specs.push(['Taille de la pierre', product.shape])
  if (product.carat) specs.push(['Poids', `${product.carat} carats`])
  if (product.color) specs.push(['Couleur', product.color])
  if (product.clarity) specs.push(['Pureté', product.clarity])
  if (product.cut_grade) specs.push(['Taille', product.cut_grade])
  if (product.metal) specs.push(['Métal', product.metal])
  specs.push(['Disponibilité', product.stock > 0 ? `${product.stock} en stock` : 'Épuisé'])
  specs.push(['Certificat', product.certified ? 'Oui — pierre certifiée' : 'Non'])

  return (
    <div className="page">
      <Link to="/" className="back-link">
        ← Retour à la boutique
      </Link>
      <div className="detail reveal">
        <div className="image">
          {product.image_url ? (
            <img src={product.image_url} alt={product.name} />
          ) : (
            <div className="placeholder">◇</div>
          )}
        </div>
        <div>
          <span className="cat" style={{ color: 'var(--gold)', fontFamily: "'Jost', sans-serif", fontSize: '0.78rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
          <h1>{product.name}</h1>
          {product.description && <p style={{ color: 'var(--muted)', fontSize: '1.05rem' }}>{product.description}</p>}
          <div className="price">{formatPrice(product.price)}</div>
          <table className="spec-table">
            <tbody>
              {specs.map(([label, value]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {product.certified && (
            <span className="badge cert" style={{ position: 'static', display: 'inline-block' }}>
              Certifié
            </span>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>Dans le même esprit</h2>
          </div>
          <div className="product-grid">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
