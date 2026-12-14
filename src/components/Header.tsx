import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, ShoppingBag, Search, Gem } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div className={`flex items-center rounded-full border border-[#d7b56d]/60 overflow-hidden ${compact ? 'text-[11px]' : 'text-[11px]'}`}>
      {(['fr', 'en', 'it'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-3 py-1.5 uppercase tracking-[0.1em] transition-colors ${
            lang === l ? 'bg-[#d7b56d] text-[#071b12]' : 'text-stone-200 hover:text-[#e6ca8b]' 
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
    { to: '/philosophie', label: t('navPhilosophy') },
  ];

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-[#071b12]/[.97] backdrop-blur-xl border-b border-[#d7b56d]/25 shadow-[0_8px_30px_rgba(7,27,18,0.16)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-[76px] gap-3">
          <button
            className="lg:hidden p-2.5 -ml-2.5 text-[#f4e7c3] hover:text-white"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t('menu')}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="flex items-center gap-3 lg:flex-none group">
            <span className="w-10 h-10 border border-[#d7b56d] text-[#e6ca8b] hidden min-[400px]:flex items-center justify-center rotate-45 group-hover:bg-[#d7b56d]/10 transition-colors">
              <Gem size={20} strokeWidth={1.3} className="-rotate-45" />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[19px] sm:text-[23px] tracking-[0.18em] text-white uppercase">
                DIAM'VERO
              </span>
              <span className="block mt-1 text-[7px] sm:text-[8px] tracking-[0.3em] text-[#d7b56d] uppercase">
                Fine Jewelry
              </span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-7 mx-auto">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="relative text-[12px] uppercase tracking-[0.16em] text-stone-200 hover:text-[#e6ca8b] transition-colors whitespace-nowrap after:absolute after:-bottom-2 after:left-0 after:h-px after:w-0 after:bg-[#d7b56d] after:transition-all hover:after:w-full"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:block"><LanguageToggle /></div>
            <button
              onClick={() => navigate('/collection')}
              className="p-2.5 text-stone-200 hover:text-[#e6ca8b] transition-colors"
              aria-label={t('search')}
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button
              onClick={openCart}
              className="p-2.5 text-stone-200 hover:text-[#e6ca8b] transition-colors relative"
              aria-label={t('cart')}
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-[#d7b56d] text-[#071b12] text-[10px] font-medium rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden border-t border-[#d7b56d]/20 bg-[#0b2519] px-6 py-5 space-y-2 max-h-[calc(100dvh-77px)] overflow-y-auto">
            <div className="sm:hidden pb-3"><LanguageToggle /></div>
            {NAV_LINKS.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 text-sm uppercase tracking-[0.14em] text-stone-100 hover:text-[#e6ca8b]"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm uppercase tracking-[0.14em] text-stone-100 hover:text-[#e6ca8b]"
            >
              {t('navContact')}
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-xs uppercase tracking-[0.14em] text-stone-400"
            >
              Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
