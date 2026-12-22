import React from 'react';

export interface ButtonGridProps {
  onInput: (value: string) => void;
  onOperator: (operator: string) => void;
  onClear: () => void;
  onEquals: () => void;
  onDecimal: () => void;
}

const ButtonGrid: React.FC<ButtonGridProps> = ({
  onInput,
  onOperator,
  onClear,
  onEquals,
  onDecimal,
}) => {
  const numberButtons = [
    ['7', '8', '9'],
    ['4', '5', '6'],
    ['1', '2', '3'],
    ['0', '.'],
  ];

  const operatorButtons = ['+', '-', '*', '/'];
  const actionButtons = ['C', '=', '+/-', '%'];

  return (
    <div className="button-grid">
      <div className="grid-container">
        <div className="number-grid">
          {numberButtons.flat().map((label) => (
            <button
              key={label}
              className={`button number-button ${label === '0' ? 'button-zero' : ''}`}
              onClick={() => {
                if (label === '.') {
                  onDecimal();
                } else {
                  onInput(label);
                }
              }}
              aria-label={label === '.' ? 'Decimal point' : `Number ${label}`}
            >
              {label}
            </button>
          ))}
        </div>
        
        <div className="operator-grid">
          {operatorButtons.map((op) => (
            <button
              key={op}
              className="button operator-button"
              onClick={() => onOperator(op)}
              aria-label={`Operator ${op}`}
            >
              {op}
            </button>
          ))}
        </div>
        
        <div className="action-grid">
          {actionButtons.map((action) => (
            <button
              key={action}
              className={`button action-button ${action === 'C' ? 'clear-button' : ''} ${action === '=' ? 'equals-button' : ''}`}
              onClick={() => {
                if (action === 'C') {
                  onClear();
                } else if (action === '=') {
                  onEquals();
                }
                // TODO: Implement +/- and % functionality
              }}
              aria-label={
                action === 'C' ? 'Clear' :
                action === '=' ? 'Equals' :
                action === '+/-' ? 'Toggle sign' :
                'Percentage'
              }
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ButtonGrid;