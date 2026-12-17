export type Lang = "fr" | "en" | "it";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "fr", label: "FR" },
  { code: "en", label: "EN" },
  { code: "it", label: "IT" },
];

export const SITE = "https://diamvero.com";

export const MOMENT_IMAGES = [
  "/images/moment-matin.webp",
  "/images/moment-dejeuner.webp",
  "/images/moment-bureau.webp",
  "/images/moment-aperitif.webp",
  "/images/moment-diner.webp",
];

type Link = { label: string; href: string };

type Moment = { time: string; title: string; text: string; piece: string };

type Fact = { title: string; text: string };

type Principle = { number: string; title: string; text: string };

type LinkColumn = { title: string; items: Link[]; notes?: string[] };

export type Dictionary = {
  nav: {
    collection: string;
    create: string;
    guide: string;
    journal: string;
    philosophy: string;
    contact: string;
    menu: string;
    close: string;
    langLabel: string;
  };
  hero: {
    kicker: string;
    title: [string, string];
    intro: string;
    cta: string;
    ctaSecondary: string;
    caption: string;
    alt: string;
    scroll: string;
    trust: string[];
  };
  marquee: string;
  everyday: {
    number: string;
    kicker: string;
    title: string;
    text1: string;
    text2: string;
    caption: string;
    alt: string;
  };
  reason: {
    kicker: string;
    title: string;
    emphasis: string[];
    text1: string;
    text2: string;
  };
  reveal: {
    kicker: string;
    titleA: string;
    titleB: string;
    text1: string;
    text2: string;
    momentsLabel: string;
    hint: string;
    pieceLabel: string;
    moments: Moment[];
  };
  luxury: {
    kicker: string;
    title: string;
    text1: string;
    text2: string;
    facts: Fact[];
    imageCaption: string;
    imageAlt: string;
    principlesLabel: string;
    principles: Principle[];
  };
  our: {
    kicker: string;
    title: string;
    text1: string;
    text2: string;
    text3: string;
    alt: string;
  };
  signature: {
    lines: [string, string, string];
    cta: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    adviser: string;
    columns: LinkColumn[];
    newsletter: {
      title: string;
      text: string;
      placeholder: string;
      button: string;
      success: string;
      error: string;
    };
    copyright: string;
    legal: string;
    certification: string;
  };
  backToTop: string;
};

