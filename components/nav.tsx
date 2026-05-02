'use client';

import React from 'react';
import { KleosLogo, Icon } from './icons';

interface NavProps {
  onAnalyze: () => void;
}

export function Nav({ onAnalyze }: NavProps) {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="logo" href="#hero">
          <KleosLogo size={28} />
          <span>Kleos</span>
        </a>
        <div className="nav-links">
          <a href="#why">Product</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#pricing">Pricing</a>
          <a href="#sample-report">Demo</a>
        </div>
        <button className="btn btn-primary" onClick={onAnalyze}>
          Run free audit <Icon name="arrow" size={14} />
        </button>
      </div>
    </nav>
  );
}
