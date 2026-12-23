import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Check, Gem, MessageCircle, Send, ShieldCheck, Sparkles, Trash2, Truck, X } from 'lucide-react';
import Header from './components/Header';
import { Footer } from './components/Extras';
import GemSvg from './components/Gem';
import { fmt, type Diamond } from './lib/data';
import { createContext, useContext, type MouseEvent, type ReactNode } from 'react';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { useCart } from '@/lib/cart';
import type { Diamond as SiteDiamond } from '@/lib/types';
import { toRefonteDiamond } from './liveDiamonds';
import { sendContact } from './content';
import { useTx, pick } from './lib/tx';
import { shapeName } from './lib/dataI18n';

const nouveautes = [
  { cat:'Animations', items:['Hero cinématique : image en parallaxe souris + scroll, titre révélé mot à mot, étincelles dorées','Révélations au scroll sur chaque section (apparition, glissement, zoom doux)','Compteurs animés et marquee infini des villes de la Maison','Reflets « shine » au survol des pierres, gemmes flottantes et rotatives'] },
  { cat:'Interactions — nouveau', items:['Filtres collection fonctionnels (univers, forme, carat, tri, recherche header)','Explorateur de formes cliquable qui filtre le catalogue','Palette Fancy Color interactive : la couleur naît sous vos yeux','Guide des 4C transformé en mini-configurateur avec estimation en direct','Univers Incolores / Fancy Color en panneaux qui s’étendent au survol','Étapes sur-mesure et onglets CVD / HPHT / IGI animés','Chat conseiller intégré (l’ancien bouton « Parler à un conseiller » devient une vraie conversation)'] },
  { cat:'Corrections par rapport à l’original', items:['Compteurs de confiance réparés : l’original affichait 0 % / 0 h','Catalogue « Impossible de charger » remplacé par une sélection démontrable et filtrable','Panier / sélection fonctionnel avec sous-total et demande de devis'] },
  { cat:'Concept inchangé — à dessein', items:['Palette vert émeraude profond #071B12, or champagne, crème','Typographies Cormorant Garamond + Jost de la marque','Messages : diamants de laboratoire CVD & HPHT, certifiés IGI, savoir-faire italien','Navigation, univers Fancy Color signature, philosophie « Vous êtes l’occasion »'] },
];

