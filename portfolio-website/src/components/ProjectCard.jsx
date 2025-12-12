import React from 'react';
import Button from './Button';
import '../../styles/ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card" data-aos="fade-up">
      <img src={project.image} alt={project.title} className="project-image" />
      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <a href={project.link} target="_blank" rel="noopener noreferrer">
          <Button primary>View Project</Button>
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;

