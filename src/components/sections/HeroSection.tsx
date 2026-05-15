import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const HeroSection: React.FC = () => {
  return (
    <div className="col-span-8 brutal-box yellow">
      <h1 className="title-display glitch" style={{fontSize: 'clamp(2.5rem, 8vw, 6rem)'}} data-text="SOFTWARE & AI">SOFTWARE & AI</h1>
      <h1 className="title-display glitch" style={{fontSize: 'clamp(2.5rem, 8vw, 6rem)'}} data-text="ENGINEER">ENGINEER</h1>
      <h2 className="text-weird mt-4" style={{fontSize: '1.5rem', fontWeight: 'bold'}}>{portfolioData.personalInfo.name} | {portfolioData.personalInfo.role.split(' | ')[0]}</h2>
      
      <p className="font-serif italic text-2xl mt-4 border-l-4 border-black pl-4">
        "{portfolioData.personalInfo.quote}"
      </p>

      <p className="font-mono mt-6 text-sm leading-relaxed whitespace-pre-wrap" style={{maxWidth: '100%'}}>
        {portfolioData.personalInfo.bio}
      </p>

      <div className="mt-8 flex flex-wrap gap-4">
        <a href="#resume" className="btn-brutal" style={{backgroundColor: 'var(--accent-2)', color: 'white'}}>DOWNLOAD RESUME</a>
        <a href="#projects" className="btn-brutal" style={{backgroundColor: 'var(--accent-4)', color: 'black'}}>VIEW PROJECTS</a>
        <a href="#contact" className="btn-brutal">CONTACT ME</a>
        <a href={portfolioData.personalInfo.github} target="_blank" rel="noreferrer" className="btn-brutal" style={{backgroundColor: 'black', color: 'white'}}>GITHUB</a>
        <a href={portfolioData.personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn-brutal" style={{backgroundColor: '#0077B5', color: 'white'}}>LINKEDIN</a>
      </div>
    </div>
  );
};
