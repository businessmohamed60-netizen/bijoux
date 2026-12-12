import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

export type PageHeroProps = {
  kicker: string
  title: string
  text?: string
  image: string
  children?: ReactNode
}

export default function PageHero({ kicker, title, text, image }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="hero-bg" style={{ backgroundImage: `url(${image})` }} />
      <div className="hero-content">
        <p className="hero-kicker">{kicker}</p>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        <div className="hero-actions" style={{ justifyContent: 'center' }}>
          <Link to="/diamants" className="btn btn-gold">
            Choisir un diamant
          </Link>
          <Link to="/contact" className="btn btn-outline">
            Nous consulter
          </Link>
        </div>
      </div>
    </section>
  )
}
