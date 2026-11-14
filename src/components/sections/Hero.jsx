import { ArrowDown, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { profile } from '../../data/profile';
import { portfolio } from '../../data/portfolioContent.js';

export default function Hero() {
  return (
    <header id="home" className="hero">
      <div className="hero-meta">
        <p><MapPin size={14} aria-hidden="true" />{profile.location}</p>
        <p className="availability"><span aria-hidden="true" />{portfolio.site.availability}</p>
      </div>
      <p className="eyebrow">{portfolio.hero.eyebrow}</p>
      <h1>{profile.name}<span className="name-period" aria-hidden="true">.</span></h1>
      <p className="hero-role">{profile.title} <span>&amp; IT student.</span></p>
      <p className="hero-summary">{portfolio.hero.summary}</p>
      <div className="hero-actions">
        <a className="btn btn-accent" href="#projects">View my work <ArrowDown size={16} aria-hidden="true" /></a>
        <a className="text-link" href={profile.resume} download>Resume <Download size={16} aria-hidden="true" /></a>
        <a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
    </header>
  );
}
