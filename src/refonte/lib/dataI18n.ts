/** Traductions d'affichage (EN / IT) des données de l'accueil. Les valeurs internes françaises
 *  de data.ts ('Ovale', 'Ronde'…) restent la référence pour les filtres et les dessins de pierres. */
type L = 'fr' | 'en' | 'it';

export const shapesI18n: Record<'en' | 'it', { name: string; desc: string; best: string }[]> = {
  en: [
    { name: 'Round', desc: '58 facets, maximum sparkle. The absolute classic of fine jewellery.', best: 'Timeless solitaire' },
    { name: 'Oval', desc: 'Elongates the finger and catches the light with incomparable softness.', best: 'Engagement ring' },
    { name: 'Cushion', desc: 'Softened outlines, an old-world fire, a very “vintage” charm.', best: 'Romantic creations' },
    { name: 'Pear', desc: 'A drop of light, asymmetric and delightfully sculptural.', best: 'Pendants & earrings' },
    { name: 'Emerald', desc: 'The step cut reveals a limpid, graphic depth.', best: 'Architectural elegance' },
    { name: 'Princess', desc: 'The sharp geometry of an ultra-brilliant, contemporary square.', best: 'Modern design' },
    { name: 'Radiant', desc: 'The sparkle of the round, the line of the emerald: the best of both worlds.', best: 'Larger stones' },
    { name: 'Marquise', desc: 'Born for the court of Louis XV, it maximises the illusion of size.', best: 'Majestic pieces' },
  ],
  it: [
    { name: 'Tondo', desc: '58 sfaccettature, il massimo della brillantezza. Il classico assoluto dell’alta gioielleria.', best: 'Solitario senza tempo' },
    { name: 'Ovale', desc: 'Allunga il dito e cattura la luce con una dolcezza incomparabile.', best: 'Anello di fidanzamento' },
    { name: 'Cuscino', desc: 'Contorni morbidi, un fuoco antico, un fascino molto “vintage”.', best: 'Creazioni romantiche' },
    { name: 'Goccia', desc: 'Una goccia di luce, asimmetrica e deliziosamente scultorea.', best: 'Ciondoli e orecchini' },
    { name: 'Smeraldo', desc: 'Il taglio a gradini rivela una profondità limpida e grafica.', best: 'Eleganza architettonica' },
    { name: 'Principessa', desc: 'La geometria netta di un quadrato ultra-brillante e contemporaneo.', best: 'Design moderno' },
    { name: 'Radiante', desc: 'La brillantezza del tondo, la linea dello smeraldo: il meglio dei due mondi.', best: 'Pietre grandi' },
    { name: 'Marquise', desc: 'Nata per la corte di Luigi XV, massimizza l’illusione di grandezza.', best: 'Pezzi maestosi' },
  ],
};

