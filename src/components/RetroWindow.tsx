import React from 'react';

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const RetroWindow: React.FC<RetroWindowProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`retro-window ${className}`}>
      <div className="retro-window-header">
        <span>{title}</span>
        <div className="retro-window-buttons">
          <div className="retro-btn"></div>
          <div className="retro-btn"></div>
          <div className="retro-btn"></div>
        </div>
      </div>
      <div className="retro-window-content">
        {children}
      </div>
    </div>
  );
};