type Msg = { from: 'bot' | 'me'; text: string };
type L3 = 'fr' | 'en' | 'it';
const botReply = (q: string, lang: L3) => {
  const s = q.toLowerCase();
  const p = (fr: string, en: string, it: string) => pick(lang, fr, en, it);
  if (/forme|ovale|ronde|shape|oval|round|forma|tondo/.test(s)) return p('Excellent choix. L’ovale allonge le doigt et paraît plus grand qu’une ronde de même carat ; la ronde offre le maximum d’éclat. Dites-moi un budget et je vous montre les pierres correspondantes dans la collection ci-dessus.', 'Excellent choice. The oval elongates the finger and looks larger than a round of the same carat; the round offers maximum sparkle. Tell me a budget and I will show you the matching stones in the collection above.', 'Ottima scelta. L’ovale allunga il dito e appare più grande di un tondo dello stesso carato; il tondo offre il massimo della brillantezza. Dimmi un budget e ti mostro le pietre corrispondenti nella collezione qui sopra.');
  if (/budget|€|\$|prix|price|prezzo|2000|2 000/.test(s)) return p('Avec un budget donné, monter légèrement en pureté (VS2) ou en couleur (H) permet souvent de gagner du carat sans différence visible à l’œil. Indiquez-moi votre budget et la forme souhaitée : filtrez la collection ci-dessus, ou laissez-moi votre e-mail pour qu’un gemmologue vous propose une sélection.', 'With a given budget, stepping down slightly in clarity (VS2) or colour (H) often lets you gain carat with no visible difference to the eye. Tell me your budget and preferred shape: filter the collection above, or leave me your email so a gemmologist can suggest a selection.', 'Con un budget dato, scendere leggermente in purezza (VS2) o colore (H) permette spesso di guadagnare carati senza differenze visibili a occhio nudo. Indicami il tuo budget e la forma desiderata: filtra la collezione qui sopra, oppure lasciami la tua e-mail perché un gemmologo ti proponga una selezione.');
  if (/certif|igi/.test(s)) return p('Chaque diamant DIAM’VERO porte son numéro de série IGI gravé au laser sur la pierre et est livré avec son certificat gemmologique officiel. Vous pouvez le vérifier en ligne sur le site de l’IGI.', 'Every DIAM’VERO diamond carries its IGI serial number laser-engraved on the stone and comes with its official gemological certificate. You can verify it online on the IGI website.', 'Ogni diamante DIAM’VERO porta il suo numero di serie IGI inciso al laser sulla pietra ed è consegnato con il suo certificato gemmologico ufficiale. Puoi verificarlo online sul sito dell’IGI.');
  if (/livraison|délai|delivery|shipping|consegna|spedizione/.test(s)) return p('Livraison DHL/EPS partout dans le monde, sécurisée et entièrement assurée, dans un conditionnement adapté aux valeurs. Le délai est de 7 à 14 jours.', 'DHL/EPS delivery worldwide, secure and fully insured, in packaging suited to valuables. Delivery takes 7 to 14 days.', 'Consegna DHL/EPS in tutto il mondo, sicura e interamente assicurata, in un imballaggio adatto agli oggetti di valore. I tempi sono di 7–14 giorni.');
  if (/sur mesure|bijou|bague|bespoke|custom|jewel|ring|su misura|gioiell|anello/.test(s)) return p('Avec plaisir. Nous partons de votre diamant (ou d’une pierre du catalogue), puis croquis et validation 3D, avant fabrication artisanale en Italie en or 18K ou platine 950. Laissez-moi votre e-mail via le formulaire de contact, devis sous 24 h ouvrées.', 'With pleasure. We start from your diamond (or a stone from the catalogue), then sketches and 3D approval, before handcrafted production in Italy in 18K gold or platinum 950. Leave me your email via the contact form, quote within 24 business hours.', 'Con piacere. Partiamo dal tuo diamante (o da una pietra del catalogo), poi schizzi e approvazione 3D, prima della produzione artigianale in Italia in oro 18K o platino 950. Lasciami la tua e-mail tramite il modulo di contatto, preventivo entro 24 ore lavorative.');
  if (/bonjour|salut|hello|hi\b|ciao|buongiorno/.test(s)) return p('Bonjour, bienvenue chez DIAM’VERO. Je suis le conseiller de la Maison : une forme, un budget, une question sur la certification ? Dites-moi tout.', 'Hello, welcome to DIAM’VERO. I am the House advisor: a shape, a budget, a question about certification? Tell me everything.', 'Buongiorno, benvenuto da DIAM’VERO. Sono il consulente della Maison: una forma, un budget, una domanda sulla certificazione? Dimmi tutto.');
  return p('Merci pour votre message. Un gemmologue vous répondra personnellement sous 24 h ouvrées — en attendant, parcourez la collection : chaque pierre est certifiée IGI et visible en rotation 360°.', 'Thank you for your message. A gemmologist will reply personally within 24 business hours — in the meantime, browse the collection: every stone is IGI-certified and viewable in 360° rotation.', 'Grazie per il tuo messaggio. Un gemmologo ti risponderà personalmente entro 24 ore lavorative — nel frattempo sfoglia la collezione: ogni pietra è certificata IGI e visibile in rotazione a 360°.');
};

type ShellValue = { lang: 'fr' | 'en' | 'it'; selectedIds: string[]; toggle: (d: Diamond) => void; search: string };
const ShellCtx = createContext<ShellValue>({ lang: 'fr', selectedIds: [], toggle: () => {}, search: '' });
export const useShell = () => useContext(ShellCtx);

