import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useHomeContent } from '../content';
import { Gem, Menu, X, Search, Sparkles, ChevronDown, Crown, PenTool } from 'lucide-react';

export type Lang = 'fr' | 'en' | 'it';
export const t: Record<Lang, any> = {
  fr: { ann:['Livraison DHL/EPS partout dans le monde · 7 à 14 jours','Diamants certifiés IGI · CVD & HPHT','Joaillerie sur mesure fabriquée en Italie'], nav:[['Incolores','#collection'],['Fancy Color','#univers'],['Créer votre bijou','#sur-mesure'],['Guide des 4C','#guide'],['Le Journal','#journal'],['Philosophie','#philosophie'],['Devenez marchand','/devenir-marchand']], princesse:'Pour toi princesse', pDesc:['Pureté, brillance et élégance intemporelle','Jaune, rose, chocolat, noir : les couleurs rares','Or 18K ou platine 950, façonné en Italie'], search:'Rechercher une forme, un carat…', nouveautes:'Proposition refonte' },
  en: { ann:['DHL/EPS delivery worldwide · 7 to 14 days','IGI-certified diamonds · CVD & HPHT','Bespoke jewellery crafted in Italy'], nav:[['Colorless','#collection'],['Fancy Color','#univers'],['Create your jewellery','#sur-mesure'],['The 4Cs guide','#guide'],['The Journal','#journal'],['Philosophy','#philosophie'],['Become a merchant','/devenir-marchand']], princesse:'For you, princess', pDesc:['Purity, brilliance and timeless elegance','Yellow, pink, chocolate, black: rare hues','18K gold or platinum 950, crafted in Italy'], search:'Search a shape, a carat…', nouveautes:'Redesign proposal' },
  it: { ann:['Consegna DHL/EPS in tutto il mondo · 7–14 giorni','Diamanti certificati IGI · CVD e HPHT','Gioielleria su misura realizzata in Italia'], nav:[['Incolori','#collection'],['Fancy Color','#univers'],['Crea il tuo gioiello','#sur-mesure'],['Guida dei 4C','#guide'],['Il Journal','#journal'],['Filosofia','#philosophie'],['Diventa mercante','/devenir-marchand']], princesse:'Per te, principessa', pDesc:['Purezza, brillantezza ed eleganza senza tempo','Giallo, rosa, cioccolato, nero: tinte rare','Oro 18K o platino 950, realizzato in Italia'], search:'Cerca una forma, un carato…', nouveautes:'Proposta di restyling' },
};

