import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { Newsletter } from '@/components/Newsletter';
import { useT } from '@/lib/useT';

const SECTIONS: { id: string; titleKey: string; items: { qKey: string; aKey: string }[] }[] = [
  {
    id: 'lab-grown',
    titleKey: 'faqSecLab',
    items: [
      { qKey: 'faqQ1', aKey: 'faqA1' },
      { qKey: 'faqQ11', aKey: 'faqA11' },
      { qKey: 'faqQ12', aKey: 'faqA12' },
      { qKey: 'faqQ13', aKey: 'faqA13' },
      { qKey: 'faqQ2', aKey: 'faqA2' },
      { qKey: 'faqQ3', aKey: 'faqA3' },
    ],
  },
  {
    id: 'certification',
    titleKey: 'faqSecCert',
    items: [
      { qKey: 'faqQ4', aKey: 'faqA4' },
      { qKey: 'faqQ5', aKey: 'faqA5' },
      { qKey: 'faqQ6', aKey: 'faqA6' },
    ],
  },
  {
    id: 'orders',
    titleKey: 'faqSecOrders',
    items: [
      { qKey: 'faqQ7', aKey: 'faqA7' },
      { qKey: 'faqQ8', aKey: 'faqA8' },
      { qKey: 'faqQ9', aKey: 'faqA9' },
      { qKey: 'faqQ10', aKey: 'faqA10' },
    ],
  },
];

export function FaqPage() {
  const [open, setOpen] = useState<string | null>(null);
  const { t } = useT();

  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">{t('faqTitle')}</h1>
        <p className="mt-4 text-stone-600 max-w-xl mx-auto text-sm leading-relaxed">
          {t('faqText')}
        </p>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        {SECTIONS.map((section) => (
          <section key={section.id} id={section.id} className="mb-12 scroll-mt-28">
            <h2 className="font-serif text-2xl text-stone-900 mb-6">{t(section.titleKey)}</h2>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {section.items.map((item) => {
                const isOpen = open === section.id + item.qKey;
                return (
                  <div key={item.qKey}>
                    <button
                      onClick={() => setOpen(isOpen ? null : section.id + item.qKey)}
                      className="w-full flex items-center justify-between gap-4 py-5 text-left"
                    >
                      <span className="text-sm font-medium text-stone-900">{t(item.qKey)}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-stone-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-stone-600 leading-relaxed">{t(item.aKey)}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        <div className="bg-[#f3efe9] rounded-2xl p-8 text-center">
          <h3 className="font-serif text-xl text-stone-900 mb-2">{t('faqAdviceTitle')}</h3>
          <p className="text-sm text-stone-600 mb-5">
            {t('faqAdviceText')}
          </p>
          <Link to="/contact" className="inline-block bg-stone-900 text-white text-xs uppercase tracking-[0.14em] rounded-full px-7 py-3 hover:bg-stone-700 transition-colors">
            {t('navContact')}
          </Link>
        </div>
      </div>

      <Newsletter />
    </div>
  );
}
