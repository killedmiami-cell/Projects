import React from 'react';
import ProjectCard from '../components/ProjectCard';
import '../../styles/Projects.css';

// Placeholder project data
const projects = [
  {
    id: 1,
    title: 'Project One',
    description: 'A description of project one, highlighting its key features and technologies used.',
    image: 'src/assets/project-placeholder.jpg', // Placeholder image
    link: '#',
  },
  {
    id: 2,
    title: 'Project Two',
    description: 'A description of project two, highlighting its key features and technologies used.',
    image: 'src/assets/project-placeholder.jpg', // Placeholder image
    link: '#',
  },
  {
    id: 3,
    title: 'Project Three',
    description: 'A description of project three, highlighting its key features and technologies used.',
    image: 'src/assets/project-placeholder.jpg', // Placeholder image
    link: '#',
  },
];

const Projects = () => {
  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title" data-aos="fade-down">My Projects</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

