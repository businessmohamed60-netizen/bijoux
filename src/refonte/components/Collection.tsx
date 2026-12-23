import { useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, BadgeCheck, Check, Plus, RotateCw, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { shapes, fancyColors, fmt, type Diamond } from '../lib/data';
import { useLiveDiamonds } from '../liveDiamonds';
import Gem from './Gem';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import { useTx } from '../lib/tx';
import { shapesI18n, fancyColorsI18n, shapeName, cutName, badgeName, colorName } from '../lib/dataI18n';

export function Kicker({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return <p className={`inline-flex items-center gap-3 text-[11px] tracking-[0.34em] uppercase ${dark ? 'text-forest-700' : 'text-gold-400'}`}><span className="w-8 h-px bg-gold-500 inline-block" />{children}<span className="w-8 h-px bg-gold-500 inline-block" /></p>;
}

export function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay, duration: .75, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function DiamondCard({ d, i, selected, onToggle, onOpen }: { d: Diamond; i: number; selected: boolean; onToggle: () => void; onOpen: () => void }) {
  const { t } = useT();
  const { lang } = useLang();
  const ct = d.carat.toFixed(2).replace('.', ',') + ' ct';
  const perCt = Math.round(d.price / d.carat);
  return (
    <motion.article layout initial={{ opacity: 0, scale: .94, y: 24 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: .94, y: 12 }} transition={{ duration: .5, delay: Math.min(i, 8) * .05 }} className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-cream-200 bg-white shadow-[0_10px_36px_rgba(7,27,18,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_54px_rgba(7,27,18,.15)]">
      {/* Visuel */}
      <button onClick={onOpen} className="gem-shine relative block aspect-[5/4] w-full text-left" style={{ background: `radial-gradient(circle at 50% 42%, ${d.tint} 0%, ${d.tint2}2e 55%, #ffffff 100%)` }} aria-label={`${shapeName(lang, d.shape)} ${ct}`}>
        <span className="absolute left-4 top-4 z-10 flex flex-wrap gap-1.5">
          {d.badge && <span className="rounded-full bg-forest-900 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-gold-300">{badgeName(lang, d.badge)}</span>}
          <span className="rounded-full border border-forest-900/10 bg-white/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-forest-800 backdrop-blur">{d.tech}</span>
        </span>
        <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-forest-900/10 bg-white/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-forest-800 backdrop-blur"><BadgeCheck size={12} className="text-gold-600" /> IGI</span>
        <span className="absolute inset-x-0 bottom-9 mx-auto h-4 w-1/2 rounded-[50%] bg-forest-950/10 blur-md" />
        <span className="absolute inset-0 grid place-items-center pb-3">
          <span className="inline-block transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3"><Gem shape={d.shape} tint={d.tint} tint2={d.tint2} size={128} uid={d.id} /></span>
        </span>
        <span className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center gap-1.5 text-[9px] uppercase tracking-[0.24em] text-forest-700/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"><RotateCw size={11} /> 360°</span>
      </button>

      {/* Contenu */}
      <div className="flex grow flex-col px-5 pb-5 pt-5">
        <p className="line-clamp-1 text-[10px] uppercase tracking-[0.22em] text-gold-600">{colorName(lang, d.color)}</p>
        <h3 className="mt-1.5 font-display text-[26px] leading-[1.1] text-forest-950">{shapeName(lang, d.shape)} <span className="italic text-forest-700">{ct}</span></h3>

        <dl className="mt-4 grid grid-cols-3 divide-x divide-cream-200 rounded-2xl bg-cream-50 py-2.5 text-center">
          {[[t('clarityLabel'), d.clarity], [t('specCut'), cutName(lang, d.cut)], [t('cardRef'), d.ref.split('-').slice(-1)[0]]].map(([label, value]) => (
            <div key={label} className="min-w-0 px-2">
              <dt className="text-[9px] uppercase tracking-[0.16em] text-forest-700/60">{label}</dt>
              <dd className="mt-0.5 truncate text-[12.5px] font-medium text-forest-950">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0">
            <p className="font-display text-[28px] font-semibold leading-none text-forest-950">{fmt(d.price)}</p>
            <p className="mt-1.5 whitespace-nowrap text-[11px] text-forest-700/60">{fmt(perCt)} {t('perCarat')}</p>
          </div>
          <button onClick={onToggle} aria-pressed={selected} className={`inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[11px] uppercase tracking-[0.12em] transition-all ${selected ? 'bg-gold-500 text-forest-950' : 'bg-forest-900 text-cream-50 hover:bg-gold-500 hover:text-forest-950'}`}>
            {selected ? <><Check size={14} /> {t('cardAdded')}</> : <><Plus size={14} /> {t('cardAdd')}</>}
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
  const navigate = useNavigate();
  const x = useTx();
  const { lang } = useLang();
  const sI = lang === 'fr' ? null : shapesI18n[lang];
  const fI = lang === 'fr' ? null : fancyColorsI18n[lang];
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
            <Kicker dark>{x('Explorer par forme','Explore by shape','Esplora per forma')}</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">{x('Trouvez la taille qui ','Find the cut that ','Trova il taglio che ')}<em className="text-forest-700">{x('vous ressemble','suits you','ti somiglia')}</em></h2>
          </Reveal>
          <div className="mt-12 flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x -mx-5 px-5 sm:mx-0 sm:px-0">
            {shapes.map((s, i) => { const sd = sI ? sI[i] : s; return (
              <motion.button key={s.name} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }} onClick={() => { setShape(shape === s.name ? 'Toutes' : s.name); document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' }); }} className={`snap-start shrink-0 w-[178px] rounded-[24px] border p-5 text-left transition-all duration-300 hover:-translate-y-1.5 ${shape === s.name ? 'bg-forest-900 text-cream-50 border-forest-900 shadow-[0_22px_44px_rgba(7,27,18,.3)]' : 'bg-white border-cream-200 hover:border-gold-500 hover:shadow-[0_18px_36px_rgba(7,27,18,.1)]'}`}>
                <span className="flex justify-center py-2"><Gem shape={s.name} size={76} uid={'sh' + s.name} /></span>
                <span className="block text-center font-display text-[22px] mt-1">{sd.name}</span>
                <span className={`block text-center text-[10px] tracking-[0.18em] uppercase mt-1 ${shape === s.name ? 'text-gold-300' : 'text-gold-600'}`}>{sd.best}</span>
              </motion.button>
            ); })}
          </div>
          <AnimatePresence>{shape !== 'Toutes' && (
            <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-center text-forest-800/80 font-light max-w-xl mx-auto -mt-1">
              <Sparkles size={14} className="inline text-gold-600 mr-1.5 -mt-0.5" />{(() => { const si = shapes.findIndex(s => s.name === shape); return sI && si >= 0 ? sI[si].desc : shapes[si]?.desc; })()} <button onClick={() => setShape('Toutes')} className="underline underline-offset-4 text-forest-950 font-normal">{x('Tout afficher','Show all','Mostra tutto')}</button>
            </motion.p>
          )}</AnimatePresence>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="bg-cream-100 py-20 sm:py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kicker dark>{x('Sélection populaire','Popular selection','Selezione popolare')}</Kicker>
              <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">{x('Les diamants à ','Diamonds ','I diamanti da ')}<em className="text-forest-700">{x('ne pas manquer','not to be missed','non perdere')}</em></h2>
              <p className="mt-3 text-forest-800/70 font-light max-w-lg">{x('Chaque pierre est certifiée IGI, présentée avec ses mesures exactes et livrée par DHL/EPS partout dans le monde (7 à 14 jours). Cliquez sur une pierre pour la faire pivoter.','Every stone is IGI-certified, presented with its exact measurements and delivered worldwide by DHL/EPS (7 to 14 days). Click a stone to rotate it.','Ogni pietra è certificata IGI, presentata con le sue misure esatte e consegnata in tutto il mondo con DHL/EPS (7–14 giorni). Clicca su una pietra per farla ruotare.')}</p>
            </div>
            <label className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-forest-800">
              <SlidersHorizontal size={14} className="text-gold-600" /> {x('Tri','Sort','Ordina')}
              <select value={sort} onChange={e => setSort(e.target.value)} className="bg-white border border-cream-200 rounded-full px-4 py-2.5 normal-case tracking-normal text-sm outline-none focus:border-gold-500 cursor-pointer">
                <option value="reco">{x('Recommandés','Featured','Consigliati')}</option><option value="asc">{x('Prix croissant','Price ascending','Prezzo crescente')}</option><option value="desc">{x('Prix décroissant','Price descending','Prezzo decrescente')}</option><option value="carat">{x('Carat décroissant','Carat descending','Carato decrescente')}</option>
              </select>
            </label>
          </Reveal>

          <div className="mt-9 flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 py-2 sm:mx-0 sm:px-2 sm:rounded-full sm:border sm:border-cream-200 sm:bg-white sm:w-fit sm:max-w-full sm:shadow-[0_10px_30px_rgba(7,27,18,.06)]">
            <button className={pill(universe === 'tous' && minCarat === 0)} onClick={() => quick('tous')}>{x('Tous','All','Tutti')}</button>
            <button className={pill(universe === 'incolore')} onClick={() => quick('incolore')}>{x('Incolores','Colorless','Incolori')}</button>
            <button className={pill(universe === 'fancy')} onClick={() => quick('fancy')}>Fancy Color</button>
            <button className={pill(minCarat === 1)} onClick={() => { setMinCarat(minCarat === 1 ? 0 : 1); }}>{x('À partir de 1 ct','From 1 ct','Da 1 ct')}</button>
            <button className={pill(minCarat === 2)} onClick={() => { setMinCarat(minCarat === 2 ? 0 : 2); }}>{x('À partir de 2 ct','From 2 ct','Da 2 ct')}</button>
            {["Ovale", "Coussin", "Ronde", "Poire"].map(s => <button key={s} className={pill(shape === s)} onClick={() => setShape(shape === s ? 'Toutes' : s)}>{shapeName(lang, s)}</button>)}
          </div>

          <p className="mt-4 text-[12px] tracking-[0.16em] uppercase text-forest-700/60">{loading ? x('Chargement du catalogue…','Loading the catalogue…','Caricamento del catalogo…') : <>{filtered.length} {filtered.length > 1 ? x('diamants','diamonds','diamanti') : x('diamant','diamond','diamante')}</>}{search && <> {x('pour','for','per')} « {search} »</>}</p>
          {loading ? null : error ? (
            <div className="mt-10 bg-white rounded-[28px] border border-dashed border-gold-500/60 p-12 text-center">
              <p className="font-display text-2xl text-forest-950">{x('Impossible de charger le catalogue.','Unable to load the catalogue.','Impossibile caricare il catalogo.')}</p>
              <button onClick={() => window.location.reload()} className="mt-4 underline underline-offset-4 text-forest-800">{x('Réessayer','Try again','Riprova')}</button>
            </div>
          ) : filtered.length === 0 ? (
            <div className="mt-10 bg-white rounded-[28px] border border-dashed border-gold-500/60 p-12 text-center">
              <Gem shape="Ovale" size={70} uid="empty" />
              <p className="font-display text-2xl mt-4 text-forest-950">{x('Aucun diamant ne correspond à ces critères.','No diamond matches these criteria.','Nessun diamante corrisponde a questi criteri.')}</p>
              <button onClick={() => quick('tous')} className="mt-4 underline underline-offset-4 text-forest-800">{x('Réinitialiser les filtres','Reset filters','Reimposta i filtri')}</button>
            </div>
          ) : (
            <motion.div layout className="mt-8 grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6">
              <AnimatePresence mode="popLayout">{filtered.map((d, i) => <DiamondCard key={d.id} d={d} i={i} selected={selected.includes(d.id)} onToggle={() => onToggle(d)} onOpen={() => navigate(`/diamond/${d.id}`)} />)}</AnimatePresence>
            </motion.div>
          )}
          <Reveal className="mt-10 text-center">
            <a href="#sur-mesure" className="inline-flex items-center gap-2 text-[12px] tracking-[0.2em] uppercase text-forest-900 border border-forest-900/30 rounded-full px-7 py-3.5 hover:bg-forest-900 hover:text-gold-300 transition-all">{x('Voir toute la collection','View the whole collection','Vedi tutta la collezione')} <ArrowRight size={14} /></a>
          </Reveal>
        </div>
      </section>

      {/* Univers */}
      <section id="univers" className="bg-forest-950 py-20 sm:py-28 scroll-mt-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Reveal className="text-center">
            <Kicker>{x('Choisissez votre univers','Choose your universe','Scegli il tuo universo')}</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-cream-50">{x('Deux éclats, ','Two sparkles, ','Due bagliori, ')}<em className="gold-text">{x('une même exigence','one standard','la stessa esigenza')}</em></h2>
          </Reveal>
          <div className="mt-12 flex flex-col md:flex-row gap-5 md:h-[440px]">
            <button onClick={() => quick('incolore')} className="group relative flex-1 hover:flex-[1.6] transition-[flex] duration-700 ease-out rounded-[30px] overflow-hidden min-h-[280px] text-left">
              <img src="/images/orig/bijoux.webp" alt={x('Diamant incolore sur velours émeraude','Colorless diamond on emerald velvet','Diamante incolore su velluto smeraldo')} className="absolute inset-0 w-full h-full object-cover object-[68%_center] group-hover:scale-105 transition-transform duration-[1400ms]" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/25 to-transparent" />
              <span className="relative block p-7 sm:p-9 mt-auto md:absolute md:bottom-0">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-300">{x('Notre signature','Our signature','La nostra firma')}</span>
                <span className="block font-display text-4xl text-cream-50 mt-2">{x('Incolores','Colorless','Incolori')}</span>
                <span className="block text-cream-100/80 font-light mt-2 max-w-sm">{x('Le classique intemporel : pureté, brillance et élégance. Des pierres parmi les plus blanches, certifiées IGI.','The timeless classic: purity, brilliance and elegance. Some of the whitest stones, IGI-certified.','Il classico senza tempo: purezza, brillantezza ed eleganza. Pietre tra le più bianche, certificate IGI.')}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold-300 opacity-0 group-hover:opacity-100 transition duration-500">{x('Explorer les incolores','Explore colorless','Esplora gli incolori')} <ArrowRight size={13} /></span>
              </span>
            </button>
            <button onClick={() => quick('fancy')} className="group relative flex-1 hover:flex-[1.6] transition-[flex] duration-700 ease-out rounded-[30px] overflow-hidden min-h-[280px] text-left">
              <img src="/images/woman-jewelry.jpg" alt={x('Diamant Fancy Color porté','Fancy Color diamond worn','Diamante Fancy Color indossato')} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1400ms]" />
              <span className="absolute inset-0 bg-gradient-to-t from-forest-950/92 via-forest-950/25 to-transparent" />
              <span className="relative block p-7 sm:p-9 mt-auto md:absolute md:bottom-0">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold-300">{x('Couleur · Rare','Colour · Rare','Colore · Raro')}</span>
                <span className="block font-display text-4xl text-cream-50 mt-2">Fancy Color</span>
                <span className="block text-cream-100/80 font-light mt-2 max-w-sm">{x('Jaune, rose, chocolat, noir, vert, bleu : des couleurs rares et audacieuses, au cœur de l’univers de la Maison.','Yellow, pink, chocolate, black, green, blue: rare and bold colours at the heart of the House’s universe.','Giallo, rosa, cioccolato, nero, verde, blu: colori rari e audaci, al cuore dell’universo della Maison.')}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold-300 opacity-0 group-hover:opacity-100 transition duration-500">{x('Explorer les Fancy Color','Explore Fancy Color','Esplora i Fancy Color')} <ArrowRight size={13} /></span>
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
              <p className="relative mt-2 text-[11px] tracking-[0.28em] uppercase text-gold-300">{fancy.label} · {x('Certifié IGI','IGI certified','Certificato IGI')}</p>
            </Reveal>
            <Reveal delay={.1}>
              <Kicker>{x('Couleur','Colour','Colore')}</Kicker>
              <h3 className="font-display text-4xl sm:text-[44px] leading-tight mt-4 text-cream-50">{x('Diamants ','Lab-grown ','Diamanti ')}<em className="gold-text">Fancy Color</em>{x(' de laboratoire',' diamonds',' da laboratorio')}</h3>
              <p className="mt-4 text-cream-100/75 font-light leading-relaxed">{x('Rose, vert, jaune ou bleu : certaines des teintes les plus rares des diamants de laboratoire, aux nuances captivantes. Touchez une couleur pour la voir naître sous vos yeux.','Pink, green, yellow or blue: some of the rarest hues of lab-grown diamonds, with captivating nuances. Tap a colour to watch it come to life.','Rosa, verde, giallo o blu: alcune delle tonalità più rare dei diamanti da laboratorio, dalle sfumature affascinanti. Tocca un colore per vederlo nascere davanti ai tuoi occhi.')}</p>
              <div className="mt-7 flex flex-wrap gap-2.5">
                {fancyColors.map((c, i) => (
                  <button key={c.name} onClick={() => setFancyIdx(i)} className={`inline-flex items-center gap-2 rounded-full pl-2.5 pr-4 py-2 text-[11px] tracking-[0.12em] uppercase border transition-all ${i === fancyIdx ? 'bg-cream-50 text-forest-950 border-cream-50' : 'border-white/25 text-cream-100/85 hover:border-gold-400 hover:text-gold-300'}`}>
                    <span className="w-4 h-4 rounded-full border border-black/20" style={{ background: `linear-gradient(135deg, ${c.tint}, ${c.tint2})` }} />{fI ? fI[i].name : c.name}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={fancy.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .35 }} className="mt-6 border-l-2 border-gold-500 pl-5">
                  <p className="text-cream-100/90 font-light leading-relaxed">{fI ? fI[fancyIdx].desc : fancy.desc}</p>
                  <p className="mt-2 text-[12px] tracking-[0.14em] uppercase text-gold-300/90">{fI ? fI[fancyIdx].detail : fancy.detail}</p>
                </motion.div>
              </AnimatePresence>
              <button onClick={() => quick('fancy')} className="mt-8 inline-flex items-center gap-2 bg-gold-500 text-forest-950 font-medium text-[12px] tracking-[0.18em] uppercase rounded-full px-7 py-3.5 hover:bg-gold-400 transition">{x('Explorer toute la collection Fancy Color','Explore the whole Fancy Color collection','Esplora tutta la collezione Fancy Color')} <ArrowRight size={14} /></button>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
