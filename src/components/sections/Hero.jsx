import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../../data/profile';
import { portfolio } from '../../data/portfolioContent.js';
import Workaround from '../ui/Workaround';

export default function Hero() {
  const { lineOne, accentLine, lineThree, summary } = portfolio.hero;

  return (
    <header id="home" className="hero">
      <div className="introduction">
        <p className="availability">{portfolio.site.availability}</p>
        <h1>{lineOne} <em>{accentLine}</em></h1>
        <p className="hero-summary">{lineThree} {summary}</p>
        <div className="hero-actions">
          <a className="btn btn-accent" href="#projects">See my work <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="text-link" href={profile.resume} download>Resume <Download size={16} aria-hidden="true" /></a>
          <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
      <Workaround />
    </header>
  );
}
