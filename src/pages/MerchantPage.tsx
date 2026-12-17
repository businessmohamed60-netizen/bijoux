import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ShieldCheck, Gem, Truck, Palette, TrendingUp, GraduationCap, ArrowRight } from 'lucide-react';
import { apiGet, apiPost } from '@/lib/api';
import { useT } from '@/lib/useT';
import { simulate, type DiscountTier } from '@/lib/partnerPricing';

type Lang = 'fr' | 'en' | 'it';
type Tr = Record<Lang, string>;
const o = (fr: string, en: string, it: string): Tr => ({ fr, en, it });

const DEMO: DiscountTier[] = [['Argent', 2000, 8], ['Or', 10000, 15], ['Platine', 30000, 22]].map(([name, min, pct], i) => ({
  id: String(i + 1), name: String(name), min_amount: Number(min), discount_pct: Number(pct), active: true, sort: i,
}));

/* ---------- Textes ---------- */
const COPY = {
  fr: {
    title: 'Devenez marchand de diamants de laboratoire', intro: 'Rejoignez un marché en pleine expansion : revendez des diamants certifiés IGI avec des remises qui progressent selon votre investissement.',
    cta: 'Déposer ma candidature', cta2: 'Simuler mes gains',
    figTitle: 'Un marché qui change d’échelle', figIntro: 'Quelques repères chiffrés, avec leur source, sur la place prise par les diamants de laboratoire.',
    figs: [
      ['23,8 Md$', 'de ventes au détail de bijoux en diamants de laboratoire dans le monde en 2025', 'JCK / Edahn Golan, nov. 2026'],
      ['69,4 M ct', 'de diamants de laboratoire produits en 2025, soit environ 70 % du volume de diamants naturels extraits (98,8 M ct)', 'JCK / Edahn Golan, nov. 2026'],
      ['47,7 %', 'des bagues de fiançailles vendues aux États-Unis en 2025 avaient une pierre de laboratoire (6,3 % en 2019)', 'BriteCo'],
      ['−73 %', 'd’écart de prix moyen au carat avec le naturel pour les bagues de fiançailles en 2025 (26,6 % en 2019)', 'BriteCo'],
    ],
    evoTitle: 'L’évolution du marché', evoIntro: 'En six ans, le diamant de laboratoire est passé de l’alternative marginale à un choix courant, porté par un écart de prix qui s’est creusé.',
    evoRings: 'Part des bagues de fiançailles avec une pierre de laboratoire (États-Unis)', evoGap: 'Écart de prix moyen au carat avec le diamant naturel',
    evoPoints: [
      ['Un marché mondial encore concentré.', 'Les États-Unis représentent 73 % de la demande de diamants de laboratoire, la Chine 8 % et l’Inde 5,5 % (JCK / Edahn Golan, 2026). Le reste du monde est largement à développer : c’est l’espace des marchands.'],
      ['Des volumes en hausse.', 'La production de pierres de laboratoire pourrait dépasser celle du naturel en volume dès 2027 selon la même étude.'],
      ['Un marché de la joaillerie en croissance.', 'Le marché mondial de la bijouterie en diamant était estimé à 356 Md$ en 2024, avec 478,8 Md$ attendus en 2030, soit environ +5,2 % par an (ResearchAndMarkets, 2025).'],
    ],
    advTitle: 'Pourquoi devenir marchand DIAM’VERO', advs: [
      ['Remises par palier', 'Plus votre investissement est élevé, plus votre remise augmente, jusqu’au palier supérieur.'],
      ['Pierres certifiées IGI', 'Chaque pierre est certifiée IGI, avec un numéro de série gravé au laser sur la ceinture.'],
      ['Stock réel en ligne', 'Un catalogue actualisé de diamants incolores et Fancy Color : vous voyez ce qui est disponible.'],
      ['Bijoux sur mesure', 'Possibilité de proposer à vos clients des bijoux créés autour d’un diamant, fabriqués par notre atelier.'],
      ['Livraison assurée', 'Expédition DHL/EPS assurée partout dans le monde, en 7 à 14 jours.'],
      ['Un fort potentiel de marge', 'Dans la joaillerie, les pierres de laboratoire se vendaient en 2025 près de trois fois le prix payé par les détaillants (JCK / Edahn Golan).'],
    ],
    gainTitle: 'Ce que vous pouvez gagner', gainIntro: 'Une simulation pour vous faire une idée. Les montants dépendent de vos prix de revente, de votre rotation de stock et de vos frais réels.',
    amount: 'Montant investi en achats (€)', resale: 'Prix de revente moyen, en % du prix public', turns: 'Rotations du stock par an',
    tier: 'Palier', none: 'Aucune remise', disc: 'Remise', value: 'Valeur au prix public', save: 'Économie à l’achat',
    next: 'Encore {x} pour atteindre le palier {n}', resaleValue: 'Chiffre d’affaires par cycle', gross: 'Marge brute par cycle', grossPct: 'Taux de marge brute', year: 'Marge brute annuelle estimée',
    note: 'Simulation indicative et non contractuelle. Marge brute avant frais (livraison, assurance, taxes, structure, publicité). Elle suppose que tout le stock est revendu à chaque cycle.',
    riskTitle: 'À savoir avant de vous lancer', risks: [
      'Les prix de gros des diamants de laboratoire ont baissé en 2025 (−13 % sur les pierres de 1 ct et plus, selon JCK) : un stock conservé peut se déprécier.',
      'Le marché est concurrentiel : votre réussite dépend de votre clientèle, de votre présentation et de votre conseil.',
      'Les chiffres de marché cités sont surtout américains ; les marchés locaux peuvent évoluer différemment.',
    ],
    stepsTitle: 'Comment ça marche', steps: [['Candidature', 'Vous remplissez le formulaire ci-dessous.'], ['Étude du dossier', 'Un conseiller examine votre profil et votre projet.'], ['Échange', 'Nous définissons ensemble votre palier et votre sélection.'], ['Première commande', 'Vous commandez vos pierres au tarif de votre palier.']],
    apply: 'Déposer votre candidature', applyIntro: 'Quelques questions pour comprendre votre projet. Comptez 5 minutes.',
    s1: '1. Vous et votre activité', s2: '2. Marché que vous souhaitez couvrir', s3: '3. Vos moyens', s4: '4. Vos connaissances', s5: '5. Votre projet',
    company: 'Société ou nom commercial', contact_name: 'Nom et prénom du contact', email: 'E-mail', phone: 'Téléphone / WhatsApp', address: 'Adresse', city: 'Ville', country: 'Pays', registration_no: 'N° d’enregistrement (SIRET, RC…) — facultatif',
    legal_status: 'Statut', zone: 'Pays, régions ou villes que vous voulez couvrir', markets: 'Clientèle visée', segments: 'Produits qui vous intéressent', monthly_volume: 'Volume d’achat mensuel envisagé',
    investment: 'Investissement initial envisagé (€)', financing: 'Financement', sales_points: 'Points de vente / canaux', team_size: 'Taille de l’équipe', customer_base: 'Clientèle existante', channels: 'Réseaux de prospection', start_date: 'Date de démarrage souhaitée',
    experience: 'Expérience en joaillerie ou négoce de diamants', level_4c: 'Connaissance des 4C (carat, couleur, pureté, taille)', level_lab: 'Connaissance du diamant de laboratoire (CVD, HPHT)', level_cert: 'Connaissance des certificats (IGI, GIA…)', prior_trade: 'Avez-vous déjà vendu des diamants de laboratoire ?', languages: 'Langues parlées',
    how_found: 'Comment nous avez-vous connus ?', message: 'Décrivez votre projet', choose: 'Choisir…',
    consent: 'J’accepte d’être recontacté au sujet de ma demande et que mes informations soient conservées pour la traiter.', send: 'Envoyer ma candidature', sending: 'Envoi…', ok: 'Merci, votre candidature a bien été envoyée. Un conseiller reviendra vers vous.', err: 'Envoi impossible. Vérifiez les champs et réessayez plus tard.',
    srcTitle: 'Sources',
  },
  en: {
    title: 'Become a lab-grown diamond merchant', intro: 'Join a fast-growing market: resell IGI-certified diamonds with discounts that grow with your investment.',
    cta: 'Apply now', cta2: 'Simulate my earnings',
    figTitle: 'A market changing scale', figIntro: 'A few figures, with their source, on the place lab-grown diamonds have taken.',
    figs: [
      ['$23.8B', 'in global retail sales of lab-grown diamond jewelry in 2025', 'JCK / Edahn Golan, Nov. 2026'],
      ['69.4M ct', 'of lab-grown diamonds produced in 2025, about 70% of the volume of natural diamonds mined (98.8M ct)', 'JCK / Edahn Golan, Nov. 2026'],
      ['47.7%', 'of engagement rings sold in the US in 2025 had a lab-grown stone (6.3% in 2019)', 'BriteCo'],
      ['−73%', 'average per-carat price gap versus natural for engagement rings in 2025 (26.6% in 2019)', 'BriteCo'],
    ],
    evoTitle: 'How the market is evolving', evoIntro: 'In six years, lab-grown diamonds went from a marginal alternative to a mainstream choice, driven by a widening price gap.',
    evoRings: 'Share of engagement rings with a lab-grown stone (United States)', evoGap: 'Average per-carat price gap versus natural diamonds',
    evoPoints: [
      ['A global market that is still concentrated.', 'The US accounts for 73% of lab-grown demand, China 8% and India 5.5% (JCK / Edahn Golan, 2026). The rest of the world is largely untapped: that is the merchants’ opportunity.'],
      ['Rising volumes.', 'Lab-grown output could exceed natural output by volume as early as 2027, according to the same study.'],
      ['A growing jewelry market.', 'The global diamond jewelry market was estimated at $356B in 2024, with $478.8B expected by 2030, roughly +5.2% a year (ResearchAndMarkets, 2025).'],
    ],
    advTitle: 'Why become a DIAM’VERO merchant', advs: [
      ['Tiered discounts', 'The more you invest, the higher your discount, up to the top tier.'],
      ['IGI-certified stones', 'Every stone is IGI-certified, with a serial number laser-engraved on the girdle.'],
      ['Live stock online', 'An up-to-date catalog of colorless and Fancy Color diamonds: you see what is available.'],
      ['Made-to-order jewelry', 'Offer your clients jewelry designed around a diamond and made by our workshop.'],
      ['Insured delivery', 'Insured DHL/EPS shipping worldwide, in 7 to 14 days.'],
      ['Strong margin potential', 'In jewelry, lab-grown stones sold in 2025 for nearly three times what retailers paid (JCK / Edahn Golan).'],
    ],
    gainTitle: 'What you can earn', gainIntro: 'A simulation to give you an idea. Actual amounts depend on your resale prices, stock turnover and real costs.',
    amount: 'Amount invested in purchases (€)', resale: 'Average resale price, as % of public price', turns: 'Stock turns per year',
    tier: 'Tier', none: 'No discount', disc: 'Discount', value: 'Value at public price', save: 'Purchase saving',
    next: '{x} more to reach the {n} tier', resaleValue: 'Revenue per cycle', gross: 'Gross margin per cycle', grossPct: 'Gross margin rate', year: 'Estimated annual gross margin',
    note: 'Indicative, non-contractual simulation. Gross margin before costs (shipping, insurance, taxes, overheads, advertising). Assumes all stock is resold each cycle.',
    riskTitle: 'Good to know before you start', risks: [
      'Wholesale lab-grown prices fell in 2025 (−13% on stones of 1 ct and above, per JCK): unsold stock can lose value.',
      'The market is competitive: your success depends on your clientele, presentation and advice.',
      'The market figures quoted are mostly American; local markets may evolve differently.',
    ],
    stepsTitle: 'How it works', steps: [['Application', 'You fill in the form below.'], ['Review', 'An advisor reviews your profile and project.'], ['Discussion', 'Together we define your tier and selection.'], ['First order', 'You order your stones at your tier’s price.']],
    apply: 'Apply to become a merchant', applyIntro: 'A few questions to understand your project. It takes about 5 minutes.',
    s1: '1. You and your business', s2: '2. The market you want to cover', s3: '3. Your means', s4: '4. Your knowledge', s5: '5. Your project',
    company: 'Company or trade name', contact_name: 'Contact full name', email: 'E-mail', phone: 'Phone / WhatsApp', address: 'Address', city: 'City', country: 'Country', registration_no: 'Registration no. (company ID…) — optional',
    legal_status: 'Status', zone: 'Countries, regions or cities you want to cover', markets: 'Target customers', segments: 'Products of interest', monthly_volume: 'Planned monthly purchase volume',
    investment: 'Planned initial investment (€)', financing: 'Financing', sales_points: 'Points of sale / channels', team_size: 'Team size', customer_base: 'Existing customer base', channels: 'Prospecting networks', start_date: 'Desired start date',
    experience: 'Experience in jewelry or diamond trading', level_4c: 'Knowledge of the 4Cs (carat, color, clarity, cut)', level_lab: 'Knowledge of lab-grown diamonds (CVD, HPHT)', level_cert: 'Knowledge of certificates (IGI, GIA…)', prior_trade: 'Have you already sold lab-grown diamonds?', languages: 'Languages spoken',
    how_found: 'How did you hear about us?', message: 'Describe your project', choose: 'Choose…',
    consent: 'I agree to be contacted about my application and for my information to be kept to process it.', send: 'Send my application', sending: 'Sending…', ok: 'Thank you, your application has been sent. An advisor will get back to you.', err: 'Could not send. Check the fields and try again later.',
    srcTitle: 'Sources',
  },
  it: {
    title: 'Diventa mercante di diamanti da laboratorio', intro: 'Entra in un mercato in forte crescita: rivendi diamanti certificati IGI con sconti che crescono con il tuo investimento.',
    cta: 'Candidati ora', cta2: 'Simula i miei guadagni',
    figTitle: 'Un mercato che cambia scala', figIntro: 'Alcune cifre, con la loro fonte, sul ruolo dei diamanti da laboratorio.',
    figs: [
      ['23,8 mld $', 'di vendite al dettaglio di gioielli con diamanti da laboratorio nel mondo nel 2025', 'JCK / Edahn Golan, nov. 2026'],
      ['69,4 M ct', 'di diamanti da laboratorio prodotti nel 2025, circa il 70 % del volume dei diamanti naturali estratti (98,8 M ct)', 'JCK / Edahn Golan, nov. 2026'],
      ['47,7 %', 'degli anelli di fidanzamento venduti negli USA nel 2025 aveva una pietra da laboratorio (6,3 % nel 2019)', 'BriteCo'],
      ['−73 %', 'di differenza media di prezzo al carato rispetto al naturale per gli anelli di fidanzamento nel 2025 (26,6 % nel 2019)', 'BriteCo'],
    ],
    evoTitle: 'L’evoluzione del mercato', evoIntro: 'In sei anni il diamante da laboratorio è passato da alternativa marginale a scelta comune, spinto da un divario di prezzo sempre più ampio.',
    evoRings: 'Quota di anelli di fidanzamento con pietra da laboratorio (Stati Uniti)', evoGap: 'Differenza media di prezzo al carato rispetto al naturale',
    evoPoints: [
      ['Un mercato mondiale ancora concentrato.', 'Gli Stati Uniti rappresentano il 73 % della domanda, la Cina l’8 % e l’India il 5,5 % (JCK / Edahn Golan, 2026). Il resto del mondo è in gran parte da sviluppare: è lo spazio dei mercanti.'],
      ['Volumi in crescita.', 'La produzione da laboratorio potrebbe superare quella del naturale in volume già dal 2027, secondo lo stesso studio.'],
      ['Un mercato della gioielleria in crescita.', 'Il mercato mondiale della gioielleria con diamanti era stimato a 356 mld $ nel 2024, con 478,8 mld $ attesi nel 2030, circa +5,2 % l’anno (ResearchAndMarkets, 2025).'],
    ],
    advTitle: 'Perché diventare mercante DIAM’VERO', advs: [
      ['Sconti a scaglioni', 'Più investi, più aumenta lo sconto, fino allo scaglione superiore.'],
      ['Pietre certificate IGI', 'Ogni pietra è certificata IGI, con numero di serie inciso al laser sul rondista.'],
      ['Stock reale online', 'Un catalogo aggiornato di diamanti incolori e Fancy Color: vedi ciò che è disponibile.'],
      ['Gioielli su misura', 'Puoi proporre ai clienti gioielli creati attorno a un diamante e realizzati dal nostro laboratorio.'],
      ['Spedizione assicurata', 'Spedizione DHL/EPS assicurata in tutto il mondo, in 7–14 giorni.'],
      ['Forte potenziale di margine', 'In gioielleria, nel 2025 le pietre da laboratorio sono state vendute a quasi il triplo di quanto pagato dai dettaglianti (JCK / Edahn Golan).'],
    ],
    gainTitle: 'Quanto puoi guadagnare', gainIntro: 'Una simulazione per farti un’idea. Gli importi reali dipendono da prezzi di rivendita, rotazione dello stock e costi effettivi.',
    amount: 'Importo investito in acquisti (€)', resale: 'Prezzo medio di rivendita, in % del prezzo al pubblico', turns: 'Rotazioni dello stock all’anno',
    tier: 'Scaglione', none: 'Nessuno sconto', disc: 'Sconto', value: 'Valore al prezzo al pubblico', save: 'Risparmio all’acquisto',
    next: 'Ancora {x} per lo scaglione {n}', resaleValue: 'Ricavi per ciclo', gross: 'Margine lordo per ciclo', grossPct: 'Tasso di margine lordo', year: 'Margine lordo annuo stimato',
    note: 'Simulazione indicativa e non contrattuale. Margine lordo prima dei costi (spedizione, assicurazione, tasse, struttura, pubblicità). Presuppone che tutto lo stock sia rivenduto a ogni ciclo.',
    riskTitle: 'Da sapere prima di iniziare', risks: [
      'I prezzi all’ingrosso dei diamanti da laboratorio sono scesi nel 2025 (−13 % per pietre da 1 ct e oltre, secondo JCK): lo stock invenduto può perdere valore.',
      'Il mercato è competitivo: il successo dipende da clientela, presentazione e consulenza.',
      'Le cifre citate riguardano soprattutto gli Stati Uniti; i mercati locali possono evolvere diversamente.',
    ],
    stepsTitle: 'Come funziona', steps: [['Candidatura', 'Compili il modulo qui sotto.'], ['Valutazione', 'Un consulente esamina profilo e progetto.'], ['Confronto', 'Definiamo insieme scaglione e selezione.'], ['Primo ordine', 'Ordini le pietre al prezzo del tuo scaglione.']],
    apply: 'Candidati come mercante', applyIntro: 'Alcune domande per capire il tuo progetto. Bastano circa 5 minuti.',
    s1: '1. Tu e la tua attività', s2: '2. Il mercato che vuoi coprire', s3: '3. I tuoi mezzi', s4: '4. Le tue conoscenze', s5: '5. Il tuo progetto',
    company: 'Società o nome commerciale', contact_name: 'Nome e cognome del contatto', email: 'E-mail', phone: 'Telefono / WhatsApp', address: 'Indirizzo', city: 'Città', country: 'Paese', registration_no: 'N. di registrazione (P. IVA…) — facoltativo',
    legal_status: 'Status', zone: 'Paesi, regioni o città che vuoi coprire', markets: 'Clientela target', segments: 'Prodotti di interesse', monthly_volume: 'Volume di acquisto mensile previsto',
    investment: 'Investimento iniziale previsto (€)', financing: 'Finanziamento', sales_points: 'Punti vendita / canali', team_size: 'Dimensione del team', customer_base: 'Clientela esistente', channels: 'Reti di prospezione', start_date: 'Data di avvio desiderata',
    experience: 'Esperienza in gioielleria o commercio di diamanti', level_4c: 'Conoscenza delle 4C (carato, colore, purezza, taglio)', level_lab: 'Conoscenza del diamante da laboratorio (CVD, HPHT)', level_cert: 'Conoscenza dei certificati (IGI, GIA…)', prior_trade: 'Hai già venduto diamanti da laboratorio?', languages: 'Lingue parlate',
    how_found: 'Come ci hai conosciuto?', message: 'Descrivi il tuo progetto', choose: 'Scegli…',
    consent: 'Accetto di essere ricontattato riguardo alla mia richiesta e che i miei dati siano conservati per gestirla.', send: 'Invia la candidatura', sending: 'Invio…', ok: 'Grazie, la tua candidatura è stata inviata. Un consulente ti ricontatterà.', err: 'Invio non riuscito. Controlla i campi e riprova più tardi.',
    srcTitle: 'Fonti',
  },
} as const;

