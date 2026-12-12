import PageHero from '../components/PageHero'

export default function Bespoke() {
  return (
    <>
      <PageHero
        kicker="Sur-mesure"
        title="Une création qui reflète votre vision"
        text="Imaginez une pièce conçue entièrement autour de votre histoire, de votre diamant et de vos envies."
        image="https://images.pexels.com/photos/28146843/pexels-photo-28146843.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <div className="page">
        <div className="feature-split reveal" style={{ marginBottom: '4rem' }}>
          <div
            className="img"
            style={{
              backgroundImage:
                'url(https://images.pexels.com/photos/10765093/pexels-photo-10765093.jpeg?auto=compress&cs=tinysrgb&w=1200)',
            }}
          />
          <div className="prose">
            <h2>Le sur-mesure, notre signature</h2>
            <p>
              Un bijou sur-mesure est imaginé à partir d’une page blanche et façonné
              selon vos exigences exactes. Nos gemmologues vous accompagnent à chaque
              étape, du choix du diamant jusqu’à la livraison de la pièce.
            </p>
            <p>
              Vous possédez des pierres de famille ou des bijoux oubliés ? Nous leur
              donnons une seconde vie au sein d’une création entièrement nouvelle.
            </p>
          </div>
        </div>

        <section className="section">
          <div className="section-head">
            <h2>Comment ça se passe ?</h2>
            <span className="sub">Quatre étapes, en toute transparence</span>
          </div>
          <div className="steps">
            {[
              ['01', 'Votre vision', 'Racontez-nous votre projet lors d’un premier échange. Nous établissons un devis précis.'],
              ['02', 'Le dessin', 'Un design affiné jusqu’à perfection, validé avec vous avant toute fabrication.'],
              ['03', 'L’artisanat', 'Nos artisans français donnent vie à la pièce, à la main, dans notre atelier.'],
              ['04', 'La livraison', 'Expédition sécurisée et assurée, avec suivi personnalisé à chaque étape.'],
            ].map(([num, t, d]) => (
              <div key={num} className="step-card">
                <div className="num">{num}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="feature-split reveal">
            <div className="prose">
              <h2>Sur-mesure ou personnalisation ?</h2>
              <p>
                <strong>Un bijou personnalisé</strong> part d’un modèle existant que vous
                adaptez : couleur du métal, diamant (forme, couleur, carats), taille de
                doigt. Simple et rapide.
              </p>
              <p>
                <strong>Une création sur-mesure</strong> est dessinée de zéro autour de
                votre vision. Comptez 6 à 8 semaines de fabrication artisanale.
              </p>
            </div>
            <div
              className="img"
              style={{
                backgroundImage:
                  'url(https://images.pexels.com/photos/32652449/pexels-photo-32652449.jpeg?auto=compress&cs=tinysrgb&w=1200)',
              }}
            />
          </div>
        </section>
      </div>
    </>
  )
}
