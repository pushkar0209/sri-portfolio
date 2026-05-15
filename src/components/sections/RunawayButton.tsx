import React, { useState } from 'react';

export const RunawayButton: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleHover = () => {
    // Generate random coordinates within a small radius
    const newX = (Math.random() - 0.5) * 300;
    const newY = (Math.random() - 0.5) * 300;
    setPosition({ x: newX, y: newY });
  };

  return (
    <div className="col-span-4 brutal-box bg-white flex flex-col justify-center items-center overflow-visible relative min-h-[250px]">
      <h3 className="font-display text-2xl text-center absolute top-4">THE UNAVAILABLE DEV</h3>
      <p className="font-mono text-xs text-center absolute top-12 px-4">Try to click the button to hire me. I dare you.</p>
      
      <button
        onMouseEnter={handleHover}
        className="btn-brutal bg-black text-white px-8 py-4 z-50 transition-all duration-100"
        style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      >
        HIRE ME
      </button>
    </div>
  );
};
