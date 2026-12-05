import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HERO_ACTIONS, NAV_LINKS, PROFILE } from '../../data/portfolioData';
import './Navbar.css';

interface NavbarProps {
  ready: boolean;
  onNavigate: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ ready, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollPct(Math.min(100, Math.max(0, (y / maxScroll) * 100)));

      const offsets = NAV_LINKS.map((link) => {
        const el = document.querySelector(link.href);
        if (!el) return { href: link.href, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { href: link.href, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].href);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${
        ready ? 'navbar--ready' : ''
      }`}
    >
      <div
        className="navbar-progress-line"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <div className="navbar-inner container">
        <a
          href="#home"
          className="navbar-brand"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label="Abdul Rehman — Back to top"
        >
          {PROFILE.brandMark}
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`navbar-link ${activeId === link.href ? 'is-active' : ''}`}
              style={{ transitionDelay: `${idx * 35}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="navbar-cta"
          >
            {HERO_ACTIONS.navCta}
          </a>

          <button
            type="button"
            className="navbar-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <nav className="navbar-mobile-links">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`navbar-mobile-link ${activeId === link.href ? 'is-active' : ''}`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="navbar-mobile-cta"
            >
              {HERO_ACTIONS.secondaryCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