/** Menu, pied de page, sélection, chat conseiller : le même sur toutes les pages du site. */
export function RefonteShell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const x = useTx();
  const { pathname, search: urlSearch, hash } = useLocation();
  const navType = useNavigationType();
  // Après un clic sur un lien (pied de page, menu…) : retour en haut de page, ou défilement jusqu'à l'ancre.
  // Les changements d'URL « replace » (onglets et filtres de la collection) ne font pas défiler.
  useEffect(() => {
    if (navType === 'REPLACE') return;
    if (!hash) { window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const iv = setInterval(() => {
      const el = document.getElementById(id);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); clearInterval(iv); }
      else if (++tries > 25) clearInterval(iv);
    }, 80);
    return () => clearInterval(iv);
  }, [pathname, urlSearch, hash, navType]);
  const bare = false;
  const isHome = pathname === '/';
  // La sélection est le vrai panier du site (stock réel, commande /commander)
  const cart = useCart();
  const navigate = useNavigate();
  const selection = useMemo(() => cart.items.map(i => toRefonteDiamond(i.diamond)), [cart.items]);
  const cartOpen = cart.isOpen;
  const setCartOpen = (v: boolean) => (v ? cart.openCart() : cart.closeCart());
  const [quoteSent, setQuoteSent] = useState(false);
  const [nouveautesOpen, setNouveautesOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [draft, setDraft] = useState('');
  const [typing, setTyping] = useState(false);
  const chatEnd = useRef<HTMLDivElement>(null);
  const selectedIds = useMemo(() => selection.map(d => d.id), [selection]);
  const total = selection.reduce((a, d) => a + d.price, 0);
  const totalCarat = selection.reduce((a, d) => a + d.carat, 0);
  const toggle = (d: Diamond) => { if (cart.has(d.ref)) cart.remove(d.ref); else if (d.raw) cart.add(d.raw as SiteDiamond); };
  const chatEmail = useRef('');
  const sendMsg = (text: string) => {
    const clean = text.trim(); if (!clean) return;
    const found = clean.match(/[^\s@]+@[^\s@]+\.[^\s@]+/); if (found) chatEmail.current = found[0];
    setMsgs(m => [...m, { from: 'me', text: clean }]); setDraft(''); setTyping(true);
    // Le message est enregistré en base (messages du site) pour que l'équipe puisse répondre
    sendContact({ source: 'advisor', name: 'Visiteur (chat conseiller)', email: chatEmail.current, subject: 'Chat conseiller', message: clean })
      .then(() => true, () => false)
      .then(saved => setTimeout(() => {
        let reply = botReply(clean, lang as L3);
        if (!saved) reply = x('Votre message n’a pas pu être enregistré pour le moment. Merci d’utiliser le formulaire de contact en bas de page.', 'Your message could not be saved right now. Please use the contact form at the bottom of the page.', 'Non è stato possibile salvare il tuo messaggio al momento. Usa il modulo di contatto in fondo alla pagina.');
        else if (!chatEmail.current) reply += x(' Laissez-moi aussi votre e-mail ici pour que l’équipe puisse vous répondre.', ' Please also leave me your email here so the team can reply to you.', ' Lasciami anche qui la tua e-mail così che il team possa risponderti.');
        setMsgs(m => [...m, { from: 'bot', text: reply }]); setTyping(false); setTimeout(() => chatEnd.current?.scrollIntoView({ behavior: 'smooth' }), 60);
      }, 600));
  };
  const handleSearch = (q: string) => { setSearch(q); if (pathname !== '/') navigate('/#collection'); };
  // Liens internes : navigation sans rechargement ; ancres (#collection…) renvoyées vers l’accueil si besoin
  const delegate = (e: MouseEvent) => {
    const a = (e.target as HTMLElement).closest('a'); const href = a?.getAttribute('href');
    if (!a || !href || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    if (href.startsWith('#')) { if (pathname !== '/') { e.preventDefault(); navigate('/' + href); } return; }
    if (href.startsWith('/') && !href.startsWith('//')) { e.preventDefault(); navigate(href); }
  };
  useEffect(() => { document.documentElement.classList.add('refonte-page'); return () => document.documentElement.classList.remove('refonte-page'); }, []);
  useEffect(() => {
    const f = (e: KeyboardEvent) => { if (e.key === 'Escape') { setCartOpen(false); setNouveautesOpen(false); setAdvisorOpen(false); } };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  }, []);
  if (bare) return <main className="flex-1">{children}</main>;
  return (
    <ShellCtx.Provider value={{ lang, selectedIds, toggle, search }}>
      <div className="refonte" onClick={delegate}><Header lang={lang} setLang={setLang} count={selection.length} onCart={() => setCartOpen(true)} onNouveautes={() => setNouveautesOpen(true)} onSearch={handleSearch} /></div>
      <main className={`flex-1 ${isHome ? '' : 'pt-[102px]'}`}>{children}</main>
      <div className="refonte font-body text-forest-950 antialiased" onClick={delegate}><Footer /></div>
      <div className="refonte font-body text-forest-950 antialiased" onClick={delegate}>

      {/* Bouton conseiller */}
      <AnimatePresence>{!advisorOpen && (
        <motion.button initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} onClick={() => setAdvisorOpen(true)} aria-label={x('Parler à un conseiller','Talk to an advisor','Parla con un consulente')} className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2.5 bg-forest-900 text-cream-50 rounded-full p-3 sm:pl-4 sm:pr-6 sm:py-3.5 shadow-[0_18px_40px_rgba(7,27,18,.45)] border border-gold-500/35 hover:bg-forest-800 hover:-translate-y-0.5 transition-all text-[11px] tracking-[0.16em] uppercase">
          <span className="relative grid place-items-center w-8 h-8 rounded-full bg-gold-500 text-forest-950 shrink-0"><MessageCircle size={15} /><span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-forest-900 pulse-dot" /></span>
          <span className="hidden sm:inline">{x('Parler à un conseiller','Talk to an advisor','Parla con un consulente')}</span>
        </motion.button>
      )}</AnimatePresence>

      {/* Chat conseiller */}
      <AnimatePresence>{advisorOpen && (
        <motion.div initial={{ opacity: 0, y: 40, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .97 }} transition={{ type: 'spring', stiffness: 170, damping: 22 }} className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] z-[90] bg-cream-50 rounded-[26px] shadow-[0_30px_80px_rgba(0,0,0,.45)] border border-gold-500/30 overflow-hidden flex flex-col" style={{ maxHeight: 'min(640px, 92vh)' }}>
          <div className="bg-forest-900 text-cream-50 px-5 py-4 flex items-center gap-3">
            <span className="w-11 h-11 grid place-items-center rounded-full bg-forest-800 border border-gold-500/40 text-gold-300"><Gem size={19} /></span>
            <div className="flex-1 leading-tight"><p className="font-display text-lg">{x('Conseiller DIAM’VERO','DIAM’VERO Advisor','Consulente DIAM’VERO')}</p><p className="text-[10px] tracking-[0.18em] uppercase text-gold-300 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> {x('En ligne · réponse en moins de 24 h','Online · reply within 24 h','Online · risposta entro 24 h')}</p></div>
            <button onClick={() => setAdvisorOpen(false)} className="w-8 h-8 grid place-items-center rounded-full hover:bg-white/10" aria-label={x('Fermer','Close','Chiudi')}><X size={16} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-[85%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed bg-white border border-cream-200 rounded-tl-md">{x('Bonjour, bienvenue chez DIAM’VERO — Maison de diamants de laboratoire certifiés IGI. Une question sur une pierre, un budget ou une création sur mesure ?', 'Hello, welcome to DIAM’VERO — a house of IGI-certified lab-grown diamonds. A question about a stone, a budget or a bespoke creation?', 'Buongiorno, benvenuto da DIAM’VERO — Maison di diamanti da laboratorio certificati IGI. Una domanda su una pietra, un budget o una creazione su misura?')}</motion.div>
            {msgs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${m.from === 'bot' ? 'bg-white border border-cream-200 rounded-tl-md' : 'ml-auto bg-forest-900 text-cream-50 rounded-br-md'}`}>{m.text}</motion.div>
            ))}
            {typing && <div className="bg-white border border-cream-200 rounded-2xl rounded-tl-md px-4 py-3 w-fit flex gap-1.5">{[0,1,2].map(i => <motion.span key={i} animate={{ y: [0, -4, 0], opacity: [.4, 1, .4] }} transition={{ repeat: Infinity, duration: 1, delay: i * .18 }} className="w-2 h-2 rounded-full bg-gold-600" />)}</div>}
            <div ref={chatEnd} />
          </div>
          <div className="px-3.5 pb-1.5 flex flex-wrap gap-1.5">
            {[x('Choisir une forme','Choose a shape','Scegliere una forma'), x('Budget ≈ 2 000 $','Budget ≈ $2,000','Budget ≈ 2.000 $'), x('Voir la certification IGI','See IGI certification','Vedere la certificazione IGI'), x('Créer un bijou sur mesure','Create a bespoke jewel','Creare un gioiello su misura')].map(c => <button key={c} onClick={() => sendMsg(c)} className="text-[11px] bg-cream-100 hover:bg-gold-500/25 border border-gold-500/40 rounded-full px-3 py-1.5 transition">{c}</button>)}
          </div>
          <form onSubmit={e => { e.preventDefault(); sendMsg(draft); }} className="p-3.5 flex gap-2">
            <input value={draft} onChange={e => setDraft(e.target.value)} placeholder={x('Votre question…','Your question…','La tua domanda…')} className="flex-1 bg-white border border-cream-200 rounded-full px-4 py-3 text-sm outline-none focus:border-gold-500" />
            <button className="w-11 h-11 shrink-0 grid place-items-center rounded-full bg-forest-900 text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition" aria-label={x('Envoyer','Send','Invia')}><Send size={16} /></button>
          </form>
        </motion.div>
      )}</AnimatePresence>

      {/* Panneau nouveautés */}
      <AnimatePresence>{nouveautesOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setNouveautesOpen(false)} className="fixed inset-0 z-[75] bg-forest-950/60 backdrop-blur-sm" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 140, damping: 22 }} className="fixed top-0 right-0 bottom-0 z-[80] w-full sm:w-[430px] bg-cream-50 shadow-2xl overflow-y-auto">
            <div className="sticky top-0 bg-forest-900 text-cream-50 px-6 py-5 flex items-start justify-between z-10">
              <div><p className="text-[10px] tracking-[0.28em] uppercase text-gold-300 inline-flex items-center gap-1.5"><Sparkles size={12} /> Proposition de refonte</p>
                <h3 className="font-display text-2xl mt-1.5 leading-tight">Même Maison,<br />une expérience modernisée</h3>
                <p className="text-[12.5px] font-light text-cream-100/70 mt-1.5">Analyse de diamvero.com → cette page. Concept, palette et messages conservés.</p></div>
              <button onClick={() => setNouveautesOpen(false)} className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 shrink-0" aria-label={x('Fermer','Close','Chiudi')}><X size={16} /></button>
            </div>
            <div className="p-6 space-y-7">
              {nouveautes.map((g, gi) => (
                <motion.div key={g.cat} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 + gi * .1 }}>
                  <h4 className="text-[11px] tracking-[0.24em] uppercase text-forest-900 font-medium flex items-center gap-2"><span className="w-5 h-px bg-gold-500" />{g.cat}</h4>
                  <ul className="mt-3 space-y-2.5">{g.items.map(it => <li key={it} className="flex gap-2.5 text-[13.5px] font-light text-forest-800/85 leading-relaxed"><Check size={15} className="text-gold-600 shrink-0 mt-0.5" />{it}</li>)}</ul>
                </motion.div>
              ))}
              <div className="bg-forest-900 text-cream-100 rounded-[20px] p-5 text-[13px] font-light leading-relaxed">
                <p className="font-display text-xl text-cream-50 mb-1.5">Comment la tester ?</p>
                Faites défiler, filtrez la collection, cliquez une pierre (vue 360°), jouez avec les 4C, ajoutez des diamants à « Ma sélection », puis ouvrez le chat conseiller en bas à droite.
              </div>
            </div>
          </motion.aside>
        </>
      )}</AnimatePresence>

      {/* Sélection / panier */}
      <AnimatePresence>{cartOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)} className="fixed inset-0 z-[75] bg-forest-950/60 backdrop-blur-sm" />
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 140, damping: 22 }} className="fixed top-0 right-0 bottom-0 z-[80] w-full sm:w-[420px] bg-cream-50 shadow-2xl flex flex-col">
            <div className="bg-forest-900 text-cream-50 px-6 py-5 flex items-center justify-between">
              <div><p className="text-[10px] tracking-[0.28em] uppercase text-gold-300">{x('Votre sélection','Your selection','La tua selezione')}</p><h3 className="font-display text-2xl mt-1">{selection.length} {selection.length > 1 ? x('diamants','diamonds','diamanti') : x('diamant','diamond','diamante')}</h3></div>
              <button onClick={() => setCartOpen(false)} className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={x('Fermer','Close','Chiudi')}><X size={16} /></button>
            </div>
            {quoteSent ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <motion.div initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  <span className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-forest-900 text-gold-300"><BadgeCheck size={28} /></span>
                  <h4 className="font-display text-3xl mt-5 text-forest-950">{x('Demande envoyée','Request sent','Richiesta inviata')}</h4>
                  <p className="font-light text-forest-800/70 mt-2 max-w-xs">{x('Un conseiller de la Maison vous recontacte sous 24 h ouvrées pour finaliser votre sélection, en toute confidentialité.','A House advisor will contact you within 24 business hours to finalise your selection, in complete confidentiality.','Un consulente della Maison ti ricontatterà entro 24 ore lavorative per finalizzare la tua selezione, in totale riservatezza.')}</p>
                  <button onClick={() => { setQuoteSent(false); setCartOpen(false); }} className="mt-6 bg-gold-500 text-forest-950 font-medium rounded-full px-7 py-3.5 text-[12px] tracking-[0.16em] uppercase">{x('Continuer ma visite','Continue browsing','Continua la visita')}</button>
                </motion.div>
              </div>
            ) : selection.length === 0 ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div><GemSvg shape="Ovale" size={84} uid="cartempty" /><p className="font-display text-2xl mt-4 text-forest-950">{x('Votre sélection est vide.','Your selection is empty.','La tua selezione è vuota.')}</p><p className="font-light text-forest-800/70 mt-1.5 max-w-xs mx-auto text-sm">{x('Ajoutez les diamants qui vous font de l’œil — ils resteront ici, comme dans un écrin.','Add the diamonds that catch your eye — they will stay here, as in a jewel case.','Aggiungi i diamanti che ti piacciono — resteranno qui, come in uno scrigno.')}</p>
                <button onClick={() => setCartOpen(false)} className="mt-5 underline underline-offset-4 text-forest-900">{x('Découvrir les diamants','Discover the diamonds','Scopri i diamanti')}</button></div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-3">
                  <AnimatePresence>{selection.map(d => (
                    <motion.div key={d.id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }} className="flex gap-4 bg-white border border-cream-200 rounded-[20px] p-4 items-center">
                      <span className="w-[62px] h-[62px] shrink-0 grid place-items-center rounded-2xl" style={{ background: `radial-gradient(circle, ${d.tint}, #fff 75%)` }}><GemSvg shape={d.shape} tint={d.tint} tint2={d.tint2} size={46} uid={'c' + d.id} /></span>
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-lg leading-tight text-forest-950">{shapeName(lang as L3, d.shape)} {d.carat.toFixed(2).replace('.', ',')} ct</p>
                        <p className="text-[11px] tracking-[0.12em] uppercase text-forest-700/70">{d.color === 'Colorless' ? x('Incolore','Colorless','Incolore') : d.color} · {d.clarity} · {x('Réf.','Ref.','Rif.')} {d.ref}</p>
                        <p className="font-semibold mt-1 text-forest-950">{fmt(d.price)}</p>
                      </div>
                      <button onClick={() => toggle(d)} className="w-9 h-9 grid place-items-center rounded-full text-forest-700/60 hover:bg-red-50 hover:text-red-600 transition shrink-0" aria-label={x('Retirer','Remove','Rimuovi')}><Trash2 size={16} /></button>
                    </motion.div>
                  ))}</AnimatePresence>
                  <div className="bg-cream-100 rounded-2xl p-4 text-[12.5px] font-light text-forest-800/80 space-y-1.5">
                    <p className="flex gap-2"><Truck size={14} className="text-gold-600 shrink-0 mt-0.5" /> {x('Livraison DHL/EPS partout dans le monde · 7 à 14 jours','DHL/EPS delivery worldwide · 7 to 14 days','Consegna DHL/EPS in tutto il mondo · 7–14 giorni')}</p>
                    <p className="flex gap-2"><ShieldCheck size={14} className="text-gold-600 shrink-0 mt-0.5" /> {x('Certificat IGI inclus pour chaque pierre · TVA incluse','IGI certificate included with every stone · VAT included','Certificato IGI incluso per ogni pietra · IVA inclusa')}</p>
                  </div>
                </div>
                <div className="border-t border-cream-200 p-6 bg-white">
                  <div className="flex justify-between text-sm"><span className="text-forest-700/70">{x('Sous-total','Subtotal','Subtotale')} ({totalCarat.toFixed(2).replace('.', ',')} ct {x('au total','in total','in totale')})</span><span className="font-display text-2xl font-semibold text-forest-950">{fmt(total)}</span></div>
                  <button onClick={() => { setCartOpen(false); navigate('/commander'); }} className="mt-4 w-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-cream-50 transition-all rounded-full py-4 text-[12px] tracking-[0.2em] uppercase font-medium">{x('Passer commande','Checkout','Ordina')}</button>
                  <p className="text-center text-[11.5px] text-forest-700/60 font-light mt-3">{x('Un conseiller vous contacte pour finaliser la commande — sans engagement.','An advisor will contact you to finalise the order — no obligation.','Un consulente ti contatterà per finalizzare l’ordine — senza impegno.')}</p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}</AnimatePresence>
      </div>
    </ShellCtx.Provider>
  );
}
