import React from 'react';
import { portfolioData } from '../../data/portfolioData';

const SkillCategory = ({ title, skills, colorClass }: { title: string, skills: string[], colorClass: string }) => (
  <div className={`skill-category ${colorClass}`}>
    <h3 className="skill-category-title">{title}</h3>
    <div className="skill-list">
      {skills.map((skill, index) => (
        <span key={index} className="skill-tag">
          {skill}
        </span>
      ))}
    </div>
  </div>
);

export const SkillsSection: React.FC = () => {
  return (
    <div className="col-span-12 brutal-box">
      <div className="projects-header mb-6">
        <h2 className="text-weird text-5xl">TECHNICAL ARSENAL</h2>
      </div>
      
      <div className="skills-grid">
        <SkillCategory title="LANGUAGES" skills={portfolioData.skills.languages} colorClass="yellow" />
        <SkillCategory title="WEB DEV" skills={portfolioData.skills.web} colorClass="green" />
        <SkillCategory title="AI & ML" skills={portfolioData.skills.ai} colorClass="blue" />
        <SkillCategory title="TOOLS" skills={portfolioData.skills.tools} colorClass="pink" />
        <SkillCategory title="CONCEPTS" skills={portfolioData.skills.concepts} colorClass="white" />
      </div>
    </div>
  );
};
