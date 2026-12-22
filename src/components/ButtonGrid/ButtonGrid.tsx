import React from 'react';

export interface ButtonGridProps {
  onClick: (value: string) => void;
}

export default function ButtonGrid({ onClick }: ButtonGridProps) {
  const buttonValues = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['C', 'CE', '⌫', '±'],
    ['√', 'x²', '%']
  ];

  const handleClick = (value: string) => {
    onClick(value);
  };

  const getButtonClassName = (value: string): string => {
    if (['/', '*', '-', '+', '=', '±'].includes(value)) {
      return 'btn-operator';
    }
    if (['C', 'CE', '⌫', '√', 'x²', '%'].includes(value)) {
      return 'btn-function';
    }
    return 'btn-digit';
  };

  return (
    <div className="button-grid">
      {buttonValues.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((value) => (
            <button
              key={value}
              className={`btn ${getButtonClassName(value)}`}
              onClick={() => handleClick(value)}
            >
              {value}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}