import { calculate } from '../utils/arithmetic';
import { formatNumber, stripLeadingZeros } from '../utils/format';
import { validateInput, validateNumber, validateOperator } from '../utils/validation';

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: string | null;
  waitingForOperand: boolean;
}

export const INITIAL_STATE: CalculatorState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
};

export type CalculatorAction =
  | { type: 'INPUT_DIGIT'; digit: string }
  | { type: 'INPUT_DECIMAL' }
  | { type: 'INPUT_OPERATOR'; operator: string }
  | { type: 'CLEAR' }
  | { type: 'CLEAR_ENTRY' }
  | { type: 'DELETE' }
  | { type: 'CALCULATE' };

export const calculatorReducer = (
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState => {
  switch (action.type) {
    case 'INPUT_DIGIT': {
      if (state.waitingForOperand) {
        return {
          ...state,
          display: action.digit,
          waitingForOperand: false,
        };
      }
      const newDisplay = state.display === '0' ? action.digit : state.display + action.digit;
      return {
        ...state,
        display: stripLeadingZeros(newDisplay),
      };
    }

    case 'INPUT_DECIMAL': {
      if (state.waitingForOperand) {
        return {
          ...state,
          display: '0.',
          waitingForOperand: false,
        };
      }
      if (!state.display.includes('.')) {
        return {
          ...state,
          display: state.display + '.',
        };
      }
      return state;
    }

    case 'INPUT_OPERATOR': {
      if (state.previousValue === null) {
        return {
          ...state,
          previousValue: parseFloat(state.display),
          operator: action.operator,
          waitingForOperand: true,
        };
      }
      if (state.operator && !state.waitingForOperand) {
        try {
          const result = calculate(state.previousValue, parseFloat(state.display), state.operator);
          return {
            ...state,
            display: formatNumber(result),
            previousValue: result,
            operator: action.operator,
            waitingForOperand: true,
          };
        } catch (error) {
          return {
            ...INITIAL_STATE,
            display: 'Error',
          };
        }
      }
      return {
        ...state,
        operator: action.operator,
        waitingForOperand: true,
      };
    }

    case 'CLEAR':
      return INITIAL_STATE;

    case 'CLEAR_ENTRY':
      return {
        ...state,
        display: '0',
      };

    case 'DELETE': {
      if (state.waitingForOperand || state.display === '0') return state;
      const newDisplay = state.display.length > 1 ? state.display.slice(0, -1) : '0';
      return {
        ...state,
        display: newDisplay,
      };
    }

    case 'CALCULATE': {
      if (state.operator === null || state.previousValue === null) return state;
      try {
        const result = calculate(state.previousValue, parseFloat(state.display), state.operator);
        return {
          ...INITIAL_STATE,
          display: formatNumber(result),
        };
      } catch (error) {
        return {
          ...INITIAL_STATE,
          display: 'Error',
        };
      }
    }

    default:
      return state;
  }
};
