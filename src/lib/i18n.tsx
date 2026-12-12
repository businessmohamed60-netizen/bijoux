import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'fr' | 'en';

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void } | null>(null);

const STORAGE_KEY = 'ml-lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'fr';
    } catch {
      return 'fr';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // storage unavailable
    }
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang: setLangState }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within LangProvider');
  return ctx;
}

type Dict = Record<string, { fr: string; en: string }>;

export const t: Dict = {
  // Header / announcement
  announce: { fr: "Livraison sécurisée et assurée dans l'UE · 14 jours pour changer d'avis", en: 'Free insured delivery within the EU · 14 days to change your mind' },
  navColorless: { fr: 'Incolores', en: 'Colorless' },
  navFancy: { fr: 'Fancy Color', en: 'Fancy Color' },
  navCreate: { fr: 'Créer votre bijou', en: 'Create Your Jewelry' },
  navGuides: { fr: 'Nos Guides', en: 'Our Guides' },
  navJournal: { fr: 'Le Journal', en: 'The Journal' },
  navContact: { fr: 'Contact', en: 'Contact' },
  menu: { fr: 'Menu', en: 'Menu' },
  cart: { fr: 'Panier', en: 'Cart' },
  search: { fr: 'Rechercher', en: 'Search' },

  // Footer
  footerTagline: { fr: "Maison française de diamants de laboratoire de couleur. Des pierres certifiées, sélectionnées avec exigence pour vos créations joaillières.", en: 'French Maison of colored lab-grown diamonds. Certified stones, selected with the utmost care for your fine jewelry creations.' },
  footerCollections: { fr: 'Collections', en: 'Collections' },
  footerInfo: { fr: 'Informations', en: 'Information' },
  footerContactTitle: { fr: 'Contacter la Maison', en: 'Contact the Maison' },
  fColorless: { fr: 'Incolores · Lab Grown', en: 'Colorless · Lab Grown' },
  fFancy: { fr: 'Fancy Color · Lab Grown', en: 'Fancy Color · Lab Grown' },
  fYellows: { fr: 'Jaunes', en: 'Yellows' },
  fPinks: { fr: 'Roses', en: 'Pinks' },
  fBrowns: { fr: 'Chocolat & Noirs', en: 'Chocolate & Blacks' },
  fCreate: { fr: 'Créer votre bijou', en: 'Create your jewelry' },
  fGuide: { fr: 'Le guide des 4C', en: 'The 4Cs guide' },
  fCert: { fr: 'La Certification', en: 'Certification' },
  fJournal: { fr: 'Le Journal', en: 'The Journal' },
  fFaq: { fr: 'FAQ', en: 'FAQ' },
  fContact: { fr: 'Nous contacter', en: 'Contact us' },
  fShowroom: { fr: 'Sur rendez-vous uniquement', en: 'By appointment only' },
  fRights: { fr: 'Tous droits réservés', en: 'All rights reserved' },
  fLegal: { fr: 'Mentions légales · CGV · Confidentialité', en: 'Legal notice · T&Cs · Privacy' },

  // Newsletter
  nlTitle: { fr: 'Newsletter', en: 'Newsletter' },
  nlText: { fr: "Entrez dans l'univers de la Maison Lumière et recevez nos dernières créations, nos inspirations joaillières et nos sélections de diamants de laboratoire soigneusement choisies.", en: 'Step into the world of Maison Lumière and receive our latest creations, jewelry inspirations and carefully curated selections of lab-grown diamonds.' },
  nlPlaceholder: { fr: 'Votre adresse e-mail', en: 'Your email address' },
  nlButton: { fr: "S'inscrire", en: 'Subscribe' },
  nlThanks: { fr: 'Merci, votre inscription est confirmée.', en: 'Thank you, your subscription is confirmed.' },

  // Home
  heroKicker: { fr: 'Maison française · Diamants de laboratoire', en: 'French Maison · Lab-grown diamonds' },
  heroTitle: { fr: 'La Maison française des diamants de laboratoire et de la joaillerie personnalisée', en: 'The French Maison of lab-grown diamonds and personalized fine jewelry' },
  heroText: { fr: "Un diamant de laboratoire est un vrai diamant cristallisé en laboratoire : mêmes propriétés physiques, chimiques et optiques qu'un diamant naturel.", en: 'A lab-grown diamond is a real diamond crystallized in a laboratory: the same physical, chemical and optical properties as a mined diamond.' },
  heroCta1: { fr: 'Découvrir les diamants', en: 'Discover the diamonds' },
  heroCta2: { fr: 'Créer votre bijou', en: 'Create your jewelry' },
  trustCert: { fr: 'Diamant certifié', en: 'Certified diamond' },
  trustCertText: { fr: 'Chaque diamant est accompagné de son certificat gemmologique et porte son numéro gravé au laser.', en: 'Each diamond comes with its gemological certificate and bears its laser-inscribed number.' },
  trustExpert: { fr: 'Expertise gemmologique', en: 'Gemological expertise' },
  trustExpertText: { fr: "Une sélection guidée par l'expertise de la Maison, au-delà des caractéristiques du certificat.", en: "A selection guided by the Maison's expertise, beyond the certificate's characteristics." },
  trustDelivery: { fr: 'Livraison offerte dans l’UE', en: 'Free delivery within the EU' },
  trustDeliveryText: { fr: 'Expédition spécialement adaptée au transport de valeurs, entièrement assurée.', en: 'Shipping specially adapted to valuable goods, fully insured.' },
  trustReturn: { fr: '14 jours pour changer d’avis', en: '14 days to change your mind' },
  trustReturnText: { fr: 'Achetez votre diamant de laboratoire en toute sérénité.', en: 'Purchase your lab-grown diamond with complete peace of mind.' },
  signatureKicker: { fr: 'Notre signature', en: 'Our signature' },
  colorlessTitle: { fr: 'Diamants de laboratoire incolores', en: 'Colorless lab-grown diamonds' },
  colorlessText: { fr: 'Un diamant de laboratoire est un vrai diamant. Découvrez des formes rares et des pierres parmi les plus blanches et les plus pures, ouvrant les portes d’une joaillerie longtemps difficile d’accès.', en: 'A lab-grown diamond is a real diamond. Discover rare shapes and stones among the whitest and purest, opening up a world of fine jewelry once difficult to access.' },
  viewAllColorless: { fr: 'Voir tous les incolores', en: 'View all colorless' },
  colorKicker: { fr: 'Couleur', en: 'Color' },
  fancyTitle: { fr: 'Diamants Fancy Color de laboratoire', en: 'Fancy Color lab-grown diamonds' },
  fancyText: { fr: 'Rose, vert, jaune ou bleu : découvrez certaines des teintes les plus rares des diamants de laboratoire, aux nuances captivantes.', en: 'Pink, green, yellow or blue: discover some of the rarest shades of lab-grown diamonds, with their captivating hues.' },
  exploreFancy: { fr: 'Explorer toute la collection Fancy Color', en: 'Explore the whole Fancy Color collection' },
  collYellows: { fr: 'Jaunes', en: 'Yellows' },
  collChocolate: { fr: 'Chocolat & Champagne', en: 'Chocolate & Champagne' },
  collPinks: { fr: 'Roses', en: 'Pinks' },
  collBlacks: { fr: 'Noirs', en: 'Blacks' },
  bespokeKicker: { fr: 'Joaillerie sur mesure', en: 'Bespoke jewelry' },
  bespokeTitle: { fr: 'Une création sur mesure qui reflète votre vision', en: 'A bespoke creation reflecting your vision' },
  bespokeText1: { fr: 'Imaginez une création sur mesure, imaginée entièrement autour de votre vision, de votre diamant de laboratoire et de votre histoire.', en: 'Imagine a bespoke creation designed entirely around your vision, your lab-grown diamond and your story.' },
  bespokeText2: { fr: 'La Maison vous accompagne dans la création d’un bijou unique, conçu sur une page blanche et façonné selon vos moindres désirs.', en: 'The Maison accompanies you in the creation of a one-of-a-kind jewel, conceived from a blank canvas and crafted to your exact wishes.' },
  whyKicker: { fr: 'Expertise & Maison', en: 'Expertise & Maison' },
  whyTitle: { fr: 'Pourquoi choisir la Maison ?', en: 'Why choose Maison Lumière?' },
  why1: { fr: 'Une sélection inégalée de diamants de laboratoire', en: 'An unrivalled selection of lab-grown diamonds' },
  why1Text: { fr: 'Des pierres incolores aux plus rares diamants Fancy Color, dans les formes les plus recherchées — chaque pierre est certifiée par un laboratoire indépendant.', en: 'From colorless stones to the rarest Fancy Color diamonds, in the most sought-after shapes — every stone is certified by an independent laboratory.' },
  why2: { fr: 'Le Fancy Color, notre signature', en: 'Fancy Color, our signature' },
  why2Text: { fr: 'Rose, vert, jaune, champagne ou noir : les diamants de couleur occupent une place toute particulière au cœur de l’univers de la Maison.', en: 'Pink, green, yellow, champagne or black: Fancy Color diamonds hold a special place at the heart of the Maison’s universe.' },
  why3: { fr: "Un accompagnement d'expert", en: 'Expert guidance' },
  why3Text: { fr: 'Un gemmologue vous guide dans le choix de la pierre parfaite, de la première question jusqu’à la livraison.', en: 'A gemologist guides you in selecting the perfect stone, from the first question to delivery.' },
  why4: { fr: 'La liberté de création', en: 'Creative freedom' },
  why4Text: { fr: 'Design personnalisable ou création entièrement sur mesure : chaque projet est imaginé autour de votre diamant et de votre histoire.', en: 'Customizable design or fully bespoke creation: every project is designed around your diamond and your story.' },
  guideTitle: { fr: 'Guide du diamant de laboratoire : les 4C', en: 'Lab-grown diamond guide: the 4Cs' },
  guideText: { fr: 'Carat, Couleur, Pureté, Taille : apprenez à décoder le certificat de votre pierre et à choisir en toute confiance.', en: 'Carat, Color, Clarity, Cut: learn to decode your stone’s certificate and choose with confidence.' },
  guideCta: { fr: 'Lire le guide', en: 'Read the guide' },
  journalKicker: { fr: 'Le Journal', en: 'The Journal' },
  journalTitle: { fr: 'Regards de la Maison', en: 'Insights from the Maison' },
  allArticles: { fr: 'Tous les articles', en: 'All articles' },

  // Collection
  colFancyTitle: { fr: 'Diamants de Laboratoire de Couleur', en: 'Fancy Color Lab-Grown Diamonds' },
  colColorlessTitle: { fr: 'Diamants de Laboratoire Incolores', en: 'Colorless Lab-Grown Diamonds' },
  colNaturalTitle: { fr: 'Diamants Naturels de Couleur', en: 'Natural Fancy Color Diamonds' },
  colFancyText: { fr: "Une sélection de diamants fancy color certifiés, disponibles dans une grande variété de teintes, de formes et d'intensités. Chaque pierre est accompagnée de son certificat gemmologique.", en: 'A selection of certified fancy color diamonds in a wide variety of hues, shapes and intensities. Each stone comes with its gemological certificate.' },
  colColorlessText: { fr: 'Découvrez des pierres rares parmi les plus blanches et les plus pures, certifiées IGI, dans les formes les plus recherchées.', en: 'Discover rare stones among the whitest and purest, IGI certified, in the most sought-after shapes.' },
  tabFancy: { fr: 'Fancy Color · Lab Grown', en: 'Fancy Color · Lab Grown' },
  tabColorless: { fr: 'Incolores · Lab Grown', en: 'Colorless · Lab Grown' },
  tabNatural: { fr: 'Naturels', en: 'Natural' },
  filters: { fr: 'Filtres', en: 'Filters' },
  sort: { fr: 'Tri', en: 'Sort' },
  sortFeatured: { fr: 'Tri : Recommandés', en: 'Sort: Featured' },
  sortPriceAsc: { fr: 'Tri : Prix croissant', en: 'Sort: Price ascending' },
  sortPriceDesc: { fr: 'Tri : Prix décroissant', en: 'Sort: Price descending' },
  sortCaratDesc: { fr: 'Tri : Carat décroissant', en: 'Sort: Carat descending' },
  carats: { fr: 'Carats', en: 'Carats' },
  caratsMin: { fr: 'Carats minimum', en: 'Minimum carats' },
  caratsMax: { fr: 'Carats maximum', en: 'Maximum carats' },
  shapes: { fr: 'Formes', en: 'Shapes' },
  shapeCushion: { fr: 'Coussin', en: 'Cushion' },
  shapeRound: { fr: 'Ronde', en: 'Round' },
  shapeOval: { fr: 'Ovale', en: 'Oval' },
  shapePear: { fr: 'Poire', en: 'Pear' },
  shapeEmerald: { fr: 'Émeraude', en: 'Emerald' },
  shapePrincess: { fr: 'Princesse', en: 'Princess' },
  shapeRadiant: { fr: 'Radiant', en: 'Radiant' },
  shapeMarquise: { fr: 'Marquise', en: 'Marquise' },
  fancyColors: { fr: 'Couleurs Fancy', en: 'Fancy Colors' },
  colorGrade: { fr: 'Couleur (blanc)', en: 'Color (white)' },
  clarityLabel: { fr: 'Pureté', en: 'Clarity' },
  overtones: { fr: 'Overtones', en: 'Overtones' },
  resetFilters: { fr: 'Réinitialiser les filtres', en: 'Reset filters' },
  noResults: { fr: 'Aucun diamant ne correspond à ces critères.', en: 'No diamond matches these criteria.' },
  diamonds: { fr: 'diamants', en: 'diamonds' },
  diamond: { fr: 'diamant', en: 'diamond' },
  toCarats: { fr: 'à', en: 'to' },
  viewResults: { fr: 'Voir', en: 'View' },

  // Card / detail
  sold: { fr: 'Vendu', en: 'Sold' },
  reserved: { fr: 'Réservé', en: 'Reserved' },
  detailRef: { fr: 'Réf.', en: 'Ref.' },
  vatIncluded: { fr: "TVA incluse · Livraison assurée offerte dans l'UE", en: 'VAT included · Free insured delivery within the EU' },
  addToSelection: { fr: 'Ajouter à ma sélection', en: 'Add to my selection' },
  inSelection: { fr: 'Dans votre sélection', en: 'In your selection' },
  specShape: { fr: 'Forme', en: 'Shape' },
  specCarat: { fr: 'Carat', en: 'Carat' },
  specColor: { fr: 'Couleur', en: 'Color' },
  specClarity: { fr: 'Pureté', en: 'Clarity' },
  specCut: { fr: 'Taille', en: 'Cut' },
  specPolish: { fr: 'Polissage', en: 'Polish' },
  specSymmetry: { fr: 'Symétrie', en: 'Symmetry' },
  specFluor: { fr: 'Fluorescence', en: 'Fluorescence' },
  specMeasurements: { fr: 'Mesures', en: 'Measurements' },
  specOrigin: { fr: 'Origine', en: 'Origin' },
  certIncluded: { fr: 'Certificat gemmologique inclus', en: 'Gemological certificate included' },
  secureDelivery: { fr: 'Livraison sécurisée & assurée', en: 'Secure & insured delivery' },
  changeMind: { fr: '14 jours pour changer d’avis', en: '14 days to change your mind' },
  backToCollection: { fr: 'Retour à la collection', en: 'Back to the collection' },
  notFoundTitle: { fr: 'Diamant introuvable', en: 'Diamond not found' },
  notFoundText: { fr: "Cette pierre n'est plus disponible dans notre catalogue.", en: 'This stone is no longer available in our catalog.' },
  viewCollection: { fr: 'Voir la collection', en: 'View the collection' },

  // Cart
  yourSelection: { fr: 'Votre sélection', en: 'Your selection' },
  emptySelection: { fr: 'Votre sélection est vide.', en: 'Your selection is empty.' },
  discoverDiamonds: { fr: 'Découvrir les diamants', en: 'Discover the diamonds' },
  subtotal: { fr: 'Sous-total', en: 'Subtotal' },
  cartNote: { fr: "Livraison assurée offerte dans l'UE. Un conseiller vous contacte pour finaliser la commande.", en: "Free insured delivery within the EU. An advisor will contact you to finalize your order." },
  requestQuote: { fr: 'Demander un devis', en: 'Request a quote' },
  remove: { fr: 'Retirer', en: 'Remove' },

  // FAQ
  faqTitle: { fr: 'Questions fréquentes', en: 'Frequently asked questions' },
  faqText: { fr: "Tout ce qu'il faut savoir sur nos diamants de laboratoire, leur certification, la livraison et les retours.", en: 'Everything you need to know about our lab-grown diamonds, certification, delivery and returns.' },
  faqAdviceTitle: { fr: "Besoin d'un conseil ?", en: 'Need advice?' },
  faqAdviceText: { fr: 'Une question sur une pierre, sa qualité ou votre projet ? Nos experts vous guident.', en: 'A question about a stone, its quality or your project? Our experts are here to guide you.' },

  // Contact
  contactTitle: { fr: 'Nous contacter', en: 'Contact us' },
  contactText: { fr: 'Une question sur une pierre, sa qualité ou votre projet ? Nos experts sont là pour vous guider dans le choix de votre diamant de laboratoire.', en: 'A question about a stone, its quality or your project? Our experts are here to guide you in choosing your lab-grown diamond.' },
  cEmail: { fr: 'E-mail', en: 'Email' },
  cReply: { fr: 'Réponse sous 24 h ouvrées', en: 'Reply within 24 business hours' },
  cWhatsapp: { fr: 'WhatsApp', en: 'WhatsApp' },
  cHours: { fr: '7 j/7, de 9 h à 19 h', en: '7 days a week, 9 a.m. to 7 p.m.' },
  cShowroom: { fr: 'Showroom', en: 'Showroom' },
  cAppointment: { fr: 'Rendez-vous', en: 'Appointments' },
  cAppointmentText: { fr: 'Présentation privée des pierres', en: 'Private stone presentation' },
  cVisio: { fr: 'En visio ou en showroom', en: 'By video call or at the showroom' },
  cName: { fr: 'Nom', en: 'Name' },
  cSubject: { fr: 'Sujet', en: 'Subject' },
  cMessage: { fr: 'Message', en: 'Message' },
  cSend: { fr: 'Envoyer', en: 'Send' },
  cSentTitle: { fr: 'Message envoyé', en: 'Message sent' },
  cSentText: { fr: 'Notre équipe vous répondra dans les plus brefs délais.', en: 'Our team will get back to you shortly.' },
  cError: { fr: 'Une erreur est survenue. Merci de réessayer.', en: 'Something went wrong. Please try again.' },

  // Create jewelry
  createKicker: { fr: 'Joaillerie personnalisée', en: 'Personalized jewelry' },
  createTitle: { fr: 'Créez votre bijou', en: 'Create your jewelry' },
  createText: { fr: 'Personnalisez une pièce unique autour du diamant de laboratoire de votre choix, sans partir de zéro. Or 18K ou platine 950, à votre convenance.', en: 'Personalize a unique piece around the lab-grown diamond of your choice, without starting from scratch. 18K gold or platinum 950, as you wish.' },
  howItWorks: { fr: 'Comment ça se passe', en: 'How it works' },
  step1: { fr: 'Votre vision, notre expertise, votre devis', en: 'Your vision, our expertise, your quotation' },
  step1Text: { fr: 'Partagez votre projet : nos gemmologues vous conseillent et vous adressent un devis détaillé, sans engagement.', en: 'Share your project: our gemologists advise you and send you a detailed quote, with no obligation.' },
  step2: { fr: 'Un design perfectionné', en: 'A design refined to perfection' },
  step2Text: { fr: "Nous réalisons des croquis et validations 3D jusqu'à ce que chaque détail vous ressemble.", en: 'We produce sketches and 3D validations until every detail reflects you.' },
  step3: { fr: 'Un savoir-faire artisanal français', en: 'French artisanal craftsmanship' },
  step3Text: { fr: 'Votre bijou est façonné à la main en France par nos artisans joailliers partenaires.', en: 'Your jewel is handcrafted in France by our partner artisan jewelers.' },
  step4: { fr: 'Une livraison sécurisée', en: 'Secure delivery' },
  step4Text: { fr: 'Votre création vous est livrée assurée, avec son écrin et son certificat gemmologique.', en: 'Your creation is delivered insured, with its box and gemological certificate.' },
  yourConfig: { fr: 'Votre configuration', en: 'Your configuration' },
  jewelType: { fr: 'Type de bijou', en: 'Jewel type' },
  metal: { fr: 'Métal précieux', en: 'Precious metal' },
  chooseDiamond: { fr: 'Choisissez votre diamant', en: 'Choose your diamond' },
  browseAll: { fr: 'Ou parcourez tout le catalogue pour choisir une autre pierre.', en: 'Or browse the full catalog to choose another stone.' },
  budget: { fr: 'Budget', en: 'Budget' },
  describeVision: { fr: 'Décrivez votre vision (facultatif)', en: 'Describe your vision (optional)' },
  visionPlaceholder: { fr: 'Inspiration, occasion, taille de doigt…', en: 'Inspiration, occasion, ring size…' },
  receiveQuote: { fr: 'Recevoir mon devis', en: 'Receive my quote' },
  quoteSentTitle: { fr: 'Demande envoyée', en: 'Request sent' },
  quoteSentText: { fr: 'Merci ! Un gemmologue de la Maison revient vers vous sous 24 h ouvrées avec votre devis personnalisé et des propositions de design.', en: 'Thank you! A Maison gemologist will get back to you within 24 business hours with your personalized quote and design proposals.' },
  configSummary: { fr: 'Bijou :', en: 'Jewel:' },
  configStone: { fr: 'Pierre :', en: 'Stone:' },
  pickStone: { fr: 'Sélectionnez une pierre pour affiner votre configuration.', en: 'Select a stone to refine your configuration.' },

  // Guide
  guideKicker: { fr: 'Guide du diamant', en: 'Diamond guide' },
  fourCsTitle: { fr: 'Les 4C', en: 'The 4Cs' },
  fourCsText: { fr: "Carat, Couleur, Pureté, Taille : les quatre critères universels qui déterminent la rareté et la valeur d'un diamant. Apprenez à lire un certificat et à choisir votre pierre en toute confiance.", en: 'Carat, Color, Clarity, Cut: the four universal criteria that determine a diamond’s rarity and value. Learn to read a certificate and choose your stone with confidence.' },
  certTitle: { fr: 'La certification', en: 'Certification' },
  certText: { fr: "Chaque diamant de la Maison est accompagné d'un certificat délivré par un laboratoire gemmologique indépendant internationalement reconnu — IGI, GIA ou HRD. Le numéro de certificat est gravé au laser sur la ceinture de la pierre, invisible à l'œil nu mais vérifiable par tout gemmologue.", en: 'Every Maison diamond comes with a certificate issued by an internationally recognized independent gemological laboratory — IGI, GIA or HRD. The certificate number is laser-inscribed on the stone’s girdle, invisible to the naked eye but verifiable by any gemologist.' },
  caratCrit: { fr: 'poids', en: 'weight' },
  colorCrit: { fr: 'teinte', en: 'hue' },
  clarityCrit: { fr: 'clarté', en: 'clarity' },
  cutCrit: { fr: 'coupe', en: 'cut' },
  criterion: { fr: 'critère', en: 'criterion' },
  st: { fr: 'er', en: 'st' },
  nd: { fr: 'e', en: 'nd' },
  rd: { fr: 'e', en: 'rd' },
  th: { fr: 'e', en: 'th' },

  // Journal
  journalPageKicker: { fr: 'Le Journal', en: 'The Journal' },
  journalPageTitle: { fr: 'Regards de la Maison', en: 'Insights from the Maison' },
  journalPageText: { fr: 'Analyses, guides et inspirations dédiés aux diamants de laboratoire, aux diamants Fancy Color et à la création joaillière.', en: 'Insights, guides and inspiration dedicated to lab-grown diamonds, Fancy Color diamonds and fine jewelry creation.' },
  min: { fr: 'min', en: 'min' },

  // Admin
  adminTitle: { fr: 'Espace administrateur', en: 'Admin area' },
  adminSignin: { fr: 'Connectez-vous pour gérer le catalogue.', en: 'Sign in to manage the catalog.' },
  adminSignup: { fr: 'Créez le compte administrateur de la Maison.', en: 'Create the Maison’s administrator account.' },
  password: { fr: 'Mot de passe', en: 'Password' },
  signin: { fr: 'Se connecter', en: 'Sign in' },
  signup: { fr: 'Créer le compte', en: 'Create account' },
  createFirstAdmin: { fr: 'Créer le premier compte administrateur', en: 'Create the first administrator account' },
  haveAccount: { fr: 'J’ai déjà un compte', en: 'I already have an account' },
  catalog: { fr: 'Catalogue', en: 'Catalog' },
  signedAs: { fr: 'connecté en tant que', en: 'signed in as' },
  addDiamond: { fr: 'Ajouter un diamant', en: 'Add a diamond' },
  logout: { fr: 'Déconnexion', en: 'Sign out' },
  noAccess: { fr: 'Accès non autorisé', en: 'Access denied' },
  noAccessText: { fr: "Ce compte n'a pas les droits d'administration du catalogue.", en: 'This account does not have catalog administration rights.' },
  editDiamond: { fr: 'Modifier le diamant', en: 'Edit diamond' },
  newDiamond: { fr: 'Nouveau diamant', en: 'New diamond' },
  save: { fr: 'Enregistrer', en: 'Save' },
  cancel: { fr: 'Annuler', en: 'Cancel' },
  deleteDiamondQ: { fr: 'Supprimer ce diamant ?', en: 'Delete this diamond?' },
  deleteText: { fr: 'sera retiré du catalogue. Cette action est définitive.', en: 'will be removed from the catalog. This action is permanent.' },
  deleteBtn: { fr: 'Supprimer', en: 'Delete' },
};

export function tr(lang: Lang, key: string): string {
  const entry = t[key];
  if (!entry) return key;
  return entry[lang];
}
