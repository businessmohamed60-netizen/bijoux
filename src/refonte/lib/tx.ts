import { useLang } from '@/lib/i18n';

/** Traduction en ligne pour les textes de l'accueil.
 *  Usage : const x = useTx();  …  {x('Bonjour', 'Hello', 'Ciao')}
 *  Si une langue manque, le français s'affiche. */
export function pick<T>(lang: 'fr' | 'en' | 'it', fr: T, en?: T, it?: T): T {
  return lang === 'en' ? (en ?? fr) : lang === 'it' ? (it ?? fr) : fr;
}

export function useTx() {
  const { lang } = useLang();
  return <T = string>(fr: T, en?: T, it?: T): T => pick(lang as 'fr' | 'en' | 'it', fr, en, it);
}
