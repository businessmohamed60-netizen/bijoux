import { useT } from '@/lib/useT';

const ARTICLES = [
  {
    slug: 'fancy-color',
    categoryKey: 'catGuide',
    titleKey: 'art1Title',
    excerptKey: 'art1Excerpt',
    dateKey: 'dateArt1',
    readTimeKey: 'read6',
    img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'lab-grown-vs-natural',
    categoryKey: 'catExpertise',
    titleKey: 'art2Title',
    excerptKey: 'art2Excerpt',
    dateKey: 'dateArt2',
    readTimeKey: 'read8',
    img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'choisir-bague-fiancailles',
    categoryKey: 'catInspiration',
    titleKey: 'art3Title',
    excerptKey: 'art3Excerpt',
    dateKey: 'dateArt3',
    readTimeKey: 'read5',
    img: 'https://images.pexels.com/photos/15777275/pexels-photo-15777275.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'certificat-igi',
    categoryKey: 'catGuide',
    titleKey: 'art4Title',
    excerptKey: 'art4Excerpt',
    dateKey: 'dateArt4',
    readTimeKey: 'read7',
    img: 'https://images.pexels.com/photos/5912127/pexels-photo-5912127.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'couleurs-rares',
    categoryKey: 'catExpertise',
    titleKey: 'art5Title',
    excerptKey: 'art5Excerpt',
    dateKey: 'dateArt5',
    readTimeKey: 'read6',
    img: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'bijou-sur-mesure',
    categoryKey: 'catInspiration',
    titleKey: 'art6Title',
    excerptKey: 'art6Excerpt',
    dateKey: 'dateArt6',
    readTimeKey: 'read9',
    img: 'https://images.pexels.com/photos/12427696/pexels-photo-12427696.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export function JournalPage() {
  const { t } = useT();
  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">{t('journalPageKicker')}</p>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">{t('journalPageTitle')}</h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          {t('journalPageText')}
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={a.img}
                  alt={t(a.titleKey)}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
                  {t(a.categoryKey)} · {t(a.readTimeKey)} {t('min')}
                </p>
                <h2 className="mt-2 font-serif text-xl text-stone-900 leading-snug">{t(a.titleKey)}</h2>
                <p className="mt-3 text-xs text-stone-600 leading-relaxed line-clamp-3">{t(a.excerptKey)}</p>
                <p className="mt-4 text-[11px] text-stone-400 uppercase tracking-[0.14em]">{t(a.dateKey)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
