import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BadgeCheck, Check, Plus, RotateCw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { shapes, fancyColors, fmt, type Diamond } from '../lib/data';
import { useLiveDiamonds } from '../liveDiamonds';
import Gem from './Gem';

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`inline-flex items-center gap-3 text-[11px] tracking-[0.34em] uppercase ${dark ? 'text-forest-700' : 'text-gold-400'}`}><span className="w-8 h-px bg-gold-500 inline-block" />{children}<span className="w-8 h-px bg-gold-500 inline-block" /></p>;
}

export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay, duration: .75, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function DiamondCard({ d, i, selected, onToggle, onOpen }: { d: Diamond; i: number; selected: boolean; onToggle: () => void; onOpen: () => void }) {
  return (
    <motion.article layout initial={{ opacity: 0, scale: .92, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .92, y: 12 }} transition={{ duration: .5, delay: i * .05 }} className="group bg-white rounded-[26px] border border-cream-200 overflow-hidden shadow-[0_10px_36px_rgba(7,27,18,.06)] hover:shadow-[0_26px_54px_rgba(7,27,18,.15)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
      <button onClick={onOpen} className="relative gem-shine text-left" style={{ background: `radial-gradient(circle at 50% 38%, ${d.tint} 0%, ${d.tint2}26 55%, #ffffff 85%)` }} aria-label={`Voir ${d.shape} ${d.carat} carat`}>
        <span className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5">
          {d.badge && <span className="text-[9px] tracking-[0.16em] uppercase bg-forest-900 text-gold-300 rounded-full px-2.5 py-1">{d.badge}</span>}
          <span className="text-[9px] tracking-[0.16em] uppercase bg-white/85 backdrop-blur border border-forest-900/10 rounded-full px-2.5 py-1 text-forest-800">{d.tech}</span>
        </span>
        <span className="absolute top-4 right-4 z-10 w-9 h-9 grid place-items-center rounded-full bg-white/80 backdrop-blur border border-forest-900/10 text-forest-700 opacity-0 group-hover:opacity-100 transition" title="Vue 360° — cliquez pour pivoter"><RotateCw size={15} /></span>
        <span className="flex justify-center py-9 pb-6">
          <span className="group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 inline-block"><Gem shape={d.shape} tint={d.tint} tint2={d.tint2} size={118} uid={d.id} /></span>
        </span>
        <span className="block text-center pb-5 text-[10px] tracking-[0.26em] uppercase text-forest-700/60">{d.shape} · {d.carat.toFixed(2).replace('.', ',')} ct · {d.color}</span>
      </button>
      <div className="px-5 pb-5 flex flex-col grow">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display text-[22px] leading-tight text-forest-950">{d.shape} <span className="italic text-forest-700">{d.carat.toFixed(2).replace('.', ',')} ct</span></h3>
            <p className="text-[11px] tracking-[0.18em] uppercase text-forest-700/70 mt-0.5">Réf. {d.ref} · {d.clarity} · {d.cut}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] text-forest-700 shrink-0 mt-1"><BadgeCheck size={13} className="text-gold-600" /> IGI</span>
        </div>
        <div className="mt-4 flex items-end justify-between border-t border-dashed border-cream-200 pt-4 mt-auto">
          <div>
            <p className="font-display text-[26px] leading-none text-forest-950 font-semibold">{fmt(d.price)}</p>
            <p className="text-[11px] whitespace-nowrap text-forest-700/60 mt-1">{fmt(Math.round(d.price / d.carat))} / ct · TVA incluse</p>
          </div>
          <button onClick={onToggle} className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] tracking-[0.1em] uppercase transition-all ${selected ? 'bg-forest-900 text-gold-300' : 'bg-forest-900 text-cream-50 hover:bg-gold-500 hover:text-forest-950'}`}>
            {selected ? <><Check size={13} /> Sélectionné</> : <><Plus size={13} /> Ma sélection</>}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Collection({ selected, onToggle, search }: { selected: string[]; onToggle: (d: Diamond) => void; search: string }) {
  const { diamonds, loading, error } = useLiveDiamonds();
  const [universe, setUniverse] = useState<'tous' | 'incolore' | 'fancy'>('tous');
  const [shape, setShape] = useState('Toutes');
  const [minCarat, setMinCarat] = useState(0);
  const [sort, setSort] = useState('reco');
  const [openD, setOpenD] = useState<Diamond | null>(null);
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenD(null); }; window.addEventListener('keydown', f); return () => window.removeEventListener('keydown', f); }, []);
  const [fancyIdx, setFancyIdx] = useState(1);
  const fancy = fancyColors[fancyIdx];
  const filtered = useMemo(() => {
    let list = diamonds.filter(d =>
      (universe === 'tous' || d.universe === universe) &&
      (shape === 'Toutes' || d.shape === shape) && d.carat >= minCarat &&
      (!search || `${d.shape} ${d.color} ${d.carat} ${d.ref} ${d.universe}`.toLowerCase().includes(search.toLowerCase())));
    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 'carat') list = [...list].sort((a, b) => b.carat - a.carat);
    return list;
  }, [diamonds, universe, shape, minCarat, sort, search]);
  const quick = (u: typeof universe, s = 'Toutes', c = 0) => { setUniverse(u); setShape(s); setMinCarat(c); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); };
  const pill = (active: boolean) => `rounded-full px-4 py-2 text-[11px] tracking-[0.14em] uppercase border transition-all whitespace-nowrap ${active ? 'bg-forest-900 text-gold-300 border-forest-900' : 'bg-white text-forest-800 border-cream-200 hover:border-gold-500 hover:text-forest-950'}`;
  return (
    <>
      {/* Explorer par forme */}
      <section className="bg-cream-50 py-20 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center">
            <Kicker dark>Explorer par forme</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">Trouvez la taille qui <em className="text-forest-700">vous ressemble</em></h2>
          </Reveal>
          <div className="mt-12 flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x -mx-5 px-5 sm:mx-0 sm:px-0">
            {shapes.map((s, i) => (
              <motion.button key={s.name} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} onClick={() => { setShape(shape === s.name ? 'Toutes' : s.name); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} className={`snap-start shrink-0 w-[178px] rounded-[24px] border p-5 text-left transition-all duration-300 hover:-translate-y-1.5 ${shape === s.name ? 'bg-forest-900 text-cream-50 border-forest-900 shadow-[0_22px_44px_rgba(7,27,18,.3)]' : 'bg-white border-cream-200 hover:border-gold-500 hover:shadow-[0_18px_36px_rgba(7,27,18,.1)]'}`}>
                <span className="flex justify-center py-2"><Gem shape={s.name} size={76} uid={'sh' + s.name} /></span>
                <span className="block text-center font-display text-[22px] mt-1">{s.name}</span>
                <span className={`block text-center text-[10px] tracking-[0.18em] uppercase mt-1 ${shape === s.name ? 'text-gold-300' : 'text-gold-600'}`}>{s.best}</span>
              </motion.button>
            ))}
          </div>
          <AnimatePresence>{shape !== 'Toutes' && (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-forest-800/80 font-light max-w-xl mx-auto -mt-1">
              <Sparkles size={14} className="inline text-gold-600 mr-1.5 -mt-0.5" />{shapes.find(s => s.name === shape)?.desc} <button onClick={() => setShape('Toutes')} className="underline underline-offset-4 text-forest-950 font-normal">Tout afficher</button>
            </motion.p>
          )}</AnimatePresence>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="bg-cream-100 py-20 sm:py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker dark>Sélection populaire</Kicker>
              <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">Les diamants à <em className="text-forest-700">ne pas manquer</em></h2>
              <p className="mt-3 text-forest-800/70 font-light max-w-lg">Chaque pierre est certifiée IGI, présentée avec ses mesures exactes et livrée par DHL/EPS partout dans le monde (7 à 14 jours). Cliquez sur une pierre pour la faire pivoter.</p>
            </div>
            <label className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-forest-800">
              <SlidersHorizontal size={14} className="text-gold-600" /> Tri
              <select value={sort} onChange={e => setSort(e.target.value)} className="bg-white border border-cream-200 rounded-full px-4 py-2.5 normal-case tracking-normal text-sm outline-none focus:border-gold-500 cursor-pointer">
                <option value="reco">Recommandés</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option><option value="carat">Carat décroissant</option>
              </select>
            </label>
          </Reveal>

          <div className="mt-9 flex gap-2.5 overflow-x-auto pb-2 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
            <button className={pill(universe === 'tous' && minCarat === 0)} onClick={() => quick('tous')}>Tous</button>
            <button className={pill(universe === 'incolore')} onClick={() => quick('incolore')}>Incolores</button>
            <button className={pill(universe === 'fancy')} onClick={() => quick('fancy')}>Fancy Color</button>
            <button className={pill(minCarat === 1)} onClick={() => { setMinCarat(minCarat === 1 ? 0 : 1); }}>À partir de 1 ct</button>
            <button className={pill(minCarat === 2)} onClick={() => { setMinCarat(minCarat === 2 ? 0 : 2); }}>À partir de 2 ct</button>
            {["Ovale", "Coussin", "Ronde", "Poire"].map(s => <button key={s} className={pill(shape === s)} onClick={() => setShape(shape === s ? 'Toutes' : s)}>{s}</button>)}
          </div>

          <p className="mt-4 text-[12px] tracking-[0.16em] uppercase text-forest-700/60">{loading ? 'Chargement du catalogue…' : <>{filtered.length} diamant{filtered.length > 1 ? 's' : ''}</>}{search && <> pour « {search} »</>}</p>
          {loading ? null : error ? (
            <div className="mt-10 bg-white rounded-[28px] border border-dashed border-gold-500/60 p-12 text-center">
              <p className="font-display text-2xl text-forest-950">Impossible de charger le catalogue.</p>
              <button onClick={() => window.location.reload()} className="mt-4 underline underline-offset-4 text-forest-800">Réessayer</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-10 bg-white rounded-[28px] border border-dashed border-gold-500/60 p-12 text-center">
              <Gem shape="Ovale" size={70} uid="empty" />
              <p className="font-display text-2xl mt-4 text-forest-950">Aucun diamant ne correspond à ces critères.</p>
              <button onClick={() => quick('tous')} className="mt-4 underline underline-offset-4 text-forest-800">Réinitialiser les filtres</button>
            </div>
          ) : (
            <motion.div layout className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">{filtered.map((d, i) => <DiamondCard key={d.id} d={d} i={i} selected={selected.includes(d.id)} onToggle={() => onToggle(d)} onOpen={() => setOpenD(d)} />)}</AnimatePresence>
            </motion.div>
          )}
          <Reveal className="mt-10 text-center">
            <a href="#sur-mesure" className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase text-forest-900 border border-forest-900/30 rounded-full px-7 py-3.5 hover:bg-forest-900 hover:text-gold-300 transition-all">Voir toute la collection <ArrowRight size={14} /></a>
          </Reveal>
        </div>
      </section>

      {/* Univers */}
      <section id="univers" className="bg-forest-950 py-20 sm:py-28 scroll-mt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center">
            <Kicker>Choisissez votre univers</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-cream-50">Deux éclats, <em className="gold-text">une même exigence</em></h2>
          </Reveal>
          <div className="mt-12 flex flex-col md:flex-row gap-5 md:h-[440px]">
            <button onClick={() => quick('incolore')} className="group relative flex-1 hover:flex-[1.6] transition-[flex] duration-700 ease-out rounded-[30px] overflow-hidden min-h-[280px] text-left">
              <img src="/images/orig/bijoux.webp" alt="Diamant incolore sur velours émeraude" className="absolute inset-0 w-full h-full object-cover object-[68%_center] group-hover:scale-105 transition-transform duration-[1400ms]" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/25 to-transparent" />
              <span className="relative block p-7 sm:p-9 mt-auto md:absolute md:bottom-0">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-300">Notre signature</span>
                <span className="block font-display text-4xl text-cream-50 mt-2">Incolores</span>
                <span className="block text-cream-100/80 font-light mt-2 max-w-sm">Le classique intemporel : pureté, brillance et élégance. Des pierres parmi les plus blanches, certifiées IGI.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold-300 opacity-0 group-hover:opacity-100 transition duration-500">Explorer les incolores <ArrowRight size={13} /></span>
              </span>
            </button>
            <button onClick={() => quick('fancy')} className="group relative flex-1 hover:flex-[1.6] transition-[flex] duration-700 ease-out rounded-[30px] overflow-hidden min-h-[280px] text-left">
              <img src="/images/woman-jewelry.jpg" alt="Diamant Fancy Color porté" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1400ms]" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/25 to-transparent" />
              <span className="relative block p-7 sm:p-9 mt-auto md:absolute md:bottom-0">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-300">Couleur · Rare</span>
                <span className="block font-display text-4xl text-cream-50 mt-2">Fancy Color</span>
                <span className="block text-cream-100/80 font-light mt-2 max-w-sm">Jaune, rose, chocolat, noir, vert, bleu : des couleurs rares et audacieuses, au cœur de l’univers de la Maison.</span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold-300 opacity-0 group-hover:opacity-100 transition duration-500">Explorer les Fancy Color <ArrowRight size={13} /></span>
              </span>
            </button>
          </div>

          {/* Palette fancy */}
          <div className="mt-16 grid lg:grid-cols-2 gap-10 items-center">
            <Reveal className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-forest-800 to-forest-950 p-10 grid place-items-center min-h-[340px] overflow-hidden">
              <span className="absolute inset-0 opacity-25" style={{ background: `radial-gradient(circle at 50% 45%, ${fancy.tint}55, transparent 62%)` }} />
              <AnimatePresence mode="wait">
                <motion.span key={fancy.name} initial={{ scale: .7, rotate: -8, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: .8, opacity: 0 }} transition={{ type: 'spring', stiffness: 120, damping: 16 }} className="floaty relative">
                  <Gem shape="Ovale" tint={fancy.tint} tint2={fancy.tint2} size={210} uid={'fancy' + fancy.name} />
                </motion.span>
              </AnimatePresence>
              <p className="relative mt-2 text-[11px] tracking-[0.28em] uppercase text-gold-300">{fancy.label} · Certifié IGI</p>
            </Reveal>
            <Reveal delay={.1}>
              <Kicker>Couleur</Kicker>
              <h3 className="font-display text-4xl sm:text-[44px] leading-tight mt-4 text-cream-50">Diamants <em className="gold-text">Fancy Color</em> de laboratoire</h3>
              <p className="mt-4 text-cream-100/75 font-light leading-relaxed">Rose, vert, jaune ou bleu : certaines des teintes les plus rares des diamants de laboratoire, aux nuances captivantes. Touchez une couleur pour la voir naître sous vos yeux.</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {fancyColors.map((c, i) => (
                  <button key={c.name} onClick={() => setFancyIdx(i)} className={`inline-flex items-center gap-2 rounded-full pl-2.5 pr-4 py-2 text-[11px] tracking-[0.12em] uppercase border transition-all ${i === fancyIdx ? 'bg-cream-50 text-forest-950 border-cream-50' : 'border-white/25 text-cream-100/85 hover:border-gold-400 hover:text-gold-300'}`}>
                    <span className="w-4 h-4 rounded-full border border-black/20" style={{ background: `linear-gradient(135deg, ${c.tint}, ${c.tint2})` }} />{c.name}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={fancy.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }} className="mt-6 border-l-2 border-gold-500 pl-5">
                  <p className="text-cream-100/90 font-light leading-relaxed">{fancy.desc}</p>
                  <p className="mt-2 text-[12px] tracking-[0.14em] uppercase text-gold-300/90">{fancy.detail}</p>
                </motion.div>
              </AnimatePresence>
              <button onClick={() => quick('fancy')} className="mt-8 inline-flex items-center gap-2 bg-gold-500 text-forest-950 font-medium text-[12px] tracking-[0.18em] uppercase rounded-full px-7 py-3.5 hover:bg-gold-400 transition">Explorer toute la collection Fancy Color <ArrowRight size={14} /></button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Modal diamant */}
      <AnimatePresence>{openD && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] bg-forest-950/70 backdrop-blur-sm grid place-items-center p-4" onClick={() => setOpenD(null)}>
          <motion.div initial={{ y: 40, scale: .95, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 20 }} onClick={e => e.stopPropagation()} className="bg-cream-50 rounded-[30px] max-w-3xl w-full overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="grid sm:grid-cols-2">
              <div className="relative grid place-items-center py-12" style={{ background: `radial-gradient(circle at 50% 40%, ${openD.tint}, #ffffff 72%)` }}>
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-forest-900 text-gold-300 rounded-full px-3 py-1.5">Glisser · Vue 360°</span>
                <motion.span animate={{ rotateY: [0, 360] }} transition={{ repeat: Infinity, duration: 7, ease: 'linear' }} style={{ transformStyle: 'preserve-3d' }} className="floaty inline-block">
                  <Gem shape={openD.shape} tint={openD.tint} tint2={openD.tint2} size={190} uid={'m' + openD.id} />
                </motion.span>
                <span className="mt-3 text-[10px] tracking-[0.24em] uppercase text-forest-700/60">Rotation automatique · {openD.tech}</span>
              </div>
              <div className="p-7 sm:p-8 relative">
                <button onClick={() => setOpenD(null)} className="absolute top-4 right-4 w-9 h-9 grid place-items-center rounded-full bg-cream-100 hover:bg-cream-200" aria-label="Fermer"><X size={16} /></button>
                <p className="text-[10px] tracking-[0.26em] uppercase text-gold-600">Réf. {openD.ref} · IGI certifié</p>
                <h3 className="font-display text-3xl mt-2 text-forest-950">{openD.shape} <em className="text-forest-700">{openD.carat.toFixed(2).replace('.', ',')} ct</em></h3>
                <dl className="mt-5 space-y-2.5 text-sm">
                  {[['Couleur', openD.color], ['Pureté', openD.clarity], ['Taille', openD.cut], ['Polissage', openD.polish ?? '—'], ['Symétrie', openD.symmetry ?? '—'], ['Mesures', openD.measure], ['Origine', openD.tech]].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-dashed border-cream-200 pb-2"><dt className="text-forest-700/70">{k}</dt><dd className="font-medium text-forest-950">{v}</dd></div>
                  ))}
                </dl>
                <p className="mt-5 flex items-center gap-2 text-[12px] text-forest-700"><BadgeCheck size={15} className="text-gold-600" /> Certificat gemmologique inclus · Livraison DHL/EPS assurée · 7 à 14 jours</p>
                <div className="mt-5 flex items-center justify-between">
                  <p className="font-display text-3xl font-semibold text-forest-950">{fmt(openD.price)}</p>
                  <button onClick={() => onToggle(openD)} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] tracking-[0.14em] uppercase transition-all ${selected.includes(openD.id) ? 'bg-forest-900 text-gold-300' : 'bg-gold-500 text-forest-950 hover:bg-gold-400'}`}>
                    {selected.includes(openD.id) ? <><Check size={13} /> Dans la sélection</> : <><Plus size={13} /> Ajouter</>}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}</AnimatePresence>
    </>
  );
}
