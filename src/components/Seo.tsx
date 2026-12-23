import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang, tr, type Lang } from '@/lib/i18n';
import { fetchDiamond } from '@/lib/api';

type Pair = { fr: [string, string]; en: [string, string]; it: [string, string] };

const PAGES: Record<string, Pair> = {
  '/': {
    fr: ['Diamants de laboratoire certifiés', 'Diamants de laboratoire certifiés et joaillerie sur mesure DIAM’VERO.'],
    en: ['Certified lab-grown diamonds', 'Certified lab-grown diamonds and bespoke jewellery by DIAM’VERO.'],
    it: ['Diamanti da laboratorio certificati', 'Diamanti da laboratorio certificati e gioielleria su misura DIAM’VERO.'],
  },
  '/collection': {
    fr: ['Collection de diamants certifiés', 'Choisissez votre diamant de laboratoire par forme, couleur, carat et prix.'],
    en: ['Certified diamond collection', 'Choose your lab-grown diamond by shape, colour, carat and price.'],
    it: ['Collezione di diamanti certificati', 'Scegliete il vostro diamante da laboratorio per forma, colore, carato e prezzo.'],
  },
  '/creer-votre-bijou': {
    fr: ['Créer votre bijou sur mesure', 'Composez une bague ou un bijou autour du diamant de votre choix.'],
    en: ['Design your own jewellery', 'Design a ring or jewel around the diamond you choose.'],
    it: ['Create il vostro gioiello su misura', 'Componete un anello o un gioiello attorno al diamante che scegliete.'],
  },
  '/studio': {
    fr: ['Studio de création de bague en 3D', 'Composez votre bague en 3D autour d’un diamant DIAM’VERO et demandez un devis.'],
    en: ['3D ring design studio', 'Design your ring in 3D around a DIAM’VERO diamond and request a quote.'],
    it: ['Studio 3D per il tuo anello', 'Componi il tuo anello in 3D attorno a un diamante DIAM’VERO e richiedi un preventivo.'],
  },
  '/guide': {
    fr: ['Guide du diamant : les 4C', 'Comprendre la taille, la couleur, la pureté et le carat.'],
    en: ['Diamond guide: the 4Cs', 'Understand cut, colour, clarity and carat.'],
    it: ['Guida al diamante: le 4C', 'Capire taglio, colore, purezza e carato.'],
  },
  '/journal': {
    fr: ['Journal du diamant', 'Conseils et articles DIAM’VERO sur les diamants et les bijoux.'],
    en: ['Diamond journal', 'DIAM’VERO advice and articles on diamonds and jewellery.'],
    it: ['Journal del diamante', 'Consigli e articoli DIAM’VERO su diamanti e gioielli.'],
  },
  '/philosophie': {
    fr: ['Notre philosophie', 'La vision de la maison DIAM’VERO.'],
    en: ['Our philosophy', 'The vision behind DIAM’VERO.'],
    it: ['La nostra filosofia', 'La visione della maison DIAM’VERO.'],
  },
  '/devenir-marchand': {
    fr: ['Devenez marchand de diamants', 'Programme marchands DIAM’VERO : simulez votre remise et candidatez.'],
    en: ['Become a diamond merchant', 'DIAM’VERO merchant program: simulate your discount and apply.'],
    it: ['Diventa mercante di diamanti', 'Programma mercanti DIAM’VERO: simula lo sconto e candidati.'],
  },
  '/faq': {
    fr: ['Questions fréquentes', 'Réponses sur les diamants de laboratoire, la certification et la commande.'],
    en: ['Frequently asked questions', 'Answers on lab-grown diamonds, certification and ordering.'],
    it: ['Domande frequenti', 'Risposte su diamanti da laboratorio, certificazione e ordini.'],
  },
  '/contact': {
    fr: ['Contact', 'Contactez la maison DIAM’VERO.'],
    en: ['Contact', 'Get in touch with DIAM’VERO.'],
    it: ['Contatti', 'Contattate la maison DIAM’VERO.'],
  },
};

// Pages privées ou transactionnelles : jamais indexées
const NOINDEX: Record<string, string> = { '/admin': 'Administration', '/commander': 'Commande' };

const OG_LOCALE: Record<Lang, string> = { fr: 'fr_FR', en: 'en_GB', it: 'it_IT' };
const SITE = 'DIAM’VERO';

