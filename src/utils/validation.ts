export const validateInput = (input: string): boolean => {
  // Allow digits, decimal point
  return /^[0-9.]*$/.test(input);
};

export const validateNumber = (num: number): boolean => {
  return !isNaN(num) && isFinite(num);
};

export const validateOperator = (op: string): boolean => {
  return ['+', '-', '*', '/'].includes(op);
};
