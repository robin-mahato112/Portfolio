import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/projects';
import { portfolio } from '../../data/portfolioContent.js';

export default function Projects() {
  return (
    <section id="projects" className="section projects-section">
      <header className="section-intro">
        <div><p className="eyebrow">{portfolio.headings.projectsEyebrow}</p>
        <h2>{portfolio.headings.projects}</h2></div>
        <span className="section-count">{String(projects.length).padStart(2, '0')} projects</span>
      </header>
      <div className="project-list">
        {projects.map((project, index) => <ProjectCard key={project.title} project={project} index={index} />)}
      </div>
    </section>
  );
}
