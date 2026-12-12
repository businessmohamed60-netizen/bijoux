export function formatPrice(value: number): string {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCarat(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} ct`;
}
