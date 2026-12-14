import type { Diamond } from '@/lib/types';

interface ApiOptions {
  method?: 'GET' | 'POST';
  body?: unknown;
}

export class ApiError extends Error {
  code: string;
  constructor(code: string, message?: string) {
    super(message ?? code);
    this.code = code;
  }
}

async function request<T>(path: string, options: ApiOptions): Promise<T> {
  const res = await fetch(path, {
    method: options.method ?? 'GET',
    headers: options.body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    credentials: 'same-origin',
  });
  if (!res.ok) {
    let code = 'request_failed';
    try {
      const data = await res.json();
      if (data && typeof data.error === 'string') code = data.error;
    } catch {
      // réponse non JSON (page d'erreur serveur)
    }
    throw new ApiError(code);
  }
  return (await res.json()) as T;
}

export function apiGet<T>(path: string): Promise<T> {
  return request<T>(path, { method: 'GET' });
}

export function apiPost<T>(path: string, body: unknown): Promise<T> {
  return request<T>(path, { method: 'POST', body });
}

// En aperçu local (pas de PHP disponible), on lit les données de démonstration.
function offlineMode(): boolean {
  return import.meta.env.DEV;
}

export interface SessionInfo {
  user: { id: number; email: string } | null;
  is_admin?: boolean;
}

export async function fetchDiamonds(order = 'price_eur:asc'): Promise<Diamond[]> {
  if (offlineMode()) {
    const { SEED_DIAMONDS } = await import('@/lib/seedData');
    return sortDiamonds(SEED_DIAMONDS, order);
  }
  return apiGet<Diamond[]>(`/api/index.php?action=diamonds&order=${encodeURIComponent(order)}`);
}

export async function fetchDiamond(stockId: string): Promise<Diamond | null> {
  if (offlineMode()) {
    const { SEED_DIAMONDS } = await import('@/lib/seedData');
    return SEED_DIAMONDS.find((d) => d.stock_id === stockId) ?? null;
  }
  try {
    return await apiGet<Diamond>(`/api/index.php?action=diamond&stock_id=${encodeURIComponent(stockId)}`);
  } catch (e) {
    if (e instanceof ApiError && e.code === 'not_found') return null;
    throw e;
  }
}

function sortDiamonds(diamonds: Diamond[], order: string): Diamond[] {
  const [col, dir] = order.split(':');
  const sorted = [...diamonds].sort((a, b) => {
    if (col === 'price_eur') return a.price_eur - b.price_eur;
    if (col === 'carat') return a.carat - b.carat;
    return String(a.stock_id).localeCompare(String(b.stock_id));
  });
  return dir === 'desc' ? sorted.reverse() : sorted;
}
