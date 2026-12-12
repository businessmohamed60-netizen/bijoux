import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, formatPrice, type Product } from '../lib/supabase'
import ProductForm from '../components/ProductForm'

type Editing = Product | null

export default function Admin() {
  const navigate = useNavigate()
  const [session, setSession] = useState<boolean | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState<Editing>(null)
  const [showForm, setShowForm] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const loadProducts = async () => {
    const { data } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false })
    setProducts(data ?? [])
    setLoading(false)
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setSession(true)
        loadProducts()
      } else {
        setSession(false)
      }
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) navigate('/admin/login')
    })
    return () => sub.subscription.unsubscribe()
  }, [navigate])

  const handleDelete = async (product: Product) => {
    if (!window.confirm(`Supprimer « ${product.name} » ? Cette action est définitive.`)) return
    const { error } = await supabase.from('products').delete().eq('id', product.id)
    if (error) {
      setNotice('La suppression a échoué.')
      return
    }
    setNotice(`« ${product.name} » a été supprimé.`)
    loadProducts()
  }

  if (session === null || (session && loading)) {
    return (
      <div className="page">
        <div className="loading">
          <div className="spinner" />
          Chargement
        </div>
      </div>
    )
  }

  if (!session) {
    navigate('/admin/login')
    return null
  }

  return (
    <div className="page">
      <div className="admin-bar reveal">
        <h1>Panneau d'administration</h1>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {!showForm && (
            <button
              className="btn btn-gold"
              onClick={() => {
                setEditing(null)
                setShowForm(true)
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
            >
              + Ajouter un produit
            </button>
          )}
          <button
            className="btn btn-outline"
            onClick={async () => {
              await supabase.auth.signOut()
              navigate('/admin/login')
            }}
          >
            Déconnexion
          </button>
        </div>
      </div>

      {notice && (
        <div className="alert success" style={{ maxWidth: 760 }}>
          {notice}
        </div>
      )}

      {showForm && (
        <ProductForm
          initial={editing}
          onDone={() => {
            setShowForm(false)
            setEditing(null)
            setNotice(editing ? 'Produit mis à jour.' : 'Produit ajouté.')
            loadProducts()
          }}
          onCancel={() => {
            setShowForm(false)
            setEditing(null)
          }}
        />
      )}

      <div className="admin-table-wrap reveal">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Catégorie</th>
              <th>Prix</th>
              <th>Stock</th>
              <th>Options</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '3rem 1rem', color: 'var(--muted)' }}>
                  Aucun produit. Cliquez sur « Ajouter un produit » pour commencer.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                      {p.image_url ? (
                        <img src={p.image_url} alt="" className="cell-thumb" />
                      ) : (
                        <div className="cell-thumb" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--line)' }}>
                          ◇
                        </div>
                      )}
                      <strong>{p.name}</strong>
                    </div>
                  </td>
                  <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                  <td className="cell-price">{formatPrice(p.price)}</td>
                  <td>{p.stock > 0 ? p.stock : 'Épuisé'}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      {p.featured && <span className="pill on">Sélection</span>}
                      {p.certified && <span className="pill on">Certifié</span>}
                      {!p.featured && !p.certified && <span className="pill">—</span>}
                    </div>
                  </td>
                  <td>
                    <div className="cell-actions">
                      <button
                        className="btn btn-outline btn-sm"
                        onClick={() => {
                          setEditing(p)
                          setShowForm(true)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        Modifier
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(p)}>
                        Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
