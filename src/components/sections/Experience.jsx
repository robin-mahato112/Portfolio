import { experience } from '../../data/resumeData';
import ProjectCard from '../ui/ProjectCard';

export default function Experience() {
  const placement = experience[0];
  if (!placement) return null;
  const [question, ...contributions] = placement.details;
  return (
    <ProjectCard
      id="experience"
      project={{
        title: placement.company,
        badge: placement.role,
        built: question,
        scope: contributions,
        tech: placement.tags,
        status: placement.dates,
        links: [],
      }}
      index={0}
    />
  );
}
