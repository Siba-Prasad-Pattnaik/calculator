import { CalculatorResult } from '../types/calculator';
import { 
  MAX_DECIMAL_PLACES, 
  MAX_SIGNIFICANT_DIGITS, 
  ERROR_MESSAGE 
} from '../constants/calculator';
import Decimal from 'decimal.js-light';

// Configure decimal.js-light for calculator precision
Decimal.set({ precision: 12, rounding: Decimal.ROUND_HALF_UP });

/**
 * Format a numeric result string according to calculator display rules
 * 
 * Rules:
 * 1. Maximum 10 decimal places
 * 2. Maximum 12 significant digits
 * 3. Scientific notation converted to plain decimal when representable (e.g., 1e-7 → '0.0000001')
 * 4. Trailing zeros stripped after decimal point
 * 5. '-0' normalized to '0'
 * 6. If result exceeds display width or safe range, returns error
 */
export function formatResult(result: string): CalculatorResult {
  // Handle error case first
  if (result === ERROR_MESSAGE) {
    return { value: '0', error: ERROR_MESSAGE };
  }

  // Handle Infinity or NaN
  if (result === 'Infinity' || result === '-Infinity' || result === 'NaN') {
    return { value: '0', error: ERROR_MESSAGE };
  }

  try {
    // Handle scientific notation
    let formatted = convertScientificNotation(result);
    
    // Normalize -0 to 0
    if (formatted === '-0') {
      formatted = '0';
    }
    
    // Parse the number for validation
    const num = new Decimal(formatted);
    if (num.isNaN()) {
      return { value: '0', error: ERROR_MESSAGE };
    }
    
    // Check if number is within safe range
    if (!isWithinSafeRange(num)) {
      return { value: '0', error: ERROR_MESSAGE };
    }
    
    // Apply precision rules
    formatted = applyPrecisionRules(formatted, num);
    
    // Apply display length constraints
    formatted = applyDisplayConstraints(formatted);
    
    return { value: formatted, error: null };
  } catch (error) {
    return { value: '0', error: ERROR_MESSAGE };
  }
}

/**
 * Convert scientific notation to plain decimal when representable
 * Example: '1e-7' → '0.0000001', '1e+12' → '1000000000000'
 * Returns original string if conversion is not practical or would exceed constraints
 */
function convertScientificNotation(value: string): string {
  // Check if it's scientific notation
  const sciMatch = value.match(/^([+-]?\d+(?:\.\d+)?)[eE]([+-]?\d+)$/);
  if (!sciMatch) {
    return value;
  }
  
  const coefficient = sciMatch[1];
  const exponent = parseInt(sciMatch[2], 10);
  
  // For small exponents where we can reasonably convert to decimal
  if (exponent >= -10 && exponent <= 12) {
    // Convert using Decimal for accuracy
    try {
      const num = new Decimal(value);
      const decimalStr = num.toFixed(Math.max(0, -exponent));
      
      // Check if converted string is reasonable length
      if (decimalStr.length <= 30) {
        return stripTrailingZeros(decimalStr);
      }
    } catch {
      // Fall back to manual conversion if Decimal fails
    }
    
    // Manual conversion fallback
    if (exponent >= 0) {
      // Positive exponent: move decimal right
      const [integerPart, decimalPart = ''] = coefficient.split('.');
      const totalDigits = decimalPart.length;
      
      if (exponent <= totalDigits) {
        // Insert decimal point at new position
        const newDecimal = decimalPart.slice(0, exponent);
        const remaining = decimalPart.slice(exponent);
        if (remaining.length > 0) {
          return `${integerPart}${newDecimal}.${remaining}`;
        } else {
          return `${integerPart}${newDecimal}`;
        }
      } else {
        // Add zeros
        const zerosNeeded = exponent - totalDigits;
        return `${integerPart}${decimalPart}${'0'.repeat(zerosNeeded)}`;
      }
    } else {
      // Negative exponent: move decimal left
      const absExponent = Math.abs(exponent);
      const numStr = coefficient.replace('.', '');
      const totalLength = numStr.length;
      
      if (absExponent < totalLength) {
        // Insert decimal at appropriate position
        const position = totalLength - absExponent;
        const leftPart = numStr.slice(0, position);
        const rightPart = numStr.slice(position);
        return `0.${'0'.repeat(Math.max(0, absExponent - leftPart.length))}${leftPart}${rightPart}`;
      } else {
        // Need leading zeros
        const zerosNeeded = absExponent - totalLength + 1;
        return `0.${'0'.repeat(zerosNeeded)}${numStr}`;
      }
    }
  }
  
  // Return original if conversion would be impractical
  return value;
}

