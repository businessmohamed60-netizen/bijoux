import { useState } from 'react'
import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

const FAQS: Array<[string, string]> = [
  [
    'Un diamant est-il un bon investissement ?',
    'Un diamant de qualité, certifié et bien choisi, se conserve et se transmet. Notre approche transparente vous garantit d’acheter au juste prix, sans surcoût marketing.',
  ],
  [
    'Comment être sûr de la qualité d’un diamant ?',
    'Chaque pierre est accompagnée de son certificat gemmologique émis par un laboratoire international indépendant (IGI, GIA ou HRD). Le certificat détaille les 4C : carat, couleur, pureté et taille.',
  ],
  [
    'Puis-je voir la pierre exacte avant d’acheter ?',
    'Oui. Nous fournissons des photos et vidéos de la pierre exacte que vous achetez, jamais d’un modèle équivalent. Nos gemmologues peuvent aussi organiser une visioconférence.',
  ],
  [
    'Quels sont les délais de livraison ?',
    'Un bijou de la collection est expédié sous 8 à 14 jours au sein de l’Union européenne. Une création sur-mesure demande 6 à 8 semaines de fabrication artisanale. Vous êtes informé à chaque étape.',
  ],
  [
    'La livraison est-elle sécurisée ?',
    'Toutes les expéditions sont assurées et suivies, en main propre contre signature. Le bijou voyage dans un écrin signé, avec son certificat.',
  ],
  [
    'Puis-je faire modifier un bijou de la collection ?',
    'Absolument. Nos modèles personnalisables permettent de choisir le métal, le diamant (forme, carat, couleur) et la taille. Pour une création entièrement unique, voir la page Sur-mesure.',
  ],
  [
    'Proposez-vous un service de reprise ou de transformation ?',
    'Oui. Vos pierres de famille ou bijoux oubliés peuvent être intégrés à une création neuve. Contactez-nous pour une estimation.',
  ],
  [
    'Quels moyens de paiement acceptez-vous ?',
    'Carte bancaire, virement et paiement en plusieurs fois. Chaque transaction est sécurisée.',
  ],
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <>
      <PageHero
        kicker="Questions fréquentes"
        title="Tout ce qu’il faut savoir"
        text="Nos réponses aux questions les plus posées sur nos diamants, nos bijoux et nos services."
        image="https://images.pexels.com/photos/40397446/pexels-photo-40397446.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <div className="page" style={{ maxWidth: 860 }}>
        {FAQS.map(([q, a], i) => (
          <div key={i} className="faq-item reveal">
            <button className="faq-q" onClick={() => setOpen(open === i ? null : i)}>
              {q}
              <span className="sign">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <div className="faq-a">{a}</div>}
          </div>
        ))}
        <p style={{ marginTop: '2.5rem', color: 'var(--muted)' }}>
          Une autre question ?{' '}
          <Link to="/contact" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>
            Écrivez-nous
          </Link>
          , nos gemmologues vous répondent sous 24 h.
        </p>
      </div>
    </>
  )
}
