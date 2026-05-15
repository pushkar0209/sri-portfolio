import React, { useState } from 'react';

export const WarningSection: React.FC = () => {
  const [clicked, setClicked] = useState(false);

  return (
    <div className={`col-span-4 brutal-box red ${clicked ? 'shake-hard' : ''}`}>
      <div className="border-4 border-white p-4 text-center">
        <h2 className="text-weird text-4xl text-white mb-2">SYSTEM WARNING</h2>
        <p className="font-mono text-sm text-white font-bold mb-4">
          FATAL CURIOSITY DETECTED.
        </p>
        
        <button 
          onClick={() => setClicked(!clicked)}
          className="bg-black text-red-500 font-bold text-xl px-4 py-2 border-2 border-white hover:bg-white hover:text-red-500 w-full glitch-hover"
        >
          {clicked ? "MAKE IT STOP" : "DO NOT CLICK THIS"}
        </button>
      </div>

      {clicked && (
        <div className="fixed top-0 left-0 w-screen h-screen pointer-events-none z-[9998] mix-blend-difference bg-[url('https://upload.wikimedia.org/wikipedia/commons/a/a2/Static_tv.gif')] opacity-20"></div>
      )}
    </div>
  );
};
