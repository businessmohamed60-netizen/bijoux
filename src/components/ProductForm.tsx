import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { CATEGORIES, SHAPES, METALS, COLORS, CLARITIES, CUT_GRADES, type ProductDraft } from '../lib/supabase'

type Props = {
  initial?: (ProductDraft & { id: string }) | null
  onDone: () => void
  onCancel: () => void
}

type FormState = {
  name: string
  category: string
  shape: string
  carat: string
  metal: string
  price: string
  description: string
  stock: string
  certified: boolean
  featured: boolean
  image_url: string
  color: string
  clarity: string
  cut_grade: string
}

const EMPTY: FormState = {
  name: '',
  category: 'bague',
  shape: '',
  carat: '',
  metal: '',
  price: '',
  description: '',
  stock: '1',
  certified: false,
  featured: false,
  image_url: '',
  color: '',
  clarity: '',
  cut_grade: '',
}

export default function ProductForm({ initial, onDone, onCancel }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY)
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name,
        category: initial.category,
        shape: initial.shape ?? '',
        carat: initial.carat != null ? String(initial.carat) : '',
        metal: initial.metal ?? '',
        price: String(initial.price),
        description: initial.description ?? '',
        stock: String(initial.stock),
        certified: initial.certified,
        featured: initial.featured,
        image_url: initial.image_url ?? '',
        color: initial.color ?? '',
        clarity: initial.clarity ?? '',
        cut_grade: initial.cut_grade ?? '',
      })
    } else {
      setForm(EMPTY)
    }
  }, [initial])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleUpload = async (file: File) => {
    setError(null)
    setUploading(true)
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg'
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error: upErr } = await supabase.storage
      .from('product-images')
      .upload(path, file, { contentType: file.type })
    setUploading(false)
    if (upErr) {
      setError("Échec de l'envoi de l'image. Réessayez.")
      return
    }
    const { data } = supabase.storage.from('product-images').getPublicUrl(path)
    set('image_url', data.publicUrl)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const price = parseFloat(form.price.replace(',', '.'))
    if (!form.name.trim() || isNaN(price) || price < 0) {
      setError('Le nom et un prix valide sont obligatoires.')
      return
    }

    const payload: ProductDraft = {
      name: form.name.trim(),
      category: form.category,
      shape: form.shape || null,
      carat: form.carat ? parseFloat(form.carat.replace(',', '.')) : null,
      metal: form.metal || null,
      price,
      description: form.description.trim() || null,
      image_url: form.image_url || null,
      certified: form.certified,
      featured: form.featured,
      stock: parseInt(form.stock, 10) || 0,
      color: form.color || null,
      clarity: form.clarity || null,
      cut_grade: form.cut_grade || null,
    }

    setSaving(true)
    const { error: err } = initial
      ? await supabase.from('products').update(payload).eq('id', initial.id)
      : await supabase.from('products').insert(payload)
    setSaving(false)

    if (err) {
      setError("L'enregistrement a échoué. Êtes-vous toujours connecté ?")
      return
    }
    onDone()
  }

  return (
    <form className="form-card reveal" onSubmit={handleSubmit}>
      <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '1.4rem' }}>
        {initial ? 'Modifier le produit' : 'Nouveau produit'}
      </h2>
      {error && <div className="alert error">{error}</div>}

      <div className="form-grid">
        <div className="field full">
          <label htmlFor="p-name">Nom du produit *</label>
          <input
            id="p-name"
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
            placeholder="Bague Solitaire Éclat"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="p-cat">Catégorie</label>
          <select id="p-cat" value={form.category} onChange={(e) => set('category', e.target.value)}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-shape">Taille de la pierre</label>
          <select id="p-shape" value={form.shape} onChange={(e) => set('shape', e.target.value)}>
            <option value="">—</option>
            {SHAPES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-carat">Carats</label>
          <input
            id="p-carat"
            type="number"
            step="0.01"
            min="0"
            value={form.carat}
            onChange={(e) => set('carat', e.target.value)}
            placeholder="1.25"
          />
        </div>

        <div className="field">
          <label htmlFor="p-metal">Métal</label>
          <select id="p-metal" value={form.metal} onChange={(e) => set('metal', e.target.value)}>
            <option value="">—</option>
            {METALS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-color">Couleur du diamant</label>
          <select id="p-color" value={form.color} onChange={(e) => set('color', e.target.value)}>
            <option value="">—</option>
            {COLORS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-clarity">Pureté</label>
          <select id="p-clarity" value={form.clarity} onChange={(e) => set('clarity', e.target.value)}>
            <option value="">—</option>
            {CLARITIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-cut">Qualité de taille</label>
          <select id="p-cut" value={form.cut_grade} onChange={(e) => set('cut_grade', e.target.value)}>
            <option value="">—</option>
            {CUT_GRADES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="p-price">Prix (€) *</label>
          <input
            id="p-price"
            type="number"
            step="0.01"
            min="0"
            value={form.price}
            onChange={(e) => set('price', e.target.value)}
            placeholder="2490"
            required
          />
        </div>

        <div className="field">
          <label htmlFor="p-stock">Stock</label>
          <input
            id="p-stock"
            type="number"
            min="0"
            value={form.stock}
            onChange={(e) => set('stock', e.target.value)}
          />
        </div>

        <div className="field full">
          <label htmlFor="p-desc">Description</label>
          <textarea
            id="p-desc"
            value={form.description}
            onChange={(e) => set('description', e.target.value)}
            placeholder="Décrivez la pièce, son style, ses particularités…"
          />
        </div>

        <div className="field">
          <label>Photo du produit</label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleUpload(file)
            }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            {form.image_url ? (
              <img
                src={form.image_url}
                alt="Aperçu"
                style={{ width: 64, height: 64, objectFit: 'cover', border: '1px solid var(--line)' }}
              />
            ) : (
              <div
                style={{
                  width: 64,
                  height: 64,
                  border: '1px dashed var(--line)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--line)',
                }}
              >
                ◇
              </div>
            )}
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
              >
                {uploading ? 'Envoi…' : 'Choisir une image'}
              </button>
              {form.image_url && (
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => set('image_url', '')}
                >
                  Retirer
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="field">
          <label>Options</label>
          <div className="checkbox-row">
            <input
              id="p-cert"
              type="checkbox"
              checked={form.certified}
              onChange={(e) => set('certified', e.target.checked)}
            />
            <span>Pierre certifiée</span>
          </div>
          <div className="checkbox-row">
            <input
              id="p-feat"
              type="checkbox"
              checked={form.featured}
              onChange={(e) => set('featured', e.target.checked)}
            />
            <span>Afficher dans « Notre sélection »</span>
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-gold" disabled={saving || uploading}>
          {saving ? 'Enregistrement…' : initial ? 'Enregistrer les modifications' : 'Ajouter le produit'}
        </button>
        <button type="button" className="btn btn-outline" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  )
}
