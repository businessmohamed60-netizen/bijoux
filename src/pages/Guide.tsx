import PageHero from '../components/PageHero'
import { Link } from 'react-router-dom'

const FOUR_CS = [
  {
    letter: 'C',
    title: 'Carat',
    text: 'Le carat mesure le poids du diamant, non sa taille apparente : 1 carat = 0,20 g. Deux pierres d’un même poids peuvent paraître très différentes selon leur coupe. C’est le critère qui influence le plus le prix.',
    detail:
      'Au-delà d’un carat, le prix augmente de façon exponentielle : un diamant de 2 carats vaut bien plus que le double d’un 1 carat, car les grosses pierres sont plus rares.',
  },
  {
    letter: 'C',
    title: 'Couleur (Color)',
    text: 'Notée de D (incolore absolu, le plus rare) à Z (légère teinte jaune). Les nuances sont imperceptibles à l’œil nu entre deux grades voisins, mais le prix, lui, varie sensiblement.',
    detail:
      'Pour un équilibre idéal entre beauté et budget, les couleurs F à H offrent un excellent rapport qualité-prix.',
  },
  {
    letter: 'C',
    title: 'Pureté (Clarity)',
    text: 'Elle mesure les inclusions internes et les défauts de surface, de FL (sans aucune imperfection, extrêmement rare) à I (inclusions visibles à l’œil nu).',
    detail:
      'Les puretés VS1 et VS2 présentent des inclusions invisibles à l’œil nu : c’est le choix le plus avisé pour la plupart des bijoux.',
  },
  {
    letter: 'C',
    title: 'Taille (Cut)',
    text: 'La coupe est le seul critère façonné par la main de l’homme — et le plus déterminant pour l’éclat. Une coupe excellente fait vivre la lumière dans la pierre ; une coupe médiocre l’éteint.',
    detail:
      'Brillant, ovale, poire, princesse, émeraude, coussin : chaque forme raconte une histoire différente. Notre guide vous aide à choisir.',
  },
]

export default function Guide() {
  return (
    <>
      <PageHero
        kicker="Le guide du diamant"
        title="Comprendre les 4C"
        text="Carat, Couleur, Pureté, Taille : les quatre critères universels qui définissent la valeur et la beauté d’un diamant."
        image="https://images.pexels.com/photos/10475792/pexels-photo-10475792.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <div className="page">
        <div className="grid-3" style={{ marginBottom: '4rem' }}>
          {FOUR_CS.map((c) => (
            <div key={c.title} className="value-card">
              <div className="icon">{c.letter}</div>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              <p style={{ marginTop: '0.8rem', fontSize: '0.88rem', color: 'var(--gold)' }}>{c.detail}</p>
            </div>
          ))}
        </div>

        <div className="feature-split reveal" style={{ marginBottom: '4rem' }}>
          <div
            className="img"
            style={{
              backgroundImage:
                'url(https://images.pexels.com/photos/30720972/pexels-photo-30720972.jpeg?auto=compress&cs=tinysrgb&w=1200)',
            }}
          />
          <div className="prose">
            <h2>Le conseil de nos gemmologues</h2>
            <ul>
              <li>
                <strong>Priorisez la taille</strong> : c’est elle qui donne vie à la pierre.
              </li>
              <li>
                <strong>Cherchez l’équilibre</strong> : une couleur G et une pureté VS2
                offrent un superbe éclat pour un budget maîtrisé.
              </li>
              <li>
                <strong>Exigez le certificat</strong> : chaque pierre doit être accompagnée
                d’un rapport IGI, GIA ou HRD.
              </li>
              <li>
                <strong>Vérifiez l’image réelle</strong> : demandez des photos de la pierre
                exacte que vous achetez, pas d’un modèle équivalent.
              </li>
            </ul>
            <p>
              <Link to="/diamants" className="btn btn-gold" style={{ marginTop: '0.6rem' }}>
                Appliquer ces conseils à la recherche
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
