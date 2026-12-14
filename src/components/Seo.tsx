import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { fetchDiamond } from '@/lib/api';

const PAGES: Record<string, [string, string, string, string]> = {
  '/': ['Diamants de laboratoire certifiés', 'Diamants de laboratoire certifiés et joaillerie sur mesure DIAM’VERO.', 'Certified lab-grown diamonds', 'Certified lab-grown diamonds and bespoke jewellery by DIAM’VERO.'],
  '/collection': ['Collection de diamants certifiés', 'Choisissez votre diamant de laboratoire par forme, couleur, carat et prix.', 'Certified diamond collection', 'Choose your lab-grown diamond by shape, colour, carat and price.'],
  '/creer-votre-bijou': ['Créer votre bijou sur mesure', 'Composez une bague ou un bijou autour du diamant de votre choix.', 'Design your own jewellery', 'Design a ring or jewel around the diamond you choose.'],
  '/guide': ['Guide du diamant : les 4C', 'Comprendre la taille, la couleur, la pureté et le carat.', 'Diamond guide: the 4Cs', 'Understand cut, colour, clarity and carat.'],
  '/journal': ['Journal du diamant', 'Conseils et articles DIAM’VERO sur les diamants et les bijoux.', 'Diamond journal', 'DIAM’VERO advice and articles on diamonds and jewellery.'],
  '/philosophie': ['Notre philosophie', 'La vision de la maison DIAM’VERO.', 'Our philosophy', 'The vision behind DIAM’VERO.'],
  '/faq': ['Questions fréquentes', 'Réponses sur les diamants de laboratoire, la certification et la commande.', 'Frequently asked questions', 'Answers on lab-grown diamonds, certification and ordering.'],
  '/contact': ['Contact', 'Contactez la maison DIAM’VERO.', 'Contact', 'Get in touch with DIAM’VERO.'],
};

function tag(selector: string, create: string, attrs: Record<string, string>) {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(create));
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function apply(title: string, description: string, noindex: boolean) {
  const url = window.location.origin + window.location.pathname;
  document.title = `${title} | DIAM’VERO`;
  tag('meta[name="description"]', 'meta', { name: 'description', content: description });
  tag('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex' : 'index,follow' });
  tag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
  tag('meta[property="og:title"]', 'meta', { property: 'og:title', content: document.title });
  tag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
  tag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
}

export function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    let cancelled = false;
    const en = lang === 'en';
    document.documentElement.lang = lang;
    const path = pathname.replace(/(.)\/$/, '$1');
    if (path.startsWith('/diamond/')) {
      fetchDiamond(decodeURIComponent(path.slice(9))).then((d) => {
        if (cancelled) return;
        if (!d) return apply('Diamant introuvable', '', true);
        const name = (en && d.name_en) || d.name;
        apply(name, ((en && d.description_en) || d.description || name).slice(0, 155), false);
      }).catch(() => {});
    } else {
      const p = PAGES[path];
      if (p) apply(en ? p[2] : p[0], en ? p[3] : p[1], false);
      else apply(path === '/admin' ? 'Administration' : 'Page introuvable', '', true);
    }
    return () => { cancelled = true; };
  }, [pathname, lang]);

  return null;
}
