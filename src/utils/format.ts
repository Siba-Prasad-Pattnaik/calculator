export const formatNumber = (num: number, maxDigits = 15): string => {
  const str = num.toString();
  if (str.length <= maxDigits) return str;
  // Truncate to maxDigits if needed
  return str.slice(0, maxDigits);
};

export const shouldAddDecimal = (current: string): boolean => {
  return !current.includes('.');
};

export const stripLeadingZeros = (str: string): string => {
  return str.replace(/^0+(?!\.)/, '');
};
