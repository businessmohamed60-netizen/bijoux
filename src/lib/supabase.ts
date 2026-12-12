import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Product = {
  id: string
  name: string
  category: string
  shape: string | null
  carat: number | null
  metal: string | null
  price: number
  description: string | null
  image_url: string | null
  certified: boolean
  stock: number
  featured: boolean
  color: string | null
  clarity: string | null
  cut_grade: string | null
  created_at: string
}

export type ProductDraft = Omit<Product, 'id' | 'created_at'>

export const CATEGORIES = ['bague', 'collier', 'boucles', 'bracelet'] as const
export const SHAPES = ['Brillant', 'Ovale', 'Poire', 'Princesse', 'Émeraude', 'Coussin'] as const
export const METALS = ['Or blanc', 'Or jaune', 'Or rose', 'Platine'] as const
export const COLORS = ['D', 'E', 'F', 'G', 'H'] as const
export const CLARITIES = ['FL', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1'] as const
export const CUT_GRADES = ['Excellent', 'Très bonne', 'Bonne'] as const

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}
