import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';
import { useT } from '@/lib/useT';

const FOUR_CS = [
  { id: 'carat', titleKey: 'caratWord', textKey: 'gCaratText', img: 'https://images.pexels.com/photos/5362404/pexels-photo-5362404.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'couleur', titleKey: 'colorWord', textKey: 'gColorText', img: 'https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'purete', titleKey: 'clarityWord', textKey: 'gClarityText', img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=900' },
  { id: 'taille', titleKey: 'cutWord', textKey: 'gCutText', img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=900' },
];

const CRITERION_KEYS = ['caratWord', 'colorWord', 'clarityWord', 'cutWord'];

export function GuidePage() {
  const { t } = useT();
  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('guideKicker')}</p>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">{t('fourCsTitle')}</h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          {t('fourCsText')}
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 space-y-16">
        {FOUR_CS.map((c, i) => (
          <section key={c.id} id={c.id} className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
              <img src={c.img} alt={t(c.titleKey)} loading="lazy" className="w-full h-72 lg:h-96 object-cover rounded-3xl" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-2">
                {i + 1}
                {i === 0 ? t('st') : i === 1 ? t('nd') : i === 2 ? t('rd') : t('th')} {t('criterionWord')} — {t(CRITERION_KEYS[i])}
              </p>
              <h2 className="font-serif text-3xl text-stone-900 mb-4">{t(c.titleKey)}</h2>
              <p className="text-stone-600 text-sm leading-relaxed mb-6">{t(c.textKey)}</p>
              <Link
                to="/collection"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-stone-900 underline underline-offset-4"
              >
                {t('viewDiamonds')} <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        ))}
      </div>

      {/* Growth technologies */}
      <section id="technologie" className="bg-[#0b1810] py-16 px-4 sm:px-6 scroll-mt-28">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#d3b477] mb-3">{t('techKicker')}</p>
          <h2 className="font-serif text-3xl text-white mb-6">{t('techTitle')}</h2>
          <p className="text-stone-300 text-sm leading-relaxed mb-10">
            {t('gTechText')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
            {[
              { lab: 'CVD', key: 'techCvdText' },
              { lab: 'HPHT', key: 'techHphtText' },
            ].map((l) => (
              <div key={l.lab} className="bg-[#0f231a] rounded-2xl border border-[#d7b56d]/20 p-6">
                <p className="font-serif text-2xl text-white mb-2">{l.lab}</p>
                <p className="text-xs text-stone-300 leading-relaxed">{t(l.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certification */}
      <section id="certification" className="bg-[#f3efe9] py-16 px-4 sm:px-6 scroll-mt-28">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('ourGuides')}</p>
          <h2 className="font-serif text-3xl text-stone-900 mb-6">{t('certTitle')}</h2>
          <p className="text-stone-600 text-sm leading-relaxed mb-10">
            {t('certText')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
            {[
              { lab: 'IGI', key: 'certIgi' },
              { lab: 'GIA', key: 'certGia' },
              { lab: 'HRD', key: 'certHrd' },
            ].map((l) => (
              <div key={l.lab} className="bg-white rounded-2xl border border-stone-200 p-6">
                <p className="font-serif text-2xl text-stone-900 mb-2">{l.lab}</p>
                <p className="text-xs text-stone-600 leading-relaxed">{t(l.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
