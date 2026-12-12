import PageHero from '../components/PageHero'

export default function Maison() {
  return (
    <>
      <PageHero
        kicker="La Maison"
        title="Pourquoi Maison Bijoux ?"
        text="Une sélection exigeante, des conseils de gemmologues et une liberté de création totale."
        image="https://images.pexels.com/photos/5370653/pexels-photo-5370653.jpeg?auto=compress&cs=tinysrgb&w=1600"
      />
      <div className="page">
        <div className="feature-split reveal" style={{ marginBottom: '4rem' }}>
          <div className="prose">
            <h2>Une maison française de haute joaillerie</h2>
            <p>
              Maison Bijoux est née d’une conviction : l’exceptionnel doit être
              accessible en toute transparence. Nous sélectionnons chaque diamant à la
              source, certifié par les laboratoires internationaux de référence, et le
              proposons sans les intermédiaires superflus.
            </p>
            <p>
              Chaque pierre est accompagnée de son certificat gemmologique, et chaque
              monture est façonnée dans nos ateliers partenaires en France.
            </p>
          </div>
          <div
            className="img"
            style={{
              backgroundImage:
                'url(https://images.pexels.com/photos/16794266/pexels-photo-16794266.jpeg?auto=compress&cs=tinysrgb&w=1200)',
            }}
          />
        </div>

        <section className="section">
          <div className="section-head">
            <h2>Nos engagements</h2>
            <span className="sub">Ce qui fait la différence</span>
          </div>
          <div className="grid-3">
            {[
              ['◆', 'Une sélection sans équivalent', 'Des pierres rares, parmi les plus blanches et les plus pures, dans les tailles les plus recherchées.'],
              ['✦', 'Les couleurs Fancy, notre signature', 'Rose, vert, bleu, jaune ou champagne : les teintes les plus rares occupent une place à part dans notre univers.'],
              ['◈', 'Un accompagnement expert', 'Un gemmologue expert vous guide dans le choix de la pierre parfaite, sans engagement.'],
              ['❖', 'La liberté de création', 'Modèles personnalisables ou création sur-mesure : chaque projet est pensé autour de votre pierre et de votre histoire.'],
              ['◇', 'Certification indépendante', 'Chaque diamant est livré avec son certificat gemmologique international.'],
              ['✧', 'Transparence des prix', 'Nos prix sont justes : ni plus cher, ni moins bien. Le vrai prix du diamant.'],
            ].map(([icon, t, d]) => (
              <div key={t} className="value-card">
                <div className="icon">{icon}</div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <h2>Ils nous font confiance</h2>
            <span className="sub">Certifications indépendantes</span>
          </div>
          <div className="grid-3">
            {['IGI', 'GIA', 'HRD Antwerp'].map((lab) => (
              <div key={lab} className="value-card" style={{ textAlign: 'center' }}>
                <div className="icon" style={{ fontSize: '1.2rem', letterSpacing: '0.2em' }}>
                  {lab}
                </div>
                <p>
                  Laboratoire international de référence pour la certification des
                  diamants.
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
