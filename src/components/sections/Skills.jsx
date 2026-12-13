import { Code2 } from 'lucide-react';
import { skills } from '../../data/skills';
import { portfolio } from '../../data/portfolioContent.js';

export default function Skills() {
  return (
    <div id="skills">
      <h3 className="credential-label"><Code2 aria-hidden="true" size={20} />{portfolio.headings.skills}</h3>
      {skills.map((group) => <p key={group.title}><strong>{group.title}</strong> {group.items.join(', ')}</p>)}
    </div>
  );
}
