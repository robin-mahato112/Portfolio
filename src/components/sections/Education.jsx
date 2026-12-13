import { GraduationCap } from 'lucide-react';
import { education } from '../../data/resumeData';
import { portfolio } from '../../data/portfolioContent.js';

export default function Education() {
  return (
    <div id="education">
      <h3 className="credential-label"><GraduationCap aria-hidden="true" size={20} />{portfolio.headings.education}</h3>
      {education.map((item) => (
        <article key={item.degree}>
          <h4>{item.degree}</h4>
          <p>{item.institution} · {item.dates}</p>
          {item.highlights?.map((highlight) => <p key={highlight}>{highlight}</p>)}
        </article>
      ))}
    </div>
  );
}
