import { useLang, tr } from '@/lib/i18n';

export function useT() {
  const { lang } = useLang();
  return { lang, t: (key: string) => tr(lang, key) };
}
