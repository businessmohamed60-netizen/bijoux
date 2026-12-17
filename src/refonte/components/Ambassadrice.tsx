import type { Lang } from '@/lib/i18n';
import { Reveal } from './Collection';

const COPY = {
  fr: { title: 'Claudia Shin, ambassadrice DIAM’VERO', text: 'Miss Claudia Shin incarne l’élégance de la maison et porte nos créations.', alt1: 'Claudia Shin à table, parée de bijoux DIAM’VERO', alt2: 'Claudia Shin portant un diadème et une parure DIAM’VERO' },
  en: { title: 'Claudia Shin, DIAM’VERO brand ambassador', text: 'Miss Claudia Shin embodies the elegance of the house and wears our creations.', alt1: 'Claudia Shin at dinner wearing DIAM’VERO jewellery', alt2: 'Claudia Shin wearing a tiara and a DIAM’VERO set' },
  it: { title: 'Claudia Shin, ambasciatrice DIAM’VERO', text: 'Miss Claudia Shin incarna l’eleganza della maison e indossa le nostre creazioni.', alt1: 'Claudia Shin a cena con gioielli DIAM’VERO', alt2: 'Claudia Shin con un diadema e una parure DIAM’VERO' },
};

export default function Ambassadrice({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  const imgs = [['ambassadrice-emeraude', c.alt2], ['ambassadrice-diner', c.alt1]];
  return (
    <section id="ambassadrice" className="bg-forest-950 text-cream-100 py-20 sm:py-28 scroll-mt-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-4xl sm:text-5xl leading-tight text-gold-300">{c.title}</h2>
          <p className="mt-4 font-light text-cream-100/75">{c.text}</p>
        </Reveal>
        <div className="mt-12 grid md:grid-cols-2 gap-6 items-start">
          {imgs.map(([file, alt]) => (
            <Reveal key={file}>
              <img src={`/images/${file}.webp`} alt={alt} loading="lazy" className="w-full h-auto rounded-3xl border border-gold-500/30" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
