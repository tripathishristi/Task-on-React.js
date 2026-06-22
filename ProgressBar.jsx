import React from 'react';

const ProgressBar = ({ progress }) => {
  // Clamp the progress value between 0 and 100
  const validatedProgress = Math.min(100, Math.max(0, progress));

  const containerStyle = {
    height: '20px',
    width: '100%',
    backgroundColor: '#e0e0de',
    borderRadius: '10px',
    margin: '10px 0',
    overflow: 'hidden'
  };

  const fillerStyle = {
    height: '100%',
    width: `${validatedProgress}%`,
    backgroundColor: '#4caf50',
    borderRadius: 'inherit',
    textAlign: 'right',
    transition: 'width 0.3s ease-in-out'
  };

  const labelStyle = {
    padding: '5px',
    color: 'white',
    fontWeight: 'bold',
    fontSize: '12px'
  };

  return (
    <div style={containerStyle}>
      <div style={fillerStyle}>
        <span style={labelStyle}>{`${validatedProgress}%`}</span>
      </div>
    </div>
  );
};

export default ProgressBar;