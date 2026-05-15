import React from 'react';
import { portfolioData } from '../../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <div className="col-span-8 brutal-box pink rotate-1">
      <h2 className="text-weird experience-title">EXPERIENCE</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {portfolioData.experience.map((exp) => (
          <div className="experience-item bg-white text-black p-4 border-4 border-black shadow-[4px_4px_0_black] hover:-translate-y-2 hover:shadow-[8px_8px_0_black] transition-all" key={exp.id}>
            <h3 className="experience-role text-xl font-bold font-display uppercase">{exp.role}</h3>
            <p className="experience-company font-mono text-sm font-bold mt-1 text-red-600">{exp.company}</p>
            <p className="font-mono text-xs mt-1 opacity-80">{exp.period}</p>
            <p className="experience-desc mt-3 text-sm leading-relaxed border-t-2 border-dashed border-gray-400 pt-2">{exp.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
