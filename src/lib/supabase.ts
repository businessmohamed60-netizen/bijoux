import { apiPost } from '@/lib/api';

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
  await apiPost('/api/index.php?action=create_order', payload);
}

export function generateOrderReference(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = '';
  const buf = new Uint32Array(6);
  crypto.getRandomValues(buf);
  for (const n of buf) ref += chars[n % chars.length];
  return `DV-${ref}`;
}
