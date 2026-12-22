export function validateInput(input: string): boolean {
  // Check for invalid characters - only digits, decimal point, and operators + - * /
  const validCharsRegex = /^[0-9.*\/+-]+$/;
  if (!validCharsRegex.test(input)) {
    return false;
  }
  
  // Check for multiple decimals in a single number
  const decimalCount = (input.match(/\./g) || []).length;
  if (decimalCount > 1) {
    return false;
  }
  
  // Check for operators at start or end (except possibly negative numbers)
  // This is simplified - actual operator validation happens elsewhere
  return true;
}

export function validateOperator(operator: string): boolean {
  const validOperators = ['+', '-', '*', '/'];
  return validOperators.includes(operator);
}

export function sanitizeInput(input: string): string {
  // Remove any whitespace
  return input.replace(/\s/g, '');
}