import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';

export const ProjectsSection: React.FC = () => {
  return (
    <div className="col-span-12 brutal-box grid-projects">
      <div className="projects-header">
        <h2 className="text-weird text-5xl">SELECTED WORKS</h2>
      </div>
      
      {portfolioData.projects.map((project) => (
        <motion.div 
          key={project.id}
          whileHover={{ scale: 1.05 }}
          className={`project-card ${project.colorClass}`}
        >
          <div className="project-number">{project.id}</div>
          <img src={project.image} className="project-img" alt={project.title} />
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
          <a href={project.link} className={`project-link ${project.colorClass === 'green' || project.colorClass === 'yellow' ? 'dark' : ''}`}>
            VIEW PROJECT <ExternalLink size={16} />
          </a>
        </motion.div>
      ))}
    </div>
  );
};
