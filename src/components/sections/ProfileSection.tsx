import React, { useState, useEffect } from 'react';
import { RetroWindow } from '../RetroWindow';
import { portfolioData } from '../../data/portfolioData';

export const ProfileSection: React.FC = () => {
  const [memory, setMemory] = useState(42);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemory(Math.floor(Math.random() * 40) + 30);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <RetroWindow title="profile.exe" className="col-span-4 rotate-2 overflow-hidden relative">
      {/* Background Image Layer */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: 'url(/p.jpg)' }}
      />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="relative w-full md:w-1/2 group cursor-crosshair">
            <img
              src={portfolioData.personalInfo.profileImage}
              alt="Abstract Profile"
              className="profile-img border-4 border-black transition-all duration-300 group-hover:grayscale"
            />

            {/* AI Bounding Box Overlay */}
            <div className="absolute inset-0 m-4 border-2 border-green-500 opacity-0 group-hover:opacity-100 transition-opacity duration-100 pointer-events-none">
              <div className="absolute -top-3 -left-1 bg-green-500 text-black text-[10px] font-bold font-mono px-1">
                PERSON 99.8%
              </div>
              <div className="absolute top-0 left-0 w-2 h-2 border-t-4 border-l-4 border-green-500"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t-4 border-r-4 border-green-500"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b-4 border-l-4 border-green-500"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b-4 border-r-4 border-green-500"></div>
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-green-500/50"></div>
              <div className="absolute top-0 left-1/2 w-[1px] h-full bg-green-500/50"></div>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex flex-col justify-between py-2">
            <h3 className="specs-title animate-pulse text-red-600">SYS_STATUS: ONLINE</h3>

            <div className="font-mono text-xs mb-2">
              <div>USER: {portfolioData.personalInfo.name.toUpperCase()}</div>
              <div>CLASS: {portfolioData.personalInfo.role.split(' | ')[0]}</div>
            </div>

            <div className="font-mono text-xs mb-1">CPU LOAD:</div>
            <div className="w-full h-4 border-2 border-black bg-gray-200 mb-2 relative">
              <div className="h-full bg-red-500 animate-loading-bar"></div>
            </div>

            <div className="font-mono text-xs mb-1">MEM USAGE: {memory}%</div>
            <div className="w-full h-4 border-2 border-black bg-gray-200">
              <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${memory}%` }}></div>
            </div>
          </div>
        </div>

        <div className="mt-4 border-t-2 border-dashed border-gray-400 pt-2 font-mono text-[10px] leading-tight">
          LOG: INITIALIZING NEURAL PATHWAYS... [OK]<br />
          LOG: LOADING CAFFEINE REPOSITORIES... [OK]<br />
          LOG: AWAITING USER INPUT...
        </div>
      </div>
    </RetroWindow>
  );
};
