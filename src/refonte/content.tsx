import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import { articles as defaultArticles, cities as defaultCities, faqs as defaultFaqs } from './lib/data';

/** Contenu éditable de l'accueil (table MySQL `site_content`, modifiable dans l'admin → « Contenu de l'accueil »).
 *  Tant qu'une section n'a pas été enregistrée en base, c'est le texte d'origine de la refonte qui s'affiche. */

export type Article = { title: string; cat: string; img: string; date: string; body: string[] };
export type Faq = { q: string; a: string };
export type Announcement = { fr: string; en: string; it: string };
export type HomeContent = { announcements: Announcement[] | null; articles: Article[]; faqs: Faq[]; cities: string[] };

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const list = <T,>(v: unknown, map: (x: any) => T | null): T[] | null => {
  if (!Array.isArray(v)) return null;
  const out = v.map(map).filter((x): x is T => x !== null);
  return out.length ? out : null;
};

export const DEFAULT_CONTENT: HomeContent = { announcements: null, articles: defaultArticles, faqs: defaultFaqs, cities: defaultCities };

export function parseContent(raw: unknown): HomeContent {
  const r = (raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {}) as Record<string, unknown>;
  return {
    announcements: list(r['home.announcements'], (x) => (x && str(x.fr) ? { fr: str(x.fr), en: str(x.en) || str(x.fr), it: str(x.it) || str(x.fr) } : null)),
    articles: list(r['home.journal'], (x) => (x && str(x.title) ? { title: str(x.title), cat: str(x.cat), img: str(x.img), date: str(x.date), body: Array.isArray(x.body) ? x.body.map(str).filter(Boolean) : [] } : null)) ?? DEFAULT_CONTENT.articles,
    faqs: list(r['home.faq'], (x) => (x && str(x.q) && str(x.a) ? { q: str(x.q), a: str(x.a) } : null)) ?? DEFAULT_CONTENT.faqs,
    cities: list(r['home.cities'], (x) => (typeof x === 'string' && x.trim() ? x.trim() : null)) ?? DEFAULT_CONTENT.cities,
  };
}

const Ctx = createContext<HomeContent>(DEFAULT_CONTENT);
export const useHomeContent = () => useContext(Ctx);

export function HomeContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<HomeContent>(DEFAULT_CONTENT);
  useEffect(() => {
    let cancelled = false;
    apiGet<unknown>('/api/index.php?action=site_content')
      .then((raw) => { if (!cancelled) setContent(parseContent(raw)); })
      .catch(() => { /* hors ligne ou migration non importée : textes d'origine */ });
    return () => { cancelled = true; };
  }, []);
  return <Ctx.Provider value={content}>{children}</Ctx.Provider>;
}

/** Envois réels vers la base de données. */
export const sendContact = (p: { source?: 'form' | 'advisor'; name: string; email: string; subject?: string; message: string }) =>
  apiPost<{ ok: boolean }>('/api/index.php?action=contact_send', p);
export const subscribeNewsletter = (email: string) => apiPost<{ ok: boolean }>('/api/index.php?action=newsletter_subscribe', { email });
