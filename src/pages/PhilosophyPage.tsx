import { Link } from 'react-router-dom';
import { ArrowRight, Gem, Sparkles } from 'lucide-react';
import { useT } from '@/lib/useT';

const PRINCIPLES = [
  { number: '01', titleKey: 'philosophyPrinciple1Title', textKey: 'philosophyPrinciple1Text' },
  { number: '02', titleKey: 'philosophyPrinciple2Title', textKey: 'philosophyPrinciple2Text' },
  { number: '03', titleKey: 'philosophyPrinciple3Title', textKey: 'philosophyPrinciple3Text' },
];

export function PhilosophyPage() {
  const { t } = useT();

  return (
    <div className="overflow-hidden">
      <section className="relative bg-[#071b12] text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_40%,rgba(215,181,109,0.16),transparent_32%),linear-gradient(120deg,#071b12_0%,#102c20_62%,#071b12_100%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-14 items-center">
          <div className="max-w-2xl">
            <p className="text-[#d7b56d] text-[11px] uppercase tracking-[0.32em] mb-6">{t('philosophyKicker')}</p>
            <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[0.92] tracking-[-0.02em] mb-8">
              {t('philosophyTitle')}
            </h1>
            <p className="font-serif text-2xl md:text-3xl text-[#f1dfb1] leading-snug max-w-xl">
              {t('philosophyIntro')}
            </p>
          </div>
          <div className="relative flex items-center justify-center min-h-[280px] lg:min-h-[390px]">
            <div className="absolute w-56 h-56 md:w-72 md:h-72 border border-[#d7b56d]/40 rotate-45" />
            <div className="absolute w-44 h-44 md:w-56 md:h-56 border border-[#d7b56d]/25 rotate-45" />
            <div className="relative w-36 h-36 md:w-48 md:h-48 flex items-center justify-center border border-[#e6ca8b] rotate-45 shadow-[0_0_70px_rgba(215,181,109,0.16)]">
              <Gem size={94} strokeWidth={0.8} className="text-[#e6ca8b] -rotate-45" />
            </div>
            <p className="absolute bottom-0 text-[10px] uppercase tracking-[0.3em] text-[#d7b56d]">DIAM’VERO · Fine Jewelry</p>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[0.35fr_1fr] gap-10 lg:gap-20">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">01</p>
            <div className="w-12 h-px bg-[#d7b56d] mt-4" />
          </div>
          <div className="max-w-3xl">
            <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-7">{t('philosophyEverydayTitle')}</h2>
            <p className="text-stone-700 text-base md:text-lg leading-relaxed mb-5">{t('philosophyEverydayText1')}</p>
            <p className="text-stone-600 text-base md:text-lg leading-relaxed">{t('philosophyEverydayText2')}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f0e8da]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-[#8d7040] text-[11px] uppercase tracking-[0.28em] mb-5">{t('philosophyReasonKicker')}</p>
            <h2 className="font-serif text-4xl md:text-6xl text-stone-900 leading-tight mb-8">{t('philosophyReasonTitle')}</h2>
            <div className="space-y-5 text-stone-700 text-base md:text-lg leading-relaxed">
              <p>{t('philosophyReasonText1')}</p>
              <p>{t('philosophyReasonText2')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#10271d] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-24 items-center">
          <div className="relative aspect-square max-w-sm mx-auto w-full flex items-center justify-center">
            <div className="absolute inset-8 border border-[#d7b56d]/45 rotate-45" />
            <div className="absolute inset-20 border border-[#d7b56d]/25 rotate-45" />
            <Gem size={126} strokeWidth={0.7} className="relative text-[#e6ca8b]" />
          </div>
          <div>
            <p className="text-[#d7b56d] text-[11px] uppercase tracking-[0.28em] mb-5">{t('philosophyRevealKicker')}</p>
            <h2 className="font-serif text-4xl md:text-6xl leading-tight mb-8">{t('philosophyRevealTitle')}</h2>
            <div className="space-y-5 text-stone-300 text-base leading-relaxed max-w-xl">
              <p>{t('philosophyRevealText1')}</p>
              <p>{t('philosophyRevealText2')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500 mb-5">{t('philosophyLuxuryKicker')}</p>
          <h2 className="font-serif text-4xl md:text-5xl text-stone-900 leading-tight mb-7">{t('philosophyLuxuryTitle')}</h2>
          <div className="space-y-5 text-stone-600 text-base md:text-lg leading-relaxed">
            <p>{t('philosophyLuxuryText1')}</p>
            <p>{t('philosophyLuxuryText2')}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 border-t border-stone-200 pt-10">
          {PRINCIPLES.map((principle) => (
            <article key={principle.number} className="border border-stone-200 bg-white p-7 md:p-8">
              <p className="font-serif text-3xl text-[#b89b67] mb-8">{principle.number}</p>
              <h3 className="font-serif text-2xl text-stone-900 mb-3">{t(principle.titleKey)}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{t(principle.textKey)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f3efe9]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500 mb-5">{t('philosophyOurKicker')}</p>
          <h2 className="font-serif text-4xl md:text-6xl text-stone-900 leading-tight mb-8">{t('philosophyOurTitle')}</h2>
          <div className="max-w-2xl mx-auto space-y-5 text-stone-600 text-base md:text-lg leading-relaxed">
            <p>{t('philosophyOurText1')}</p>
            <p>{t('philosophyOurText2')}</p>
            <p>{t('philosophyOurText3')}</p>
          </div>
        </div>
      </section>

      <section className="bg-[#071b12] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <Sparkles size={24} strokeWidth={1.2} className="mx-auto text-[#d7b56d] mb-7" />
          <p className="font-serif text-3xl md:text-5xl text-[#f1dfb1] leading-tight mb-3">{t('philosophySignature')}</p>
          <p className="text-[11px] uppercase tracking-[0.28em] text-stone-300 mb-9">DIAM’VERO</p>
          <Link to="/collection" className="inline-flex items-center gap-2 bg-[#d7b56d] text-[#10271d] text-xs uppercase tracking-[0.16em] rounded-full px-8 py-3.5 hover:bg-[#ecd39b] transition-colors">
            {t('philosophyCta')} <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
