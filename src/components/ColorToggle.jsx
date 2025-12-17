import React, { useState } from 'react';

const ColorToggle = () => {
  const [isRed, setIsRed] = useState(true);

  const toggleColor = () => {
    setIsRed(prev => !prev);
  };

  const divStyle = {
    backgroundColor: isRed ? 'red' : 'blue',
    color: 'white',
    padding: '1rem',
    borderRadius: '8px',
    textAlign: 'center',
    marginTop: '1rem'
  };

  return (
    <div>
      <button onClick={toggleColor}>
        Toggle Color
      </button>
      <div style={divStyle}>
        This div changes color!
      </div>
    </div>
  );
};

export default ColorToggle;
