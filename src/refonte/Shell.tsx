import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BadgeCheck, Check, Gem, MessageCircle, Send, ShieldCheck, Sparkles, Trash2, Truck, X } from 'lucide-react';
import Header from './components/Header';
import { Footer } from './components/Extras';
import GemSvg from './components/Gem';
import { fmt, type Diamond } from './lib/data';
import { createContext, useContext, type MouseEvent, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '@/lib/i18n';
import { useCart } from '@/lib/cart';
import type { Diamond as SiteDiamond } from '@/lib/types';
import { toRefonteDiamond } from './liveDiamonds';
import { sendContact } from './content';

const nouveautes = [
  { cat:'Animations', items:['Hero cinématique : image en parallaxe souris + scroll, titre révélé mot à mot, étincelles dorées','Révélations au scroll sur chaque section (apparition, glissement, zoom doux)','Compteurs animés et marquee infini des villes de la Maison','Reflets « shine » au survol des pierres, gemmes flottantes et rotatives'] },
  { cat:'Interactions — nouveau', items:['Filtres collection fonctionnels (univers, forme, carat, tri, recherche header)','Explorateur de formes cliquable qui filtre le catalogue','Palette Fancy Color interactive : la couleur naît sous vos yeux','Guide des 4C transformé en mini-configurateur avec estimation en direct','Univers Incolores / Fancy Color en panneaux qui s’étendent au survol','Étapes sur-mesure et onglets CVD / HPHT / IGI animés','Chat conseiller intégré (l’ancien bouton « Parler à un conseiller » devient une vraie conversation)'] },
  { cat:'Corrections par rapport à l’original', items:['Compteurs de confiance réparés : l’original affichait 0 % / 0 h','Catalogue « Impossible de charger » remplacé par une sélection démontrable et filtrable','Panier / sélection fonctionnel avec sous-total et demande de devis'] },
  { cat:'Concept inchangé — à dessein', items:['Palette vert émeraude profond #071B12, or champagne, crème','Typographies Cormorant Garamond + Jost de la marque','Messages : diamants de laboratoire CVD & HPHT, certifiés IGI, savoir-faire italien','Navigation, univers Fancy Color signature, philosophie « Vous êtes l’occasion »'] },
];

type Msg = { from: 'bot' | 'me'; text: string };
const botReply = (q: string) => {
  const s = q.toLowerCase();
  if (s.includes('forme') || s.includes('ovale') || s.includes('ronde')) return 'Excellent choix. L’ovale allonge le doigt et paraît plus grand qu’une ronde de même carat ; la ronde offre le maximum d’éclat. Dites-moi un budget et je vous montre les pierres correspondantes dans la collection ci-dessus.';
  if (s.includes('budget') || s.includes('€') || s.includes('prix') || s.includes('2000') || s.includes('2 000')) return 'Avec un budget donné, monter légèrement en pureté (VS2) ou en couleur (H) permet souvent de gagner du carat sans différence visible à l’œil. Indiquez-moi votre budget et la forme souhaitée : filtrez la collection ci-dessus, ou laissez-moi votre e-mail pour qu’un gemmologue vous propose une sélection.';
  if (s.includes('certif') || s.includes('igi')) return 'Chaque diamant DIAM’VERO porte son numéro de série IGI gravé au laser sur la pierre et est livré avec son certificat gemmologique officiel. Vous pouvez le vérifier en ligne sur le site de l’IGI.';
  if (s.includes('livraison') || s.includes('délai')) return 'Livraison DHL/EPS partout dans le monde, sécurisée et entièrement assurée, dans un conditionnement adapté aux valeurs. Le délai est de 7 à 14 jours.';
  if (s.includes('sur mesure') || s.includes('bijou') || s.includes('bague')) return 'Avec plaisir. Nous partons de votre diamant (ou d’une pierre du catalogue), puis croquis et validation 3D, avant fabrication artisanale en Italie en or 18K ou platine 950. Laissez-moi votre e-mail via le formulaire de contact, devis sous 24 h ouvrées.';
  if (s.includes('bonjour') || s.includes('salut')) return 'Bonjour, bienvenue chez DIAM’VERO. Je suis le conseiller de la Maison : une forme, un budget, une question sur la certification ? Dites-moi tout.';
  return 'Merci pour votre message. Un gemmologue vous répondra personnellement sous 24 h ouvrées — en attendant, parcourez la collection : chaque pierre est certifiée IGI et visible en rotation 360°.';
};

type ShellValue = { lang: 'fr' | 'en' | 'it'; selectedIds: string[]; toggle: (d: Diamond) => void; search: string };
const ShellCtx = createContext<ShellValue>({ lang: 'fr', selectedIds: [], toggle: () => {}, search: '' });
export const useShell = () => useContext(ShellCtx);

/** Menu, pied de page, sélection, chat conseiller : le même sur toutes les pages du site. */
export function RefonteShell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLang();
  const { pathname } = useLocation();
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
  const [msgs, setMsgs] = useState<Msg[]>([{ from: 'bot', text: 'Bonjour, bienvenue chez DIAM’VERO — Maison de diamants de laboratoire certifiés IGI. Une question sur une pierre, un budget ou une création sur mesure ?' }]);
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
        let reply = botReply(clean);
        if (!saved) reply = 'Votre message n’a pas pu être enregistré pour le moment. Merci d’utiliser le formulaire de contact en bas de page.';
        else if (!chatEmail.current) reply += ' Laissez-moi aussi votre e-mail ici pour que l’équipe puisse vous répondre.';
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
        <motion.button initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }} onClick={() => setAdvisorOpen(true)} aria-label="Parler à un conseiller" className="fixed bottom-5 right-5 z-[70] inline-flex items-center gap-2.5 bg-forest-900 text-cream-50 rounded-full p-3 sm:pl-4 sm:pr-6 sm:py-3.5 shadow-[0_18px_40px_rgba(7,27,18,.45)] border border-gold-500/35 hover:bg-forest-800 hover:-translate-y-0.5 transition-all text-[11px] tracking-[0.16em] uppercase">
          <span className="relative grid place-items-center w-8 h-8 rounded-full bg-gold-500 text-forest-950 shrink-0"><MessageCircle size={15} /><span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-forest-900 pulse-dot" /></span>
          <span className="hidden sm:inline">Parler à un conseiller</span>
        </motion.button>
      )}</AnimatePresence>

      {/* Chat conseiller */}
      <AnimatePresence>{advisorOpen && (
        <motion.div initial={{ opacity: 0, y: 40, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 30, scale: .97 }} transition={{ type: 'spring', stiffness: 170, damping: 22 }} className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] z-[90] bg-cream-50 rounded-[26px] shadow-[0_30px_80px_rgba(0,0,0,.45)] border border-gold-500/30 overflow-hidden flex flex-col" style={{ maxHeight: 'min(640px, 92vh)' }}>
          <div className="bg-forest-900 text-cream-50 px-5 py-4 flex items-center gap-3">
            <span className="w-11 h-11 grid place-items-center rounded-full bg-forest-800 border border-gold-500/40 text-gold-300"><Gem size={19} /></span>
            <div className="flex-1 leading-tight"><p className="font-display text-lg">Conseiller DIAM’VERO</p><p className="text-[10px] tracking-[0.18em] uppercase text-gold-300 flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> En ligne · réponse en moins de 24 h</p></div>
            <button onClick={() => setAdvisorOpen(false)} className="w-8 h-8 grid place-items-center rounded-full hover:bg-white/10" aria-label="Fermer"><X size={16} /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]">
            {msgs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] rounded-2xl px-4 py-3 text-[13.5px] leading-relaxed ${m.from === 'bot' ? 'bg-white border border-cream-200 rounded-tl-md' : 'ml-auto bg-forest-900 text-cream-50 rounded-br-md'}`}>{m.text}</motion.div>
            ))}
            {typing && <div className="bg-white border border-cream-200 rounded-2xl rounded-tl-md px-4 py-3 w-fit flex gap-1.5">{[0,1,2].map(i => <motion.span key={i} animate={{ y: [0, -4, 0], opacity: [.4, 1, .4] }} transition={{ repeat: Infinity, duration: 1, delay: i * .18 }} className="w-2 h-2 rounded-full bg-gold-600" />)}</div>}
            <div ref={chatEnd} />
          </div>
          <div className="px-3.5 pb-1.5 flex flex-wrap gap-1.5">
            {['Choisir une forme', 'Budget ≈ 2 000 €', 'Voir la certification IGI', 'Créer un bijou sur mesure'].map(c => <button key={c} onClick={() => sendMsg(c)} className="text-[11px] bg-cream-100 hover:bg-gold-500/25 border border-gold-500/40 rounded-full px-3 py-1.5 transition">{c}</button>)}
          </div>
          <form onSubmit={e => { e.preventDefault(); sendMsg(draft); }} className="p-3.5 flex gap-2">
            <input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Votre question…" className="flex-1 bg-white border border-cream-200 rounded-full px-4 py-3 text-sm outline-none focus:border-gold-500" />
            <button className="w-11 h-11 shrink-0 grid place-items-center rounded-full bg-forest-900 text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition" aria-label="Envoyer"><Send size={16} /></button>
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
              <button onClick={() => setNouveautesOpen(false)} className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 shrink-0" aria-label="Fermer"><X size={16} /></button>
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
              <div><p className="text-[10px] tracking-[0.28em] uppercase text-gold-300">Votre sélection</p><h3 className="font-display text-2xl mt-1">{selection.length} diamant{selection.length > 1 ? 's' : ''}</h3></div>
              <button onClick={() => setCartOpen(false)} className="w-9 h-9 grid place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Fermer"><X size={16} /></button>
            </div>
            {quoteSent ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <motion.div initial={{ scale: .9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                  <span className="mx-auto w-16 h-16 grid place-items-center rounded-full bg-forest-900 text-gold-300"><BadgeCheck size={28} /></span>
                  <h4 className="font-display text-3xl mt-5 text-forest-950">Demande envoyée</h4>
                  <p className="font-light text-forest-800/70 mt-2 max-w-xs">Un conseiller de la Maison vous recontacte sous 24 h ouvrées pour finaliser votre sélection, en toute confidentialité.</p>
                  <button onClick={() => { setQuoteSent(false); setCartOpen(false); }} className="mt-6 bg-gold-500 text-forest-950 font-medium rounded-full px-7 py-3.5 text-[12px] tracking-[0.16em] uppercase">Continuer ma visite</button>
                </motion.div>
              </div>
            ) : selection.length === 0 ? (
              <div className="flex-1 grid place-items-center p-8 text-center">
                <div><GemSvg shape="Ovale" size={84} uid="cartempty" /><p className="font-display text-2xl mt-4 text-forest-950">Votre sélection est vide.</p><p className="font-light text-forest-800/70 mt-1.5 max-w-xs mx-auto text-sm">Ajoutez les diamants qui vous font de l’œil — ils resteront ici, comme dans un écrin.</p>
                <button onClick={() => setCartOpen(false)} className="mt-5 underline underline-offset-4 text-forest-900">Découvrir les diamants</button></div>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-5 space-y-3">
                  <AnimatePresence>{selection.map(d => (
                    <motion.div key={d.id} layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0 }} className="flex gap-4 bg-white border border-cream-200 rounded-[20px] p-4 items-center">
                      <span className="w-[62px] h-[62px] shrink-0 grid place-items-center rounded-2xl" style={{ background: `radial-gradient(circle, ${d.tint}, #fff 75%)` }}><GemSvg shape={d.shape} tint={d.tint} tint2={d.tint2} size={46} uid={'c' + d.id} /></span>
                      <div className="flex-1 min-w-0">
                        <p className="font-display text-lg leading-tight text-forest-950">{d.shape} {d.carat.toFixed(2).replace('.', ',')} ct</p>
                        <p className="text-[11px] tracking-[0.12em] uppercase text-forest-700/70">{d.color} · {d.clarity} · Réf. {d.ref}</p>
                        <p className="font-semibold mt-1 text-forest-950">{fmt(d.price)}</p>
                      </div>
                      <button onClick={() => toggle(d)} className="w-9 h-9 grid place-items-center rounded-full text-forest-700/60 hover:bg-red-50 hover:text-red-600 transition shrink-0" aria-label="Retirer"><Trash2 size={16} /></button>
                    </motion.div>
                  ))}</AnimatePresence>
                  <div className="bg-cream-100 rounded-2xl p-4 text-[12.5px] font-light text-forest-800/80 space-y-1.5">
                    <p className="flex gap-2"><Truck size={14} className="text-gold-600 shrink-0 mt-0.5" /> Livraison DHL/EPS partout dans le monde · 7 à 14 jours</p>
                    <p className="flex gap-2"><ShieldCheck size={14} className="text-gold-600 shrink-0 mt-0.5" /> Certificat IGI inclus pour chaque pierre · TVA incluse</p>
                  </div>
                </div>
                <div className="border-t border-cream-200 p-6 bg-white">
                  <div className="flex justify-between text-sm"><span className="text-forest-700/70">Sous-total ({totalCarat.toFixed(2).replace('.', ',')} ct au total)</span><span className="font-display text-2xl font-semibold text-forest-950">{fmt(total)}</span></div>
                  <button onClick={() => { setCartOpen(false); navigate('/commander'); }} className="mt-4 w-full bg-forest-900 hover:bg-gold-500 hover:text-forest-950 text-cream-50 transition-all rounded-full py-4 text-[12px] tracking-[0.2em] uppercase font-medium">Passer commande</button>
                  <p className="text-center text-[11.5px] text-forest-700/60 font-light mt-3">Un conseiller vous contacte pour finaliser la commande — sans engagement.</p>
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
