'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { profile } from '../../data/profile';
import { portfolio } from '../../data/portfolioContent.js';

export default function Contact() {
  const [copyState, setCopyState] = useState('idle');
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopyState('idle'), 4000);
  }

  return (
    <section id="contact" className="section contact-section">
      <p className="eyebrow">{portfolio.headings.contact}</p>
      <h2>{portfolio.contact.headline}</h2>
      <p className="contact-sub">{portfolio.contact.summary}</p>
      <div className="contact-actions">
        <a className="contact-email" href={`mailto:${profile.email}`}><Mail size={21} aria-hidden="true" />{profile.email}</a>
        <button className="icon-button" type="button" onClick={copyEmail} title="Copy email address" aria-label="Copy email address">{copyState === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}</button>
      </div>
      <p className="copy-status" role="status">{copyState === 'copied' ? 'Email copied.' : copyState === 'failed' ? 'Copy unavailable. You can select the email address above.' : ''}</p>
      <div className="contact-links"><a className="text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={15} aria-hidden="true" /></a><a className="text-link" href={profile.resume} download>Resume <ArrowUpRight size={15} aria-hidden="true" /></a></div>
    </section>
  );
}
