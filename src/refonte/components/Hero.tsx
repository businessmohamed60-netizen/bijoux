import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useInView, useMotionValue, useSpring } from 'framer-motion';
import { ArrowRight, Award, BadgeCheck, ChevronDown, Gem, Handshake, MapPin, Truck } from 'lucide-react';
import type { Lang } from './Header';

const heroT: Record<Lang, any> = {
  fr: { pill:'Diamants certifiés IGI · CVD & HPHT', kicker:'DIAM’VERO · Diamants de laboratoire', title:['L’écrin italien','des diamants','d’exception et de la','joaillerie personnalisée'], sub:'Cultivés en laboratoire selon les procédés CVD et HPHT, nos diamants possèdent les mêmes propriétés physiques, chimiques et optiques qu’un diamant naturel — et sont certifiés par l’IGI, référence mondiale de la gemmologie.', cta1:'Découvrir les diamants', cta2:'Créer votre bijou', d1:'Pierres certifiées', d2:'Savoir-faire italien', scroll:'Découvrir' },
  en: { title:['The Italian','fine jewelry house','of exceptional','lab-grown diamonds'], sub:'Grown in laboratories using CVD and HPHT processes, our diamonds share the exact physical, chemical and optical properties of a mined diamond — IGI-certified, the world’s gemological reference.', cta1:'Discover the diamonds', cta2:'Create your jewelry', d1:'Certified stones', d2:'Italian craftsmanship', scroll:'Discover' },
  it: { title:['L’écrin italiano','dei diamanti','d’eccezione e della','gioielleria personalizzata'], sub:'Coltivati in laboratorio con tecnologie CVD e HPHT, i nostri diamanti hanno le stesse proprietà di un diamante naturale — certificati IGI, riferimento mondiale della gemmologia.', cta1:'Scopri i diamanti', cta2:'Crea il tuo gioiello', d1:'Pietre certificate', d2:'Artigianato italiano', scroll:'Scopri' },
};

