import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, Gem } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center rounded-full border border-stone-300 overflow-hidden ${compact ? 'text-[11px]' : 'text-[11px]'}`}>
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 uppercase tracking-[0.1em] transition-colors ${
            lang === l ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, openCart } = useCart();
  const { t } = useT();
  const navigate = useNavigate();

  const NAV_LINKS = [
    { to: '/collection?activeTab=Colorless', label: t('navColorless') },
    { to: '/collection', label: t('navFancy') },
    { to: '/creer-votre-bijou', label: t('navCreate') },
    { to: '/guide', label: t('navGuides') },
    { to: '/journal', label: t('navJournal') },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#faf8f5]/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 gap-3">
          <button
            className="lg:hidden p-2 -ml-2 text-stone-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t('menu')}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-3 lg:flex-none">
            <span className="w-9 h-9 rounded-full border border-stone-400 text-stone-700 flex items-center justify-center">
              <Gem size={19} strokeWidth={1.2} />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[19px] sm:text-[22px] tracking-[0.19em] text-stone-900 uppercase">
                CASA D’ORO
              </span>
              <span className="block mt-1 text-[7px] sm:text-[8px] tracking-[0.28em] text-stone-500 uppercase">
                Italian Luxury Jewelry
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-7 mx-auto">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-[13px] uppercase tracking-[0.14em] text-stone-600 hover:text-stone-900 transition-colors whitespace-nowrap"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <LanguageToggle />
            <button
              onClick={() => navigate('/collection')}
              className="p-2 text-stone-700 hover:text-stone-900 transition-colors"
              aria-label={t('search')}
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              className="p-2 text-stone-700 hover:text-stone-900 transition-colors relative"
              aria-label={t('cart')}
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
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="block text-sm uppercase tracking-[0.14em] text-stone-700"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-[0.14em] text-stone-700"
            >
              {t('navContact')}
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block text-xs uppercase tracking-[0.14em] text-stone-400"
            >
              Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
