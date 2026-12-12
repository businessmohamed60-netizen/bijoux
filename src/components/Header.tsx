import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { useCart } from '@/lib/cart';

const NAV_LINKS = [
  { to: '/collection?activeTab=Colorless', label: 'Incolores' },
  { to: '/collection', label: 'Fancy Color' },
  { to: '/creer-votre-bijou', label: 'Créer votre bijou' },
  { to: '/guide', label: 'Nos Guides' },
  { to: '/journal', label: 'Le Journal' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-stone-900 text-stone-200 text-[11px] tracking-[0.18em] uppercase text-center py-2 px-4">
        Livraison sécurisée et assurée dans l'UE · 14 jours pour changer d'avis
      </div>
      <div className="bg-[#faf8f5]/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <button
            className="lg:hidden p-2 -ml-2 text-stone-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-2 lg:flex-none">
            <span className="font-serif text-2xl tracking-[0.25em] text-stone-900 uppercase">
              Maison&nbsp;Lumière
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-8 mx-auto">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="text-[13px] uppercase tracking-[0.14em] text-stone-600 hover:text-stone-900 transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to="/contact"
              className="hidden md:inline-block text-xs uppercase tracking-[0.14em] text-stone-600 hover:text-stone-900 transition-colors mr-2"
            >
              Contact
            </Link>
            <button
              onClick={() => navigate('/collection')}
              className="p-2 text-stone-700 hover:text-stone-900 transition-colors"
              aria-label="Rechercher"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              className="p-2 text-stone-700 hover:text-stone-900 transition-colors relative"
              aria-label="Panier"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-stone-900 text-white text-[10px] rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden border-t border-stone-200 bg-[#faf8f5] px-6 py-4 space-y-4">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="block text-sm uppercase tracking-[0.14em] text-stone-700"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
