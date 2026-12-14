import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useLang } from '@/lib/i18n';

type PromptEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

// Capturé dès le chargement : le navigateur n'émet l'événement qu'une fois.
let deferred: PromptEvent | null = null;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferred = e as PromptEvent;
});

const OPEN = 'diamvero:install';
const KEY = 'diamvero-install-dismissed';
const installed = () =>
  window.matchMedia('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;
const isIos = () =>
  /iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

const TEXT = {
  fr: { link: "Installer l'application", pitch: 'Retrouvez la boutique en un geste pour vos prochains achats.', ok: 'Installer', close: 'Fermer', ios: "Dans Safari, touchez Partager, puis « Sur l'écran d'accueil ».", other: "Ouvrez le menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil »." },
  en: { link: 'Install the app', pitch: 'Get back to the shop in one tap for your next purchase.', ok: 'Install', close: 'Close', ios: 'In Safari, tap Share, then “Add to Home Screen”.', other: 'Open the browser menu, then “Install app” or “Add to Home screen”.' },
  it: { link: "Installa l'app", pitch: 'Torna al negozio con un tocco per i prossimi acquisti.', ok: 'Installa', close: 'Chiudi', ios: 'In Safari, tocca Condividi, poi “Aggiungi alla schermata Home”.', other: 'Apri il menu del browser, poi “Installa app” o “Aggiungi a schermata Home”.' },
};

export function InstallLink({ className = '', onClick }: { className?: string; onClick?: () => void }) {
  const { lang } = useLang();
  if (installed()) return null;
  return (
    <button type="button" className={className} onClick={() => { onClick?.(); window.dispatchEvent(new Event(OPEN)); }}>
      {TEXT[lang].link}
    </button>
  );
}

export function InstallApp() {
  const { lang } = useLang();
  const t = TEXT[lang];
  const [open, setOpen] = useState(false);
  const [help, setHelp] = useState(false);

  useEffect(() => {
    if (installed()) return;
    const show = () => { setHelp(false); setOpen(true); };
    const done = () => setOpen(false);
    window.addEventListener(OPEN, show);
    window.addEventListener('appinstalled', done);
    const forced = new URLSearchParams(window.location.search).has('installer');
    let dismissed = false;
    try { dismissed = !!localStorage.getItem(KEY); } catch { /* stockage indisponible */ }
    const mobile = window.matchMedia('(max-width: 1024px)').matches;
    const timer = forced || (mobile && !dismissed) ? window.setTimeout(show, 1500) : undefined;
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener(OPEN, show);
      window.removeEventListener('appinstalled', done);
    };
  }, []);

  const close = () => {
    setOpen(false);
    try { localStorage.setItem(KEY, '1'); } catch { /* stockage indisponible */ }
  };
  const install = async () => {
    if (!deferred) { setHelp(true); return; }
    await deferred.prompt();
    await deferred.userChoice;
    deferred = null;
    close();
  };

  if (!open) return null;
  return (
    <div role="dialog" aria-label={t.link} className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-[45] mx-auto max-w-md rounded-xl border border-[#d7b56d]/50 bg-[#071b12] p-4 text-stone-100 shadow-2xl">
      <div className="flex items-start gap-3">
        <img src="/android-chrome-192x192.png" alt="" className="h-12 w-12" />
        <div className="flex-1">
          <p className="font-serif text-lg">{t.link}</p>
          <p className="text-sm text-stone-300">{help ? (isIos() ? t.ios : t.other) : t.pitch}</p>
        </div>
        <button type="button" onClick={close} aria-label={t.close} className="p-1"><X size={18} /></button>
      </div>
      {!help && (
        <button type="button" onClick={install} className="mt-3 w-full rounded-full bg-[#d7b56d] py-2.5 text-sm font-medium text-[#071b12]">{t.ok}</button>
      )}
    </div>
  );
}
