const ARTICLES = [
  {
    slug: 'fancy-color',
    category: 'Guide',
    title: 'Diamants Fancy Color : comprendre les intensités, de Fancy Light à Fancy Vivid',
    excerpt:
      "Pourquoi un jaune Fancy Vivid vaut-il parfois dix fois un Fancy Light ? Plongée au cœur de l'échelle d'intensité qui fait la rareté des diamants de couleur.",
    date: '4 décembre 2026',
    readTime: '6 min',
    img: 'https://images.pexels.com/photos/265906/pexels-photo-265906.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'lab-grown-vs-natural',
    category: 'Expertise',
    title: 'Diamant de laboratoire ou diamant naturel : que peut vraiment la science ?',
    excerpt:
      "Même composition chimique, mêmes propriétés optiques : ce que disent réellement les analyses gemmologiques, et comment un laboratoire parvient à distinguer les origines.",
    date: '21 novembre 2026',
    readTime: '8 min',
    img: 'https://images.pexels.com/photos/7568017/pexels-photo-7568017.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'choisir-bague-fiancailles',
    category: 'Inspiration',
    title: 'Bien choisir sa bague de fiançailles : les 5 questions à se poser avant de commander',
    excerpt:
      "Forme, carat, métal, taille de doigt, budget : le parcours guidé pour composer une bague qui vous ressemble, sans faux pas.",
    date: '9 novembre 2026',
    readTime: '5 min',
    img: 'https://images.pexels.com/photos/15777275/pexels-photo-15777275.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'certificat-igi',
    category: 'Guide',
    title: 'Lire un certificat IGI ligne par ligne',
    excerpt:
      "Du numéro gravé au laser à la fluorescence, chaque rubrique du certificat raconte quelque chose de votre pierre. Voici comment la décoder.",
    date: '28 octobre 2026',
    readTime: '7 min',
    img: 'https://images.pexels.com/photos/5912127/pexels-photo-5912127.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'couleurs-rares',
    category: 'Expertise',
    title: 'Vert sauge, rose poudré, brun cognac : à la conquête des couleurs rares',
    excerpt:
      "Les teintes intermédiaires et les overtones sont le terrain de jeu des collectionneurs. Comment les filtrer, les comparer, les choisir.",
    date: '12 octobre 2026',
    readTime: '6 min',
    img: 'https://images.pexels.com/photos/691046/pexels-photo-691046.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    slug: 'bijou-sur-mesure',
    category: 'Inspiration',
    title: 'Sur mesure : ce qui se passe vraiment entre votre devis et la livraison',
    excerpt:
      "Croquis, impression 3D, fonte, sertissage : visite guidée des ateliers français qui donnent vie à votre création.",
    date: '30 septembre 2026',
    readTime: '9 min',
    img: 'https://images.pexels.com/photos/12427696/pexels-photo-12427696.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

export function JournalPage() {
  return (
    <div>
      <section className="bg-[#f3efe9] py-14 px-4 text-center">
        <p className="text-[11px] uppercase tracking-[0.24em] text-stone-500 mb-3">Le Journal</p>
        <h1 className="font-serif text-4xl md:text-5xl text-stone-900">Regards de la Maison</h1>
        <p className="mt-4 text-stone-600 max-w-2xl mx-auto text-sm leading-relaxed">
          Analyses, guides et inspirations dédiés aux diamants de laboratoire, aux
          diamants Fancy Color et à la création joaillière.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((a) => (
            <article key={a.slug} className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-xl transition-shadow duration-300">
              <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={a.img}
                  alt={a.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500">
                  {a.category} · {a.readTime}
                </p>
                <h2 className="mt-2 font-serif text-xl text-stone-900 leading-snug">{a.title}</h2>
                <p className="mt-3 text-xs text-stone-600 leading-relaxed line-clamp-3">{a.excerpt}</p>
                <p className="mt-4 text-[11px] text-stone-400 uppercase tracking-[0.14em]">{a.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
