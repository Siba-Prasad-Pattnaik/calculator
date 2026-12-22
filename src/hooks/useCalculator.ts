import { useReducer, useCallback } from 'react';
import { calculate, Operator } from '../utils/arithmetic';
import { validateInput } from '../utils/validation';
import { formatResult } from '../utils/format';

type CalculatorState = {
  display: string;
  previousValue: string | null;
  operator: Operator | null;
  waitingForNewValue: boolean;
};

type CalculatorAction = 
  | { type: 'INPUT'; payload: string }
  | { type: 'OPERATOR'; payload: Operator }
  | { type: 'EQUALS' }
  | { type: 'CLEAR' }
  | { type: 'DELETE' };

export const INITIAL_STATE: CalculatorState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForNewValue: false,
};

export function calculatorReducer(
  state: CalculatorState,
  action: CalculatorAction
): CalculatorState {
  switch (action.type) {
    case 'INPUT': {
      const input = action.payload;
      
      if (!validateInput(input)) {
        return state;
      }
      
      let newDisplay = state.display;
      
      if (state.display === '0' || state.waitingForNewValue) {
        newDisplay = input;
      } else {
        newDisplay = state.display + input;
      }
      
      // Limit to 15 digits
      if (newDisplay.length > 15) {
        return { ...state, waitingForNewValue: false };
      }
      
      return {
        ...state,
        display: newDisplay,
        waitingForNewValue: false,
      };
    }
    
    case 'OPERATOR': {
      const operator = action.payload;
      
      if (state.previousValue === null) {
        return {
          ...state,
          previousValue: state.display,
          operator,
          waitingForNewValue: true,
        };
      } else if (state.waitingForNewValue) {
        return {
          ...state,
          operator,
        };
      } else {
        try {
          const result = calculate(
            parseFloat(state.previousValue),
            parseFloat(state.display),
            state.operator!
          );
          const formatted = formatResult(result);
          
          return {
            previousValue: formatted,
            display: formatted,
            operator,
            waitingForNewValue: true,
          };
        } catch (error) {
          return {
            ...state,
            display: 'Error',
            previousValue: null,
            operator: null,
            waitingForNewValue: false,
          };
        }
      }
    }
    
    case 'EQUALS': {
      if (state.previousValue === null || state.operator === null) {
        return state;
      }
      
      try {
        const result = calculate(
          parseFloat(state.previousValue),
          parseFloat(state.display),
          state.operator
        );
        const formatted = formatResult(result);
        
        return {
          previousValue: null,
          display: formatted,
          operator: null,
          waitingForNewValue: true,
        };
      } catch (error) {
        return {
          ...state,
          display: 'Error',
          previousValue: null,
          operator: null,
          waitingForNewValue: false,
        };
      }
    }
    
    case 'CLEAR': {
      return INITIAL_STATE;
    }
    
    case 'DELETE': {
      if (state.display === '0' || state.display.length === 1) {
        return { ...state, display: '0' };
      }
      
      return {
        ...state,
        display: state.display.slice(0, -1),
      };
    }
    
    default:
      return state;
  }
}

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, INITIAL_STATE);
  
  const handleInput = useCallback((value: string) => {
    dispatch({ type: 'INPUT', payload: value });
  }, []);
  
  const handleOperator = useCallback((operator: Operator) => {
    dispatch({ type: 'OPERATOR', payload: operator });
  }, []);
  
  const handleEquals = useCallback(() => {
    dispatch({ type: 'EQUALS' });
  }, []);
  
  const handleClear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);
  
  const handleDelete = useCallback(() => {
    dispatch({ type: 'DELETE' });
  }, []);
  
  return {
    state,
    handleInput,
    handleOperator,
    handleEquals,
    handleClear,
    handleDelete,
  };
}