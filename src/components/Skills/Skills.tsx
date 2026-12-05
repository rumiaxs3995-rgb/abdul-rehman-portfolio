import React, { useRef, useState } from 'react';
import { SKILLS_CONTENT, SkillItem } from '../../data/portfolioData';
import { TechIcon } from '../Icons/TechIcons';
import './Skills.css';


interface SkillsProps {
  reducedMotion: boolean;
}

type CategoryFilter = 'all' | 'language' | 'capability';

export const Skills: React.FC<SkillsProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const topRowRef = useRef<HTMLDivElement>(null);
  const bottomRowRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<CategoryFilter>('all');

  const allSkills: SkillItem[] = [...SKILLS_CONTENT.languages, ...SKILLS_CONTENT.capabilities];

  const topItems =
    filter === 'all'
      ? [...SKILLS_CONTENT.languages, ...SKILLS_CONTENT.capabilities.slice(0, 2)]
      : allSkills.filter((s) => s.category === filter).slice(0, 4);

  const bottomItems =
    filter === 'all'
      ? SKILLS_CONTENT.capabilities.slice(2)
      : allSkills.filter((s) => s.category === filter).slice(4);

  return (
    <section id="skills" ref={sectionRef} className="skills-section" aria-label="Technical skills" data-motion-disabled={reducedMotion || undefined}>
      
      <div className="container">
        <div className="skills-header">
          <span className="section-pill">{SKILLS_CONTENT.badge}</span>
          <h2 className="section-heading skills-heading">{SKILLS_CONTENT.heading}</h2>
          <p className="skills-subtitle">{SKILLS_CONTENT.subtitle}</p>

          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`skills-tab ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Arsenal ({allSkills.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'language'}
              className={`skills-tab ${filter === 'language' ? 'is-active' : ''}`}
              onClick={() => setFilter('language')}
            >
              Programming Languages ({SKILLS_CONTENT.languages.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'capability'}
              className={`skills-tab ${filter === 'capability' ? 'is-active' : ''}`}
              onClick={() => setFilter('capability')}
            >
              Development Capabilities ({SKILLS_CONTENT.capabilities.length})
            </button>
          </div>
        </div>
      </div>

      <div ref={stageRef} className="skills-stage">
        <div ref={topRowRef} className="skills-row">
          {topItems.map((skill) => (
            <div key={skill.name} className="skill-chip">
              <span className="skill-chip-shine" aria-hidden="true" />
              <span className="skill-chip-icon" aria-hidden="true">
                <TechIcon iconKey={skill.iconKey} size={26} />
              </span>
              <span className="skill-chip-name">{skill.name}</span>
              <span className="skill-chip-kind">{skill.category === 'language' ? 'LANG' : 'CORE'}</span>
            </div>
          ))}
        </div>

        {bottomItems.length > 0 && (
          <div ref={bottomRowRef} className="skills-row">
            {bottomItems.map((skill) => (
              <div key={skill.name} className="skill-chip">
                <span className="skill-chip-shine" aria-hidden="true" />
                <span className="skill-chip-icon" aria-hidden="true">
                  <TechIcon iconKey={skill.iconKey} size={26} />
                </span>
                <span className="skill-chip-name">{skill.name}</span>
                <span className="skill-chip-kind">CORE</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
