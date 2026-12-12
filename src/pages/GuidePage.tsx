import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';

const FOUR_CS = [
  {
    id: 'carat',
    title: 'Carat',
    text: "Le carat mesure le poids d'un diamant : 1 carat équivaut à 0,20 gramme. Plus un diamant est lourd, plus il est rare — mais deux pierres du même carat peuvent avoir des valeurs très différentes selon les autres critères.",
    img: 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'couleur',
    title: 'Couleur',
    text: "Pour les diamants incolores, la couleur se note de D (blanc absolu) à Z (teinte visible). Pour les diamants Fancy Color, c'est l'inverse : plus la teinte est intense et pure, plus la pierre est rare — de Fancy Light à Fancy Vivid.",
    img: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'purete',
    title: 'Pureté',
    text: "La pureté (clarity) évalue les inclusions internes et les défauts externes. L'échelle va de FL (Flawless, sans défaut) à I (inclusions visibles à l'œil nu). Les grades VVS et VS garantissent des inclusions invisibles ou très difficiles à observer à la loupe.",
    img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    id: 'taille',
    title: 'Taille',
    text: "La taille (cut) est le seul critère déterminé par la main de l'homme. Elle conditionne la brillance : un Excellent renvoie la lumière avec un éclat maximal, là où une taille médiocre rend une pierre terne, quelle que soit sa pureté.",
    img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export function GuidePage() {
  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Guide du diamant</p>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">Les 4C</h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Carat, Couleur, Pureté, Taille : les quatre critères universels qui
          déterminent la rareté et la valeur d'un diamant. Apprenez à lire un certificat
          et à choisir votre pierre en toute confiance.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {FOUR_CS.map((c, i) => (
          <section key={c.id} id={c.id} className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img src={c.img} alt={c.title} loading="lazy" className="w-full h-72 lg:h-96 object-cover rounded-3xl" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-2">
                {i + 1}er critère — {c.title === 'Carat' ? 'poids' : c.title === 'Couleur' ? 'teinte' : c.title === 'Pureté' ? 'clarté' : 'coupe'}
              </p>
              <h2 className="font-serif text-3xl text-stone-900 mb-4">{c.title}</h2>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">{c.text}</p>
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-900 underline underline-offset-4"
              >
                Voir les diamants <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* Certification */}
      <section id="certification" className="bg-[#f3efe9] py-16 px-4 sm:px-6 scroll-mt-28">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Nos guides</p>
          <h2 className="font-serif text-3xl text-stone-900 mb-6">La certification</h2>
          <p className="text-stone-600 text-sm leading-relaxed mb-10">
            Chaque diamant de la Maison est accompagné d'un certificat délivré par un
            laboratoire gemmologique indépendant internationalement reconnu — IGI, GIA
            ou HRD. Le numéro de certificat est gravé au laser sur la ceinture de la
            pierre, invisible à l'œil nu mais vérifiable par tout gemmologue.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {[
              { lab: 'IGI', text: "Le laboratoire de référence pour les diamants de laboratoire, avec une échelle de notation identique à celle des naturels." },
              { lab: 'GIA', text: "L'inventeur des 4C et de la classification internationale, la référence historique de la gemmologie." },
              { lab: 'HRD', text: "Le laboratoire anversois, au cœur du marché mondial du diamant, réputé pour sa rigueur." },
            ].map((l) => (
              <div key={l.lab} className="bg-white rounded-2xl border border-stone-200 p-6">
                <p className="font-serif text-2xl text-stone-900 mb-2">{l.lab}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{l.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