const fr: Dictionary = {
  nav: {
    collection: "Collection",
    create: "Créer votre bijou",
    guide: "Guide des 4C",
    journal: "Le Journal",
    philosophy: "Philosophie",
    contact: "Contact",
    menu: "Menu",
    close: "Fermer",
    langLabel: "Langue",
  },
  hero: {
    kicker: "DIAM’VERO — Philosophie",
    title: ["La beauté du", "quotidien."],
    intro:
      "Un diamant n’a pas besoin d’une occasion particulière pour briller. Vous êtes l’occasion.",
    cta: "Découvrir la collection",
    ctaSecondary: "Lire notre philosophie",
    caption: "Le quotidien, 8 h 15",
    alt: "Femme portant un clou d’oreille en or et diamants, dans la lumière du matin",
    scroll: "Faire défiler",
    trust: [
      "Diamants certifiés IGI · CVD & HPHT",
      "Or 18K ou platine 950, façonné en Italie",
      "Livraison DHL/EPS dans le monde entier · 7 à 14 jours",
    ],
  },
  marquee: "Vous êtes l’occasion",
  everyday: {
    number: "01",
    kicker: "Le quotidien",
    title: "Des bijoux à vivre au quotidien.",
    text1:
      "Certaines pièces sont réservées aux moments les plus précieux de la vie. Et puis il y a celles que l’on aime tellement que l’on ne veut plus jamais enlever.",
    text2:
      "Chez DIAM’VERO, nous croyons que les diamants appartiennent à la vie de tous les jours. Ils accompagnent vos gestes, célèbrent votre féminité, illuminent votre sourire et révèlent cette élégance naturelle qui vous rend unique.",
    caption: "Le premier geste du jour : un anneau fin, un clou à l’oreille.",
    alt: "Main portant plusieurs anneaux fins en or, lumière naturelle",
  },
  reason: {
    kicker: "S’offrir la beauté, aujourd’hui",
    title: "Vous n’avez pas besoin d’une raison pour vous faire plaisir.",
    emphasis: ["raison", "plaisir"],
    text1:
      "Pourquoi attendre un anniversaire, un mariage ou une célébration particulière pour porter un diamant ? Pourquoi réserver la beauté aux rares occasions quand chaque jour mérite une touche d’élégance ?",
    text2:
      "Vous travaillez, vous sortez, vous voyagez, vous partagez des moments avec ceux que vous aimez. Vous vivez votre vie. Et dans chacun de ces moments, vous méritez de vous sentir belle.",
  },
  reveal: {
    kicker: "Ce qui vous révèle",
    titleA: "Un diamant ne vous définit pas.",
    titleB: "Il vous révèle.",
    text1:
      "Votre diamant peut devenir ce petit détail qui change tout. La pièce que vous aimez regarder, que vous portez naturellement, celle qui finit par faire partie de vous.",
    text2:
      "Votre beauté ne dépend pas de vos bijoux. Votre élégance ne se mesure pas au prix que vous portez. Mais la bonne pièce peut sublimer ce qui est déjà là : votre personnalité, votre charme, votre confiance et votre manière unique d’être au monde.",
    momentsLabel: "Une journée avec votre diamant",
    hint: "Choisissez un moment",
    pieceLabel: "La pièce",
    moments: [
      {
        time: "07 h 30",
        title: "Le premier geste",
        text: "Devant le miroir, un clou à l’oreille, un anneau fin au doigt. La journée commence déjà avec un reflet.",
        piece: "Le clou d’oreille, celui que l’on ne retire plus.",
      },
      {
        time: "12 h 30",
        title: "Le déjeuner entre amies",
        text: "En terrasse, un solitaire discret capte la lumière. Personne ne sait si c’est un cadeau — et c’est très bien ainsi.",
        piece: "Le solitaire, porté tous les jours.",
      },
      {
        time: "15 h 00",
        title: "La réunion",
        text: "Sous la lumière du bureau, un pavage scintille à chaque geste. Rien d’ostentatoire : juste ce qu’il faut d’éclat.",
        piece: "L’alliance pavée, à superposer.",
      },
      {
        time: "19 h 30",
        title: "L’apéritif",
        text: "Cheveux attachés, verres levés : la soirée commence sans avoir eu besoin de changer de bijoux.",
        piece: "Le ras-du-cou, seul ou en couches.",
      },
      {
        time: "21 h 30",
        title: "Le dîner",
        text: "Table en terrasse, bougies, rires. La pièce portée depuis le matin devient la plus élégante de la table.",
        piece: "La chevalière, rehaussée d’un diamant.",
      },
    ],
  },
  luxury: {
    kicker: "Notre vision du luxe",
    title: "Le luxe de choisir autrement.",
    text1:
      "Chez DIAM’VERO, nous avons choisi les diamants de laboratoire pour vous offrir une nouvelle vision de la haute joaillerie : de vrais diamants, aux propriétés physiques et chimiques comparables à celles des diamants extraits, et une approche contemporaine du luxe.",
    text2:
      "Vous pouvez choisir la pièce que vous aimez vraiment, celle qui correspond à votre style et à vos envies, sans transformer votre achat en décision d’investissement. Votre bijou est fait pour être vécu, porté et aimé.",
    facts: [
      {
        title: "De vrais diamants",
        text: "Mêmes propriétés physiques et chimiques que les diamants extraits, cultivées par les technologies CVD et HPHT.",
      },
      {
        title: "Certifiés IGI",
        text: "Chaque pierre est livrée avec son certificat gemmologique et son numéro de série gravé au laser.",
      },
      {
        title: "Façonné en Italie",
        text: "Or 18K ou platine 950, monté par nos ateliers italiens, en création personnalisée ou entièrement sur mesure.",
      },
    ],
    imageCaption: "La taille brillant, révélée par la lumière.",
    imageAlt: "Diamant taillé en brillant, en gros plan",
    principlesLabel: "Nos trois principes",
    principles: [
      {
        number: "01",
        title: "L’élégance sans invitation",
        text: "Pour les femmes qui aiment se sentir élégantes sans attendre une invitation.",
      },
      {
        number: "02",
        title: "Le détail qui vous ressemble",
        text: "Pour celles qui savent que le raffinement se trouve dans le plus petit détail.",
      },
      {
        number: "03",
        title: "Un choix pour soi",
        text: "Pour celles qui choisissent un bijou non pour sa valeur financière, mais pour ce qu’il leur fait ressentir.",
      },
    ],
  },
  our: {
    kicker: "Notre philosophie",
    title: "La beauté de tous les jours.",
    text1:
      "Chez DIAM’VERO, nous ne travaillons pas simplement à créer de beaux bijoux. Nous travaillons pour la beauté du quotidien.",
    text2:
      "Pour les femmes qui choisissent la joaillerie pour ce qu’elle leur fait ressentir. Pour celles qui savent que le raffinement se trouve dans le plus petit détail.",
    text3: "Parce que vous méritez de briller aujourd’hui, demain et chaque jour.",
    alt: "Portrait lumineux d’une femme portant un fermacri d’oreille en or",
  },
  signature: {
    lines: ["Votre beauté.", "Votre élégance.", "Votre diamant."],
    cta: "Découvrir la collection",
    secondary: "Créer votre bijou",
  },
  footer: {
    tagline:
      "Maison de haute joaillerie en diamants de laboratoire — pierres certifiées IGI, cultivées par les technologies CVD et HPHT et façonnées par nos ateliers italiens.",
    adviser: "Parler à un conseiller · 7 j/7",
    columns: [
      {
        title: "Collections",
        items: [
          { label: "Incolores · Lab Grown", href: `${SITE}/collection` },
          { label: "Fancy Color · Lab Grown", href: `${SITE}/collection` },
          { label: "Jaunes", href: `${SITE}/collection` },
          { label: "Roses", href: `${SITE}/collection` },
          { label: "Chocolat & Champagne", href: `${SITE}/collection` },
          { label: "Noirs", href: `${SITE}/collection` },
        ],
      },
      {
        title: "Informations",
        items: [
          { label: "Créer votre bijou", href: `${SITE}/creer-votre-bijou` },
          { label: "Le guide des 4C", href: `${SITE}/guide` },
          { label: "La Certification", href: `${SITE}/guide` },
          { label: "Le Journal", href: `${SITE}/journal` },
          { label: "Philosophie", href: `${SITE}/philosophie` },
          { label: "FAQ", href: `${SITE}/faq` },
        ],
      },
      {
        title: "La Maison",
        items: [
          { label: "Devenez marchand", href: `${SITE}/devenir-marchand` },
          { label: "Showroom sur rendez-vous", href: `${SITE}/contact` },
          { label: "Contact", href: `${SITE}/contact` },
        ],
        notes: ["Livraison DHL/EPS partout dans le monde", "Délai de livraison : 7 à 14 jours"],
      },
    ],
    newsletter: {
      title: "Le Journal, par e-mail",
      text: "Recevez nos regards, nos conseils et les nouveautés de la Maison, une fois par mois.",
      placeholder: "Votre adresse e-mail",
      button: "S’inscrire",
      success: "Merci — votre inscription au Journal est bien enregistrée.",
      error: "Merci d’indiquer une adresse e-mail valide.",
    },
    copyright: "© 2026 DIAM’VERO · Fine Jewelry · Milano",
    legal: "Mentions légales · CGV · Confidentialité",
    certification: "Diamants certifiés IGI · CVD & HPHT",
  },
  backToTop: "Retour en haut de page",
};

