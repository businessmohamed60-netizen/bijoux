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
  footerTagline: { fr: "Maison italienne de diamants de laboratoire de couleur. Des pierres certifiées, sélectionnées avec exigence pour vos créations joaillières.", en: 'Italian Maison of colored lab-grown diamonds. Certified stones, selected with the utmost care for your fine jewelry creations.' },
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
  nlText: { fr: "Entrez dans l'univers de la CASA D’ORO et recevez nos dernières créations, nos inspirations joaillières et nos sélections de diamants de laboratoire soigneusement choisies.", en: 'Step into the world of CASA D’ORO and receive our latest creations, jewelry inspirations and carefully curated selections of lab-grown diamonds.' },
  nlPlaceholder: { fr: 'Votre adresse e-mail', en: 'Your email address' },
  nlButton: { fr: "S'inscrire", en: 'Subscribe' },
  nlThanks: { fr: 'Merci, votre inscription est confirmée.', en: 'Thank you, your subscription is confirmed.' },

  // Home
  heroKicker: { fr: 'Italian Luxury Jewelry · Diamants de laboratoire', en: 'Italian Luxury Jewelry · Lab-grown diamonds' },
  heroTitle: { fr: 'L’écrin italien des diamants d’exception et de la joaillerie personnalisée', en: 'The Italian Maison of exceptional diamonds and personalized fine jewelry' },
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
  jewelerKicker: { fr: 'Le mot du bijoutier', en: 'A word from the jeweler' },
  jewelerTitle: { fr: 'La beauté se reconnaît dans les détails', en: 'Beauty is found in the details' },
  jewelerText1: { fr: 'Depuis toujours, le métier de bijoutier commence par une écoute attentive. Comprendre une personnalité, une histoire et une émotion pour choisir la pierre qui leur ressemble.', en: 'The jeweler’s craft has always begun with attentive listening. Understanding a personality, a story and an emotion to find the stone that reflects them.' },
  jewelerText2: { fr: 'Chaque diamant que nous sélectionnons est observé avec le même regard : celui d’un professionnel qui cherche l’équilibre entre la lumière, la matière et le geste. C’est cette exigence qui donne naissance aux bijoux que l’on garde toute une vie.', en: 'Every diamond we select is viewed with the same eye: that of a professional seeking balance between light, material and craftsmanship. This is the standard behind jewels made to be kept for a lifetime.' },
  jewelerQuote: { fr: 'Un beau bijou ne se contente pas de briller. Il raconte quelque chose de vous.', en: 'A beautiful jewel does more than shine. It tells something about you.' },
  jewelerSignature: { fr: 'La CASA D’ORO · Bijouterie & gemmologie', en: 'CASA D’ORO · Jewelry & gemology' },
  whyKicker: { fr: 'Expertise & Maison', en: 'Expertise & Maison' },
  whyTitle: { fr: 'Pourquoi choisir la Maison ?', en: 'Why choose CASA D’ORO?' },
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
  createKicker: { fr: 'Diamants de laboratoire de couleur', en: 'Fancy color lab-grown diamonds' },
  fancyGuidesLabel: { fr: "Besoin d'aide ? Explorez nos guides :", en: 'Need help? Explore our guides:' },
  trustCertTitle: { fr: 'Diamant certifié', en: 'Certified lab-grown diamond' },
  trustExpertiseTitle: { fr: 'Expertise gemmologique', en: 'Gemological expertise' },
  trustExpertiseText: { fr: "Une sélection guidée par l'expertise de la Maison, au-delà des caractéristiques du certificat.", en: "A selection guided by the Maison's expertise, beyond the characteristics stated on the certificate." },
  trustDeliveryTitle: { fr: 'Livraison sécurisée offerte dans l’UE', en: 'Complimentary secure delivery within the EU' },
  trustReturnTitle: { fr: '14 jours pour changer d’avis', en: '14 days to change your mind' },
  adviceCta: { fr: 'Contactez-nous.', en: 'Contact us.' },
  createTitle: { fr: 'Créez votre bijou', en: 'Create your jewelry' },
  createText: { fr: 'Personnalisez une pièce unique autour du diamant de laboratoire de votre choix, sans partir de zéro. Or 18K ou platine 950, à votre convenance.', en: 'Personalize a unique piece around the lab-grown diamond of your choice, without starting from scratch. 18K gold or platinum 950, as you wish.' },
  howItWorks: { fr: 'Comment ça se passe', en: 'How it works' },
  step1: { fr: 'Votre vision, notre expertise, votre devis', en: 'Your vision, our expertise, your quotation' },
  step1Text: { fr: 'Partagez votre projet : nos gemmologues vous conseillent et vous adressent un devis détaillé, sans engagement.', en: 'Share your project: our gemologists advise you and send you a detailed quote, with no obligation.' },
  step2: { fr: 'Un design perfectionné', en: 'A design refined to perfection' },
  step2Text: { fr: "Nous réalisons des croquis et validations 3D jusqu'à ce que chaque détail vous ressemble.", en: 'We produce sketches and 3D validations until every detail reflects you.' },
  step3: { fr: 'Un savoir-faire artisanal italien', en: 'Italian artisanal craftsmanship' },
  step3Text: { fr: 'Votre bijou est façonné à la main en Italie par nos artisans joailliers partenaires.', en: 'Your jewel is handcrafted in Italy by our partner artisan jewelers.' },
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

  // Shared
  close: { fr: 'Fermer', en: 'Close' },
  colorColorless: { fr: 'Incolore', en: 'Colorless' },
  colorYellow: { fr: 'Jaune', en: 'Yellow' },
  colorPink: { fr: 'Rose', en: 'Pink' },
  colorBlue: { fr: 'Bleu', en: 'Blue' },
  colorGreen: { fr: 'Vert', en: 'Green' },
  colorOrange: { fr: 'Orange', en: 'Orange' },
  colorBrown: { fr: 'Brun', en: 'Brown' },
  colorBlack: { fr: 'Noir', en: 'Black' },
  colorPurple: { fr: 'Violet', en: 'Purple' },
  ovYellowish: { fr: 'Jaunâtre', en: 'Yellowish' },
  ovOrangish: { fr: 'Orangé', en: 'Orangish' },
  ovGreenish: { fr: 'Verdâtre', en: 'Greenish' },

  // Home journal preview / journal articles
  art1Title: { fr: 'Diamants Fancy Color : comprendre les intensités, de Fancy Light à Fancy Vivid', en: 'Fancy Color diamonds: understanding intensities, from Fancy Light to Fancy Vivid' },
  art1Excerpt: { fr: "Pourquoi un jaune Fancy Vivid vaut-il parfois dix fois un Fancy Light ? Plongée au cœur de l'échelle d'intensité qui fait la rareté des diamants de couleur.", en: 'Why is a Fancy Vivid yellow sometimes worth ten times a Fancy Light? A deep dive into the intensity scale that makes fancy color diamonds rare.' },
  art2Title: { fr: 'Diamant de laboratoire ou diamant naturel : que peut vraiment la science ?', en: 'Lab-grown or natural diamond: what can science really do?' },
  art2Excerpt: { fr: "Même composition chimique, mêmes propriétés optiques : ce que disent réellement les analyses gemmologiques, et comment un laboratoire parvient à distinguer les origines.", en: 'Same chemical composition, same optical properties: what gemological analyses really tell us, and how a laboratory can tell the origins apart.' },
  art3Title: { fr: 'Bien choisir sa bague de fiançailles : les 5 questions à se poser avant de commander', en: 'Choosing your engagement ring: the 5 questions to ask before ordering' },
  art3Excerpt: { fr: "Forme, carat, métal, taille de doigt, budget : le parcours guidé pour composer une bague qui vous ressemble, sans faux pas.", en: 'Shape, carat, metal, ring size, budget: a guided path to composing a ring that reflects you, without missteps.' },
  art4Title: { fr: 'Lire un certificat IGI ligne par ligne', en: 'Reading an IGI certificate line by line' },
  art4Excerpt: { fr: "Du numéro gravé au laser à la fluorescence, chaque rubrique du certificat raconte quelque chose de votre pierre. Voici comment la décoder.", en: 'From the laser-inscribed number to fluorescence, every line of the certificate says something about your stone. Here is how to decode it.' },
  art5Title: { fr: 'Vert sauge, rose poudré, brun cognac : à la conquête des couleurs rares', en: 'Sage green, powdery pink, cognac brown: in pursuit of rare colors' },
  art5Excerpt: { fr: "Les teintes intermédiaires et les overtones sont le terrain de jeu des collectionneurs. Comment les filtrer, les comparer, les choisir.", en: 'Intermediate hues and overtones are a collector’s playground. How to filter, compare and choose them.' },
  art6Title: { fr: 'Sur mesure : ce qui se passe vraiment entre votre devis et la livraison', en: 'Bespoke: what really happens between your quote and delivery' },
  art6Excerpt: { fr: "Croquis, impression 3D, fonte, sertissage : visite guidée des ateliers italiens qui donnent vie à votre création.", en: 'Sketches, 3D printing, casting, setting: a guided tour of the Italian workshops that bring your creation to life.' },
  catGuide: { fr: 'Guide', en: 'Guide' },
  catExpertise: { fr: 'Expertise', en: 'Expertise' },
  catInspiration: { fr: 'Inspiration', en: 'Inspiration' },
  dateArt1: { fr: '4 décembre 2026', en: 'December 4, 2026' },
  dateArt2: { fr: '21 novembre 2026', en: 'November 21, 2026' },
  dateArt3: { fr: '9 novembre 2026', en: 'November 9, 2026' },
  dateArt4: { fr: '28 octobre 2026', en: 'October 28, 2026' },
  dateArt5: { fr: '12 octobre 2026', en: 'October 12, 2026' },
  dateArt6: { fr: '30 septembre 2026', en: 'September 30, 2026' },
  read5: { fr: '5', en: '5' },
  read6: { fr: '6', en: '6' },
  read7: { fr: '7', en: '7' },
  read8: { fr: '8', en: '8' },
  read9: { fr: '9', en: '9' },

  // Guide page
  ourGuides: { fr: 'Nos guides', en: 'Our guides' },
  viewDiamonds: { fr: 'Voir les diamants', en: 'View the diamonds' },
  gCaratText: { fr: "Le carat mesure le poids d'un diamant : 1 carat équivaut à 0,20 gramme. Plus un diamant est lourd, plus il est rare — mais deux pierres du même carat peuvent avoir des valeurs très différentes selon les autres critères.", en: 'Carat measures a diamond’s weight: 1 carat equals 0.20 grams. The heavier a diamond, the rarer it is — but two stones of the same carat can differ greatly in value depending on the other criteria.' },
  gColorText: { fr: "Pour les diamants incolores, la couleur se note de D (blanc absolu) à Z (teinte visible). Pour les diamants Fancy Color, c'est l'inverse : plus la teinte est intense et pure, plus la pierre est rare — de Fancy Light à Fancy Vivid.", en: 'For colorless diamonds, color is graded from D (absolute white) to Z (visible tint). For Fancy Color diamonds it is the opposite: the more intense and pure the hue, the rarer the stone — from Fancy Light to Fancy Vivid.' },
  gClarityText: { fr: "La pureté (clarity) évalue les inclusions internes et les défauts externes. L'échelle va de FL (Flawless, sans défaut) à I (inclusions visibles à l'œil nu). Les grades VVS et VS garantissent des inclusions invisibles ou très difficiles à observer à la loupe.", en: 'Clarity assesses internal inclusions and external blemishes. The scale runs from FL (Flawless) to I (inclusions visible to the naked eye). VVS and VS grades guarantee inclusions that are invisible or very hard to spot under a loupe.' },
  gCutText: { fr: "La taille (cut) est le seul critère déterminé par la main de l'homme. Elle conditionne la brillance : un Excellent renvoie la lumière avec un éclat maximal, là où une taille médiocre rend une pierre terne, quelle que soit sa pureté.", en: 'Cut is the only criterion determined by human hand. It governs brilliance: an Excellent grade returns light with maximum sparkle, while a poor cut leaves a stone dull, whatever its clarity.' },
  certIgi: { fr: "Le laboratoire de référence pour les diamants de laboratoire, avec une échelle de notation identique à celle des naturels.", en: 'The reference laboratory for lab-grown diamonds, with a grading scale identical to that of natural stones.' },
  certGia: { fr: "L'inventeur des 4C et de la classification internationale, la référence historique de la gemmologie.", en: 'The inventor of the 4Cs and of international grading, the historical reference of gemology.' },
  certHrd: { fr: "Le laboratoire anversois, au cœur du marché mondial du diamant, réputé pour sa rigueur.", en: 'The Antwerp laboratory, at the heart of the global diamond market, renowned for its rigor.' },
  caratWord: { fr: 'Carat', en: 'Carat' },
  colorWord: { fr: 'Couleur', en: 'Color' },
  clarityWord: { fr: 'Pureté', en: 'Clarity' },
  cutWord: { fr: 'Taille', en: 'Cut' },
  criterionWord: { fr: 'critère', en: 'criterion' },

  // FAQ
  faqSecLab: { fr: 'À propos des diamants de laboratoire', en: 'About lab-grown diamonds' },
  faqSecCert: { fr: 'Certification & qualité', en: 'Certification & quality' },
  faqSecOrders: { fr: 'Commandes & livraison', en: 'Orders & delivery' },
  faqQ1: { fr: "Qu'est-ce qu'un diamant de laboratoire ?", en: 'What is a lab-grown diamond?' },
  faqA1: { fr: "Un diamant de laboratoire est un diamant créé en laboratoire possédant les mêmes propriétés physiques, chimiques et optiques qu'un diamant naturel. Il pousse en quelques semaines plutôt qu'en milliards d'années, ce qui le rend plus accessible et disponible dans un éventail de possibilités plus large.", en: 'A lab-grown diamond is a diamond created in a laboratory with the same physical, chemical and optical properties as a natural diamond. It grows in a few weeks rather than billions of years, making it more accessible and available in a wider range of possibilities.' },
  faqQ2: { fr: 'Proposez-vous des diamants de couleur Fancy Color ?', en: 'Do you offer Fancy Color diamonds?' },
  faqA2: { fr: "Oui. La CASA D’ORO propose des diamants de laboratoire de couleur, dits Fancy Color : jaune, rose, bleu, vert, orange, champagne, brun et noir, ainsi que des teintes plus rares à découvrir grâce à nos filtres avancés.", en: 'Yes. CASA D’ORO offers fancy color lab-grown diamonds: yellow, pink, blue, green, orange, champagne, brown and black, as well as rarer hues to discover through our advanced filters.' },
  faqQ3: { fr: 'Comment choisir ma pierre ?', en: 'How do I choose my stone?' },
  faqA3: { fr: "Utilisez les filtres de notre collection : forme, fourchette de carats, couleur fancy et overtone. Chaque fiche détaille l'ensemble des caractéristiques de la pierre. Nos experts sont également disponibles pour vous guider.", en: 'Use the collection filters: shape, carat range, fancy color and overtone. Each listing details all of the stone’s characteristics. Our experts are also available to guide you.' },
  faqQ4: { fr: 'Les diamants sont-ils certifiés ?', en: 'Are the diamonds certified?' },
  faqA4: { fr: "Oui. Chaque diamant vendu par la CASA D’ORO est accompagné d'un certificat délivré par un laboratoire gemmologique indépendant internationalement reconnu (IGI, GIA, HRD ou autres), détaillant les caractéristiques de la pierre selon les 4C : carat, couleur, pureté et taille.", en: 'Yes. Every diamond sold by CASA D’ORO comes with a certificate issued by an internationally recognized independent gemological laboratory (IGI, GIA, HRD and others), detailing the stone’s characteristics according to the 4Cs: carat, color, clarity and cut.' },
  faqQ5: { fr: 'Où se trouve le numéro de certificat ?', en: 'Where is the certificate number?' },
  faqA5: { fr: "Chaque diamant porte son numéro de certificat gravé au laser sur la ceinture (girdle), invisible à l'œil nu mais vérifiable à la loupe par tout gemmologue.", en: 'Each diamond bears its certificate number laser-inscribed on the girdle, invisible to the naked eye but verifiable under a loupe by any gemologist.' },
  faqQ6: { fr: 'Que sont les 4C ?', en: 'What are the 4Cs?' },
  faqA6: { fr: "Les 4C sont les quatre critères d'évaluation universels d'un diamant : le Carat (poids), la Couleur (ici l'intensité de la teinte fancy), la Clarté (pureté) et la Coupe (taille). Ils déterminent ensemble la rareté et la valeur de la pierre.", en: 'The 4Cs are the four universal grading criteria of a diamond: Carat (weight), Color (here the intensity of the fancy hue), Clarity and Cut. Together they determine the stone’s rarity and value.' },
  faqQ7: { fr: 'Livrez-vous à l’international ?', en: 'Do you deliver internationally?' },
  faqA7: { fr: "Oui, nous livrons dans le monde entier. Les frais d'expédition s'appliquent et sont ajoutés au moment du paiement. Dans l'Union européenne, la livraison d'un diamant de laboratoire prend généralement 8 à 14 jours.", en: 'Yes, we deliver worldwide. Shipping fees apply and are added at checkout. Within the European Union, delivery of a lab-grown diamond usually takes 8 to 14 days.' },
  faqQ8: { fr: 'Comment mes achats sont-ils expédiés en toute sécurité ?', en: 'How are my purchases shipped securely?' },
  faqA8: { fr: "La sécurité de votre envoi est notre priorité. Tous nos envois sont entièrement assurés jusqu'à la livraison. Nous travaillons avec des transporteurs internationaux spécialisés dans le transport de valeurs, reconnus pour leur expertise.", en: 'The security of your shipment is our priority. All our shipments are fully insured until delivery. We work with international carriers specialized in transporting valuables, recognized for their expertise.' },
  faqQ9: { fr: 'Puis-je retourner mon diamant ?', en: 'Can I return my diamond?' },
  faqA9: { fr: "Oui. Vous disposez de 14 jours après réception de votre commande pour changer d'avis et retourner votre diamant accompagné de son certificat. Une fois le retour réceptionné et vérifié, nous vous proposons un remboursement ou un échange.", en: 'Yes. You have 14 days after receiving your order to change your mind and return your diamond along with its certificate. Once the return is received and verified, we offer a refund or an exchange.' },
  faqQ10: { fr: 'Proposez-vous des créations joaillières sur mesure ?', en: 'Do you offer bespoke jewelry creations?' },
  faqA10: { fr: "Oui, chaque pièce est imaginée et façonnée à la main à la demande. Le délai habituel est de 6 à 8 semaines ; nous vous tenons informé à chaque étape.", en: 'Yes, each piece is imagined and handcrafted to order. The usual lead time is 6 to 8 weeks; we keep you informed at every step.' },

  // Contact subjects
  subjectDiamond: { fr: 'Question sur un diamant', en: 'Question about a diamond' },
  subjectCustom: { fr: 'Création joaillière sur mesure', en: 'Bespoke jewelry creation' },
  subjectAppointment: { fr: 'Prendre rendez-vous', en: 'Book an appointment' },
  subjectOther: { fr: 'Autre demande', en: 'Other inquiry' },

  // Create jewelry options
  metalWhite: { fr: 'Or blanc 18K', en: '18K white gold' },
  metalYellow: { fr: 'Or jaune 18K', en: '18K yellow gold' },
  metalRose: { fr: 'Or rose 18K', en: '18K rose gold' },
  metalPlatinum: { fr: 'Platine 950', en: 'Platinum 950' },
  jewelRing: { fr: 'Bague', en: 'Ring' },
  jewelNecklace: { fr: 'Collier', en: 'Necklace' },
  jewelBracelet: { fr: 'Bracelet', en: 'Bracelet' },
  jewelEarrings: { fr: "Boucles d'oreilles", en: 'Earrings' },
  jewelWedding: { fr: 'Alliances', en: 'Wedding bands' },
  budgetUnder3k: { fr: 'Moins de 3 000 €', en: 'Under €3,000' },
  budget3to8: { fr: '3 000 – 8 000 €', en: '€3,000 – 8,000' },
  budget8to20: { fr: '8 000 – 20 000 €', en: '€8,000 – 20,000' },
  budgetOver20: { fr: 'Plus de 20 000 €', en: 'Over €20,000' },
  certLabel: { fr: 'Certificat', en: 'Certificate' },
  bespokeAlt: { fr: 'Création joaillière sur mesure', en: 'Bespoke jewelry creation' },
};

export function tr(lang: Lang, key: string): string {
  const entry = t[key];
  if (!entry) return key;
  return entry[lang];
}
