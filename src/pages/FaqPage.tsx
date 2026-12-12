import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';

const SECTIONS: { id: string; title: string; items: { q: string; a: string }[] }[] = [
  {
    id: 'lab-grown',
    title: 'À propos des diamants de laboratoire',
    items: [
      {
        q: "Qu'est-ce qu'un diamant de laboratoire ?",
        a: "Un diamant de laboratoire est un diamant créé en laboratoire possédant les mêmes propriétés physiques, chimiques et optiques qu'un diamant naturel. Il pousse en quelques semaines plutôt qu'en milliards d'années, ce qui le rend plus accessible et disponible dans un éventail de possibilités plus large.",
      },
      {
        q: 'Proposez-vous des diamants de couleur Fancy Color ?',
        a: "Oui. La Maison Lumière propose des diamants de laboratoire de couleur, dits Fancy Color : jaune, rose, bleu, vert, orange, champagne, brun et noir, ainsi que des teintes plus rares à découvrir grâce à nos filtres avancés.",
      },
      {
        q: 'Comment choisir ma pierre ?',
        a: "Utilisez les filtres de notre collection : forme, fourchette de carats, couleur fancy et overtone. Chaque fiche détaille l'ensemble des caractéristiques de la pierre. Nos experts sont également disponibles pour vous guider.",
      },
    ],
  },
  {
    id: 'certification',
    title: 'Certification & qualité',
    items: [
      {
        q: 'Les diamants sont-ils certifiés ?',
        a: "Oui. Chaque diamant vendu par la Maison Lumière est accompagné d'un certificat délivré par un laboratoire gemmologique indépendant internationalement reconnu (IGI, GIA, HRD ou autres), détaillant les caractéristiques de la pierre selon les 4C : carat, couleur, pureté et taille.",
      },
      {
        q: 'Où se trouve le numéro de certificat ?',
        a: "Chaque diamant porte son numéro de certificat gravé au laser sur la ceinture (girdle), invisible à l'œil nu mais vérifiable à la loupe par tout gemmologue.",
      },
      {
        q: 'Que sont les 4C ?',
        a: "Les 4C sont les quatre critères d'évaluation universels d'un diamant : le Carat (poids), la Couleur (ici l'intensité de la teinte fancy), la Clarté (pureté) et la Coupe (taille). Ils déterminent ensemble la rareté et la valeur de la pierre.",
      },
    ],
  },
  {
    id: 'orders',
    title: 'Commandes & livraison',
    items: [
      {
        q: 'Livrez-vous à l’international ?',
        a: "Oui, nous livrons dans le monde entier. Les frais d'expédition s'appliquent et sont ajoutés au moment du paiement. Dans l'Union européenne, la livraison d'un diamant de laboratoire prend généralement 8 à 14 jours.",
      },
      {
        q: 'Comment mes achats sont-ils expédiés en toute sécurité ?',
        a: "La sécurité de votre envoi est notre priorité. Tous nos envois sont entièrement assurés jusqu'à la livraison. Nous travaillons avec des transporteurs internationaux spécialisés dans le transport de valeurs, reconnus pour leur expertise.",
      },
      {
        q: 'Puis-je retourner mon diamant ?',
        a: "Oui. Vous disposez de 14 jours après réception de votre commande pour changer d'avis et retourner votre diamant accompagné de son certificat. Une fois le retour réceptionné et vérifié, nous vous proposons un remboursement ou un échange.",
      },
      {
        q: 'Proposez-vous des créations joaillières sur mesure ?',
        a: "Oui, chaque pièce est imaginée et façonnée à la main à la demande. Le délai habituel est de 6 à 8 semaines ; nous vous tenons informé à chaque étape.",
      },
    ],
  },
];

export function FaqPage() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">Questions fréquentes</h1>
        <p className="mt-4 text-stone-600 max-w-xl mx-auto text-sm leading-relaxed">
          Tout ce qu'il faut savoir sur nos diamants de laboratoire, leur certification,
          la livraison et les retours.
        </p>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mb-12 scroll-mt-28">
            <h2 className="font-serif text-2xl text-stone-900 mb-6">{section.title}</h2>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {section.items.map((item) => {
                const isOpen = open === section.id + item.q;
                return (
                  <div key={item.q}>
                    <button
                      onClick={() => setOpen(isOpen ? null : section.id + item.q)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm font-medium text-stone-900">{item.q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-stone-600 leading-relaxed">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="bg-[#f3efe9] rounded-2xl p-8 text-center">
          <h3 className="font-serif text-xl text-stone-900 mb-2">Besoin d'un conseil ?</h3>
          <p className="text-sm text-stone-600 mb-5">
            Une question sur une pierre, sa qualité ou votre projet ? Nos experts vous guident.
          </p>
          <Link to="/contact" className="inline-block bg-stone-900 text-white text-xs uppercase tracking-[0.14em] rounded-full px-7 py-3 hover:bg-stone-700 transition-colors">
            Nous contacter
          </Link>
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