/* ---------- Options du questionnaire (la valeur enregistrée est le libellé français) ---------- */
const OPT = {
  legal_status: [o('Particulier', 'Individual', 'Privato'), o('Auto-entrepreneur / indépendant', 'Sole trader / freelancer', 'Libero professionista'), o('Société', 'Company', 'Società'), o('Joaillier / bijouterie établie', 'Established jeweler', 'Gioielleria avviata')],
  markets: [o('Particuliers (bagues de fiançailles, cadeaux)', 'Consumers (engagement rings, gifts)', 'Privati (anelli di fidanzamento, regali)'), o('Joailliers et détaillants', 'Jewelers and retailers', 'Gioiellieri e dettaglianti'), o('Vente en ligne', 'Online sales', 'Vendita online'), o('Clientèle haut de gamme / VIP', 'High-end / VIP clients', 'Clientela alto di gamma / VIP'), o('Événementiel et mariages', 'Events and weddings', 'Eventi e matrimoni')],
  segments: [o('Diamants incolores', 'Colorless diamonds', 'Diamanti incolori'), o('Diamants Fancy Color', 'Fancy Color diamonds', 'Diamanti Fancy Color'), o('Bijoux sur mesure', 'Made-to-order jewelry', 'Gioielli su misura'), o('Gros diamants (2 ct et plus)', 'Large diamonds (2 ct and above)', 'Grandi diamanti (da 2 ct)')],
  monthly_volume: [o('Moins de 2 000 €', 'Under €2,000', 'Meno di 2.000 €'), o('2 000 à 10 000 €', '€2,000 to €10,000', '2.000–10.000 €'), o('10 000 à 30 000 €', '€10,000 to €30,000', '10.000–30.000 €'), o('Plus de 30 000 €', 'Over €30,000', 'Oltre 30.000 €')],
  financing: [o('Fonds propres', 'Own funds', 'Capitale proprio'), o('Prêt bancaire', 'Bank loan', 'Prestito bancario'), o('Associés / investisseurs', 'Partners / investors', 'Soci / investitori'), o('Je ne sais pas encore', 'Not sure yet', 'Non so ancora')],
  sales_points: [o('Boutique ou showroom', 'Shop or showroom', 'Negozio o showroom'), o('Site e-commerce', 'E-commerce site', 'Sito e-commerce'), o('Réseaux sociaux', 'Social media', 'Social media'), o('Ventes sur rendez-vous', 'Sales by appointment', 'Vendite su appuntamento'), o('Aucun pour l’instant', 'None yet', 'Nessuno per ora')],
  team_size: [o('Moi seul(e)', 'Just me', 'Solo io'), o('2 à 5 personnes', '2 to 5 people', '2–5 persone'), o('Plus de 5 personnes', 'More than 5 people', 'Più di 5 persone')],
  customer_base: [o('Aucune, je démarre', 'None, I’m starting', 'Nessuna, parto da zero'), o('Moins de 100 clients', 'Under 100 clients', 'Meno di 100 clienti'), o('100 à 1 000 clients', '100 to 1,000 clients', '100–1.000 clienti'), o('Plus de 1 000 clients', 'Over 1,000 clients', 'Oltre 1.000 clienti')],
  channels: [o('Instagram / TikTok', 'Instagram / TikTok', 'Instagram / TikTok'), o('WhatsApp', 'WhatsApp', 'WhatsApp'), o('Facebook', 'Facebook', 'Facebook'), o('Bouche-à-oreille', 'Word of mouth', 'Passaparola'), o('Salons et événements', 'Trade shows and events', 'Fiere ed eventi'), o('Site internet', 'Website', 'Sito web')],
  start_date: [o('Dès que possible', 'As soon as possible', 'Il prima possibile'), o('Dans 1 à 3 mois', 'In 1 to 3 months', 'Tra 1 e 3 mesi'), o('Dans plus de 3 mois', 'In more than 3 months', 'Tra oltre 3 mesi')],
  experience: [o('Aucune', 'None', 'Nessuna'), o('Moins de 2 ans', 'Under 2 years', 'Meno di 2 anni'), o('2 à 5 ans', '2 to 5 years', '2–5 anni'), o('Plus de 5 ans', 'Over 5 years', 'Oltre 5 anni')],
  level: [o('Débutant', 'Beginner', 'Principiante'), o('Notions', 'Basic', 'Nozioni'), o('Bon niveau', 'Good', 'Buono'), o('Expert', 'Expert', 'Esperto')],
  prior_trade: [o('Oui', 'Yes', 'Sì'), o('Non', 'No', 'No')],
  how_found: [o('Recherche internet', 'Web search', 'Ricerca web'), o('Réseaux sociaux', 'Social media', 'Social media'), o('Recommandation', 'Recommendation', 'Raccomandazione'), o('Salon / événement', 'Trade show / event', 'Fiera / evento'), o('Autre', 'Other', 'Altro')],
} satisfies Record<string, Tr[]>;

