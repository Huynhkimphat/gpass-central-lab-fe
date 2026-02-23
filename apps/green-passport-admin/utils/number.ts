export const formatCurrency = (
  amount: number = 0,
  decimalPlaces?: number,
  currency?: string
) => {
  return `${formatNumber(amount, decimalPlaces)} ${currency}`.trim();
};

export const formatNumber = (number: number = 0, decimalPlaces = 0) => {
  return new Intl.NumberFormat('th-TH', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(number);
};

export const kgToTon = (kg: number = 0, decimalPlaces = 1) => {
  return formatNumber(kg / 1000, decimalPlaces);
};

export const getRandomInRange = ([min, max]: [number, number], step: number = 1) => {
  const range = max - min;
  const randomOffset = Math.floor(Math.random() * (range / step + 1)) * step;
  return min + randomOffset;
};

export function formatFileSize(bytes?: number): string {
  if (!bytes) return 'Unknown';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
