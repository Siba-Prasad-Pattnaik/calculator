import React from 'react';

interface ButtonGridProps {
  onClick: (value: string) => void;
}

export default function ButtonGrid({ onClick }: ButtonGridProps) {
  const buttonValues = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['AC', 'C']
  ];
  
  return (
    <div className="button-grid">
      {buttonValues.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((value) => (
            <button
              key={value}
              className={`button ${value === '=' ? 'equals' : ''} ${['AC', 'C'].includes(value) ? 'clear' : ''}`}
              onClick={() => onClick(value)}
            >
              {value}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