export default function Header({ lang, setLang, count, onCart, onNouveautes, onSearch }: { lang: Lang; setLang: (l: Lang) => void; count: number; onCart: () => void; onNouveautes: () => void; onSearch: (q: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [annIdx, setAnnIdx] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const [princesseOpen, setPrincesseOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', f, { passive: true }); f();
    const iv = setInterval(() => setAnnIdx(v => v + 1), 4200);
    return () => { window.removeEventListener('scroll', f); clearInterval(iv); };
  }, []);
  const { announcements } = useHomeContent();
  const L = announcements ? { ...t[lang], ann: announcements.map((a: any) => a[lang] || a.fr) } : t[lang];
  const princesseItems = L.nav.slice(0, 3);
  const restNav = L.nav.slice(3);
  const princesseIcons = [Gem, Sparkles, PenTool];
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="bg-forest-950 text-cream-100 text-[11px] tracking-[0.18em] uppercase text-center py-2 px-4 relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p key={annIdx} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={{ duration: .45 }} className="flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rotate-45 bg-gold-400 inline-block" />{L.ann[annIdx % L.ann.length]}<span className="w-1.5 h-1.5 rotate-45 bg-gold-400 inline-block" />
          </motion.p>
        </AnimatePresence>
      </div>
      <div className={`transition-all duration-500 ${scrolled ? 'bg-forest-900/92 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,.35)] border-b border-gold-500/20' : 'bg-forest-900'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-[68px] gap-3">
          <a href="#haut" className="flex items-center gap-3 shrink-0 group">
            <span className="relative grid place-items-center w-11 h-11 rounded-full border border-gold-500/50 bg-forest-800 group-hover:rotate-[20deg] transition-transform duration-500">
              <Gem size={20} className="text-gold-400" />
            </span>
            <span className="leading-none">
              <span className="font-display text-[22px] tracking-[0.08em] text-cream-50 font-semibold">DIAM<span className="text-gold-400">’</span>VERO</span>
              <span className="block text-[8.5px] tracking-[0.42em] text-gold-400 mt-1">FINE JEWELRY · MILANO</span>
            </span>
          </a>
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[11px] tracking-[0.12em] uppercase text-cream-100/85">
            <div className="relative" onMouseEnter={() => setPrincesseOpen(true)} onMouseLeave={() => setPrincesseOpen(false)}>
              <button onClick={() => setPrincesseOpen(v => !v)} aria-expanded={princesseOpen} aria-haspopup="true" className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap transition-colors ${princesseOpen ? 'text-gold-300' : 'hover:text-gold-300'}`}>
                <Crown size={13} className="text-gold-400" /> {L.princesse}
                <ChevronDown size={13} className={`transition-transform duration-300 ${princesseOpen ? 'rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {princesseOpen && (
                  <motion.div initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: .99 }} transition={{ duration: .22 }} className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 normal-case tracking-normal">
                    <div className="w-[348px] rounded-[22px] bg-forest-850/98 backdrop-blur-xl border border-gold-500/30 shadow-[0_28px_60px_rgba(0,0,0,.5)] p-2.5 overflow-hidden">
                      <p className="px-3.5 pt-2.5 pb-1.5 text-[9px] tracking-[0.3em] uppercase text-gold-400 flex items-center gap-2"><Crown size={11} /> {L.princesse}</p>
                      {princesseItems.map(([label, href]: any, i: number) => {
                        const Icon = princesseIcons[i];
                        return (
                          <a key={label} href={href} onClick={() => setPrincesseOpen(false)} className="group flex items-start gap-3.5 rounded-2xl px-3.5 py-3.5 hover:bg-white/[0.06] transition-colors">
                            <span className="shrink-0 w-10 h-10 grid place-items-center rounded-full bg-forest-900 border border-gold-500/40 text-gold-300 group-hover:bg-gold-500 group-hover:text-forest-950 transition-colors"><Icon size={16} /></span>
                            <span className="min-w-0">
                              <span className="block text-[12px] font-medium tracking-[0.14em] uppercase text-cream-50 group-hover:text-gold-300 transition-colors">{label}</span>
                              <span className="block text-[12.5px] font-light leading-snug text-cream-100/60 mt-0.5">{L.pDesc[i]}</span>
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a href="/studio" className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gold-500 text-forest-950 font-semibold px-3.5 py-1.5 hover:bg-gold-300 transition-colors">
              <PenTool size={13} /> Studio DIAM’VERO
            </a>
            {restNav.map(([label, href]: any) => (
              <a key={label} href={href} className="relative py-2 whitespace-nowrap hover:text-gold-300 transition-colors after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full">{label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={onNouveautes} className="hidden 2xl:inline-flex whitespace-nowrap items-center gap-1.5 text-[10px] tracking-[0.14em] uppercase border border-gold-500/60 text-gold-300 rounded-full px-3 py-1.5 hover:bg-gold-500 hover:text-forest-950 transition-all">
              <Sparkles size={12} /> {L.nouveautes}
            </button>
            <div className="hidden sm:flex rounded-full border border-cream-100/25 overflow-hidden text-[10px] tracking-widest">
              {(['fr','en','it'] as Lang[]).map(l => (
                <button key={l} onClick={() => setLang(l)} className={`px-2.5 py-1.5 uppercase transition-colors ${lang === l ? 'bg-gold-500 text-forest-950 font-semibold' : 'text-cream-100/80 hover:text-gold-300'}`}>{l}</button>
              ))}
            </div>
            <button onClick={() => setShowSearch(v => !v)} aria-label={({fr:'Rechercher',en:'Search',it:'Cerca'})[lang]} className="w-9 h-9 grid place-items-center rounded-full text-cream-100 hover:bg-white/10 hover:text-gold-300 transition"><Search size={17} /></button>
            <button onClick={onCart} aria-label={({fr:'Votre sélection',en:'Your selection',it:'La tua selezione'})[lang]} className="relative w-9 h-9 grid place-items-center rounded-full text-cream-100 hover:bg-white/10 hover:text-gold-300 transition">
              <Gem size={17} />
              <AnimatePresence>{count > 0 && (
                <motion.span key={count} initial={{ scale: .4 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -top-0.5 -right-0.5 bg-gold-500 text-forest-950 text-[10px] font-bold w-5 h-5 rounded-full grid place-items-center">{count}</motion.span>
              )}</AnimatePresence>
            </button>
            <button onClick={() => setOpen(v => !v)} aria-label="Menu" className="xl:hidden w-9 h-9 grid place-items-center rounded-full text-cream-100 hover:bg-white/10">{open ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {showSearch && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10">
              <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
                <Search size={16} className="text-gold-400 shrink-0" />
                <input autoFocus onChange={e => onSearch(e.target.value)} placeholder={L.search} className="w-full bg-transparent outline-none text-cream-50 placeholder:text-cream-100/40 text-sm tracking-wide" />
                <a href="#collection" onClick={() => setShowSearch(false)} className="text-[11px] tracking-[0.18em] uppercase text-gold-300 shrink-0 flex items-center gap-1">{({fr:'Voir',en:'View',it:'Vedi'})[lang]} <ChevronDown size={12} /></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="xl:hidden overflow-hidden border-t border-white/10">
              <div className="px-6 py-4 flex flex-col gap-1 text-[12px] tracking-[0.18em] uppercase text-cream-100">
                <p className="pt-2 pb-1 text-[10px] tracking-[0.3em] text-gold-400 flex items-center gap-2"><Crown size={12} /> {L.princesse}</p>
                <div className="ml-1.5 border-l border-gold-500/40 pl-4 flex flex-col">
                  {princesseItems.map(([label, href]: any) => (<a key={label} href={href} onClick={() => setOpen(false)} className="py-2.5 border-b border-white/5 hover:text-gold-300">{label}</a>))}
                </div>
                <a href="/studio" onClick={() => setOpen(false)} className="my-2 flex items-center justify-center gap-2 rounded-full bg-gold-500 text-forest-950 font-semibold py-3"><PenTool size={13} /> Studio DIAM’VERO</a>
                {restNav.map(([label, href]: any) => (<a key={label} href={href} onClick={() => setOpen(false)} className="py-2.5 border-b border-white/5 hover:text-gold-300">{label}</a>))}
                <button onClick={() => { onNouveautes(); setOpen(false); }} className="text-left py-2.5 text-gold-300 flex items-center gap-2"><Sparkles size={13} /> {L.nouveautes}</button>
                <div className="flex gap-2 py-3">{(['fr','en','it'] as Lang[]).map(l => (<button key={l} onClick={() => setLang(l)} className={`px-3 py-1.5 rounded-full border uppercase ${lang === l ? 'bg-gold-500 text-forest-950 border-gold-500' : 'border-white/25'}`}>{l}</button>))}</div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