const SOURCES = [
  ['JCK — Lab-grown jewelry: $23.8 billion (Edahn Golan / Lexa International, nov. 2026)', 'https://www.jckonline.com/editorial-article/lab-grown-jewelry-23-8-billion/'],
  ['BriteCo via AOL — Lab-grown diamonds now cost 73% less than natural', 'https://www.aol.com/news/lab-grown-diamonds-now-cost-190021227.html'],
  ['ResearchAndMarkets via GlobeNewswire — Diamond Jewelry Market Forecast 2025-2030', 'https://www.globenewswire.com/news-release/2025/05/22/3086367/0/en/Diamond-Jewelry-Market-Forecast-2025-2030-Lab-Grown-Diamonds-Propel-Sustainability-and-Affordability.html'],
];

const BADGE = {
  title: { fr: 'Votre badge de marchand DIAM’VERO', en: 'Your DIAM’VERO merchant badge', it: 'Il vostro badge di rivenditore DIAM’VERO' },
  note: { fr: 'Exemple de présentation, avec un nom et des coordonnées fictifs.', en: 'Sample design, with a fictitious name and contact details.', it: 'Esempio grafico, con nome e recapiti fittizi.' },
};

const ADV_ICONS = [TrendingUp, ShieldCheck, Gem, Palette, Truck, GraduationCap];