function Counter({ to, suffix = '', prefix = '', decimals = 0 }: { to: number; suffix?: string; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0; const start = performance.now();
    const tick = (now: number) => { const p = Math.min(1, (now - start) / 1800); const e = 1 - Math.pow(1 - p, 3); setVal(to * e); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return <span ref={ref}>{prefix}{val.toFixed(decimals).replace('.', ',')}{suffix}</span>;
}

export default function Hero({ lang }: { lang: Lang }) {
  const T = { ...heroT.fr, ...heroT[lang] };
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const fade = useTransform(scrollYProgress, [0, .7], [1, 0]);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 }); const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const sparkles = useMemo(() => Array.from({ length: 26 }, (_, i) => ({ left: 8 + ((i * 37) % 86), top: 12 + ((i * 53) % 72), size: 3 + (i % 4) * 2, delay: (i % 9) * .35 })), []);
  const trusts = [
    { icon: BadgeCheck, title: 'Diamant certifié', text: 'Le numéro du certificat IGI est gravé au laser dans chaque diamant.' },
    { icon: Award, title: 'Expertise gemmologique', text: 'Chaque pierre contrôlée à la loupe avant d’entrer au catalogue.' },
    { icon: Truck, title: 'Livraison DHL/EPS partout dans le monde', text: 'Expédition sécurisée et entièrement assurée, en 7 à 14 jours.' },
    { icon: MapPin, title: 'Showroom sur rendez-vous', text: 'Présentation privée des pierres, en showroom ou en visio.' },
  ];
  return (
    <section id="haut" ref={ref} className="relative bg-forest-900 text-cream-50 overflow-hidden">
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0" onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); mx.set(((e.clientX - r.left) / r.width - .5) * 14); my.set(((e.clientY - r.top) / r.height - .5) * 10); }}>
        <motion.img src="/images/orig/bijoux.webp" alt="Joaillerie DIAM’VERO sur velours émeraude" className="w-full h-full object-cover object-[72%_center]" initial={{ scale: 1.12, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/82 to-forest-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-forest-950/40" />
      <span className="absolute inset-0 pointer-events-none" aria-hidden>
        {sparkles.map((s, i) => (<motion.span key={i} className="absolute bg-gold-300 rotate-45 twinkle" style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDelay: `${s.delay}s` }} />))}
      </span>
      <motion.div style={{ opacity: fade, x: sx, y: sy }} className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-44 pb-16 lg:pt-52 lg:pb-24 min-h-[100svh] flex flex-col justify-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .7 }} className="inline-flex w-fit items-center gap-2 rounded-full border border-gold-400/45 bg-white/5 backdrop-blur px-4 py-1.5 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-gold-300">
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 pulse-dot" /> {T.pill || 'Diamants certifiés IGI · CVD & HPHT'}
        </motion.div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .55 }} className="mt-6 text-[11px] tracking-[0.38em] uppercase text-gold-300">{T.kicker || 'DIAM’VERO · Diamants de laboratoire'}</motion.p>
        <h1 className="font-display font-medium text-[44px] leading-[1.02] sm:text-6xl lg:text-[76px] mt-4 max-w-3xl">
          {T.title.map((line: string, i: number) => (
            <span key={i} className="block overflow-hidden pb-1">
              <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: .55 + i * .13, duration: .9, ease: [0.22, 1, 0.36, 1] }}>{line}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: .8 }} className="mt-6 max-w-xl text-[15px] sm:text-base font-light leading-relaxed text-cream-100/85">{T.sub}</motion.p>
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3, duration: .8 }} className="mt-9 flex flex-wrap items-center gap-4">
          <a href="#collection" className="group inline-flex items-center gap-3 bg-gradient-to-r from-gold-400 to-gold-500 text-forest-950 font-medium text-[12px] tracking-[0.18em] uppercase rounded-full pl-7 pr-5 py-4 shadow-[0_14px_36px_rgba(201,168,106,.35)] hover:shadow-[0_18px_44px_rgba(201,168,106,.55)] hover:-translate-y-0.5 transition-all">
            {T.cta1} <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
          </a>
          <a href="#sur-mesure" className="inline-flex items-center gap-3 border border-cream-50/45 hover:border-gold-300 hover:text-gold-300 backdrop-blur text-[12px] tracking-[0.18em] uppercase rounded-full px-7 py-4 transition-all hover:-translate-y-0.5">{T.cta2}</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-7 flex flex-wrap gap-x-8 gap-y-2 text-[11px] tracking-[0.22em] uppercase text-cream-100/75">
          <span className="inline-flex items-center gap-2"><BadgeCheck size={14} className="text-gold-400" /> {T.d1}</span>
          <span className="inline-flex items-center gap-2"><Gem size={14} className="text-gold-400" /> {T.d2}</span>
          <span className="inline-flex items-center gap-2"><Handshake size={14} className="text-gold-400" /> Showroom · sur rendez-vous</span>
        </motion.div>
        <motion.a href="#confiance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }} className="mt-14 w-fit hidden md:flex flex-col items-center gap-1 text-[10px] tracking-[0.3em] uppercase text-cream-100/60 hover:text-gold-300 transition">
          {T.scroll} <motion.span animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}><ChevronDown size={16} /></motion.span>
        </motion.a>
      </motion.div>
      <div id="confiance" className="relative border-t border-white/10 bg-forest-950/72 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4">
          {trusts.map((tr, i) => (
            <motion.div key={tr.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ delay: i * .12, duration: .6 }} className="py-6 px-3 sm:px-5 border-l first:border-l-0 border-white/10 odd:border-l-0 lg:odd:border-l lg:border-l group hover:bg-white/[0.04] transition-colors">
              <tr.icon size={20} className="text-gold-400 group-hover:scale-110 group-hover:-rotate-6 transition-transform" />
              <h3 className="mt-3 text-[12px] sm:text-[13px] tracking-[0.14em] uppercase text-cream-50">{tr.title}</h3>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-cream-100/65 font-light hidden sm:block">{tr.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="relative border-t border-white/10 bg-forest-900">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-3 gap-6 text-center">
          {[
            { v: <Counter to={100} suffix=" %" />, l: 'Diamants certifiés IGI' },
            { v: <Counter to={24} prefix="< " suffix=" h" />, l: 'Réponse d’un conseiller' },
            { v: '7–14 j', l: 'Livraison DHL/EPS dans le monde' },
          ].map((s, i) => (
            <motion.div key={s.l} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}>
              <p className="font-display text-4xl sm:text-5xl gold-text font-semibold">{s.v}</p>
              <p className="mt-1 text-[10px] tracking-[0.24em] uppercase text-cream-100/60">{s.l}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
