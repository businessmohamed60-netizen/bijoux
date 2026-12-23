import atelierImg from '@/assets/atelier.jpg';
import { useLang } from '@/lib/i18n';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Award, BookOpen, Flame, Gem, PenTool, FlaskConical, ShieldCheck, Sparkles, Truck, Eye } from 'lucide-react';
import { Kicker, Reveal } from './Collection';
import GemSvg from './Gem';
import { fmt } from '../lib/data';
import { useTx } from '../lib/tx';

const steps = [
  { n:'01', title:'Votre vision, notre expertise, votre devis', text:'Partagez votre projet : nos gemmologues vous conseillent et vous adressent un devis détaillé, sans engagement.', icon: Eye },
  { n:'02', title:'Un design perfectionné', text:'Nous réalisons des croquis et validations 3D jusqu’à ce que chaque détail vous ressemble.', icon: PenTool },
  { n:'03', title:'Un savoir-faire artisanal italien', text:'Votre bijou est fait à la main en Italie par nos artisans joailliers partenaires, en or 18K ou platine 950.', icon: Award },
  { n:'04', title:'Une livraison sereine', text:'Livraison DHL/EPS partout dans le monde, sécurisée et assurée, en 7 à 14 jours. Votre diamant, certifié IGI, prêt à briller.', icon: Truck },
];

const SM = {
  en: { steps: [['Your vision, our expertise, your quote','Share your project: our gemmologists advise you and send a detailed, no-obligation quote.'],['A perfected design','We produce sketches and 3D approvals until every detail feels like you.'],['Italian craftsmanship','Your piece is handmade in Italy by our partner jewellers, in 18K gold or platinum 950.'],['Delivery with peace of mind','Secure, insured DHL/EPS delivery worldwide in 7 to 14 days. Your IGI-certified diamond, ready to shine.']], kicker:'Bespoke jewellery', h:'A bespoke creation that ', em:'reflects your vision', cta:'Request a quote', note:'18K gold or platinum 950 · No-obligation quote' },
  it: { steps: [['La tua visione, la nostra esperienza, il tuo preventivo','Condividi il tuo progetto: i nostri gemmologi ti consigliano e inviano un preventivo dettagliato, senza impegno.'],['Un design perfezionato','Realizziamo schizzi e approvazioni 3D finché ogni dettaglio ti rispecchia.'],['Artigianato italiano','Il tuo gioiello è fatto a mano in Italia dai nostri gioiellieri partner, in oro 18K o platino 950.'],['Una consegna serena','Consegna DHL/EPS in tutto il mondo, sicura e assicurata, in 7–14 giorni. Il tuo diamante certificato IGI, pronto a brillare.']], kicker:'Gioielleria su misura', h:'Una creazione su misura che ', em:'riflette la tua visione', cta:'Richiedi un preventivo', note:'Oro 18K o platino 950 · Preventivo senza impegno' },
};

