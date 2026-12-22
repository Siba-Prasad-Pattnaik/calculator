import React from 'react';
import './styles/global.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Calculator</h1>
        <p>A basic calculator built with React</p>
      </header>
      <main className="app-main">
        <div className="calculator-container">
          <div className="calculator-display">
            <div className="display-value">0</div>
          </div>
          <div className="calculator-buttons">
            <div className="button-row">
              <button className="calc-btn">7</button>
              <button className="calc-btn">8</button>
              <button className="calc-btn">9</button>
              <button className="calc-btn operator">÷</button>
            </div>
            <div className="button-row">
              <button className="calc-btn">4</button>
              <button className="calc-btn">5</button>
              <button className="calc-btn">6</button>
              <button className="calc-btn operator">×</button>
            </div>
            <div className="button-row">
              <button className="calc-btn">1</button>
              <button className="calc-btn">2</button>
              <button className="calc-btn">3</button>
              <button className="calc-btn operator">-</button>
            </div>
            <div className="button-row">
              <button className="calc-btn">0</button>
              <button className="calc-btn">.</button>
              <button className="calc-btn equals">=</button>
              <button className="calc-btn operator">+</button>
            </div>
            <div className="button-row">
              <button className="calc-btn clear">C</button>
              <button className="calc-btn clear">CE</button>
              <button className="calc-btn">±</button>
              <button className="calc-btn">%</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;