import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'

const NAV = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/diamants', label: 'Diamants' },
  { to: '/bijoux', label: 'Bijoux' },
  { to: '/sur-mesure', label: 'Sur-mesure' },
  { to: '/la-maison', label: 'La Maison' },
  { to: '/guide', label: 'Guide des 4C' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <>
      <header className="site-header">
        <div className="topbar">
          <span>Pierre certifiées IGI &amp; GIA</span>
          <span className="topbar-dot">◇</span>
          <span>Livraison assurée offerte</span>
          <span className="topbar-dot">◇</span>
          <span>Paiement en plusieurs fois</span>
        </div>
        <div className="site-header-inner">
          <button
            className={`burger ${menuOpen ? 'open' : ''}`}
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
          <NavLink to="/" className="brand">
            Maison <span>Bijoux</span>
          </NavLink>
          <div className="header-side">
            <NavLink to="/admin" className="btn btn-outline btn-sm">
              Espace admin
            </NavLink>
          </div>
        </div>
        <nav className={`site-nav ${menuOpen ? 'open' : ''}`}>
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="site-footer-inner">
          <p>© 2026 Maison Bijoux — Tous droits réservés</p>
          <p>Pierres certifiées · Livraison assurée · Paiement sécurisé</p>
        </div>
      </footer>
    </>
  )
}
