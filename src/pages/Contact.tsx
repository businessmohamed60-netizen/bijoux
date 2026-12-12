import { useState } from 'react'
import PageHero from '../components/PageHero'
import { supabase } from '../lib/supabase'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', body: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSending(true)
    const { error: err } = await supabase.from('messages').insert({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim() || null,
      body: form.body.trim(),
    })
    setSending(false)
    if (err) {
      setError("L'envoi a échoué. Réessayez ou écrivez-nous directement par email.")
      return
    }
    setSent(true)
  }

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Parlons de votre projet"
        text="Nos gemmologues vous répondent sous 24 h ouvrées, sans engagement."
        image="https://images.pexels.com/photos/37191575/pexels-photo-37191575.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <div className="page">
        <div className="contact-grid">
          <div className="contact-info reveal">
            <h2>La Maison</h2>
            <p>
              Située au cœur de Paris, la Maison reçoit sur rendez-vous pour des
              présentations privées de diamants et d’essais de bijoux.
            </p>
            <div className="row">
              <span className="k">Atelier</span>
              <span>12 place Vendôme, 75001 Paris</span>
            </div>
            <div className="row">
              <span className="k">Email</span>
              <span>bonjour@maisonbijoux.fr</span>
            </div>
            <div className="row">
              <span className="k">Téléphone</span>
              <span>+33 1 23 45 67 89</span>
            </div>
            <div className="row">
              <span className="k">Horaires</span>
              <span>Lundi – samedi, 10 h – 19 h</span>
            </div>
          </div>

          <div className="form-card reveal">
            <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: '1.4rem' }}>
              Écrivez-nous
            </h2>
            {sent ? (
              <div className="alert success">
                Merci ! Votre message a bien été envoyé. Nous vous répondrons sous 24 h.
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && <div className="alert error">{error}</div>}
                <div className="form-grid">
                  <div className="field">
                    <label htmlFor="c-name">Votre nom *</label>
                    <input
                      id="c-name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Votre email *</label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-subject">Sujet</label>
                    <input
                      id="c-subject"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      placeholder="Projet de bague de fiançailles, sur-mesure…"
                    />
                  </div>
                  <div className="field full">
                    <label htmlFor="c-body">Votre message *</label>
                    <textarea
                      id="c-body"
                      value={form.body}
                      onChange={(e) => setForm({ ...form, body: e.target.value })}
                      placeholder="Racontez-nous votre projet…"
                      required
                    />
                  </div>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-gold" disabled={sending}>
                    {sending ? 'Envoi…' : 'Envoyer le message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
