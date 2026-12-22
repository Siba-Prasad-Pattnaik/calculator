export interface ButtonGridProps {
  onClick: (value: string) => void;
}

export default function ButtonGrid({ onClick }: ButtonGridProps) {
  const buttonValues = [
    ['7', '8', '9', '/'],
    ['4', '5', '6', '*'],
    ['1', '2', '3', '-'],
    ['0', '.', '=', '+'],
    ['C', 'CE']
  ];

  const handleClick = (value: string) => {
    onClick(value);
  };

  return (
    <div className="button-grid">
      {buttonValues.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((value, colIndex) => (
            <button
              key={`${rowIndex}-${colIndex}`}
              className="calculator-button"
              onClick={() => handleClick(value)}
              data-value={value}
            >
              {value}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}