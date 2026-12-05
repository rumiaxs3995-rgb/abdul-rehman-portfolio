import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { FOOTER_CONTENT, PROFILE } from '../../data/portfolioData';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  reducedMotion: boolean;
  onNavigate: (href: string) => void;
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  reducedMotion,
  onNavigate,
  onBackToTop,
}) => {
  const footerRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !footerRef.current || !nameRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        nameRef.current,
        {
          y: 65,
          scale: 0.9,
          opacity: 0.2,
          rotateX: 18,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotateX: 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 88%',
            end: 'bottom 95%',
            scrub: 0.65,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentYear = new Date().getFullYear();

  return (
    <footer ref={footerRef} className="footer-section" aria-label="Footer">
      <div className="container footer-top-grid">
        <div className="footer-meta-col">
          <div className="footer-meta-label">// Software Developer</div>
          <div className="footer-meta-val">Python &amp; Web Development</div>
          <div className="footer-meta-val">AI-Assisted Software Engineering</div>
        </div>

        <div className="footer-meta-col is-center">
          <div className="footer-meta-label">// Status</div>
          <div className="footer-status-green">{PROFILE.shortAvailability}</div>
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#projects');
            }}
            className="footer-meta-link"
          >
            View Work
          </a>
        </div>

        <div className="footer-meta-col is-right">
          <div className="footer-meta-label">// Region</div>
          <div className="footer-meta-val">{PROFILE.shortRegion}</div>
          <div className="footer-meta-val">{currentYear}</div>
        </div>
      </div>

      {/* Oversized Cinematic Display Name Typography matching frame_046 */}
      <div className="footer-oversized-wrap">
        <div ref={nameRef} className="footer-oversized-name" aria-label="Abdul Rehman">
          {PROFILE.firstName} {PROFILE.lastName}
        </div>
      </div>

      <div className="container footer-bottom-bar">
        <div className="footer-copy">
          <span>{FOOTER_CONTENT.tagline}</span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>
            &copy; {currentYear} {PROFILE.fullName}
          </span>
        </div>

        <div className="footer-links">
          <a href={`mailto:${PROFILE.contact.email}`} className="footer-social-link">
            {PROFILE.contact.email}
          </a>
          <a
            href={PROFILE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            WhatsApp
          </a>
          <a
            href={PROFILE.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-social-link"
          >
            Instagram
          </a>
        </div>

        <button
          type="button"
          className="footer-top-btn"
          onClick={onBackToTop}
          aria-label="Back to top"
        >
          <span>{FOOTER_CONTENT.backToTop}</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};