export function SurMesure() {
  const { lang } = useLang();
  const x = useTx();
  const c = lang === 'fr' ? null : SM[lang];
  const list = steps.map((s, i) => (c ? { ...s, title: c.steps[i][0], text: c.steps[i][1] } : s));
  const [active, setActive] = useState(0);
  const st = list[active];
  return (
    <section id="sur-mesure" className="bg-cream-50 py-20 sm:py-28 scroll-mt-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal className="relative order-2 lg:order-1">
          <motion.div initial={{ clipPath: 'inset(0 0 100% 0 round 30px)' }} whileInView={{ clipPath: 'inset(0 0 0% 0 round 30px)' }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} className="rounded-[30px] overflow-hidden shadow-[0_30px_70px_rgba(7,27,18,.22)]">
            <img src={atelierImg} alt={x('Atelier de joaillerie — création sur mesure', 'Jewellery workshop — bespoke creation', 'Laboratorio di gioielleria — creazione su misura')} className="w-full h-[420px] sm:h-[510px] object-cover" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .5 }} className="absolute -bottom-6 left-5 right-5 sm:left-auto sm:right-[-18px] sm:w-[300px] bg-forest-900 text-cream-50 rounded-[22px] p-5 shadow-2xl border border-gold-500/30">
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                <p className="font-display text-4xl gold-text font-semibold">{st.n}</p>
                <p className="font-medium mt-1">{st.title}</p>
                <p className="text-[13px] text-cream-100/70 font-light mt-1 leading-relaxed">{st.text}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </Reveal>
        <div className="order-1 lg:order-2 pb-16 lg:pb-0">
          <Reveal><Kicker dark>{c?.kicker ?? 'Joaillerie sur mesure'}</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl leading-[1.08] mt-4 text-forest-950">{c?.h ?? 'Une création sur mesure qui '}<em className="text-forest-700">{c?.em ?? 'reflète votre vision'}</em></h2>
            <p className="mt-5 text-forest-800/75 font-light leading-relaxed">{c ? (lang === 'en' ? 'Imagine a piece designed entirely around your vision, your lab-grown diamond and your story.' : 'Immagina un gioiello pensato interamente intorno alla tua visione, al tuo diamante di laboratorio e alla tua storia.') : 'Imaginez une création entièrement imaginée autour de votre vision, de votre diamant de laboratoire et de votre histoire. La Maison vous accompagne dans la création d’un bijou unique, conçu sur une page blanche et façonné selon vos moindres désirs.'}</p>
          </Reveal>
          <div className="mt-9 space-y-2.5">
            {list.map((s, i) => (
              <button key={s.n} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} className={`w-full flex items-center gap-4 rounded-2xl px-5 py-4 text-left border transition-all duration-300 ${active === i ? 'bg-forest-900 text-cream-50 border-forest-900 shadow-[0_16px_34px_rgba(7,27,18,.25)] translate-x-1.5' : 'bg-white border-cream-200 hover:border-gold-500'}`}>
                <span className={`font-display text-2xl ${active === i ? 'gold-text font-semibold' : 'text-gold-600'}`}>{s.n}</span>
                <span className="flex-1">
                  <span className="block font-medium text-[15px]">{s.title}</span>
                  {active === i && <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="block text-[13px] font-light text-cream-100/70 mt-0.5">{s.text}</motion.span>}
                </span>
                <s.icon size={18} className={active === i ? 'text-gold-300' : 'text-forest-700/50'} />
              </button>
            ))}
          </div>
          <Reveal delay={.15} className="mt-8">
            <a href="#contact" className="inline-flex items-center gap-2 bg-forest-900 text-cream-50 text-[12px] tracking-[0.18em] uppercase rounded-full px-7 py-4 hover:bg-gold-500 hover:text-forest-950 transition-all">{c?.cta ?? 'Créer votre bijou'} <ArrowRight size={14} /></a>
            <span className="ml-4 text-[12px] text-forest-700/70">{c?.note ?? 'Or 18K ou platine 950 · Devis sans engagement'}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Bijoutier() {
  const x = useTx();
  return (
    <section className="relative bg-forest-950 py-20 sm:py-28 overflow-hidden">
      <span className="absolute inset-0 opacity-[0.13]" style={{ background: 'radial-gradient(circle at 78% 30%, #c9a86a, transparent 42%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-[1fr_1.15fr] gap-12 items-center">
        <Reveal className="relative">
          <div className="rounded-[30px] overflow-hidden border border-gold-500/25 shadow-[0_30px_70px_rgba(0,0,0,.45)]">
            <motion.img src="/images/orig/diamant.webp" alt={x('Le bijoutier DIAM’VERO dans son atelier', 'The DIAM’VERO jeweller in his workshop', 'Il gioielliere DIAM’VERO nel suo laboratorio')} className="w-full h-[440px] object-cover object-[38%_center]" initial={{ scale: 1.16 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }} />
          </div>
          <motion.span initial={{ rotate: -14, opacity: 0 }} whileInView={{ rotate: -6, opacity: 1 }} viewport={{ once: true }} transition={{ delay: .5, type: 'spring', stiffness: 90 }} className="absolute -top-5 -right-2 sm:right-6 bg-gold-500 text-forest-950 rounded-2xl px-4 py-3 shadow-xl flex items-center gap-2.5">
            <Gem size={18} /><span className="text-[11px] tracking-[0.16em] uppercase font-medium leading-tight">{x('La DIAM’VERO', 'La DIAM’VERO', 'La DIAM’VERO')}<br />{x('Bijouterie & gemmologie', 'Jewellery & gemmology', 'Gioielleria e gemmologia')}</span>
          </motion.span>
        </Reveal>
        <div>
          <Reveal><Kicker>{x('Le mot du bijoutier', 'A word from the jeweller', 'La parola del gioielliere')}</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-cream-50 leading-tight">{x('La beauté se reconnaît ', 'Beauty is recognised ', 'La bellezza si riconosce ')}<em className="gold-text">{x('dans les détails', 'in the details', 'nei dettagli')}</em></h2>
          </Reveal>
          <Reveal delay={.1} className="mt-6 space-y-4 text-cream-100/75 font-light leading-relaxed">
            <p>{x('Depuis toujours, le métier de bijoutier commence par une écoute attentive. Comprendre une personnalité, une histoire et une émotion pour choisir la pierre qui leur ressemble.', 'A jeweller’s craft has always begun with careful listening: understanding a personality, a story and an emotion in order to choose the stone that suits them.', 'Da sempre il mestiere del gioielliere comincia da un ascolto attento: comprendere una personalità, una storia e un’emozione per scegliere la pietra che le somiglia.')}</p>
            <p>{x('Chaque diamant que nous sélectionnons est observé avec le même regard : celui d’un professionnel qui cherche l’équilibre entre la lumière, la matière et le geste. C’est cette exigence qui donne naissance aux bijoux que l’on garde toute une vie.', 'Every diamond we select is examined with the same eye: that of a professional seeking balance between light, material and gesture. It is this standard that gives rise to jewellery you keep for a lifetime.', 'Ogni diamante che selezioniamo viene osservato con lo stesso sguardo: quello di un professionista che cerca l’equilibrio tra luce, materia e gesto. È questa esigenza che dà vita ai gioielli che si conservano per tutta la vita.')}</p>
          </Reveal>
          <Reveal delay={.2}>
            <blockquote className="mt-8 border-l-2 border-gold-500 pl-6 font-display italic text-[24px] sm:text-[28px] leading-snug text-cream-50">{x('« Un beau bijou ne se contente pas de briller. Il raconte quelque chose de vous. »', '“A beautiful piece of jewellery does more than sparkle. It tells something about you.”', '«Un bel gioiello non si limita a brillare. Racconta qualcosa di te.»')}</blockquote>
            <p className="mt-4 text-[11px] tracking-[0.28em] uppercase text-gold-400">{x('La DIAM’VERO · Bijouterie & gemmologie', 'La DIAM’VERO · Jewellery & gemmology', 'La DIAM’VERO · Gioielleria e gemmologia')}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const why = [
  { n:'01', title:'Une sélection inégalée de diamants de laboratoire', text:'Des pierres incolores aux plus rares diamants Fancy Color, dans les formes les plus recherchées — chaque pierre est certifiée par un laboratoire indépendant.' },
  { n:'02', title:'Le Fancy Color, notre signature', text:'Rose, vert, jaune, champagne ou noir : les diamants de couleur occupent une place toute particulière au cœur de l’univers de la Maison.' },
  { n:'03', title:'Un accompagnement d’expert', text:'Un gemmologue vous guide dans le choix de la pierre parfaite, de la première question jusqu’à la livraison.' },
  { n:'04', title:'La liberté de création', text:'Design personnalisable ou création entièrement sur mesure : chaque projet est imaginé autour de votre diamant et de votre histoire.' },
];

const WHY_I18N: { en: [string, string]; it: [string, string] }[] = [
  { en: ['An unrivalled selection of lab-grown diamonds', 'From colourless stones to the rarest Fancy Color diamonds, in the most sought-after shapes — every stone is certified by an independent laboratory.'], it: ['Una selezione ineguagliata di diamanti da laboratorio', 'Dalle pietre incolori ai più rari diamanti Fancy Color, nelle forme più ricercate — ogni pietra è certificata da un laboratorio indipendente.'] },
  { en: ['Fancy Color, our signature', 'Pink, green, yellow, champagne or black: coloured diamonds hold a very special place at the heart of the Maison’s world.'], it: ['Il Fancy Color, la nostra firma', 'Rosa, verde, giallo, champagne o nero: i diamanti colorati occupano un posto del tutto speciale nel cuore dell’universo della Maison.'] },
  { en: ['Expert guidance', 'A gemmologist guides you in choosing the perfect stone, from your very first question to delivery.'], it: ['Un accompagnamento da esperti', 'Un gemmologo vi guida nella scelta della pietra perfetta, dalla prima domanda fino alla consegna.'] },
  { en: ['Creative freedom', 'Customisable design or entirely bespoke creation: every project is imagined around your diamond and your story.'], it: ['La libertà di creazione', 'Design personalizzabile o creazione interamente su misura: ogni progetto nasce attorno al vostro diamante e alla vostra storia.'] },
];

export function Pourquoi() {
  const x = useTx();
  const whyList = why.map((w, i) => ({ ...w, title: x(w.title, WHY_I18N[i].en[0], WHY_I18N[i].it[0]), text: x(w.text, WHY_I18N[i].en[1], WHY_I18N[i].it[1]) }));
  return (
    <section className="bg-cream-100 py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center"><Kicker dark>{x('Expertise & Maison', 'Expertise & Maison', 'Competenza e Maison')}</Kicker>
          <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">{x('Pourquoi choisir ', 'Why choose ', 'Perché scegliere ')}<em className="text-forest-700">{x('la Maison ?', 'the Maison?', 'la Maison?')}</em></h2></Reveal>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {whyList.map((w, i) => (
            <motion.div key={w.n} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * .1, duration: .65 }} className="group relative bg-white rounded-[26px] border border-cream-200 p-7 overflow-hidden hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(7,27,18,.13)] transition-all duration-300">
              <span className="absolute -top-3 right-4 font-display text-[74px] leading-none text-forest-900/[0.07] group-hover:text-gold-500/25 transition-colors font-semibold">{w.n}</span>
              <span className="relative w-11 h-11 grid place-items-center rounded-full bg-forest-900 text-gold-300 group-hover:rotate-[15deg] group-hover:scale-110 transition-transform"><Gem size={18} /></span>
              <h3 className="relative font-display text-[23px] leading-tight mt-5 text-forest-950">{w.title}</h3>
              <p className="relative text-[13.5px] font-light text-forest-800/70 leading-relaxed mt-2.5">{w.text}</p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-gold-500 to-gold-300 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

const science = [
  { icon: FlaskConical, tag:'01 · CVD', title:'Dépôt de vapeur chimique', text:'Dans une enceinte à plasma portée à plusieurs milliers de degrés, le carbone d’un gaz se dépose couche après couche sur une plaque de diamant, jusqu’à former un cristal d’une pureté remarquable.', chip:'Croissance couche par couche' },
  { icon: Flame, tag:'02 · HPHT', title:'Haute pression, haute température', text:'Ce procédé recrée en laboratoire les conditions qui règnent à plus de 150 kilomètres sous nos pieds : pression écrasante et chaleur intense font croître le cristal de carbone — donnant notamment naissance aux plus belles couleurs Fancy.', chip:'Les conditions du manteau terrestre' },
  { icon: ShieldCheck, tag:'03 · Certification', title:'Taillés & certifiés IGI', text:'Chaque cristal brut est taillé et poli par les maîtres tailleurs d’Anvers et de Surate, puis certifié par l’IGI : numéro de série gravé au laser sur le diamant lui-même, et contrôle qualité rigoureux en plusieurs étapes avant l’expédition.', chip:'Numéro gravé au laser' },
];

const SCI_I18N: { en: [string, string, string, string]; it: [string, string, string, string] }[] = [
  { en: ['01 · CVD', 'Chemical vapour deposition', 'In a plasma chamber heated to several thousand degrees, carbon from a gas is deposited layer by layer onto a diamond plate until it forms a crystal of remarkable purity.', 'Layer-by-layer growth'], it: ['01 · CVD', 'Deposizione chimica da vapore', 'In una camera al plasma portata a diverse migliaia di gradi, il carbonio di un gas si deposita strato dopo strato su una lastra di diamante, fino a formare un cristallo di straordinaria purezza.', 'Crescita strato per strato'] },
  { en: ['02 · HPHT', 'High pressure, high temperature', 'This process recreates in the laboratory the conditions found more than 150 kilometres beneath our feet: crushing pressure and intense heat make the carbon crystal grow — giving rise in particular to the most beautiful Fancy colours.', 'The conditions of the Earth’s mantle'], it: ['02 · HPHT', 'Alta pressione, alta temperatura', 'Questo procedimento ricrea in laboratorio le condizioni che regnano a oltre 150 chilometri sotto i nostri piedi: pressione schiacciante e calore intenso fanno crescere il cristallo di carbonio — dando vita in particolare ai più bei colori Fancy.', 'Le condizioni del mantello terrestre'] },
  { en: ['03 · Certification', 'Cut & IGI-certified', 'Each rough crystal is cut and polished by the master cutters of Antwerp and Surat, then certified by IGI: serial number laser-engraved on the diamond itself, and rigorous multi-stage quality control before shipping.', 'Laser-engraved number'], it: ['03 · Certificazione', 'Tagliati e certificati IGI', 'Ogni cristallo grezzo viene tagliato e lucidato dai maestri tagliatori di Anversa e Surat, poi certificato dall’IGI: numero di serie inciso al laser sul diamante stesso e rigoroso controllo qualità in più fasi prima della spedizione.', 'Numero inciso al laser'] },
];

export function Science() {
  const x = useTx();
  const [active, setActive] = useState(0);
  const sciList = science.map((s, i) => ({ ...s, tag: x(s.tag, SCI_I18N[i].en[0], SCI_I18N[i].it[0]), title: x(s.title, SCI_I18N[i].en[1], SCI_I18N[i].it[1]), text: x(s.text, SCI_I18N[i].en[2], SCI_I18N[i].it[2]), chip: x(s.chip, SCI_I18N[i].en[3], SCI_I18N[i].it[3]) }));
  const S = sciList[active];
  return (
    <section className="bg-cream-50 py-20 sm:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal><Kicker dark>{x('Science & technologie', 'Science & technology', 'Scienza e tecnologia')}</Kicker>
              <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950 leading-tight">{x('La haute technologie au service de la ', 'High technology in the service of ', 'L’alta tecnologia al servizio della ')}<em className="text-forest-700">{x('lumière', 'light', 'luce')}</em></h2>
              <p className="mt-4 text-forest-800/70 font-light leading-relaxed">{x('Nos diamants naissent dans des laboratoires de pointe où le carbone se cristallise en quelques semaines, reproduisant les conditions millénaires de formation du diamant. Deux procédés, une même exigence de pureté.', 'Our diamonds are born in cutting-edge laboratories where carbon crystallises in a few weeks, reproducing the age-old conditions in which diamonds form. Two processes, one standard of purity.', 'I nostri diamanti nascono in laboratori all’avanguardia dove il carbonio cristallizza in poche settimane, riproducendo le condizioni millenarie di formazione del diamante. Due procedimenti, una stessa esigenza di purezza.')}</p>
            </Reveal>
            <div className="mt-8 flex flex-wrap gap-2.5">
              {sciList.map((s, i) => (
                <button key={s.tag} onClick={() => setActive(i)} className={`inline-flex items-center gap-2 rounded-full px-5 py-3 text-[11px] tracking-[0.14em] uppercase border transition-all ${active === i ? 'bg-forest-900 text-gold-300 border-forest-900' : 'bg-white text-forest-800 border-cream-200 hover:border-gold-500'}`}><s.icon size={14} /> {s.tag.split('· ')[1]}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .4 }} className="mt-7 bg-white border border-cream-200 rounded-[24px] p-7 shadow-[0_16px_40px_rgba(7,27,18,.07)]">
                <p className="text-[10px] tracking-[0.26em] uppercase text-gold-600">{S.tag}</p>
                <h3 className="font-display text-3xl mt-2 text-forest-950">{S.title}</h3>
                <p className="mt-3 font-light text-forest-800/75 leading-relaxed">{S.text}</p>
                <span className="inline-flex items-center gap-1.5 mt-4 text-[11px] tracking-[0.14em] uppercase bg-cream-100 border border-gold-500/40 text-forest-800 rounded-full px-3.5 py-1.5"><Sparkles size={12} className="text-gold-600" /> {S.chip}</span>
              </motion.div>
            </AnimatePresence>
            <a href="#guide" className="mt-7 inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-forest-900 underline underline-offset-[6px] decoration-gold-500 hover:text-gold-600 transition">{x('Lire le guide', 'Read the guide', 'Leggi la guida')} <ArrowRight size={13} /></a>
          </div>
          <Reveal delay={.1} className="relative">
            <div className="rounded-[30px] overflow-hidden shadow-[0_28px_60px_rgba(7,27,18,.2)]">
              <img src="/images/loose.jpg" alt={x('Diamant brut et lumière', 'Rough diamond and light', 'Diamante grezzo e luce')} className="w-full h-[460px] object-cover" />
            </div>
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="absolute -bottom-6 -left-2 sm:left-8 bg-forest-900 text-cream-50 rounded-[20px] px-6 py-5 shadow-2xl border border-gold-500/30 flex items-center gap-4">
              <GemSvg shape="Ronde" size={52} uid="sci" />
              <span><span className="block font-display text-xl leading-none">{x('100 % certifiés IGI', '100% IGI-certified', '100% certificati IGI')}</span><span className="text-[11px] tracking-[0.16em] uppercase text-gold-300">{x('CVD · HPHT · Traçabilité laser', 'CVD · HPHT · Laser traceability', 'CVD · HPHT · Tracciabilità laser')}</span></span>
            </motion.div>
          </Reveal>
        </div>
        <Reveal delay={.12} className="mt-20 grid md:grid-cols-2 gap-6 items-stretch">
          <figure className="group relative rounded-[28px] overflow-hidden shadow-[0_24px_54px_rgba(7,27,18,.22)] border border-gold-500/30">
            <img src="/images/igi-engraving.jpg" alt={x('Macro d’un diamant tenu en pince : le numéro IGI 6475829103 est gravé au laser sur la ceinture du diamant', 'Macro shot of a diamond held in tweezers: IGI number 6475829103 is laser-engraved on the diamond’s girdle', 'Macro di un diamante tenuto con la pinza: il numero IGI 6475829103 è inciso al laser sulla cintura del diamante')} className="w-full h-full min-h-[280px] object-cover group-hover:scale-[1.04] transition-transform duration-[1400ms]" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/92 via-forest-950/55 to-transparent px-6 pt-12 pb-5 text-cream-50">
              <span className="block text-[10px] tracking-[0.26em] uppercase text-gold-300">{x('Le numéro, gravé dans la pierre', 'The number, engraved in the stone', 'Il numero, inciso nella pietra')}</span>
              <span className="block font-display text-[22px] leading-snug mt-1">{x('« IGI 6475829103 » — lisible sur la ceinture, sous grossissement.', '“IGI 6475829103” — legible on the girdle under magnification.', '«IGI 6475829103» — leggibile sulla cintura, con l’ingrandimento.')}</span>
            </figcaption>
          </figure>
          <div className="bg-forest-900 text-cream-50 rounded-[28px] p-7 sm:p-9 flex flex-col justify-center border border-gold-500/25 relative overflow-hidden">
            <span className="absolute -right-8 -top-8 opacity-10 spin-slow"><GemSvg shape="Ronde" size={170} uid="laserbg" /></span>
            <p className="relative text-[10px] tracking-[0.28em] uppercase text-gold-400">{x('Certification IGI · LaserScribe', 'IGI certification · LaserScribe', 'Certificazione IGI · LaserScribe')}</p>
            <h3 className="relative font-display text-3xl sm:text-4xl leading-tight mt-3">{x('Le numéro de certificat IGI est ', 'The IGI certificate number is ', 'Il numero del certificato IGI è ')}<em className="gold-text">{x('gravé dans chaque diamant', 'engraved in every diamond', 'inciso in ogni diamante')}</em></h3>
            <p className="relative mt-4 font-light leading-relaxed text-cream-100/75">{x('Sur chaque pierre DIAM’VERO, le numéro de son certificat IGI est inscrit au laser sur la ceinture du diamant — cette fine arête entre la couronne et la pavillon. L’inscription, microscopique, ne se révèle qu’à la loupe ou au microscope, comme sur cette macro prise en pince de laboratoire.', 'On every DIAM’VERO stone, the number of its IGI certificate is laser-inscribed on the diamond’s girdle — the fine edge between the crown and the pavilion. The microscopic inscription only reveals itself under a loupe or microscope, as in this macro shot taken in laboratory tweezers.', 'Su ogni pietra DIAM’VERO, il numero del suo certificato IGI è inscritto al laser sulla cintura del diamante — quel sottile bordo tra la corona e il padiglione. L’iscrizione, microscopica, si rivela solo con la lente o il microscopio, come in questa macro ripresa con una pinza da laboratorio.')}</p>
            <p className="relative mt-3 font-light leading-relaxed text-cream-100/75">{x('Ainsi, la pierre et son certificat officiel sont indissociables : vous pouvez vérifier à tout moment que le numéro gravé correspond bien au document IGI qui l’accompagne.', 'The stone and its official certificate are thus inseparable: you can check at any time that the engraved number matches the IGI document that comes with it.', 'Così la pietra e il suo certificato ufficiale sono inseparabili: potete verificare in qualsiasi momento che il numero inciso corrisponda al documento IGI che lo accompagna.')}</p>
            <a href="https://www.igi.org/services/what-we-do/laserscribe/" target="_blank" rel="noreferrer" className="relative mt-6 inline-flex w-fit items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-gold-300 border border-gold-500/50 rounded-full px-5 py-3 hover:bg-gold-500 hover:text-forest-950 transition-all">{x('Source : IGI — LaserScribe', 'Source: IGI — LaserScribe', 'Fonte: IGI — LaserScribe')} <ArrowUpRight size={13} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------- Guide interactif des 4C ------- */
const colorScale = ['D','E','F','G','H','I','J','K','L','M'];
const clarityScale = ['FL','IF','VVS1','VVS2','VS1','VS2','SI1','SI2'];
const cutScale = ['Excellent','Très bien','Bien','Moyen'];
export function Guide4C() {
  const x = useTx();
  const n2 = (v: number) => x(v.toFixed(2).replace('.', ','), v.toFixed(2), v.toFixed(2).replace('.', ','));
  const tabLabel: Record<string, string> = { Carat: x('Carat', 'Carat', 'Carato'), Couleur: x('Couleur', 'Color', 'Colore'), 'Pureté': x('Pureté', 'Clarity', 'Purezza'), Taille: x('Taille', 'Cut', 'Taglio') };
  const cutLabels = [x('Excellent', 'Excellent', 'Eccellente'), x('Très bien', 'Very good', 'Molto buono'), x('Bien', 'Good', 'Buono'), x('Moyen', 'Fair', 'Discreto')];
  const [tab, setTab] = useState<'Carat'|'Couleur'|'Pureté'|'Taille'>('Carat');
  const [carat, setCarat] = useState(1.5);
  const [colorIdx, setColorIdx] = useState(1);
  const [clarityIdx, setClarityIdx] = useState(2);
  const [cutIdx, setCutIdx] = useState(0);
  const priceFactors = [1.35, 1.28, 1.18, 1.08, 1, .93, .87, .8, .74, .68];
  const clarityFactors = [1.6, 1.45, 1.3, 1.18, 1, .9, .72, .58];
  const cutFactors = [1.15, 1.05, .95, .82];
  const estimate = Math.round(1450 * Math.pow(carat, 1.35) * priceFactors[colorIdx] * clarityFactors[clarityIdx] * cutFactors[cutIdx] / 10) * 10;
  const tabs = ([['Carat', Gem],['Couleur', Sparkles],['Pureté', Eye],['Taille', BookOpen]] as const);
  return (
    <section id="guide" className="bg-forest-950 py-20 sm:py-28 scroll-mt-24 relative overflow-hidden">
      <span className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at 15% 20%, #14503a, transparent 45%), radial-gradient(circle at 85% 80%, #c9a86a33, transparent 45%)' }} />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center">
          <Kicker>{x('Guide du diamant de laboratoire', 'Lab-grown diamond guide', 'Guida al diamante da laboratorio')}</Kicker>
          <h2 className="font-display text-4xl sm:text-5xl mt-4 text-cream-50">{x('Décoder les ', 'Decode the ', 'Decifrare i ')}<em className="gold-text">{x('4C', '4Cs', '4C')}</em>{x(', en jouant', ', the playful way', ', giocando')}</h2>
          <p className="mt-4 text-cream-100/70 font-light max-w-2xl mx-auto">{x('Carat, Couleur, Pureté, Taille : déplacez, cliquez, observez — puis voyez l’estimation bouger en direct, comme sur un certificat IGI.', 'Carat, Color, Clarity, Cut: slide, click, observe — then watch the estimate move live, just like on an IGI certificate.', 'Carato, Colore, Purezza, Taglio: spostate, cliccate, osservate — poi guardate la stima cambiare in tempo reale, come su un certificato IGI.')}</p>
        </Reveal>
        <Reveal delay={.1} className="mt-12 grid lg:grid-cols-[1.25fr_.75fr] gap-6 items-stretch">
          <div className="bg-cream-50 rounded-[30px] p-6 sm:p-9 shadow-2xl">
            <div className="flex flex-wrap gap-2">
              {tabs.map(([name, Icon]) => (
                <button key={name} onClick={() => setTab(name as any)} className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] tracking-[0.16em] uppercase transition-all ${tab === name ? 'bg-forest-900 text-gold-300' : 'bg-cream-100 text-forest-800 hover:bg-cream-200'}`}><Icon size={13} /> {tabLabel[name]}</button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: .32 }} className="mt-8 min-h-[190px]">
                {tab === 'Carat' && (<>
                  <div className="flex items-end justify-between"><h3 className="font-display text-3xl text-forest-950">{x('Le poids : ', 'Weight: ', 'Il peso: ')}<em className="text-forest-700">{n2(carat)} ct</em></h3><span className="text-[11px] tracking-[0.16em] uppercase text-forest-700/60">{x('0,30 → 5,00 ct', '0.30 → 5.00 ct', '0,30 → 5,00 ct')}</span></div>
                  <input type="range" min={0.3} max={5} step={0.05} value={carat} onChange={e => setCarat(parseFloat(e.target.value))} className="w-full mt-7" aria-label={tabLabel.Carat} />
                  <div className="flex justify-between text-[11px] text-forest-700/60 mt-2"><span>{x('0,30 ct · discret', '0.30 ct · discreet', '0,30 ct · discreto')}</span><span>{x('1,00 ct · classique', '1.00 ct · classic', '1,00 ct · classico')}</span><span>{x('2,00 ct · remarquable', '2.00 ct · remarkable', '2,00 ct · notevole')}</span><span>{x('5,00 ct · exception', '5.00 ct · exceptional', '5,00 ct · eccezionale')}</span></div>
                  <p className="mt-5 font-light text-forest-800/75 leading-relaxed">{x('Le carat mesure le poids de la pierre (1 ct = 0,20 g). Le prix croît plus vite que le poids : un 2 ct ne vaut pas le double d’un 1 ct. La taille visuelle dépend aussi de la forme — l’ovale paraît plus grand qu’une ronde de même poids.', 'The carat measures the weight of the stone (1 ct = 0.20 g). Price rises faster than weight: a 2 ct stone is not worth double a 1 ct. Visual size also depends on the shape — an oval looks larger than a round of the same weight.', 'Il carato misura il peso della pietra (1 ct = 0,20 g). Il prezzo cresce più in fretta del peso: un 2 ct non vale il doppio di un 1 ct. La dimensione visiva dipende anche dalla forma — l’ovale appare più grande di un tondo dello stesso peso.')}</p>
                </>)}
                {tab === 'Couleur' && (<>
                  <h3 className="font-display text-3xl text-forest-950">{x('La couleur : ', 'Color: ', 'Il colore: ')}<em className="text-forest-700">{x('grade ', 'grade ', 'grado ')}{colorScale[colorIdx]}</em></h3>
                  <div className="mt-7 flex flex-wrap gap-2">
                    {colorScale.map((c, i) => (<button key={c} onClick={() => setColorIdx(i)} className={`w-11 h-11 rounded-full font-display text-lg border-2 transition-all ${colorIdx === i ? 'border-forest-900 scale-110 shadow-lg' : 'border-black/10 hover:scale-105'}`} style={{ background: `linear-gradient(145deg,#ffffff,${i < 3 ? '#dfe9e4' : i < 6 ? '#f2e7c8' : '#e3c58a'})` }}>{c}</button>))}
                  </div>
                  <p className="mt-5 font-light text-forest-800/75 leading-relaxed">{colorIdx <= 2 ? x('« Incolore » : la pierre la plus blanche. Elle renvoie toute la lumière — l’éclat maximal, surtout en platine.', '“Colourless”: the whitest stone. It returns all the light — maximum brilliance, especially in platinum.', '«Incolore»: la pietra più bianca. Restituisce tutta la luce — massima brillantezza, soprattutto nel platino.') : colorIdx <= 5 ? x('« Presque incolore » : invisible à l’œil une fois montée. Le meilleur rapport beauté / budget, notre recommandation la plus fréquente.', '“Near colourless”: invisible to the eye once set. The best beauty-to-budget ratio, and our most frequent recommendation.', '«Quasi incolore»: invisibile all’occhio una volta montata. Il miglior rapporto bellezza / budget, la nostra raccomandazione più frequente.') : x('Teinte jaune perceptible : elle réchauffe la pierre et s’accorde magnifiquement avec l’or jaune 18K.', 'Perceptible yellow tint: it warms the stone and pairs beautifully with 18K yellow gold.', 'Tonalità gialla percepibile: scalda la pietra e si abbina magnificamente all’oro giallo 18K.')} {x('Pour les Fancy Color, l’échelle devient Fancy Light → Vivid.', 'For Fancy Colors, the scale becomes Fancy Light → Vivid.', 'Per i Fancy Color, la scala diventa Fancy Light → Vivid.')}</p>
                </>)}
                {tab === 'Pureté' && (<>
                  <h3 className="font-display text-3xl text-forest-950">{x('La pureté : ', 'Clarity: ', 'La purezza: ')}<em className="text-forest-700">{clarityScale[clarityIdx]}</em></h3>
                  <div className="mt-7 grid grid-cols-4 sm:grid-cols-8 gap-2">
                    {clarityScale.map((c, i) => (<button key={c} onClick={() => setClarityIdx(i)} className={`rounded-xl py-3 text-[13px] font-medium border transition-all ${clarityIdx === i ? 'bg-forest-900 text-gold-300 border-forest-900 scale-[1.04]' : 'bg-white border-cream-200 text-forest-800 hover:border-gold-500'}`}>{c}</button>))}
                  </div>
                  <p className="mt-5 font-light text-forest-800/75 leading-relaxed">{x('La pureté compte les inclusions — ces « empreintes » de la croissance du cristal. À partir de VS1–VS2, elles deviennent invisibles à l’œil nu : on parle de « eye-clean ». Chaque pierre DIAM’VERO est contrôlée à la loupe avant catalogue.', 'Clarity counts inclusions — the “fingerprints” of the crystal’s growth. From VS1–VS2 upwards they become invisible to the naked eye: we call this “eye-clean”. Every DIAM’VERO stone is checked under a loupe before it joins the catalogue.', 'La purezza conta le inclusioni — le «impronte» della crescita del cristallo. Da VS1–VS2 in su diventano invisibili a occhio nudo: si parla di «eye-clean». Ogni pietra DIAM’VERO viene controllata con la lente prima di entrare in catalogo.')}</p>
                </>)}
                {tab === 'Taille' && (<>
                  <h3 className="font-display text-3xl text-forest-950">{x('La taille : ', 'Cut: ', 'Il taglio: ')}<em className="text-forest-700">{cutLabels[cutIdx]}</em></h3>
                  <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {cutScale.map((c, i) => (<button key={c} onClick={() => setCutIdx(i)} className={`rounded-xl py-3.5 text-[13px] font-medium border transition-all ${cutIdx === i ? 'bg-forest-900 text-gold-300 border-forest-900' : 'bg-white border-cream-200 text-forest-800 hover:border-gold-500'}`}>{['✦✦✦✦','✦✦✦','✦✦','✦'][i]}<span className="block mt-0.5">{cutLabels[i]}</span></button>))}
                  </div>
                  <p className="mt-5 font-light text-forest-800/75 leading-relaxed">{x('La taille est le seul « C » façonné par la main de l’homme : proportions des facettes, polissage, symétrie. Une taille Excellent maximise le feu — c’est elle qui fait scintiller la pierre avant même sa couleur.', 'Cut is the only “C” shaped by human hands: facet proportions, polish, symmetry. An Excellent cut maximises fire — it is what makes the stone sparkle even before its colour.', 'Il taglio è l’unica «C» plasmata dalla mano dell’uomo: proporzioni delle faccette, lucidatura, simmetria. Un taglio Eccellente massimizza il fuoco — è lui a far scintillare la pietra ancor prima del suo colore.')}</p>
                </>)}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="bg-forest-800/80 backdrop-blur border border-gold-500/25 rounded-[30px] p-7 sm:p-8 text-cream-50 flex flex-col">
            <p className="text-[10px] tracking-[0.28em] uppercase text-gold-300">{x('Votre pierre — aperçu', 'Your stone — preview', 'La vostra pietra — anteprima')}</p>
            <div className="flex-1 grid place-items-center py-6">
              <motion.span key={`${carat}-${colorIdx}`} animate={{ scale: 0.55 + Math.min(1.5, carat * 0.42) }} transition={{ type: 'spring', stiffness: 90, damping: 16 }} className="inline-block floaty">
                <GemSvg shape="Ronde" tint={colorIdx <= 2 ? '#cfe4e2' : colorIdx <= 5 ? '#f0dfae' : '#ecca6e'} tint2={colorIdx <= 2 ? '#7fa5a8' : colorIdx <= 5 ? '#c2a05a' : '#c79a2e'} size={150} uid={'guide' + colorIdx} />
              </motion.span>
            </div>
            <dl className="space-y-2 text-sm border-t border-white/10 pt-5">
              {[[tabLabel.Carat, n2(carat) + ' ct'], [tabLabel.Couleur, colorScale[colorIdx]], [tabLabel['Pureté'], clarityScale[clarityIdx]], [tabLabel.Taille, cutLabels[cutIdx]]].map(([k, v]) => (<div key={k} className="flex justify-between"><dt className="text-cream-100/60">{k}</dt><dd className="font-medium text-gold-300">{v}</dd></div>))}
            </dl>
            <div className="mt-5 bg-forest-950/60 rounded-2xl p-5 border border-white/10">
              <p className="text-[10px] tracking-[0.22em] uppercase text-cream-100/60">{x('Estimation indicative IGI', 'Indicative IGI estimate', 'Stima indicativa IGI')}</p>
              <motion.p key={estimate} initial={{ scale: .96, opacity: .6 }} animate={{ scale: 1, opacity: 1 }} className="font-display text-4xl gold-text font-semibold mt-1">{fmt(estimate)}</motion.p>
              <p className="text-[11.5px] text-cream-100/55 font-light mt-1">{x('vs pierre naturelle équivalente : jusqu’à 70 % d’écart. Un conseiller affine le devis sous 24 h.', 'vs an equivalent natural stone: up to 70% less. An advisor refines the quote within 24 h.', 'rispetto a una pietra naturale equivalente: fino al 70% in meno. Un consulente affina il preventivo entro 24 h.')}</p>
            </div>
            <a href="#contact" className="mt-5 text-center bg-gold-500 hover:bg-gold-400 text-forest-950 font-medium text-[12px] tracking-[0.18em] uppercase rounded-full py-3.5 transition">{x('Recevoir mon devis gratuit', 'Get my free quote', 'Ricevi il mio preventivo gratuito')}</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
