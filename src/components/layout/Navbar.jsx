'use client';

import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import { portfolio } from '../../data/portfolioContent.js';

const navItems = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <div className="nav-wrap">
      <nav className="navbar" aria-label="Primary navigation">
        <a className="site-mark" href="#home" onClick={closeMenu} aria-label="Robin Mahato, home">
          <svg width="34" height="34" viewBox="0 0 40 40" fill="none" aria-hidden="true">
            <path d="M5 32C10 17 17 -1 29 6C41 13 23 27 13 22C8 19 17 15 22 22C27 30 27 37 36 29" stroke="currentColor" strokeWidth="4.6" strokeLinecap="round" />
          </svg>
          <strong>{portfolio.site.name}</strong>
        </a>
        <div className="nav-tools"><ThemeToggle /><button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-nav-links"
          title={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button></div>
        <div id="primary-nav-links" className={open ? 'nav-links nav-links-open' : 'nav-links'}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}{item.href === '#contact' && <ArrowUpRight size={16} aria-hidden="true" />}
            </a>
          ))}
        </div>
      </nav>
    </div>
  );
}
