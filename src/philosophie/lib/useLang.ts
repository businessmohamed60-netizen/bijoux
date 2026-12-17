import { useLang as useSiteLang } from "@/lib/i18n";
import { dictionaries } from "./content";

/** Langue du site (FR / EN / IT) + textes de la page Philosophie. */
export function useLang() {
  const { lang, setLang } = useSiteLang();
  return { lang, setLang, t: dictionaries[lang] };
}
