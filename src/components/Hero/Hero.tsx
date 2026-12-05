import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import { HERO_ACTIONS, HERO_PHRASES } from '../../data/portfolioData';
import { Portrait3D } from '../Portrait3D/Portrait3D';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  ready: boolean;
  reducedMotion: boolean;
  onNavigate: (href: string) => void;
}

function getAngleLabel(deg: number): string {
  const norm = ((Math.round(deg) % 360) + 360) % 360;
  if (norm < 22 || norm >= 338) return '0° FRONT';
  if (norm < 68) return '45° RIGHT-FRONT';
  if (norm < 112) return '90° RIGHT-SIDE';
  if (norm < 158) return '135° RIGHT-BACK';
  if (norm < 202) return '180° BACK';
  if (norm < 248) return '225° LEFT-BACK';
  if (norm < 292) return '270° LEFT-SIDE';
  return '315° LEFT-FRONT';
}

export const Hero: React.FC<HeroProps> = ({ ready, reducedMotion, onNavigate }) => {
  const runwayRef = useRef<HTMLElement>(null);
  const introLeftRef = useRef<HTMLDivElement>(null);
  const introRightRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  useEffect(() => {
    if (!ready || reducedMotion) return;
    const ctx=gsap.context(()=>{gsap.from([introLeftRef.current,introRightRef.current],{y:30,opacity:0,duration:.9,stagger:.14,ease:'power3.out'});},runwayRef);
    return ()=>ctx.revert();
  },[ready,reducedMotion]);
  useEffect(()=>{
    if(!runwayRef.current||reducedMotion)return;
    const trigger=ScrollTrigger.create({trigger:runwayRef.current,start:'top top',end:'bottom bottom',onUpdate:self=>setScrollProgress(self.progress),onRefresh:self=>setScrollProgress(self.progress)});
    return ()=>trigger.kill();
  },[reducedMotion]);
  const currentAngle=reducedMotion?0:scrollProgress*360;
  const isRestFront=currentAngle===0||currentAngle===360;
  const activeIndex=Math.min(HERO_PHRASES.length-1,Math.floor(scrollProgress*HERO_PHRASES.length));
  const activePhrase=HERO_PHRASES[activeIndex];
  return (
    <section id="home" ref={runwayRef} className="hero-runway" aria-label="Introduction">
      <div
        className="hero-sticky"
      >
        <div
          className="hero-studio-glow"
          aria-hidden="true"
          style={{
            transform: `translate(-50%, -50%) scale(${1 + Math.sin(scrollProgress * Math.PI) * 0.06})`,
          }}
        />
        <div className="hero-vignette" aria-hidden="true" />

        {/* Central 360° Volumetric Portrait Stage */}
        <div className="hero-portrait-stage">
          <Portrait3D
            angleDeg={currentAngle}
            isRestFront={isRestFront}
            reducedMotion={reducedMotion}
          />
        </div>

        {/* Left & Right Editorial Typography + CTAs */}
        <div className="hero-content container">
          <div ref={introLeftRef} className="hero-left">
            <p className="hero-greeting">
              {HERO_ACTIONS.greetingPrefix}{' '}
              <span className="hero-greeting-name">{HERO_ACTIONS.greetingName}</span>
            </p>

            <div className="hero-phrase-mask" aria-live="polite">
              <h1 key={activeIndex} className="hero-headline">
                <span className="hero-headline-top">{activePhrase.top}</span>
                <span className="hero-headline-bottom">{activePhrase.bottom}</span>
              </h1>
            </div>

            <div className="hero-angle-hud">
              <span className="hero-angle-pill">{getAngleLabel(currentAngle)}</span>
              {!reducedMotion && <span className="hero-scroll-label">SCROLL TO ROTATE <span aria-hidden="true">↕</span></span>}
            </div>
          </div>

          <div ref={introRightRef} className="hero-right">
            <div key={`summary-${activeIndex}`} className="hero-summary-block">
              <span className="hero-eyebrow">{activePhrase.eyebrow}</span>
              <p className="hero-summary">{activePhrase.summary}</p>
            </div>

            <div className="hero-cta-group">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#projects');
                }}
                className="hero-btn-primary magnetic-target"
              >
                {HERO_ACTIONS.primaryCta}
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#contact');
                }}
                className="hero-btn-secondary magnetic-target"
              >
                {HERO_ACTIONS.secondaryCta}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="hero-bottom-bar container">
          <button
            type="button"
            className="hero-scroll-hint"
            onClick={() => onNavigate('#about')}
            aria-label="Scroll down to About section"
          >
            <ArrowDown size={13} />
            <span>{HERO_ACTIONS.scrollHint}</span>
          </button>

          <div className="hero-phase-dots" aria-label="Hero showcase angles">
            {HERO_PHRASES.map((phrase, idx) => (
              <span key={phrase.top + phrase.bottom} aria-hidden="true" className={`hero-phase-dot ${activeIndex === idx ? 'is-active' : ''}`} />
            ))}
          </div>
        </div>

        <div className="hero-scrubber-track" aria-hidden="true">
          <div
            className="hero-scrubber-thumb"
            style={{ height: `${Math.max(18, (currentAngle / 360) * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
};