const en: Dictionary = {
  nav: {
    collection: "Collection",
    create: "Create Your Jewelry",
    guide: "4C Guide",
    journal: "The Journal",
    philosophy: "Philosophy",
    contact: "Contact",
    menu: "Menu",
    close: "Close",
    langLabel: "Language",
  },
  hero: {
    kicker: "DIAM’VERO — Philosophy",
    title: ["The beauty of", "everyday."],
    intro: "A diamond doesn’t need a special occasion to shine. You are the occasion.",
    cta: "Discover the collection",
    ctaSecondary: "Read our philosophy",
    caption: "Everyday, 8:15 am",
    alt: "Woman wearing a gold and diamond drop earring in morning light",
    scroll: "Scroll",
    trust: [
      "IGI-certified diamonds · CVD & HPHT",
      "18K gold or 950 platinum, crafted in Italy",
      "DHL/EPS delivery worldwide · 7 to 14 days",
    ],
  },
  marquee: "You are the occasion",
  everyday: {
    number: "01",
    kicker: "Everyday",
    title: "Jewellery made to be lived in.",
    text1:
      "Some pieces of jewellery are kept for life’s most special moments. And then there are the pieces we love so much that we never want to take them off.",
    text2:
      "At DIAM’VERO, we believe diamonds belong in everyday life. They accompany your gestures, celebrate your femininity, illuminate your smile and reveal the natural elegance that makes you unique.",
    caption: "The first gesture of the day: a fine band, a single earring.",
    alt: "Hand wearing several fine gold rings in natural light",
  },
  reason: {
    kicker: "A pleasure without a reason",
    title: "You don’t need a reason to treat yourself.",
    emphasis: ["reason", "yourself"],
    text1:
      "Why wait for a birthday, a wedding or a special celebration to wear a diamond? Why save beauty for rare occasions when every day deserves a touch of elegance?",
    text2:
      "You work, you go out, you travel, you share moments with the people you love. You live your life. And in every one of those moments, you deserve to feel beautiful.",
  },
  reveal: {
    kicker: "What reveals you",
    titleA: "A diamond doesn’t define you.",
    titleB: "It reveals you.",
    text1:
      "Your diamond can become that little detail that makes all the difference. The piece you love looking at, the one you wear effortlessly, the one that becomes part of you.",
    text2:
      "Your beauty does not depend on jewellery. Your elegance is not measured by the price you wear. But the right piece of jewellery can enhance what is already there: your personality, your charm, your confidence and your unique way of being in the world.",
    momentsLabel: "A day with your diamond",
    hint: "Choose a moment",
    pieceLabel: "The piece",
    moments: [
      {
        time: "7:30 am",
        title: "The first gesture",
        text: "At the mirror, a single earring, a fine band on your finger. The day already begins with a glint.",
        piece: "The earring you never take off.",
      },
      {
        time: "12:30 pm",
        title: "Lunch with friends",
        text: "On the terrace, a discreet solitaire catches the light. Nobody knows whether it was a gift — and that is exactly as it should be.",
        piece: "The solitaire, worn every day.",
      },
      {
        time: "3:00 pm",
        title: "The meeting",
        text: "Under office light, a pavé band sparkles with every gesture. Nothing ostentatious: just enough brilliance.",
        piece: "The pavé band, to stack.",
      },
      {
        time: "7:30 pm",
        title: "Aperitivo",
        text: "Hair tied up, glasses raised: the evening begins without needing to change your jewellery.",
        piece: "The choker, alone or layered.",
      },
      {
        time: "9:30 pm",
        title: "Dinner",
        text: "A terrace table, candles, laughter. The piece you have worn since morning becomes the most elegant at the table.",
        piece: "The signet ring, set with a diamond.",
      },
    ],
  },
  luxury: {
    kicker: "Our vision of luxury",
    title: "The luxury of choosing differently.",
    text1:
      "At DIAM’VERO, we have chosen laboratory-grown diamonds to offer you a new vision of fine jewellery: real diamonds, with physical and chemical properties comparable to mined diamonds, and a modern approach to luxury.",
    text2:
      "You can choose the piece you truly love, the one that matches your style and your desires, without turning your purchase into an investment decision. Your jewellery is made to be lived in, worn and loved.",
    facts: [
      {
        title: "Real diamonds",
        text: "The same physical and chemical properties as mined diamonds, grown with CVD and HPHT technologies.",
      },
      {
        title: "IGI certified",
        text: "Every stone comes with its gemological certificate and its laser-inscribed serial number.",
      },
      {
        title: "Crafted in Italy",
        text: "18K gold or 950 platinum, set by our Italian workshops, as a customised design or a fully bespoke creation.",
      },
    ],
    imageCaption: "The brilliant cut, revealed by light.",
    imageAlt: "Close-up of a brilliant-cut diamond",
    principlesLabel: "Our three principles",
    principles: [
      {
        number: "01",
        title: "Elegance without an invitation",
        text: "For women who love feeling elegant without waiting for an invitation.",
      },
      {
        number: "02",
        title: "A detail that feels like you",
        text: "For women who know that refinement can be found in the smallest detail.",
      },
      {
        number: "03",
        title: "A choice for yourself",
        text: "For women who choose jewellery not for its financial value, but for how it makes them feel.",
      },
    ],
  },
  our: {
    kicker: "Our philosophy",
    title: "The beauty of everyday life.",
    text1:
      "At DIAM’VERO, we don’t simply work to create beautiful jewellery. We work for the beauty of everyday life.",
    text2:
      "For women who choose jewellery for how it makes them feel. For women who know that refinement can be found in the smallest detail.",
    text3: "Because you deserve to shine today, tomorrow and every day.",
    alt: "Bright portrait of a woman wearing a gold earring",
  },
  signature: {
    lines: ["Your beauty.", "Your elegance.", "Your diamond."],
    cta: "Discover the collection",
    secondary: "Create Your Jewelry",
  },
  footer: {
    tagline:
      "A house of fine jewellery set with laboratory-grown diamonds — IGI-certified stones grown with CVD and HPHT technologies and crafted by our Italian workshops.",
    adviser: "Talk to an adviser · 7 days a week",
    columns: [
      {
        title: "Collections",
        items: [
          { label: "Colourless · Lab Grown", href: `${SITE}/collection` },
          { label: "Fancy Color · Lab Grown", href: `${SITE}/collection` },
          { label: "Yellow", href: `${SITE}/collection` },
          { label: "Pink", href: `${SITE}/collection` },
          { label: "Chocolate & Champagne", href: `${SITE}/collection` },
          { label: "Black", href: `${SITE}/collection` },
        ],
      },
      {
        title: "Information",
        items: [
          { label: "Create Your Jewelry", href: `${SITE}/creer-votre-bijou` },
          { label: "The 4C guide", href: `${SITE}/guide` },
          { label: "Certification", href: `${SITE}/guide` },
          { label: "The Journal", href: `${SITE}/journal` },
          { label: "Philosophy", href: `${SITE}/philosophie` },
          { label: "FAQ", href: `${SITE}/faq` },
        ],
      },
      {
        title: "The House",
        items: [
          { label: "Become a retailer", href: `${SITE}/devenir-marchand` },
          { label: "Showroom by appointment", href: `${SITE}/contact` },
          { label: "Contact", href: `${SITE}/contact` },
        ],
        notes: ["DHL/EPS delivery worldwide", "Delivery time: 7 to 14 days"],
      },
    ],
    newsletter: {
      title: "The Journal, by email",
      text: "Receive our insights, advice and news from the House, once a month.",
      placeholder: "Your email address",
      button: "Subscribe",
      success: "Thank you — your subscription to the Journal is confirmed.",
      error: "Please enter a valid email address.",
    },
    copyright: "© 2026 DIAM’VERO · Fine Jewelry · Milano",
    legal: "Legal notice · Terms of sale · Privacy",
    certification: "IGI-certified diamonds · CVD & HPHT",
  },
  backToTop: "Back to top",
};

