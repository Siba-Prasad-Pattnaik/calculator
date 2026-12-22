export function formatResult(result: number): string {
  if (result === Infinity || result === -Infinity || isNaN(result)) {
    return 'Error';
  }
  
  // Round to prevent floating point precision issues
  const rounded = Math.round(result * 1e12) / 1e12;
  
  // Format with proper decimal handling
  const str = rounded.toString();
  
  // Remove unnecessary trailing zeros
  if (str.includes('.')) {
    return str.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  }
  
  return str;
}

export function truncateToMaxDigits(value: string, maxDigits: number = 15): string {
  if (value.length <= maxDigits) {
    return value;
  }
  
  // If it has a decimal point
  if (value.includes('.')) {
    const [integer, decimal] = value.split('.');
    if (integer.length >= maxDigits) {
      return integer.slice(0, maxDigits);
    }
    const remaining = maxDigits - integer.length;
    return `${integer}.${decimal.slice(0, remaining)}`;
  }
  
  return value.slice(0, maxDigits);
}