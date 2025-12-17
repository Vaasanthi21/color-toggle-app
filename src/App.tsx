import React from 'react';
import ColorToggle from './components/ColorToggle';

const App = () => {
  return (
    <main style={{ padding: '1rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>Color Toggle Demo</h1>
      <ColorToggle />
    </main>
  );
};

export default App;
