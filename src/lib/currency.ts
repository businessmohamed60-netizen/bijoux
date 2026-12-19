import { useSyncExternalStore } from 'react';

/** Tous les prix sont saisis et stockés en USD, puis convertis à l'affichage. */
export const CURRENCIES = ['USD', 'EUR', 'GBP', 'CHF', 'CAD', 'AED', 'SAR', 'MAD', 'TND', 'CNY', 'JPY', 'INR'];

const read = <T,>(k: string, d: T): T => { try { return JSON.parse(localStorage.getItem(k) ?? '') as T; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* stockage bloqué */ } };

let chosen = read('df_currency', 'USD');
let rates = read<Record<string, number>>('df_rates', {});
let version = 0;
const subs = new Set<() => void>();
const emit = () => { version++; subs.forEach((f) => f()); };

let extra: string[] = read('df_extra', []);
const apply = (r: Record<string, number>, e: string[]) => { rates = r; extra = e; write('df_rates', r); write('df_extra', e); emit(); };

// 1) Taux officiels de la BCE via notre serveur  2) à défaut, accès direct à open.er-api.com
fetch('/api/rates.php')
  .then((r) => (r.ok ? r.json() : Promise.reject()))
  .then((d) => apply(d.rates, d.extra ?? []))
  .catch(() => fetch('https://open.er-api.com/v6/latest/USD').then((r) => r.json()).then((d) => d.result === 'success' && apply(d.rates, Object.keys(d.rates))))
  .catch(() => { /* on garde les derniers taux connus, sinon USD */ });

export const usesFallbackSource = () => extra.includes(getCurrency());

export function setCurrency(c: string) { chosen = c; write('df_currency', c); emit(); }
export const getCurrency = () => (chosen === 'USD' || rates[chosen] ? chosen : 'USD');
export const useCurrencyVersion = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => version);

const format = (n: number, currency: string) => new Intl.NumberFormat('fr-FR', { style: 'currency', currency, maximumFractionDigits: 0 }).format(n);
export const formatUSD = (usd: number) => format(usd, 'USD');
export function money(usd: number): string {
  const c = getCurrency();
  return format(c === 'USD' ? usd : usd * rates[c], c);
}
