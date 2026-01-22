export function formatCount(value: number | null | undefined): string {
  if (!value || value === 0) {
    return '0';
  }

  if (value < 1000) {
    return value.toString();
  }

  if (value < 1000000) {
    const thousands = value / 1000;
    const truncated = Math.floor(thousands * 10) / 10;
    const formatted = truncated.toFixed(1);
    return formatted.endsWith('.0') ? formatted.slice(0, -2) + 'K' : formatted + 'K';
  }

  const millions = value / 1000000;
  const truncated = Math.floor(millions * 10) / 10;
  const formatted = truncated.toFixed(1);
  return formatted.endsWith('.0') ? formatted.slice(0, -2) + 'M' : formatted + 'M';
}