/**
 * Check if a Decimal number is within safe range
 */
function isWithinSafeRange(num: Decimal): boolean {
  try {
    // Check for extremely large or small numbers
    const absNum = num.abs();
    
    // Using 1e12 as safe range as defined in constants
    if (absNum.greaterThan(1e12)) {
      return false;
    }
    
    // Check if it's too small (close to zero but not zero)
    if (!absNum.isZero() && absNum.lessThan(1e-12)) {
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
}

/**
 * Apply precision rules: max 10 decimals, max 12 significant digits
 */
function applyPrecisionRules(value: string, num: Decimal): string {
  let result = value;
  
  // Count decimal places
  const decimalMatch = result.match(/\.(\d+)/);
  if (decimalMatch) {
    const decimalDigits = decimalMatch[1];
    if (decimalDigits.length > MAX_DECIMAL_PLACES) {
      // Round to max decimal places
      result = num.toDecimalPlaces(MAX_DECIMAL_PLACES).toString();
    }
  }
  
  // Count significant digits
  const sigDigits = countSignificantDigits(result);
  if (sigDigits > MAX_SIGNIFICANT_DIGITS) {
    // Round to max significant digits
    result = num.toPrecision(MAX_SIGNIFICANT_DIGITS, Decimal.ROUND_HALF_UP);
  }
  
  // Strip trailing zeros after decimal point
  result = stripTrailingZeros(result);
  
  return result;
}

/**
 * Count significant digits in a number string
 */
function countSignificantDigits(value: string): number {
  // Remove sign
  const clean = value.replace(/^[+-]/, '');
  
  if (!clean.includes('.')) {
    // Integer: remove leading zeros
    const digits = clean.replace(/^0+/, '');
    return digits.length || (value.includes('0') ? 1 : 0);
  }
  
  // Has decimal point
  const [integerPart, decimalPart = ''] = clean.split('.');
  
  // For numbers >= 1: count all non-zero digits in integer part + all digits in decimal part
  if (integerPart !== '0' && integerPart !== '') {
    const intDigits = integerPart.replace(/^0+/, '').length;
    return intDigits + decimalPart.length;
  }
  
  // For numbers < 1: count non-zero digits after leading zeros in decimal part
  const nonZeroMatch = decimalPart.match(/^0*([1-9]\d*)/);
  if (nonZeroMatch) {
    return nonZeroMatch[1].length;
  }
  
  // All zeros (like 0.0)
  return value.includes('0') ? 1 : 0;
}

/**
 * Strip trailing zeros after decimal point
 */
function stripTrailingZeros(value: string): string {
  if (!value.includes('.')) {
    return value;
  }
  
  // Remove trailing zeros after decimal
  let result = value.replace(/(\.\d*?)0+$/, '$1');
  
  // If decimal point is followed by nothing or only zeros, remove the decimal point
  result = result.replace(/\.$/, '').replace(/\.0+$/, '');
  
  return result;
}

/**
 * Apply display constraints (max length)
 */
function applyDisplayConstraints(value: string): string {
  // Maximum display length is 15 characters
  const MAX_DISPLAY_LENGTH = 15;
  
  if (value.length <= MAX_DISPLAY_LENGTH) {
    return value;
  }
  
  // If it's too long, try scientific notation
  try {
    const num = new Decimal(value);
    // Format with limited precision to fit display
    const sci = num.toExponential(6);
    if (sci.length <= MAX_DISPLAY_LENGTH) {
      return sci;
    }
    
    // Try with fewer decimal places
    const sci2 = num.toExponential(4);
    if (sci2.length <= MAX_DISPLAY_LENGTH) {
      return sci2;
    }
    
    // Last resort: use error
    return '0';
  } catch {
    // If we can't convert, return error
    return '0';
  }
}