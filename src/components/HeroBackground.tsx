import React from 'react';
import Aurora from './Aurora';

export const HeroBackground = () => {
  return (
    <div className="absolute inset-0 z-0 bg-theme-bg">
      <Aurora 
        colorStops={['#541e30', '#3b1522', '#260e16']} 
        amplitude={1.2} 
        blend={0.5} 
      />
    </div>
  );
};
