import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface OrderItemSnapshot {
  stock_id: string;
  name: string;
  carat: number;
  price_eur: number;
}

export interface OrderPayload {
  reference: string;
  full_name: string;
  email: string;
  phone: string | null;
  message: string | null;
  items: OrderItemSnapshot[];
  total_eur: number;
}

export async function submitOrder(payload: OrderPayload): Promise<void> {
  const { error } = await supabase.from('orders').insert({
    reference: payload.reference,
    full_name: payload.full_name,
    email: payload.email,
    phone: payload.phone,
    message: payload.message,
    items: payload.items,
    total_eur: payload.total_eur,
  });
  if (error) throw error;
}

export function generateOrderReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = '';
  const buf = new Uint32Array(6);
  crypto.getRandomValues(buf);
  for (const n of buf) ref += chars[n % chars.length];
  return `DV-${ref}`;
}
