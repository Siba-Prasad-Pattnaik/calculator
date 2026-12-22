import { calculate, Operator } from '../utils/arithmetic';
import { truncateToMaxDigits } from '../utils/format';
import { validateInput, validateOperator, sanitizeInput } from '../utils/validation';

export interface CalculatorState {
  displayValue: string;
  previousValue: string | null;
  operator: Operator | null;
  waitingForOperand: boolean;
  error: string | null;
}

export const INITIAL_STATE: CalculatorState = {
  displayValue: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  error: null,
};

export type CalculatorAction =
  | { type: 'INPUT_DIGIT'; payload: string }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'INPUT_OPERATOR'; payload: Operator }
  | { type: 'CLEAR' }
  | { type: 'CLEAR_ENTRY' }
  | { type: 'DELETE_DIGIT' }
  | { type: 'CALCULATE' }
  | { type: 'TOGGLE_SIGN' }
  | { type: 'SQUARE_ROOT' }
  | { type: 'SQUARE' }
  | { type: 'PERCENTAGE' };

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState {
  switch (action.type) {
    case 'INPUT_DIGIT': {
      const { payload: digit } = action;

      if (!validateInput(digit)) {
        return { ...state, error: 'Invalid input' };
      }

      let newDisplayValue = '';

      if (state.waitingForOperand) {
        newDisplayValue = digit;
      } else if (state.displayValue === '0' && digit !== '0') {
        newDisplayValue = digit;
      } else {
        newDisplayValue = state.displayValue + digit;
      }

      // Prevent overflow
      newDisplayValue = truncateToMaxDigits(newDisplayValue);

      return {
        ...state,
        displayValue: newDisplayValue,
        waitingForOperand: false,
        error: null,
      };
    }

    case 'INPUT_DECIMAL': {
      if (state.waitingForOperand) {
        return {
          ...state,
          displayValue: '0.',
          waitingForOperand: false,
          error: null,
        };
      }

      if (state.displayValue.includes('.')) {
        return state;
      }

      const newDisplayValue = state.displayValue + '.';

      return {
        ...state,
        displayValue: truncateToMaxDigits(newDisplayValue),
        error: null,
      };
    }

    case 'INPUT_OPERATOR': {
      const { payload: operator } = action;

      if (!validateOperator(operator)) {
        return { ...state, error: 'Invalid operator' };
      }

      if (state.previousValue === null) {
        return {
          ...state,
          previousValue: state.displayValue,
          operator,
          waitingForOperand: true,
          error: null,
        };
      }

      if (!state.operator) {
        return {
          ...state,
          operator,
          waitingForOperand: true,
          error: null,
        };
      }

      try {
        const result = calculate(
          parseFloat(state.previousValue),
          parseFloat(state.displayValue),
          state.operator
        );

        return {
          ...state,
          displayValue: result.toString(),
          previousValue: result.toString(),
          operator,
          waitingForOperand: true,
          error: null,
        };
      } catch (error) {
        return {
          ...state,
          error: 'Calculation error',
        };
      }
    }

    case 'CLEAR': {
      return INITIAL_STATE;
    }

    case 'CLEAR_ENTRY': {
      return {
        ...state,
        displayValue: '0',
        error: null,
      };
    }

    case 'DELETE_DIGIT': {
      if (state.waitingForOperand) {
        return state;
      }

      if (state.displayValue.length === 1 || state.displayValue === '0') {
        return {
          ...state,
          displayValue: '0',
          error: null,
        };
      }

      const newDisplayValue = state.displayValue.slice(0, -1);

      return {
        ...state,
        displayValue: truncateToMaxDigits(newDisplayValue),
        error: null,
      };
    }

    case 'CALCULATE': {
      if (state.previousValue === null || !state.operator) {
        return state;
      }

      try {
        const result = calculate(
          parseFloat(state.previousValue),
          parseFloat(state.displayValue),
          state.operator
        );

        return {
          ...state,
          displayValue: result.toString(),
          previousValue: null,
          operator: null,
          waitingForOperand: true,
          error: null,
        };
      } catch (error) {
        return {
          ...state,
          error: 'Calculation error',
        };
      }
    }

    case 'TOGGLE_SIGN': {
      if (state.waitingForOperand) {
        return state;
      }

      const currentValue = parseFloat(state.displayValue);
      const newValue = (-currentValue).toString();

      return {
        ...state,
        displayValue: newValue,
        error: null,
      };
    }

    case 'SQUARE_ROOT': {
      if (state.waitingForOperand) {
        return state;
      }

      const currentValue = parseFloat(state.displayValue);

      if (currentValue < 0) {
        return {
          ...state,
          error: 'Invalid square root',
        };
      }

      const newValue = Math.sqrt(currentValue).toString();

      return {
        ...state,
        displayValue: newValue,
        error: null,
      };
    }

    case 'SQUARE': {
      if (state.waitingForOperand) {
        return state;
      }

      const currentValue = parseFloat(state.displayValue);
      const newValue = (currentValue * currentValue).toString();

      return {
        ...state,
        displayValue: newValue,
        error: null,
      };
    }

    case 'PERCENTAGE': {
      if (state.waitingForOperand) {
        return state;
      }

      const currentValue = parseFloat(state.displayValue);
      const newValue = (currentValue / 100).toString();

      return {
        ...state,
        displayValue: newValue,
        error: null,
      };
    }

    default:
      return state;
  }
}