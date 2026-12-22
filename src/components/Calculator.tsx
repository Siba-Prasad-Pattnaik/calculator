import { useCalculator } from '../hooks/useCalculator';
import Display from './Display/Display';
import ButtonGrid from './ButtonGrid/ButtonGrid';
import './Calculator.css';

export default function Calculator() {
  const {
    state,
    handleInput,
    handleOperator,
    handleEquals,
    handleClear,
    handleDelete,
  } = useCalculator();
  
  const handleButtonClick = (value: string) => {
    if (/^[0-9.]$/.test(value)) {
      handleInput(value);
    } else if (/^[+\-*/]$/.test(value)) {
      handleOperator(value);
    } else if (value === '=') {
      handleEquals();
    } else if (value === 'AC') {
      handleClear();
    } else if (value === 'C') {
      handleDelete();
    }
  };
  
  return (
    <div className="calculator" role="application" aria-label="Calculator">
      <Display value={state.display} />
      <ButtonGrid 
        onInput={handleInput}
        onOperator={handleOperator}
        onClear={handleClear}
        onEquals={handleEquals}
        onDecimal={() => handleInput('.')}
      />
    </div>
  );
}