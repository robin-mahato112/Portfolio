import { ArrowUpRight, ChevronDown, Trophy } from 'lucide-react';
import BudgetLab from '../sections/BudgetLab';

export default function ProjectCard({ project, index, id }) {
  const isBudget = project.title === 'BudgetBrain';
  const isWinner = project.badge?.toLowerCase().includes('winner');

  return (
    <article className="project" id={id || project.anchor}>
      <span className="project-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-heading">
        <h3>{project.title}</h3>
        <p className={isWinner ? 'project-type winner' : 'project-type'}>
          {isWinner && <Trophy size={15} aria-hidden="true" />}
          {project.badge}{id === 'experience' && project.status && ` · ${project.status}`}
        </p>
        {isWinner && <p className="project-type">{project.status}</p>}
      </div>
      <div className="project-content">
        <p className="question">{project.built}</p>
        {project.scope?.map((point) => <p className="answer" key={point}>{point}</p>)}
        <ul className="tech-list" aria-label="Technologies">
          {project.tech?.map((item) => <li key={item}>{item}</li>)}
        </ul>
        {project.anchor && project.status && (
          <details className="demo-details">
            <summary aria-label={`Test results for ${project.title}`}>Test results <ChevronDown size={16} aria-hidden="true" /></summary>
            <p className="result-note">{project.status}</p>
          </details>
        )}
        {isBudget && (
          <details className="demo-details">
            <summary>Try the budget calculator <ChevronDown size={16} aria-hidden="true" /></summary>
            <BudgetLab />
          </details>
        )}
      </div>
      <div className="project-actions">
        {project.links.map((link) => (
          <a className="text-link" key={link.href} href={link.href}
            aria-label={`${link.label} for ${project.title}`} target="_blank" rel="noopener noreferrer">
            {link.label}<ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}