function tag(selector: string, create: string, attrs: Record<string, string>) {
  const el = document.head.querySelector(selector) ?? document.head.appendChild(document.createElement(create));
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function jsonLd(id: string, data: unknown) {
  const sel = `script[data-seo="${id}"]`;
  let el = document.head.querySelector(sel);
  if (!data) {
    el?.remove();
    return;
  }
  if (!el) {
    el = document.head.appendChild(document.createElement('script'));
    el.setAttribute('type', 'application/ld+json');
    el.setAttribute('data-seo', id);
  }
  el.textContent = JSON.stringify(data);
}

function absolute(src: string | null | undefined) {
  if (!src) return window.location.origin + '/bijoux-diamvero.webp';
  return /^https?:\/\//i.test(src) ? src : window.location.origin + (src.startsWith('/') ? src : '/' + src);
}

function apply(opts: { title: string; description: string; noindex: boolean; lang: Lang; image?: string | null; type?: string }) {
  const { title, description, noindex, lang } = opts;
  const url = window.location.origin + window.location.pathname;
  const image = absolute(opts.image);
  document.title = `${title} | ${SITE}`;
  tag('meta[name="description"]', 'meta', { name: 'description', content: description });
  tag('meta[name="robots"]', 'meta', {
    name: 'robots',
    content: noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large,max-snippet:-1',
  });
  tag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });
  tag('meta[property="og:type"]', 'meta', { property: 'og:type', content: opts.type ?? 'website' });
  tag('meta[property="og:site_name"]', 'meta', { property: 'og:site_name', content: SITE });
  tag('meta[property="og:locale"]', 'meta', { property: 'og:locale', content: OG_LOCALE[lang] });
  tag('meta[property="og:title"]', 'meta', { property: 'og:title', content: document.title });
  tag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
  tag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
  tag('meta[property="og:image"]', 'meta', { property: 'og:image', content: image });
  tag('meta[name="twitter:card"]', 'meta', { name: 'twitter:card', content: 'summary_large_image' });
  tag('meta[name="twitter:title"]', 'meta', { name: 'twitter:title', content: document.title });
  tag('meta[name="twitter:description"]', 'meta', { name: 'twitter:description', content: description });
  tag('meta[name="twitter:image"]', 'meta', { name: 'twitter:image', content: image });
}

function structured(path: string, title: string, lang: Lang) {
  const origin = window.location.origin;
  jsonLd('org', {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': origin + '/#organization',
        name: SITE,
        url: origin + '/',
        logo: origin + '/android-chrome-512x512.png',
        description: PAGES['/'][lang][1],
        areaServed: 'Worldwide',
      },
      {
        '@type': 'WebSite',
        '@id': origin + '/#website',
        url: origin + '/',
        name: SITE,
        inLanguage: lang,
        publisher: { '@id': origin + '/#organization' },
      },
    ],
  });

  if (path === '/' || NOINDEX[path]) {
    jsonLd('breadcrumb', null);
  } else {
    jsonLd('breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE, item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: title, item: origin + path },
      ],
    });
  }

  if (path === '/faq') {
    const items = [];
    for (let i = 1; i <= 10; i++) {
      const q = tr(lang, `faqQ${i}`);
      const a = tr(lang, `faqA${i}`);
      if (q !== `faqQ${i}` && a !== `faqA${i}`) {
        items.push({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } });
      }
    }
    jsonLd('faq', items.length ? { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items } : null);
  } else {
    jsonLd('faq', null);
  }
}

export function Seo() {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    let cancelled = false;
    document.documentElement.lang = lang;
    const path = pathname.replace(/(.)\/$/, '$1');
    jsonLd('product', null);

    if (path.startsWith('/diamond/')) {
      fetchDiamond(decodeURIComponent(path.slice(9))).then((d) => {
        if (cancelled) return;
        if (!d) {
          apply({ title: 'Diamant introuvable', description: '', noindex: true, lang });
          structured(path, 'Diamant introuvable', lang);
          jsonLd('breadcrumb', null);
          return;
        }
        const name = (lang === 'en' && d.name_en) || d.name;
        const desc = ((lang === 'en' && d.description_en) || d.description || name).slice(0, 155);
        apply({ title: name, description: desc, noindex: false, lang, image: d.image_url, type: 'product' });
        structured(path, name, lang);
        const origin = window.location.origin;
        jsonLd('breadcrumb', {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: SITE, item: origin + '/' },
            { '@type': 'ListItem', position: 2, name: PAGES['/collection'][lang][0], item: origin + '/collection' },
            { '@type': 'ListItem', position: 3, name, item: origin + path },
          ],
        });
        jsonLd('product', {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name,
          sku: d.stock_id,
          description: desc,
          image: absolute(d.image_url),
          brand: { '@type': 'Brand', name: SITE },
          offers: {
            '@type': 'Offer',
            url: origin + path,
            priceCurrency: 'USD',
            price: Math.round(d.price_eur),
            availability: 'https://schema.org/' + (d.status === 'available' ? 'InStock' : 'OutOfStock'),
          },
        });
      }).catch(() => {});
    } else if (NOINDEX[path]) {
      apply({ title: NOINDEX[path], description: '', noindex: true, lang });
      structured(path, NOINDEX[path], lang);
    } else {
      const p = PAGES[path];
      if (p) {
        const [title, description] = p[lang];
        apply({ title, description, noindex: false, lang });
        structured(path, title, lang);
      } else {
        apply({ title: 'Page introuvable', description: '', noindex: true, lang });
        structured(path, 'Page introuvable', lang);
      }
    }
    return () => { cancelled = true; };
  }, [pathname, lang]);

  return null;
}
