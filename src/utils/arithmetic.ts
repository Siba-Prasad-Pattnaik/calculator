export type Operator = '+' | '-' | '*' | '/';

export function add(a: number, b: number): number {
  return a + b;
}

export function subtract(a: number, b: number): number {
  return a - b;
}

export function multiply(a: number, b: number): number {
  return a * b;
}

export function divide(a: number, b: number): number {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

export function calculate(a: number, b: number, operator: Operator): number {
  switch (operator) {
    case '+':
      return add(a, b);
    case '-':
      return subtract(a, b);
    case '*':
      return multiply(a, b);
    case '/':
      return divide(a, b);
    default:
      throw new Error(`Unknown operator: ${operator}`);
  }
}

export function isNumber(value: string): boolean {
  return !isNaN(parseFloat(value)) && isFinite(parseFloat(value));
}

export function formatNumber(num: number): string {
  // Format to display up to 15 digits
  const str = num.toString();
  if (str.length > 15) {
    // Handle overflow by scientific notation for large numbers
    return num.toExponential(12);
  }
  return str;
}