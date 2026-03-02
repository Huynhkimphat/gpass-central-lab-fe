const GAP_NUMBER_LENGTH = 17;

const isFormatted = (gapNumber: string) =>
  /^(\w{2})-(\w{4})-(\w{2})-(\w{3})-(\w{6})$/.test(gapNumber) || gapNumber.includes('-');

export const formatGapNumber = (gapNumber?: string | null) => {
  if (!gapNumber) return '--';

  if (isFormatted(gapNumber)) return gapNumber;

  return gapNumber
    .trim()
    .slice(GAP_NUMBER_LENGTH * -1)
    .padStart(GAP_NUMBER_LENGTH, '0')
    .replace(/^(\w{2})(\w{4})(\w{2})(\w{3})(\w{6})$/, '$1-$2-$3-$4-$5');
};
