import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase, type Product } from '../lib/supabase'
import ProductCard from '../components/ProductCard'

const HERO_IMAGE =
  'https://images.pexels.com/photos/11504786/pexels-photo-11504786.jpeg?auto=compress&cs=tinysrgb&w=1920'

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) setError('Impossible de charger les produits.')
        else setProducts(data ?? [])
        setLoading(false)
      })
  }, [])

  const featured = products.filter((p) => p.featured).slice(0, 4)

  return (
    <main>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${HERO_IMAGE})` }} />
        <div className="hero-content">
          <p className="hero-kicker">Haute Joaillerie</p>
          <h1>L'éclat d'un diamant, sans le prix du détaillant</h1>
          <p>
            Des diamants certifiés et des métaux précieux, sélectionnés à la source et
            proposés en toute transparence.
          </p>
          <div className="hero-actions">
            <Link to="/#collection" className="btn btn-gold">
              Découvrir la collection
            </Link>
            <Link to="/admin" className="btn btn-outline">
              Espace admin
            </Link>
          </div>
        </div>
      </section>

      <section className="trust-bar">
        <div className="trust-bar-inner">
          <div className="trust-item">
            <div className="icon">◇</div>
            <div>
              <h3>Diamants certifiés</h3>
              <p>Chaque pierre est accompagnée de son certificat</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon">✦</div>
            <div>
              <h3>Taille experte</h3>
              <p>Un savoir-faire artisanal transmis de génération en génération</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon">❖</div>
            <div>
              <h3>Transparence totale</h3>
              <p>Des prix justes, sans intermédiaires superflus</p>
            </div>
          </div>
          <div className="trust-item">
            <div className="icon">◈</div>
            <div>
              <h3>Livraison assurée</h3>
              <p>Expédition sécurisée et assurée dans le monde entier</p>
            </div>
          </div>
        </div>
      </section>

      <div className="page">
        {featured.length > 0 && (
          <section className="section reveal" id="selection">
            <div className="section-head">
              <h2>Notre sélection</h2>
              <span className="sub">Coups de cœur de la maison</span>
            </div>
            <div className="product-grid">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        <section className="section reveal" id="collection">
          <div className="section-head">
            <h2>La collection</h2>
            <span className="sub">{products.length} pièces</span>
          </div>
          {loading ? (
            <div className="loading">
              <div className="spinner" />
              Chargement
            </div>
          ) : error ? (
            <div className="alert error">{error}</div>
          ) : products.length === 0 ? (
            <div className="empty">
              <h3>Aucun produit pour le moment</h3>
              <p>
                Ajoutez votre première pièce depuis le <Link to="/admin">panneau admin</Link>.
              </p>
            </div>
          ) : (
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

