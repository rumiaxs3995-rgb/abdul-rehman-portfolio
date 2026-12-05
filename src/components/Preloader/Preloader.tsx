import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { PRELOADER_CONTENT, PROFILE } from '../../data/portfolioData';
import './Preloader.css';

interface PreloaderProps {
  reducedMotion: boolean;
  onRevealStart: () => void;
  onComplete: () => void;
}

const PRELOAD_ASSETS = ['/images/portrait/turntable/front.png'];

const FIRST_NAME_CHARS = PROFILE.firstName.split('');
const LAST_NAME_CHARS = PROFILE.lastName.split('');

export const Preloader: React.FC<PreloaderProps> = ({
  reducedMotion,
  onRevealStart,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setProgress(100);
      setIsDone(true);
      onRevealStart();
      onComplete();
      return;
    }

    let mounted = true;
    let loadedCount = 0;
    let assetFraction = 0;
    const startTime = performance.now();
    const stageDurationMs = 1550;

    document.body.classList.add('is-locked');

    const preloadOne = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    Promise.all(
      PRELOAD_ASSETS.map((src) =>
        preloadOne(src).then(() => {
          loadedCount += 1;
          assetFraction = loadedCount / PRELOAD_ASSETS.length;
        })
      )
    );

    const ctx = gsap.context(() => {
      gsap.from('.preloader-monogram-ring', {
        scale: 0.72,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
      });

      gsap.from('.preloader-monogram-text', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        delay: 0.12,
        ease: 'power3.out',
      });

      gsap.from('.preloader-char', {
        yPercent: 115,
        opacity: 0,
        duration: 0.62,
        stagger: 0.032,
        delay: 0.48,
        ease: 'power4.out',
      });

      gsap.from('.preloader-role-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        delay: 0.88,
        ease: 'power3.out',
      });
    }, rootRef);

    let rafId = 0;
    let currentDisplay = 0;

    const tick = () => {
      if (!mounted) return;
      const elapsed = performance.now() - startTime;
      const timeFraction = Math.min(1, elapsed / stageDurationMs);
      const target = Math.min(100, (assetFraction * 0.62 + timeFraction * 0.38) * 100);

      currentDisplay += (target - currentDisplay) * 0.24;
      const readyToOpen = elapsed >= stageDurationMs && (assetFraction >= 1 || elapsed > 5000);
      const nextPct = readyToOpen ? 100 : Math.min(99, Math.round(currentDisplay));
      setProgress(nextPct);

      if (readyToOpen) {
        const tl = gsap.timeline({
          onComplete: () => {
            if (!mounted) return;
            document.body.classList.remove('is-locked');
            setIsDone(true);
            onComplete();
          },
        });

        tl.to(stageRef.current, {
          scale: 0.96,
          opacity: 0,
          duration: 0.38,
          ease: 'power3.in',
        })
          .to(
            seamGlowRef.current,
            {
              scaleX: 1,
              opacity: 0.9,
              duration: 0.28,
              ease: 'power2.out',
            },
            '-=0.18'
          )
          .add(() => {
            onRevealStart();
          })
          .to(
            topPanelRef.current,
            {
              yPercent: -102,
              duration: 0.72,
              ease: 'power4.inOut',
            },
            'open'
          )
          .to(
            bottomPanelRef.current,
            {
              yPercent: 102,
              duration: 0.72,
              ease: 'power4.inOut',
            },
            'open'
          )
          .to(
            seamGlowRef.current,
            {
              opacity: 0,
              duration: 0.35,
            },
            'open+=0.15'
          );
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      mounted = false;
      cancelAnimationFrame(rafId);
      ctx.revert();
      document.body.classList.remove('is-locked');
    };
  }, [reducedMotion, onRevealStart, onComplete]);

  if (isDone) return null;

  return (
    <div
      ref={rootRef}
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label={`Loading portfolio ${progress} percent`}
    >
      <div ref={topPanelRef} className="preloader-shutter preloader-shutter--top" aria-hidden="true" />
      <div ref={bottomPanelRef} className="preloader-shutter preloader-shutter--bottom" aria-hidden="true" />
      <div ref={seamGlowRef} className="preloader-seam-glow" aria-hidden="true" />

      <div ref={stageRef} className="preloader-stage">
        <div className="preloader-glow" aria-hidden="true" />

        <div className="preloader-top-bar">
          <span className="preloader-meta">{PRELOADER_CONTENT.topLeft}</span>
          <span className="preloader-meta">{PRELOADER_CONTENT.topRight}</span>
        </div>

        <div className="preloader-center">
          <div className="preloader-monogram" aria-hidden="true">
            <div className="preloader-monogram-ring" />
            <span className="preloader-monogram-text">AR</span>
          </div>

          <h1 className="preloader-name" aria-label={PROFILE.fullName}>
            <span className="preloader-word">
              {FIRST_NAME_CHARS.map((ch, idx) => (
                <span key={`fn-${idx}`} className="preloader-char-wrap">
                  <span className="preloader-char preloader-name-bright">{ch}</span>
                </span>
              ))}
            </span>
            <span className="preloader-space">&nbsp;</span>
            <span className="preloader-word">
              {LAST_NAME_CHARS.map((ch, idx) => (
                <span key={`ln-${idx}`} className="preloader-char-wrap">
                  <span className="preloader-char preloader-name-muted">{ch}</span>
                </span>
              ))}
            </span>
          </h1>

          <p className="preloader-role-reveal preloader-subtitle">
            CREATIVE DEVELOPER &nbsp;·&nbsp; {PRELOADER_CONTENT.subtitle}
          </p>

          <div className="preloader-counter" aria-hidden="true">
            {progress}%
          </div>
        </div>

        <div className="preloader-bottom">
          <div className="preloader-track">
            <div className="preloader-fill" style={{ width: `${progress}%` }} />
          </div>
          <div className="preloader-bottom-labels">
            <span className="preloader-meta">{PRELOADER_CONTENT.bottomLeft}</span>
            <span className="preloader-meta">{PRELOADER_CONTENT.bottomRight}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
