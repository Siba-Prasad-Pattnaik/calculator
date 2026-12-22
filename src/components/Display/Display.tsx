import React from 'react';
import './Display.css';

interface DisplayProps {
  value: string;
  expression?: string;
}

const Display: React.FC<DisplayProps> = ({ value, expression }) => {
  return (
    <div className="display" role="region" aria-label="Calculator display">
      {expression && (
        <div className="display-expression" aria-hidden="true">
          {expression}
        </div>
      )}
      <div 
        className="display-value"
        aria-live="polite"
        aria-label={`Current value: ${value}`}
      >
        {value}
      </div>
    </div>
  );
};

export default Display;