const it: Dictionary = {
  nav: {
    collection: "Collezione",
    create: "Crea il tuo gioiello",
    guide: "Guida ai 4C",
    journal: "Il Journal",
    philosophy: "Filosofia",
    contact: "Contatti",
    menu: "Menu",
    close: "Chiudi",
    langLabel: "Lingua",
  },
  hero: {
    kicker: "DIAM’VERO — Filosofia",
    title: ["La bellezza del", "quotidiano."],
    intro: "Un diamante non ha bisogno di un’occasione speciale per brillare. Siete voi l’occasione.",
    cta: "Scoprite la collezione",
    ctaSecondary: "Leggi la nostra filosofia",
    caption: "Il quotidiano, ore 8:15",
    alt: "Donna con un orecchino in oro e diamanti nella luce del mattino",
    scroll: "Scorri",
    trust: [
      "Diamanti certificati IGI · CVD & HPHT",
      "Oro 18K o platino 950, lavorato in Italia",
      "Spedizione DHL/EPS in tutto il mondo · 7–14 giorni",
    ],
  },
  marquee: "Siete voi l’occasione",
  everyday: {
    number: "01",
    kicker: "Il quotidiano",
    title: "Gioielli da vivere ogni giorno.",
    text1:
      "Alcuni pezzi sono riservati ai momenti più preziosi della vita. E poi ci sono quelli che amiamo talmente tanto da non voler più togliere.",
    text2:
      "In DIAM’VERO crediamo che i diamanti appartengano alla vita di tutti i giorni. Accompagnano i vostri gesti, celebrano la vostra femminilità, illuminano il vostro sorriso e rivelano quell’eleganza naturale che vi rende uniche.",
    caption: "Il primo gesto del giorno: un anello sottile, un orecchino.",
    alt: "Mano con diversi anelli sottili in oro, luce naturale",
  },
  reason: {
    kicker: "Regalarsi bellezza, oggi",
    title: "Non avete bisogno di una ragione per farvi piacere.",
    emphasis: ["ragione", "piacere"],
    text1:
      "Perché aspettare un compleanno, un matrimonio o una celebrazione speciale per indossare un diamante? Perché riservare la bellezza alle rare occasioni quando ogni giorno merita un tocco di eleganza?",
    text2:
      "Lavorate, uscite, viaggiate, condividete momenti con le persone che amate. Vivete la vostra vita. E in ognuno di questi momenti meritate di sentirvi belle.",
  },
  reveal: {
    kicker: "Ciò che vi rivela",
    titleA: "Un diamante non vi definisce.",
    titleB: "Vi rivela.",
    text1:
      "Il vostro diamante può diventare quel piccolo dettaglio che cambia tutto. Il pezzo che amate guardare, che indossate naturalmente, quello che finisce per far parte di voi.",
    text2:
      "La vostra bellezza non dipende dai gioielli. La vostra eleganza non si misura al prezzo che indossate. Ma il pezzo giusto può esaltare ciò che c’è già: la vostra personalità, il vostro fascino, la vostra fiducia e il vostro modo unico di essere al mondo.",
    momentsLabel: "Una giornata con il vostro diamante",
    hint: "Scegliete un momento",
    pieceLabel: "Il pezzo",
    moments: [
      {
        time: "7:30",
        title: "Il primo gesto",
        text: "Davanti allo specchio, un orecchino, un anello sottile al dito. La giornata inizia già con un riflesso.",
        piece: "L’orecchino che non si toglie più.",
      },
      {
        time: "12:30",
        title: "Il pranzo tra amiche",
        text: "In terrazza, un solitario discreto cattura la luce. Nessuno sa se è un regalo — ed è esattamente così che deve essere.",
        piece: "Il solitario, indossato ogni giorno.",
      },
      {
        time: "15:00",
        title: "La riunione",
        text: "Sotto la luce dell’ufficio, una veretta scintilla a ogni gesto. Niente di ostentato: solo il giusto brillio.",
        piece: "La veretta, da sovrapporre.",
      },
      {
        time: "19:30",
        title: "L’aperitivo",
        text: "Capelli raccolti, calici alzati: la serata inizia senza dover cambiare gioielli.",
        piece: "Il rasente collo, da solo o a strati.",
      },
      {
        time: "21:30",
        title: "La cena",
        text: "Tavolo in terrazza, candele, risate. Il pezzo indossato dal mattino diventa il più elegante della tavola.",
        piece: "Il chevalier, impreziosito da un diamante.",
      },
    ],
  },
  luxury: {
    kicker: "La nostra visione del lusso",
    title: "Il lusso di scegliere diversamente.",
    text1:
      "In DIAM’VERO abbiamo scelto i diamanti da laboratorio per offrirvi una nuova visione dell’alta gioielleria: veri diamanti, con proprietà fisiche e chimiche paragonabili a quelle dei diamanti estratti, e un approccio contemporaneo al lusso.",
    text2:
      "Potete scegliere il pezzo che amate davvero, quello che corrisponde al vostro stile e ai vostri desideri, senza trasformare il vostro acquisto in una decisione di investimento. Il vostro gioiello è fatto per essere vissuto, indossato e amato.",
    facts: [
      {
        title: "Veri diamanti",
        text: "Le stesse proprietà fisiche e chimiche dei diamanti estratti, coltivati con le tecnologie CVD e HPHT.",
      },
      {
        title: "Certificati IGI",
        text: "Ogni pietra è consegnata con il suo certificato gemmologico e il numero di serie inciso al laser.",
      },
      {
        title: "Lavorato in Italia",
        text: "Oro 18K o platino 950, montato dai nostri atelier italiani, in un design personalizzato o in una creazione interamente su misura.",
      },
    ],
    imageCaption: "Il taglio brillante, rivelato dalla luce.",
    imageAlt: "Primo piano di un diamante taglio brillante",
    principlesLabel: "I nostri tre principi",
    principles: [
      {
        number: "01",
        title: "L’eleganza senza invito",
        text: "Per le donne che amano sentirsi eleganti senza aspettare un invito.",
      },
      {
        number: "02",
        title: "Il dettaglio che vi somiglia",
        text: "Per coloro che sanno che il raffinato si trova nel più piccolo dettaglio.",
      },
      {
        number: "03",
        title: "Una scelta per se stessi",
        text: "Per coloro che scelgono un gioiello non per il suo valore finanziario, ma per ciò che fa loro provare.",
      },
    ],
  },
  our: {
    kicker: "La nostra filosofia",
    title: "La bellezza di tutti i giorni.",
    text1:
      "In DIAM’VERO non lavoriamo semplicemente per creare bei gioielli. Lavoriamo per la bellezza del quotidiano.",
    text2:
      "Per le donne che scelgono la gioielleria per ciò che fa loro provare. Per coloro che sanno che il raffinato si trova nel più piccolo dettaglio.",
    text3: "Perché meritate di brillare oggi, domani e ogni giorno.",
    alt: "Ritratto luminoso di una donna con un orecchino in oro",
  },
  signature: {
    lines: ["La vostra bellezza.", "La vostra eleganza.", "Il vostro diamante."],
    cta: "Scoprite la collezione",
    secondary: "Crea il tuo gioiello",
  },
  footer: {
    tagline:
      "Maison di alta gioielleria con diamanti di laboratorio — pietre certificate IGI, coltivate con le tecnologie CVD e HPHT e lavorate dai nostri atelier italiani.",
    adviser: "Parlate con un consulente · 7 giorni su 7",
    columns: [
      {
        title: "Collezioni",
        items: [
          { label: "Incolori · Lab Grown", href: `${SITE}/collection` },
          { label: "Fancy Color · Lab Grown", href: `${SITE}/collection` },
          { label: "Gialli", href: `${SITE}/collection` },
          { label: "Rosa", href: `${SITE}/collection` },
          { label: "Cioccolato & Champagne", href: `${SITE}/collection` },
          { label: "Neri", href: `${SITE}/collection` },
        ],
      },
      {
        title: "Informazioni",
        items: [
          { label: "Crea il tuo gioiello", href: `${SITE}/creer-votre-bijou` },
          { label: "La guida ai 4C", href: `${SITE}/guide` },
          { label: "La certificazione", href: `${SITE}/guide` },
          { label: "Il Journal", href: `${SITE}/journal` },
          { label: "Filosofia", href: `${SITE}/philosophie` },
          { label: "FAQ", href: `${SITE}/faq` },
        ],
      },
      {
        title: "La Maison",
        items: [
          { label: "Diventate rivenditori", href: `${SITE}/devenir-marchand` },
          { label: "Showroom su appuntamento", href: `${SITE}/contact` },
          { label: "Contatti", href: `${SITE}/contact` },
        ],
        notes: ["Spedizione DHL/EPS in tutto il mondo", "Tempi di consegna: 7–14 giorni"],
      },
    ],
    newsletter: {
      title: "Il Journal, via e-mail",
      text: "Ricevete i nostri sguardi, consigli e novità della Maison, una volta al mese.",
      placeholder: "Il vostro indirizzo e-mail",
      button: "Iscrivetevi",
      success: "Grazie — la vostra iscrizione al Journal è registrata.",
      error: "Indicate un indirizzo e-mail valido.",
    },
    copyright: "© 2026 DIAM’VERO · Fine Jewelry · Milano",
    legal: "Note legali · Condizioni di vendita · Privacy",
    certification: "Diamanti certificati IGI · CVD & HPHT",
  },
  backToTop: "Torna all’inizio",
};

export const dictionaries: Record<Lang, Dictionary> = { fr, en, it };