const field = 'w-full rounded-xl border border-stone-300 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-900/30';
const box = 'bg-white rounded-3xl border border-[#d7b56d]/30 p-6';

function Bar({ label, items }: { label: string; items: [string, number][] }) {
  return (
    <div>
      <p className="text-sm text-stone-600 mb-3">{label}</p>
      <div className="space-y-2.5">
        {items.map(([year, v]) => (
          <div key={year} className="flex items-center gap-3">
            <span className="w-10 text-xs text-stone-500">{year}</span>
            <div className="flex-1 h-7 rounded-full bg-stone-100 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-emerald-900 to-[#c9a86a]" style={{ width: `${Math.max(v, 3)}%` }} />
            </div>
            <span className="w-14 text-right font-serif text-lg text-stone-900">{String(v).replace('.', ',')} %</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return <fieldset className="space-y-3"><legend className="font-serif text-xl text-stone-900 mb-1 pb-2 border-b border-stone-200 w-full">{title}</legend>{children}</fieldset>;
}

export function MerchantPage() {
  const { lang } = useT();
  const L = lang as Lang;
  const x = COPY[L];
  const tr = (t: Tr) => t[L];
  const [tiers, setTiers] = useState(DEMO);
  const [amount, setAmount] = useState(10000);
  const [resalePct, setResalePct] = useState(90);
  const [turns, setTurns] = useState(2);
  const [state, setState] = useState<'idle' | 'busy' | 'ok' | 'err'>('idle');

  useEffect(() => {
    if (!import.meta.env.DEV) apiGet<DiscountTier[]>('/api/index.php?action=partner_tiers').then(setTiers).catch(() => {});
  }, []);

  const r = simulate(tiers, amount);
  const resaleValue = r.publicValue * (resalePct / 100);
  const gross = resaleValue - amount;
  const grossPct = resaleValue > 0 ? (gross / resaleValue) * 100 : 0;
  const eur = (n: number) => new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n);
  const maxDisc = Math.max(0, ...tiers.map((t) => Number(t.discount_pct)));

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const one = (k: string) => String(fd.get(k) ?? '').trim();
    const many = (k: string) => fd.getAll(k).map(String);
    const payload = {
      company: one('company'), contact_name: one('contact_name'), email: one('email'), phone: one('phone'),
      country: one('country'), address: one('address'), city: one('city'), message: one('message'), website: one('website'), investment: amount,
      details: {
        legal_status: one('legal_status'), registration_no: one('registration_no'), markets: many('markets'), zone: one('zone'), segments: many('segments'),
        monthly_volume: one('monthly_volume'), sales_points: many('sales_points'), team_size: one('team_size'), customer_base: one('customer_base'),
        channels: many('channels'), experience: one('experience'), level_4c: one('level_4c'), level_lab: one('level_lab'), level_cert: one('level_cert'),
        prior_trade: one('prior_trade'), languages: one('languages'), financing: one('financing'), start_date: one('start_date'), how_found: one('how_found'),
      },
    };
    setState('busy');
    try {
      if (!import.meta.env.DEV) await apiPost('/api/index.php?action=partner_request', payload);
      setState('ok');
    } catch { setState('err'); }
  }

  const text = (name: keyof typeof x, opts: { type?: string; required?: boolean } = {}) => (
    <label className="block text-sm text-stone-700">{x[name] as string}{opts.required !== false && name !== 'registration_no' ? ' *' : ''}
      <input name={name} type={opts.type ?? 'text'} required={opts.required !== false && name !== 'registration_no'} className={field + ' mt-1'} />
    </label>
  );
  const select = (name: string, label: string, list: Tr[]) => (
    <label className="block text-sm text-stone-700">{label} *
      <select name={name} required defaultValue="" className={field + ' mt-1'}><option value="" disabled>{x.choose}</option>{list.map((t) => <option key={t.fr} value={t.fr}>{tr(t)}</option>)}</select>
    </label>
  );
  const checks = (name: string, label: string, list: Tr[]) => (
    <div><p className="text-sm text-stone-700 mb-2">{label}</p>
      <div className="grid sm:grid-cols-2 gap-2">{list.map((t) => (
        <label key={t.fr} className="flex items-start gap-2 text-sm rounded-xl border border-stone-200 px-3 py-2 hover:bg-stone-50"><input type="checkbox" name={name} value={t.fr} className="mt-0.5 accent-emerald-900" /> {tr(t)}</label>
      ))}</div>
    </div>
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#071b12] text-[#f4e7c3] text-center px-4 py-16 sm:py-20">
        <h1 className="font-serif text-4xl sm:text-5xl max-w-3xl mx-auto leading-tight">{x.title}</h1>
        <p className="max-w-2xl mx-auto mt-5 text-white/80">{x.intro}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#candidature" className="inline-flex items-center gap-2 bg-[#c9a86a] text-[#071b12] rounded-full px-7 py-3 text-xs uppercase tracking-widest hover:bg-[#d9bc7f]">{x.cta} <ArrowRight size={14} /></a>
          <a href="#gains" className="inline-flex items-center gap-2 border border-[#c9a86a]/60 rounded-full px-7 py-3 text-xs uppercase tracking-widest hover:bg-white/10">{x.cta2}</a>
        </div>
      </section>

      {/* Chiffres clés */}
      <section className="max-w-6xl mx-auto px-4 pt-14">
        <h2 className="font-serif text-3xl text-stone-900 text-center">{x.figTitle}</h2>
        <p className="text-center text-stone-600 text-sm mt-2 max-w-2xl mx-auto">{x.figIntro}</p>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {x.figs.map(([n, t, s]) => (
            <div key={n} className={box}><p className="font-serif text-4xl text-emerald-900">{n}</p><p className="text-sm text-stone-700 mt-2 leading-relaxed">{t}</p><p className="text-[11px] text-stone-400 mt-3">{s}</p></div>
          ))}
        </div>
      </section>

      {/* Évolution */}
      <section className="max-w-6xl mx-auto px-4 pt-14">
        <div className={`${box} grid lg:grid-cols-2 gap-8`}>
          <div className="space-y-7">
            <div><h2 className="font-serif text-3xl text-stone-900">{x.evoTitle}</h2><p className="text-sm text-stone-600 mt-2">{x.evoIntro}</p></div>
            <Bar label={x.evoRings} items={[['2019', 6.3], ['2025', 47.7]]} />
            <Bar label={x.evoGap} items={[['2019', 26.6], ['2025', 72.8]]} />
            <p className="text-[11px] text-stone-400">BriteCo, 2019–2025</p>
          </div>
          <ul className="space-y-5 lg:border-l lg:border-stone-200 lg:pl-8">
            {x.evoPoints.map(([h, t]) => <li key={h}><p className="font-medium text-stone-900">{h}</p><p className="text-sm text-stone-600 leading-relaxed mt-1">{t}</p></li>)}
          </ul>
        </div>
      </section>

      {/* Avantages */}
      <section className="max-w-6xl mx-auto px-4 pt-14">
        <h2 className="font-serif text-3xl text-stone-900 text-center">{x.advTitle}</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {x.advs.map(([h, t], i) => { const Icon = ADV_ICONS[i]; return (
            <div key={h} className={box}><span className="w-11 h-11 rounded-full bg-[#f3efe9] grid place-items-center"><Icon size={19} className="text-emerald-900" /></span>
              <p className="font-serif text-xl mt-4">{h}{i === 0 && maxDisc > 0 ? ` · ${L === 'fr' ? 'jusqu’à' : L === 'en' ? 'up to' : 'fino al'} ${maxDisc} %` : ''}</p><p className="text-sm text-stone-600 mt-2 leading-relaxed">{t}</p></div>
          ); })}
        </div>
      </section>

      {/* Badge marchand */}
      <section className="max-w-4xl mx-auto px-4 pt-14 text-center">
        <h2 className="font-serif text-3xl text-stone-900">{tr(BADGE.title)}</h2>
        <p className="text-stone-600 text-sm mt-2">{tr(BADGE.note)}</p>
        <img src="/images/badge-marchand.webp" alt={tr(BADGE.title)} loading="lazy" className="mt-8 w-full h-auto rounded-3xl border border-stone-200" />
      </section>

      {/* Gains */}
      <section id="gains" className="max-w-6xl mx-auto px-4 pt-14 scroll-mt-24">
        <h2 className="font-serif text-3xl text-stone-900 text-center">{x.gainTitle}</h2>
        <p className="text-center text-stone-600 text-sm mt-2 max-w-2xl mx-auto">{x.gainIntro}</p>
        <div className="mt-8 grid lg:grid-cols-2 gap-6 items-start">
          <div className={`${box} space-y-4`}>
            <label className="block text-sm">{x.amount}
              <input type="number" min={0} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={field + ' mt-1'} />
            </label>
            <input type="range" aria-label={x.amount} min={0} max={50000} step={500} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full accent-emerald-900" />
            <label className="block text-sm">{x.resale} : <strong>{resalePct} %</strong>
              <input type="range" min={60} max={110} step={1} value={resalePct} onChange={(e) => setResalePct(Number(e.target.value))} className="w-full accent-emerald-900" />
            </label>
            <label className="block text-sm">{x.turns} : <strong>{turns}</strong>
              <input type="range" min={1} max={12} step={1} value={turns} onChange={(e) => setTurns(Number(e.target.value))} className="w-full accent-emerald-900" />
            </label>
            <dl className="grid grid-cols-2 gap-3">
              {[[x.tier, r.tier?.name ?? x.none], [x.disc, `${r.discountPct} %`], [x.value, eur(r.publicValue)], [x.save, eur(r.saving)]].map(([k, v]) => (
                <div key={k} className="rounded-2xl bg-[#f8f6f0] p-3"><dt className="text-xs text-stone-500">{k}</dt><dd className="font-serif text-xl">{v}</dd></div>
              ))}
            </dl>
            {r.nextTier && <p className="text-sm text-emerald-900">{x.next.replace('{x}', eur(r.missingForNext ?? 0)).replace('{n}', r.nextTier.name)}</p>}
          </div>
          <div className="space-y-4">
            <div className="rounded-3xl bg-[#071b12] text-[#f4e7c3] p-6">
              <dl className="grid grid-cols-2 gap-4">
                {[[x.resaleValue, eur(resaleValue)], [x.gross, eur(gross)], [x.grossPct, `${grossPct.toFixed(1).replace('.', ',')} %`], [x.year, eur(gross * turns)]].map(([k, v], i) => (
                  <div key={k}><dt className="text-xs text-white/60">{k}</dt><dd className={`font-serif ${i === 3 ? 'text-4xl text-[#e8cf9f]' : 'text-2xl'} ${gross < 0 && i > 0 ? 'text-red-300' : ''}`}>{v}</dd></div>
                ))}
              </dl>
              <p className="text-[11px] text-white/55 mt-5 leading-relaxed">{x.note}</p>
            </div>
            <div className={box}>
              <h3 className="font-serif text-xl">{x.riskTitle}</h3>
              <ul className="mt-3 space-y-2 text-sm text-stone-600 list-disc pl-5">{x.risks.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* Étapes */}
      <section className="max-w-6xl mx-auto px-4 pt-14">
        <h2 className="font-serif text-3xl text-stone-900 text-center">{x.stepsTitle}</h2>
        <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {x.steps.map(([h, t], i) => <li key={h} className={box}><span className="font-serif text-4xl text-[#c9a86a]">{i + 1}</span><p className="font-medium mt-2">{h}</p><p className="text-sm text-stone-600 mt-1">{t}</p></li>)}
        </ol>
      </section>

      {/* Formulaire */}
      <section id="candidature" className="max-w-4xl mx-auto px-4 py-14 scroll-mt-24">
        <div className={box + ' sm:p-10'}>
          <h2 className="font-serif text-3xl text-stone-900">{x.apply}</h2>
          <p className="text-sm text-stone-600 mt-2">{x.applyIntro}</p>
          {state === 'ok' ? <p role="status" className="mt-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 p-5">{x.ok}</p> : (
            <form onSubmit={send} className="mt-8 space-y-9">
              <Group title={x.s1}>
                <div className="grid sm:grid-cols-2 gap-3">
                  {text('company')}{text('contact_name')}{text('email', { type: 'email' })}{text('phone', { type: 'tel' })}
                </div>
                {text('address')}
                <div className="grid sm:grid-cols-2 gap-3">{text('city')}{text('country')}</div>
                <div className="grid sm:grid-cols-2 gap-3">{select('legal_status', x.legal_status, OPT.legal_status)}{text('registration_no', { required: false })}</div>
              </Group>
              <Group title={x.s2}>
                <label className="block text-sm text-stone-700">{x.zone} *<textarea name="zone" required rows={2} className={field + ' mt-1'} /></label>
                {checks('markets', x.markets, OPT.markets)}
                {checks('segments', x.segments, OPT.segments)}
                {select('monthly_volume', x.monthly_volume, OPT.monthly_volume)}
              </Group>
              <Group title={x.s3}>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block text-sm text-stone-700">{x.investment} *
                    <input type="number" min={0} required value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className={field + ' mt-1'} />
                  </label>
                  {select('financing', x.financing, OPT.financing)}
                  {select('team_size', x.team_size, OPT.team_size)}
                  {select('customer_base', x.customer_base, OPT.customer_base)}
                </div>
                {checks('sales_points', x.sales_points, OPT.sales_points)}
                {checks('channels', x.channels, OPT.channels)}
                {select('start_date', x.start_date, OPT.start_date)}
              </Group>
              <Group title={x.s4}>
                <div className="grid sm:grid-cols-2 gap-3">
                  {select('experience', x.experience, OPT.experience)}
                  {select('prior_trade', x.prior_trade, OPT.prior_trade)}
                  {select('level_4c', x.level_4c, OPT.level)}
                  {select('level_lab', x.level_lab, OPT.level)}
                  {select('level_cert', x.level_cert, OPT.level)}
                  <label className="block text-sm text-stone-700">{x.languages} *<input name="languages" required className={field + ' mt-1'} /></label>
                </div>
              </Group>
              <Group title={x.s5}>
                {select('how_found', x.how_found, OPT.how_found)}
                <label className="block text-sm text-stone-700">{x.message} *<textarea name="message" required rows={5} className={field + ' mt-1'} /></label>
              </Group>
              <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <label className="flex gap-2 text-sm"><input type="checkbox" required className="mt-0.5 accent-emerald-900" /> {x.consent}</label>
              {state === 'err' && <p role="alert" className="text-sm text-red-700">{x.err}</p>}
              <button disabled={state === 'busy'} className="w-full sm:w-auto bg-emerald-900 text-white rounded-full px-10 py-3.5 text-xs uppercase tracking-widest hover:bg-emerald-800 disabled:opacity-50">{state === 'busy' ? x.sending : x.send}</button>
            </form>
          )}
        </div>
        <div className="mt-8 text-xs text-stone-500">
          <p className="font-medium text-stone-600 mb-1">{x.srcTitle}</p>
          <ul className="space-y-1">{SOURCES.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-stone-800">{t}</a></li>)}</ul>
        </div>
      </section>
    </div>
  );
}
