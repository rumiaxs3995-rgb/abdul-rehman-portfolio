import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap } from 'lucide-react';
import { ABOUT_CONTENT, PROFILE } from '../../data/portfolioData';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

interface AboutProps {
  reducedMotion: boolean;
}

export const About: React.FC<AboutProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(frameRef.current, {
        x: -28,
        opacity: 0,
        scale: 0.97,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          fastScrollEnd: true,
          toggleActions: 'play none none reverse',
        },
      });

      gsap.from('.about-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.045,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 90%',
          fastScrollEnd: true,
          toggleActions: 'play none none reverse',
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 8, ry: nx * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  return (
    <section id="about" ref={sectionRef} className="about-section" aria-label="About Abdul Rehman">
      <div className="container about-grid">
        {/* Reference-matched framed portrait card with radial studio illumination */}
        <div
          ref={frameRef}
          className="about-portrait-wrap"
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
        >
          <div className="about-portrait-aura" aria-hidden="true" />
          <div
            className="about-portrait-card"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="about-portrait-backdrop" aria-hidden="true" />
            <img
              src="/images/portrait/abdur-suit-original.jpg"
              alt="Abdul Rehman in black suit — Computer Science Student and Developer"
              className="about-portrait-img"
              loading="lazy"
            />
            <div className="about-status-bar">
              <span className="about-status-left">
                <span className="about-status-dot" aria-hidden="true" />
                {PROFILE.shortAvailability}
              </span>
              <span className="about-status-year">{PROFILE.year}</span>
            </div>
          </div>
        </div>

        {/* Right Profile & Information Cards */}
        <div ref={contentRef} className="about-content">
          <div className="about-reveal">
            <span className="section-pill">{ABOUT_CONTENT.badge}</span>
          </div>

          <h2 className="section-heading about-heading about-reveal">
            {ABOUT_CONTENT.headingPrefix}
            <br />
            {ABOUT_CONTENT.headingName}
          </h2>

          <div className="about-bio about-reveal">
            {ABOUT_CONTENT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="about-highlights-grid">
            {ABOUT_CONTENT.highlights.map((item) => (
              <div key={item.label} className="studio-card about-highlight-card about-reveal">
                <div className="about-highlight-title">{item.title}</div>
                <div className="about-highlight-label">{item.label}</div>
              </div>
            ))}
          </div>

          {/* Integrated Educational Journey matching reference cadence */}
          <div id="education" className="studio-card about-education-card about-reveal">
            <div className="about-edu-header">
              <div className="about-edu-icon" aria-hidden="true">
                <GraduationCap size={18} />
              </div>
              <div>
                <div className="about-edu-eyebrow">// EDUCATIONAL JOURNEY</div>
                <h3 className="about-edu-degree">{PROFILE.education.degree}</h3>
                <p className="about-edu-school">
                  {PROFILE.education.institution} · {PROFILE.education.statusDetail}
                </p>
              </div>
              <span className="about-edu-badge">{PROFILE.education.status}</span>
            </div>

            <div className="about-edu-focus">
              {PROFILE.education.academicFocus.map((topic) => (
                <span key={topic} className="about-edu-tag">
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
