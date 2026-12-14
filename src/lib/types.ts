export interface Diamond {
  // Identifiant technique : nombre auto-incrémenté sous MySQL,
  // chaîne dans les données de démonstration locales.
  id: string | number;
  stock_id: string;
  name: string;
  name_en: string | null;
  shape: string;
  carat: number;
  color: string;
  overtone: string | null;
  intensity: string;
  clarity: string;
  cut: string;
  polish: string;
  symmetry: string;
  fluorescence: string;
  certificate_lab: string;
  certificate_number: string;
  measurements: string | null;
  origin: string;
  price_eur: number;
  image_url: string | null;
  image_url_2: string | null;
  description: string | null;
  description_en: string | null;
  status: string;
  badge?: string | null;
  old_price_eur?: number | null;
  images_360?: string[];
}

export interface Filters {
  origin: 'Lab Grown' | 'Natural' | 'all';
  caratsMin: number;
  caratsMax: number;
  shapes: string[];
  colors: string[];
  overtones: string[];
  priceMax: number | null;
  sort: 'featured' | 'price-asc' | 'price-desc' | 'carat-desc';
}

export interface CartItem {
  diamond: Diamond;
  addedAt: number;
}
