import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Trophy } from 'lucide-react';
import BudgetLab from '../sections/BudgetLab';

export default function ProjectCard({ project, index }) {
  const isBudget = project.title === 'BudgetBrain';
  const isWinner = project.badge?.includes('First place');

  return (
    <article className="project-card">
      <span className="project-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <div className="project-content">
        <div className="project-heading">
          <h3>{project.title}</h3>
          {project.badge && <span className={isWinner ? 'project-type winner' : 'project-type'}>{isWinner && <Trophy size={14} aria-hidden="true" />}{project.badge}</span>}
        </div>
        <p className="project-desc">{project.built}</p>
        <ul className="tech-list" aria-label="Technologies">
          {project.tech.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-actions">
          {project.links.map((link) => <a className="text-link" key={link.href} href={link.href} aria-label={`${link.label} for ${project.title}`} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={15} aria-hidden="true" /></a>)}
          {!project.links.length && <span className="private-project">Private coursework</span>}
        </div>
        <details className="project-details">
          <summary>Engineering notes <ChevronDown size={16} aria-hidden="true" /></summary>
          <ul className="project-scope">{project.scope.map((item) => <li key={item}>{item}</li>)}</ul>
          <p className="project-status">{project.status}</p>
          {isBudget && <figure className="project-screenshot"><Image src="/images/budgetbrain-login.png" alt="BudgetBrain sign-in page with email and password fields" width={1876} height={829} sizes="(min-width: 1440px) 580px, (min-width: 900px) 42vw, 85vw" /><figcaption>BudgetBrain / sign-in interface</figcaption></figure>}
        </details>
        {isBudget && <details className="project-details demo-details"><summary>Try the budget calculator <ChevronDown size={16} aria-hidden="true" /></summary><BudgetLab /></details>}
      </div>
    </article>
  );
}
