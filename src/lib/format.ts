import { money } from '@/lib/currency';

export const formatPrice = money;

export function formatCarat(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} ct`;
}
