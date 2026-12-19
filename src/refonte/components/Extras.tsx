import { useLang } from '@/lib/i18n';
import { useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, ChevronDown, Gem, Mail, MapPin, MessageCircle, Send, X } from 'lucide-react';
import { Kicker, Reveal } from './Collection';
import { useHomeContent, sendContact, subscribeNewsletter } from '../content';

export function Parcours() {
  const items = [
    ['Choisissez', 'Parcourez la collection et filtrez par forme, couleur, carat ou budget.'],
    ['Vérifiez', 'Chaque diamant est accompagné de son certificat et d’une vue à 360°.'],
    ['Échangez', 'Un conseiller de la Maison vous recontacte sous 24 h ouvrées.'],
    ['Recevez', 'Livraison DHL/EPS partout dans le monde, sécurisée et assurée, en 7 à 14 jours.'],
  ];
  return (
    <section className="bg-forest-900 border-y border-gold-500/20 py-14 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div><Kicker>Votre parcours</Kicker><h2 className="font-display text-3xl sm:text-4xl text-cream-50 mt-3">Du choix à la livraison, <em className="gold-text">en toute sérénité</em></h2></div>
          <span className="text-[11px] tracking-[0.22em] uppercase text-cream-100/50">4 étapes · 24 h · 7 à 14 jours</span>
        </Reveal>
        <div className="mt-9 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          <span className="hidden lg:block absolute top-9 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />
          {items.map(([t, d], i) => (
            <motion.div key={t} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .13 }} className="relative text-center px-4 group">
              <span className="relative z-10 mx-auto w-[72px] h-[72px] grid place-items-center rounded-full bg-forest-950 border border-gold-500/40 group-hover:border-gold-300 group-hover:scale-105 transition-all">
                <span className="font-display text-[26px] gold-text font-semibold">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <h3 className="font-display text-2xl text-cream-50 mt-4">{t}</h3>
              <p className="text-[13px] font-light text-cream-100/65 leading-relaxed mt-1.5 max-w-[240px] mx-auto">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Philosophie() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const words = 'Un diamant n’a pas besoin d’une occasion particulière pour briller. Vous êtes l’occasion.'.split(' ');
  return (
    <section id="philosophie" ref={ref} className="relative bg-cream-50 py-24 sm:py-32 overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <Reveal><Kicker dark>Notre philosophie</Kicker>
            <h2 className="font-display text-[42px] sm:text-6xl leading-[1.05] mt-5 text-forest-950">La beauté du <em className="text-forest-700">quotidien.</em></h2>
          </Reveal>
          <h3 className="font-display text-[26px] sm:text-[32px] leading-snug mt-8 text-forest-900 max-w-xl">
            {words.map((w, i) => {
              const hot = w === 'Vous' || w === 'l’occasion.';
              return <motion.span key={i} initial={{ opacity: .12, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * .09, duration: .5 }} className={hot ? 'italic text-forest-700' : ''}>{w} </motion.span>;
            })}
          </h3>
          <Reveal delay={.2} className="mt-7 space-y-4 text-forest-800/75 font-light leading-relaxed max-w-xl">
            <p>Certaines pièces sont réservées aux moments les plus précieux de la vie. Et puis il y a celles que l’on aime tellement que l’on ne veut plus jamais enlever.</p>
            <p>Chez DIAM’VERO, nous croyons que les diamants appartiennent à la vie de tous les jours. Ils accompagnent vos gestes, célèbrent votre féminité, illuminent votre sourire et révèlent cette élégance naturelle qui vous rend unique.</p>
          </Reveal>
          <Reveal delay={.3} className="mt-8">
            <a href="#collection" className="inline-flex items-center gap-2 bg-forest-900 text-cream-50 text-[12px] tracking-[0.18em] uppercase rounded-full px-7 py-4 hover:bg-gold-500 hover:text-forest-950 transition-all">Découvrir la collection <ArrowRight size={14} /></a>
            <span className="block mt-4 font-display italic text-xl text-forest-700">Votre beauté. Votre élégance. Votre diamant.</span>
          </Reveal>
        </div>
        <Reveal delay={.1} className="relative rounded-[30px] overflow-hidden h-[480px] sm:h-[560px] shadow-[0_30px_70px_rgba(7,27,18,.22)]">
          <motion.img src="/images/woman-jewelry.jpg" alt="Femme portant des bijoux DIAM’VERO au quotidien" style={{ y }} className="absolute inset-0 w-full h-[118%] object-cover -top-[9%]" />
          <span className="absolute inset-0 bg-gradient-to-t from-forest-950/55 via-transparent to-transparent" />
          <span className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-cream-50">
            <span><span className="block text-[10px] tracking-[0.28em] uppercase text-gold-300">Le luxe de choisir autrement</span><span className="block font-display text-2xl mt-1">Des bijoux à vivre, chaque jour.</span></span>
            <Gem size={26} className="text-gold-300 spin-slow shrink-0" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}

export function Journal() {
  const { articles } = useHomeContent();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section id="journal" className="bg-cream-100 py-20 sm:py-24 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div><Kicker dark>Le Journal</Kicker><h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">Regards de la <em className="text-forest-700">Maison</em></h2></div>
          <span className="text-[11px] tracking-[0.2em] uppercase text-forest-800 border border-forest-900/25 rounded-full px-5 py-2.5">Tous les articles</span>
        </Reveal>
        <div className="mt-11 grid md:grid-cols-3 gap-5">
          {articles.map((a, i) => (
            <motion.button key={a.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ delay: i * .12 }} onClick={() => setOpen(i)} className="group text-left bg-white rounded-[26px] overflow-hidden border border-cream-200 hover:shadow-[0_24px_50px_rgba(7,27,18,.14)] hover:-translate-y-1.5 transition-all duration-300">
              <span className="relative block h-52 overflow-hidden">
                <img src={a.img} alt="" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-[1200ms]" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-950/45 to-transparent opacity-70 group-hover:opacity-40 transition" />
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.18em] uppercase bg-cream-50/90 backdrop-blur rounded-full px-3 py-1.5 text-forest-900">{a.cat}</span>
                <span className="absolute bottom-4 right-4 w-10 h-10 grid place-items-center rounded-full bg-gold-500 text-forest-950 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all"><ArrowUpRight size={17} /></span>
              </span>
              <span className="block p-6">
                <span className="block font-display text-[23px] leading-snug text-forest-950 group-hover:text-forest-700 transition-colors">{a.title}</span>
                <span className="flex items-center justify-between mt-4 text-[11px] tracking-[0.14em] uppercase text-forest-700/60"><span>{a.date}</span><span className="text-gold-600">Lire →</span></span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>{open !== null && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] bg-forest-950/70 backdrop-blur-sm grid place-items-center p-4" onClick={() => setOpen(null)}>
          <motion.article initial={{ y: 36, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} onClick={e => e.stopPropagation()} className="bg-cream-50 rounded-[28px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative h-56"><img src={articles[open].img} alt="" className="w-full h-full object-cover" /><button onClick={() => setOpen(null)} className="absolute top-4 right-4 w-9 h-9 grid place-items-center rounded-full bg-cream-50 shadow" aria-label="Fermer"><X size={16} /></button></div>
            <div className="p-7 sm:p-9">
              <p className="text-[10px] tracking-[0.24em] uppercase text-gold-600">{articles[open].cat} · {articles[open].date}</p>
              <h3 className="font-display text-3xl leading-tight mt-3 text-forest-950">{articles[open].title}</h3>
              {articles[open].body.map((p, i) => <p key={i} className="mt-4 font-light leading-relaxed text-forest-800/85">{p}</p>)}
              <a href="#contact" onClick={() => setOpen(null)} className="mt-7 inline-flex items-center gap-2 bg-forest-900 text-cream-50 text-[11px] tracking-[0.18em] uppercase rounded-full px-6 py-3.5 hover:bg-gold-500 hover:text-forest-950 transition">Parler de mon projet à un gemmologue <ArrowRight size={13} /></a>
            </div>
          </motion.article>
        </motion.div>
      )}</AnimatePresence>
    </section>
  );
}

export function Villes() {
  const { cities } = useHomeContent();
  const row = [...cities, ...cities, ...cities, ...cities];
  return (
    <section className="bg-forest-950 py-16 overflow-hidden marquee-paused">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <Reveal><Kicker>Présence mondiale</Kicker>
          <h2 className="font-display text-3xl sm:text-4xl text-cream-50 mt-3">Les grands pôles du monde, <em className="gold-text">au cœur de nos activités</em></h2>
          <p className="mt-3 text-cream-100/65 font-light max-w-2xl mx-auto text-[15px]">De Paris à Tokyo, de Milan à Dubaï, la Maison suit chaque pierre sur les cinq continents : sélection à la source, certification IGI, taille d’exception, remise en main propre.</p></Reveal>
      </div>
      <div className="mt-10 relative">
        <span className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-forest-950 to-transparent z-10 pointer-events-none" />
        <span className="absolute inset-y-0 right-0 w-28 bg-gradient-to-l from-forest-950 to-transparent z-10 pointer-events-none" />
        <div className="flex w-max animate-marquee gap-0">
          {row.map((c, i) => (
            <span key={i} className="flex items-center gap-6 px-6 shrink-0 group cursor-default">
              <span className="font-display text-[26px] sm:text-[32px] text-cream-100/75 group-hover:text-gold-300 transition-colors whitespace-nowrap">{c.split(' ·')[0]}</span>
              <span className="text-[9px] tracking-[0.2em] text-gold-500/80">{String((i % 10) + 1).padStart(2, '0')}</span>
              <Gem size={13} className="text-gold-500/70 twinkle" style={{ animationDelay: `${(i % 5) * .5}s` } as any} />
            </span>
          ))}
        </div>
      </div>
      <p className="mt-7 text-center text-[11px] tracking-[0.22em] uppercase text-cream-100/45 inline-flex w-full justify-center items-center gap-2"><MapPin size={12} className="text-gold-400" /> Showroom sur rendez-vous · Paris — Milan — Anvers</p>
    </section>
  );
}

export function FaqContact() {
  const { faqs } = useHomeContent();
  const [open, setOpen] = useState(0);
  const [sending, setSending] = useState(false);
  const [formErr, setFormErr] = useState('');
  const [email, setEmail] = useState('');
  const [nlDone, setNlDone] = useState(false);
  const [nlErr, setNlErr] = useState('');
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: 'Choisir un diamant', message: '' });
  const submitNl = (e: React.FormEvent) => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setNlErr('Merci d’entrer un e-mail valide.'); return; } setNlErr(''); subscribeNewsletter(email).then(() => setNlDone(true)).catch(() => setNlErr('Inscription impossible pour le moment, merci de réessayer.')); };
  return (
    <section id="faq" className="bg-cream-50 py-20 sm:py-24 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-14">
        <div>
          <Reveal><Kicker dark>Questions fréquentes</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">Tout savoir, <em className="text-forest-700">en confiance</em></h2>
            <p className="mt-3 text-forest-800/70 font-light">Nos diamants de laboratoire, leur certification, la livraison et ses délais.</p></Reveal>
          <div className="mt-8 space-y-3">
            {faqs.map((f, i) => (
              <div key={f.q} className={`rounded-[20px] border transition-all overflow-hidden ${open === i ? 'bg-forest-900 text-cream-50 border-forest-900 shadow-[0_16px_36px_rgba(7,27,18,.22)]' : 'bg-white border-cream-200 hover:border-gold-500'}`}>
                <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-3 px-6 py-4.5 text-left py-4">
                  <span className="font-medium text-[15px]">{f.q}</span>
                  <ChevronDown size={17} className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180 text-gold-300' : 'text-gold-600'}`} />
                </button>
                <AnimatePresence initial={false}>{open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }} className="overflow-hidden">
                    <p className="px-6 pb-5 text-[14px] font-light leading-relaxed text-cream-100/75">{f.a}</p>
                  </motion.div>
                )}</AnimatePresence>
              </div>
            ))}
          </div>
        </div>
        <div id="contact" className="scroll-mt-32">
          <Reveal><Kicker dark>Nous contacter</Kicker>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 text-forest-950">Besoin d’un <em className="text-forest-700">conseil ?</em></h2>
            <p className="mt-3 text-forest-800/70 font-light">Une question sur une pierre, sa qualité ou votre projet ? Réponse sous 24 h ouvrées.</p></Reveal>
          <div className="mt-7 grid sm:grid-cols-3 gap-3 text-center">
            {[['E-mail', 'Réponse sous 24 h'], ['WhatsApp', '7 j/7 · 9 h – 19 h'], ['Showroom', 'Sur rendez-vous']].map(([a, b]) => (
              <div key={a} className="bg-white border border-cream-200 rounded-2xl py-4 px-3 hover:border-gold-500 transition"><p className="text-[11px] tracking-[0.18em] uppercase text-forest-950 font-medium">{a}</p><p className="text-[12px] text-forest-700/70 mt-0.5">{b}</p></div>
            ))}
          </div>
          {sent ? (
            <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 bg-forest-900 text-cream-50 rounded-[24px] p-8 text-center">
              <span className="mx-auto w-14 h-14 grid place-items-center rounded-full bg-gold-500 text-forest-950"><Check size={24} /></span>
              <h3 className="font-display text-3xl mt-4">Message envoyé</h3>
              <p className="text-cream-100/70 font-light mt-2">Merci {form.name.split(' ')[0] || ''} — notre équipe vous répondra dans les plus brefs délais.</p>
              <button onClick={() => setSent(false)} className="mt-5 underline underline-offset-4 text-gold-300 text-sm">Envoyer un autre message</button>
            </motion.div>
          ) : (
            <form onSubmit={e => { e.preventDefault(); if (!form.name.trim() || !form.message.trim() || sending) return; setSending(true); setFormErr(''); sendContact({ ...form, source: 'form' }).then(() => setSent(true)).catch(() => setFormErr('Envoi impossible pour le moment. Vérifiez votre e-mail et réessayez.')).finally(() => setSending(false)); }} className="mt-6 bg-white border border-cream-200 rounded-[24px] p-6 sm:p-7 space-y-3.5 shadow-[0_14px_36px_rgba(7,27,18,.06)]">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 outline-none focus:border-gold-500 text-sm" />
                <select value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 outline-none focus:border-gold-500 text-sm cursor-pointer">
                  <option>Choisir un diamant</option><option>Créer un bijou sur mesure</option><option>Certification IGI</option><option>Livraison & délais</option><option>Devenir marchand</option>
                </select>
              </div>
              <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Votre e-mail" className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 outline-none focus:border-gold-500 text-sm" />
              <textarea required rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Votre message — une forme, un budget, une envie…" className="w-full bg-cream-50 border border-cream-200 rounded-xl px-4 py-3.5 outline-none focus:border-gold-500 text-sm resize-none" />
              <button disabled={sending} className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-forest-900 text-cream-50 text-[12px] tracking-[0.18em] uppercase rounded-full px-8 py-4 hover:bg-gold-500 hover:text-forest-950 transition-all disabled:opacity-60">{sending ? 'Envoi…' : 'Envoyer'} <Send size={13} /></button>
              {formErr && <p className="text-[12px] text-red-600">{formErr}</p>}
            </form>
          )}
          <div className="mt-6 bg-gradient-to-br from-forest-800 to-forest-950 rounded-[24px] p-6 sm:p-7 text-cream-50 relative overflow-hidden">
            <Mail size={90} className="absolute -right-4 -top-4 text-white/[0.06]" />
            <h3 className="font-display text-2xl relative">Newsletter</h3>
            <p className="text-[13.5px] font-light text-cream-100/70 mt-1.5 relative max-w-md">Entrez dans l’univers DIAM’VERO : dernières créations, inspirations joaillières et sélections de diamants soigneusement choisies.</p>
            {nlDone ? (
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 inline-flex items-center gap-2 text-gold-300 text-sm relative"><Check size={16} /> Merci, votre inscription est confirmée.</motion.p>
            ) : (
              <form onSubmit={submitNl} className="mt-4 flex flex-col sm:flex-row gap-2.5 relative">
                <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Votre adresse e-mail" className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3.5 outline-none focus:border-gold-400 text-sm placeholder:text-cream-100/50" />
                <button className="bg-gold-500 hover:bg-gold-400 text-forest-950 font-medium text-[11px] tracking-[0.18em] uppercase rounded-full px-6 py-3.5 transition">S’inscrire</button>
              </form>
            )}
            {nlErr && <p className="text-[12px] text-red-300 mt-2 relative">{nlErr}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

const FOOTER_LINKS: Record<string, string> = {
  'Incolores · Lab Grown': '/collection?activeTab=Colorless', 'Fancy Color · Lab Grown': '/collection', 'Jaunes': '/collection?colors=Yellow', 'Roses': '/collection?colors=Pink',
  'Chocolat & Champagne': '/collection?colors=Brown', 'Noirs': '/collection?colors=Black', 'Créer votre bijou': '/creer-votre-bijou', 'Le guide des 4C': '/guide',
  'La Certification': '/guide#certification', 'Le Journal': '/journal', 'Philosophie': '/philosophie', 'FAQ': '/faq', 'Devenez marchand': '/devenir-marchand', 'Contact': '/contact',
};

const FT: Record<string, [string, string]> = {
  'Collections':['Collections','Collezioni'], 'Informations':['Information','Informazioni'], 'La Maison':['The House','La Maison'],
  'Incolores · Lab Grown':['Colorless · Lab Grown','Incolori · Lab Grown'], 'Jaunes':['Yellow','Gialli'], 'Roses':['Pink','Rosa'], 'Chocolat & Champagne':['Chocolate & Champagne','Cioccolato e Champagne'], 'Noirs':['Black','Neri'],
  'Créer votre bijou':['Create your jewellery','Crea il tuo gioiello'], 'Le guide des 4C':['The 4Cs guide','Guida dei 4C'], 'La Certification':['Certification','La certificazione'], 'Le Journal':['The Journal','Il Journal'], 'Philosophie':['Philosophy','Filosofia'],
  'Devenez marchand':['Become a merchant','Diventa mercante'], 'Showroom sur rendez-vous':['Showroom by appointment','Showroom su appuntamento'], 'Livraison DHL/EPS partout dans le monde':['DHL/EPS delivery worldwide','Consegna DHL/EPS in tutto il mondo'], 'Délai de livraison : 7 à 14 jours':['Delivery time: 7 to 14 days','Consegna in 7–14 giorni'],
  intro:['A fine jewellery house for lab-grown diamonds: IGI-certified stones, grown by CVD and HPHT and crafted by our partner workshops in Italy.','Maison di alta gioielleria con diamanti di laboratorio: pietre certificate IGI, coltivate con tecnologie CVD e HPHT e lavorate dai nostri laboratori partner in Italia.'],
  advisor:['Talk to an advisor · 7 days a week','Parla con un consulente · 7 giorni su 7'], legal:['Legal notice · Terms · Privacy','Note legali · Condizioni · Privacy'], cert:['IGI-certified diamonds','Diamanti certificati IGI'],
};

export function Footer() {
  const { lang } = useLang();
  const f = (fr: string, key = fr) => (lang === 'fr' ? fr : FT[key]?.[lang === 'en' ? 0 : 1] ?? fr);
  const cols: [string, string[]][] = [
    ['Collections', ['Incolores · Lab Grown', 'Fancy Color · Lab Grown', 'Jaunes', 'Roses', 'Chocolat & Champagne', 'Noirs']],
    ['Informations', ['Créer votre bijou', 'Le guide des 4C', 'La Certification', 'Le Journal', 'Philosophie', 'FAQ']],
    ['La Maison', ['Devenez marchand', 'Showroom sur rendez-vous', 'Livraison DHL/EPS partout dans le monde', 'Délai de livraison : 7 à 14 jours', 'Contact']],
  ];
  return (
    <footer className="bg-forest-950 text-cream-100 pt-16 pb-8 border-t border-gold-500/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1.3fr_repeat(3,1fr)] gap-10">
          <div>
            <div className="rounded-[18px] overflow-hidden border border-gold-500/25 w-[240px]"><img src="/images/orig/logo.webp" alt="DIAM’VERO Fine Jewelry" className="w-full h-auto block" /></div>
            <p className="mt-5 text-[13.5px] font-light text-cream-100/65 leading-relaxed max-w-sm">{f('Maison de haute joaillerie en diamants de laboratoire — pierres certifiées IGI, cultivées par les technologies CVD et HPHT et façonnées par nos ateliers italiens.', 'intro')}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-gold-300"><MessageCircle size={13} /> {f('Parler à un conseiller · 7 j/7', 'advisor')}</p>
          </div>
          {cols.map(([h, links]) => (
            <div key={h}>
              <h4 className="text-[11px] tracking-[0.28em] uppercase text-gold-400">{f(h)}</h4>
              <ul className="mt-4 space-y-2.5">
                {links.map(l => <li key={l}><a href={FOOTER_LINKS[l] ?? '#collection'} className="text-[13.5px] font-light text-cream-100/70 hover:text-gold-300 hover:pl-1 transition-all">{f(l)}</a></li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] tracking-[0.14em] uppercase text-cream-100/45">
          <span>© 2026 DIAM’VERO · Fine Jewelry · Milano</span>
          <span>{f('Mentions légales · CGV · Confidentialité', 'legal')}</span>
          <span className="inline-flex items-center gap-1.5 text-gold-400/80"><Gem size={11} /> {f('Diamants certifiés IGI', 'cert')} · CVD & HPHT</span>
        </div>
      </div>
      <p className="font-display text-[13vw] leading-[0.8] text-center text-white/[0.045] font-semibold tracking-[0.06em] select-none pointer-events-none -mb-[3vw] mt-6">DIAM’VERO</p>
    </footer>
  );
}
