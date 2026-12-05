import React, { useRef } from 'react';
import { ROOT_MAP_CONTENT } from '../../data/portfolioData';
import { TechIcon } from '../Icons/TechIcons';
import './RootMap.css';


interface RootMapProps {
  reducedMotion: boolean;
}

export const RootMap: React.FC<RootMapProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);


  return (
    <section id="focus" ref={sectionRef} className="rootmap-section" aria-label="Development focus" data-motion-disabled={reducedMotion || undefined}>
      
      <div className="container">
        <div className="rootmap-header">
          <span className="section-pill">{ROOT_MAP_CONTENT.badge}</span>
          <h2 className="section-heading rootmap-heading">{ROOT_MAP_CONTENT.heading}</h2>
          <p className="rootmap-subtitle">{ROOT_MAP_CONTENT.subtitle}</p>
        </div>

        <div className="roadmap-track" aria-hidden="true"><span /></div>
        <div className="rootmap-grid">
          {ROOT_MAP_CONTENT.items.map((item, index) => (
            <article key={item.code} className="rootmap-card" style={{ ['--delay' as string]: `${index * 0.06}s` }}>
              <div className="rootmap-card-glow" aria-hidden="true" />

              <div className="studio-card rootmap-card-inner">
                <div className="rootmap-card-top">
                  <span className="rootmap-code">{item.code}</span>
                  <span className="rootmap-icon" aria-hidden="true">
                    <TechIcon iconKey={item.iconKey} size={15} />
                  </span>
                </div>

                <div className="roadmap-visual" aria-hidden="true"><img src={`/images/roadmap/step-${index + 1}.svg`} alt="" /><span className="roadmap-visual-icon"><TechIcon iconKey={['python','java','html5','sparkles'][index]} size={39}/></span><span className="roadmap-visual-scan" /></div>
                <div className="rootmap-card-body">
                  <h3 className="rootmap-title">{item.title}</h3>
                  <p className="rootmap-desc">{item.description}</p>
                </div>

                <div className="rootmap-card-footer">
                  <span className="rootmap-tag">{item.tag}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
