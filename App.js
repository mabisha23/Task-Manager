import './App.css';
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Counter App</h1>
        <div style={{ fontSize: '4rem', margin: '1rem 0' }}>{count}</div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button onClick={increment} aria-label="Increment">+</button>
          <button onClick={decrement} aria-label="Decrement">-</button>
        </div>
        <button style={{ marginTop: '1.5rem' }} onClick={reset} aria-label="Reset">Reset</button>
      </header>
    </div>
  );
}

export default App;