export const fancyColorsI18n: Record<'en' | 'it', { name: string; desc: string; detail: string }[]> = {
  en: [
    { name: 'Yellows', desc: 'A sun captured in the stone. Vivid HPHT yellows are the House’s luminous signature.', detail: 'Fancy Light → Fancy Vivid intensities · Oval, cushion, pear shapes' },
    { name: 'Pinks', desc: 'The most coveted hue. Every DIAM’VERO pink is selected for its rare saturation, without excessive fluorescence.', detail: 'Pink, deep pink, reddish pink · Often in cushion cut' },
    { name: 'Chocolate & Champagne', desc: 'Warm, refined shades between deep cocoa and golden champagne. Perfect in 18K yellow gold.', detail: 'Chocolate, cognac, champagne · Yellow gold settings recommended' },
    { name: 'Blacks', desc: 'Deep black, graphic mystery. A contemporary boldness that sets off platinum and rose gold alike.', detail: 'Natural colour black · Low transparency, strong character' },
    { name: 'Rare greens', desc: 'Among the rarest in the world. A vivid, almost electric green, cut as a pear or oval to maximise its light.', detail: 'Vivid green · Limited availability, stones certified one by one' },
    { name: 'Blues', desc: 'The colour of the great natural diamonds, grown in the laboratory with exceptional saturation.', detail: 'Vivid / deep blue · Marquise and oval highly prized' },
  ],
  it: [
    { name: 'Gialli', desc: 'Un sole catturato nella pietra. I gialli vividi HPHT sono la firma luminosa della Maison.', detail: 'Intensità da Fancy Light a Fancy Vivid · Forme ovale, cuscino, goccia' },
    { name: 'Rosa', desc: 'La tonalità più ambita. Ogni rosa DIAM’VERO è selezionato per la sua rara saturazione, senza fluorescenza eccessiva.', detail: 'Rosa, rosa intenso, rosa rossastro · Spesso a taglio cuscino' },
    { name: 'Cioccolato e Champagne', desc: 'Sfumature calde e raffinate, tra cacao intenso e champagne dorato. Perfette in oro giallo 18K.', detail: 'Cioccolato, cognac, champagne · Montature in oro giallo consigliate' },
    { name: 'Neri', desc: 'Nero profondo, mistero grafico. Un’audacia contemporanea che esalta sia il platino sia l’oro rosa.', detail: 'Nero naturale di colore · Bassa trasparenza, forte carattere' },
    { name: 'Verdi rari', desc: 'Tra i più rari al mondo. Un verde vivido, quasi elettrico, tagliato a goccia o ovale per massimizzarne la luce.', detail: 'Verde vivido · Disponibilità limitata, pietre certificate una a una' },
    { name: 'Blu', desc: 'Il colore dei grandi diamanti naturali, coltivato in laboratorio con una saturazione eccezionale.', detail: 'Blu vivido / blu intenso · Marquise e ovale molto apprezzati' },
  ],
};

const SHAPE_NAMES: Record<string, { en: string; it: string }> = {
  Ronde: { en: 'Round', it: 'Tondo' }, Ovale: { en: 'Oval', it: 'Ovale' }, Coussin: { en: 'Cushion', it: 'Cuscino' },
  Poire: { en: 'Pear', it: 'Goccia' }, 'Émeraude': { en: 'Emerald', it: 'Smeraldo' }, Princesse: { en: 'Princess', it: 'Principessa' },
  Radiant: { en: 'Radiant', it: 'Radiante' }, Marquise: { en: 'Marquise', it: 'Marquise' },
};
const CUT_NAMES: Record<string, { en: string; it: string }> = {
  Excellent: { en: 'Excellent', it: 'Eccellente' }, 'Très bien': { en: 'Very Good', it: 'Molto buono' },
  Bien: { en: 'Good', it: 'Buono' }, Moyen: { en: 'Fair', it: 'Discreto' },
};
const BADGE_NAMES: Record<string, { fr: string; en: string; it: string }> = {
  bestseller: { fr: 'Best-seller', en: 'Best seller', it: 'Più venduto' }, new: { fr: 'Nouveauté', en: 'New', it: 'Novità' },
  last: { fr: 'Fin de stock', en: 'Last pieces', it: 'Ultimi pezzi' },
  Populaire: { fr: 'Populaire', en: 'Popular', it: 'Popolare' }, Nouveau: { fr: 'Nouveau', en: 'New', it: 'Nuovo' },
  Signature: { fr: 'Signature', en: 'Signature', it: 'Signature' }, Rare: { fr: 'Rare', en: 'Rare', it: 'Raro' },
  Audacieux: { fr: 'Audacieux', en: 'Bold', it: 'Audace' }, 'Pièce rare': { fr: 'Pièce rare', en: 'Rare piece', it: 'Pezzo raro' },
  'À partir de 2 ct': { fr: 'À partir de 2 ct', en: 'From 2 ct', it: 'Da 2 ct' },
};

export const shapeName = (lang: L, fr: string) => (lang === 'fr' ? fr : SHAPE_NAMES[fr]?.[lang] ?? fr);
export const cutName = (lang: L, fr: string) => (lang === 'fr' ? fr : CUT_NAMES[fr]?.[lang] ?? fr);
export const badgeName = (lang: L, v: string) => BADGE_NAMES[v]?.[lang] ?? v;
export const colorName = (lang: L, v: string) => (v === 'Colorless' ? (lang === 'en' ? 'Colorless' : 'Incolore') : v);
