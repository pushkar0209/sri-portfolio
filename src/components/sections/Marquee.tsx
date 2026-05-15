import React from 'react';

interface MarqueeProps {
  text: string;
  rotation?: string;
  isFooter?: boolean;
}

export const Marquee: React.FC<MarqueeProps> = ({ text, rotation = 'rotate(-2deg)', isFooter = false }) => {
  const containerClass = isFooter ? 'marquee-container marquee-footer' : 'marquee-container';
  const contentClass = isFooter ? 'marquee-content marquee-reverse' : 'marquee-content';
  const inlineStyle = isFooter ? {} : { transform: rotation, marginTop: '2rem' };

  return (
    <div className={containerClass} style={inlineStyle}>
      <div className={contentClass}>
        {text} • {text} • 
      </div>
      <div className={contentClass}>
        {text} • {text} • 
      </div>
    </div>
  );
};
