import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, ArrowRight, Award, Microscope, Gem, Sparkles } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';
import { DiamondCard } from '@/components/DiamondCard';
import { useDiamonds } from '@/lib/useDiamonds';

const HERO_IMG =
  'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=1800';

const TRUST = [
  { icon: Award, title: 'Diamant certifié', text: "Chaque diamant est accompagné de son certificat gemmologique et porte son numéro gravé au laser." },
  { icon: Microscope, title: 'Expertise gemmologique', text: "Une sélection guidée par l'expertise de la Maison, au-delà des caractéristiques du certificat." },
  { icon: Truck, title: 'Livraison offerte dans l’UE', text: 'Expédition spécialement adaptée au transport de valeurs, entièrement assurée.' },
  { icon: RotateCcw, title: '14 jours pour changer d’avis', text: 'Achetez votre diamant de laboratoire en toute sérénité.' },
];

const COLOR_COLLECTIONS = [
  { label: 'Jaunes', to: '/collection?colors=Yellow', img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { label: 'Chocolat & Champagne', to: '/collection?colors=Brown', img: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { label: 'Roses', to: '/collection?colors=Pink', img: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { label: 'Noirs', to: '/collection?colors=Black', img: 'https://images.pexels.com/photos/266662/pexels-photo-266662.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

const WHY = [
  {
    title: "Une sélection inégalée de diamants de laboratoire",
    text: "Des pierres incolores aux plus rares diamants Fancy Color, dans les formes les plus recherchées — chaque pierre est certifiée par un laboratoire indépendant.",
  },
  {
    title: "Le Fancy Color, notre signature",
    text: "Rose, vert, jaune, champagne ou noir : les diamants de couleur occupent une place toute particulière au cœur de l'univers de la Maison.",
  },
  {
    title: "Un accompagnement d'expert",
    text: "Un gemmologue vous guide dans le choix de la pierre parfaite, de la première question jusqu'à la livraison.",
  },
  {
    title: "La liberté de création",
    text: "Design personnalisable ou création entièrement sur mesure : chaque projet est imaginé autour de votre diamant et de votre histoire.",
  },
];

const JOURNAL_PREVIEW = [
  {
    title: 'Diamants Fancy Color : comprendre les intensités, de Fancy Light à Fancy Vivid',
    img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Diamant de laboratoire ou diamant naturel : que peut vraiment la science ?',
    img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    title: 'Bien choisir sa bague de fiançailles : les 5 questions à se poser',
    img: 'https://images.pexels.com/photos/15777275/pexels-photo-15777275.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export function HomePage() {
  const { diamonds, loading, error } = useDiamonds();
  const fancy = diamonds.filter((d) => d.color !== 'Colorless').slice(0, 4);
  const colorless = diamonds.filter((d) => d.color === 'Colorless').slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-stone-900/55" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-28 md:py-40 text-center">
          <p className="text-stone-200 text-[12px] uppercase tracking-[0.3em] mb-5">
            Maison française · Diamants de laboratoire
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight max-w-3xl mx-auto">
            La Maison française des diamants de laboratoire et de la joaillerie personnalisée
          </h1>
          <p className="mt-6 text-stone-200 max-w-xl mx-auto leading-relaxed">
            Un diamant de laboratoire est un vrai diamant cristallisé en laboratoire :
            mêmes propriétés physiques, chimiques et optiques qu'un diamant naturel.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/collection"
              className="inline-block bg-white text-stone-900 text-sm uppercase tracking-[0.16em] rounded-full px-9 py-4 hover:bg-stone-100 transition-colors"
            >
              Découvrir les diamants
            </Link>
            <Link
              to="/creer-votre-bijou"
              className="inline-block border border-white/70 text-white text-sm uppercase tracking-[0.16em] rounded-full px-9 py-4 hover:bg-white hover:text-stone-900 transition-colors"
            >
              Créer votre bijou
            </Link>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <div key={title} className="bg-white rounded-2xl border border-stone-200 p-6 shadow-sm">
              <Icon size={22} strokeWidth={1.5} className="text-stone-700 mb-3" />
              <p className="text-sm font-medium text-stone-900">{title}</p>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Signature colorless */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Notre signature</p>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">Diamants de laboratoire incolores</h2>
          <p className="text-stone-600 text-sm leading-relaxed">
            Un diamant de laboratoire est un vrai diamant. Découvrez des formes rares et
            des pierres parmi les plus blanches et les plus pures, ouvrant les portes
            d'une joaillerie longtemps difficile d'accès.
          </p>
        </div>
        {error ? (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-4">{error}</p>
        ) : loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {colorless.map((d) => (
              <DiamondCard key={d.id} diamond={d} />
            ))}
          </div>
        )}
        <div className="text-center mt-8">
          <Link to="/collection?activeTab=Colorless" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
            Voir tous les incolores <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Fancy color */}
      <section className="bg-[#f3efe9] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Couleur</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">Diamants Fancy Color de laboratoire</h2>
            <p className="text-stone-600 text-sm leading-relaxed">
              Rose, vert, jaune ou bleu : découvrez certaines des teintes les plus rares
              des diamants de laboratoire, aux nuances captivantes.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {COLOR_COLLECTIONS.map((c) => (
              <Link key={c.label} to={c.to} className="group relative rounded-2xl overflow-hidden aspect-[4/5] block">
                <img
                  src={c.img}
                  alt={c.label}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/70 via-stone-900/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-center justify-between">
                  <span className="text-white text-sm tracking-[0.1em] uppercase">{c.label}</span>
                  <ArrowRight size={18} className="text-white opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </div>
              </Link>
            ))}
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[3/4] bg-stone-200/60 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {fancy.map((d) => (
                <DiamondCard key={d.id} diamond={d} />
              ))}
            </div>
          )}
          <div className="text-center mt-8">
            <Link to="/collection" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-stone-900 underline underline-offset-4">
              Explorer toute la collection Fancy Color <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Bespoke */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <img
            src="https://images.pexels.com/photos/12427696/pexels-photo-12427696.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Création joaillière sur mesure"
            loading="lazy"
            className="w-full h-72 lg:h-[460px] object-cover rounded-3xl"
          />
          <div className="lg:pl-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Joaillerie sur mesure</p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-5">
              Une création sur mesure qui reflète votre vision
            </h2>
            <p className="text-stone-600 text-sm leading-relaxed mb-4">
              Imaginez une création sur mesure, imaginée entièrement autour de votre
              vision, de votre diamant de laboratoire et de votre histoire.
            </p>
            <p className="text-stone-600 text-sm leading-relaxed mb-7">
              La Maison vous accompagne dans la création d'un bijou unique, conçu sur
              une page blanche et façonné selon vos moindres désirs.
            </p>
            <Link
              to="/creer-votre-bijou"
              className="inline-flex items-center gap-2 bg-stone-900 text-white text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-stone-700 transition-colors"
            >
              <Sparkles size={15} /> Créer votre bijou
            </Link>
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Expertise &amp; Maison</p>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900">Pourquoi choisir la Maison ?</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WHY.map((w, i) => (
            <div key={w.title} className="bg-white border border-stone-200 rounded-2xl p-7 flex gap-4">
              <span className="font-serif text-3xl text-stone-300 leading-none">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm font-medium text-stone-900 mb-1.5">{w.title}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4C guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="bg-stone-900 rounded-3xl px-8 py-14 text-center">
          <Gem size={26} className="text-stone-400 mx-auto mb-5" strokeWidth={1.5} />
          <h2 className="font-serif text-3xl text-white mb-4">Guide du diamant de laboratoire : les 4C</h2>
          <p className="text-stone-300 text-sm leading-relaxed max-w-xl mx-auto mb-8">
            Carat, Couleur, Pureté, Taille : apprenez à décoder le certificat de votre
            pierre et à choisir en toute confiance.
          </p>
          <Link
            to="/guide"
            className="inline-block bg-white text-stone-900 text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-stone-200 transition-colors"
          >
            Lire le guide
          </Link>
        </div>
      </section>

      {/* Journal preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-2">Le Journal</p>
            <h2 className="font-serif text-3xl text-stone-900">Regards de la Maison</h2>
          </div>
          <Link to="/journal" className="hidden sm:inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-600 hover:text-stone-900 transition-colors">
            Tous les articles <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {JOURNAL_PREVIEW.map((a) => (
            <Link key={a.title} to="/journal" className="group block">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-stone-100">
                <img src={a.img} alt={a.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <p className="mt-4 text-sm text-stone-900 leading-snug group-hover:underline underline-offset-4">{a.title}</p>
            </Link>
          ))}
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
