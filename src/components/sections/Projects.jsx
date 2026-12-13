import ProjectCard from '../ui/ProjectCard';
import { featuredProjects } from '../../data/projects';

export default function Projects() {
  return featuredProjects.map((project, index) => (
    <ProjectCard key={project.title} project={project} index={index + 1} />
  ));
}
