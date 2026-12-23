import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';
import { InstallLink } from '@/components/InstallApp';
import { useT } from '@/lib/useT';

export function Footer() {
  const { t } = useT();

  return (
    <footer className="bg-stone-900 text-stone-300 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <img src="/logo-diamvero.webp" alt="DIAM'VERO Fine Jewelry" width={640} height={330} loading="lazy" className="w-52 h-auto rounded-md mb-4" />
          <p className="text-sm leading-relaxed text-stone-400">{t('footerTagline')}</p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-4">
            {t('footerCollections')}
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/collection?activeTab=Colorless" className="hover:text-white transition-colors">{t('fColorless')}</Link></li>
            <li><Link to="/collection" className="hover:text-white transition-colors">{t('fFancy')}</Link></li>
            <li><Link to="/collection?colors=Yellow" className="hover:text-white transition-colors">{t('fYellows')}</Link></li>
            <li><Link to="/collection?colors=Pink" className="hover:text-white transition-colors">{t('fPinks')}</Link></li>
            <li><Link to="/collection?colors=Brown,Black" className="hover:text-white transition-colors">{t('fBrowns')}</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-4">
            {t('footerInfo')}
          </p>
          <ul className="space-y-2 text-sm">
            <li><Link to="/studio" className="hover:text-white transition-colors">Studio 3D</Link></li>
            <li><Link to="/creer-votre-bijou" className="hover:text-white transition-colors">{t('fCreate')}</Link></li>
            <li><Link to="/guide" className="hover:text-white transition-colors">{t('fGuide')}</Link></li>
            <li><Link to="/guide#certification" className="hover:text-white transition-colors">{t('fCert')}</Link></li>
            <li><Link to="/journal" className="hover:text-white transition-colors">{t('fJournal')}</Link></li>
            <li><Link to="/devenir-marchand" className="hover:text-white transition-colors">{t('navMerchant')}</Link></li>
            <li><Link to="/faq" className="hover:text-white transition-colors">{t('fFaq')}</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">{t('fContact')}</Link></li>
            <li><InstallLink className="text-[#d7b56d] hover:text-white transition-colors" /></li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-4">
            {t('footerContactTitle')}
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={15} className="text-stone-500" />
              <a href="mailto:contact@diamvero.com" className="hover:text-white transition-colors">support@diamvero.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-stone-500" />
              <span>+33 (0)1 84 60 12 47</span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-stone-500 mt-0.5" />
              <span>Via della Spiga 18, 20121 Milano, Italia</span>
            </li>
          </ul>
          <div className="flex items-center gap-4 mt-5">
            <a href="#" aria-label="Instagram" className="text-stone-400 hover:text-white transition-colors"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook" className="text-stone-400 hover:text-white transition-colors"><Facebook size={18} /></a>
            <a href="#" aria-label="YouTube" className="text-stone-400 hover:text-white transition-colors"><Youtube size={18} /></a>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] tracking-[0.14em] uppercase text-stone-500">
          <p>© 2026 DIAM'VERO · {t('fRights')}</p>
          <p>{t('fLegal')}</p>
        </div>
      </div>
    </footer>
  );
}
