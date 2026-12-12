import { Link } from 'react-router-dom'
import { formatPrice, type Product } from '../lib/supabase'

const CATEGORY_LABELS: Record<string, string> = {
  bague: 'Bague',
  collier: 'Collier',
  boucles: 'Boucles d’oreilles',
  bracelet: 'Bracelet',
}

export default function ProductCard({ product }: { product: Product }) {
  const specs = [
    product.carat ? `${product.carat} ct` : null,
    product.metal,
  ].filter(Boolean)

  return (
    <Link to={`/produit/${product.id}`} className="product-card">
      <div className="thumb">
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} loading="lazy" />
        ) : (
          <div className="placeholder">◇</div>
        )}
        {product.featured && <span className="badge">Sélection</span>}
        {product.certified && <span className="badge cert">Certifié</span>}
      </div>
      <div className="info">
        <span className="cat">{CATEGORY_LABELS[product.category] ?? product.category}</span>
        <h3>{product.name}</h3>
        {specs.length > 0 && <span className="specs">{specs.join(' · ')}</span>}
        {product.stock <= 0 ? (
          <span className="sold-out">Épuisé</span>
        ) : (
          <span className="price">{formatPrice(product.price)}</span>
        )}
      </div>
    </Link>
  )
}
