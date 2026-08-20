import React from 'react';
import { experienceData } from '../data/portfolioData';
import {
  IconBriefcase,
  IconCalendar,
  IconMapPin,
  IconCheckCircle2,
  IconSparkles,
  IconServer
} from './Icons';

export default function Experience() {
  return (
    <section
      id="experience"
      style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <IconSparkles size={14} />
            <span>Professional Work</span>
          </div>
          <h2 className="section-title">
            Industry <span className="gradient-indigo-purple">Experience</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Practical engineering experience developing backend modules, relational databases, and enterprise web architecture.
          </p>
        </div>

        {/* Experience Timeline Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {experienceData.map((exp) => (
            <div
              key={exp.id}
              className="glass-panel"
              style={{
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden',
                border: '1px solid rgba(99, 102, 241, 0.3)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(99, 102, 241, 0.15)'
              }}
            >
              {/* Top Accent Gradient */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #00f0ff, #6366f1, #a855f7)'
                }}
              />

              {/* Header Info */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  marginBottom: '1.5rem',
                  paddingBottom: '1.5rem',
                  borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#f8fafc' }}>
                      {exp.role}
                    </h3>
                    <span
                      style={{
                        padding: '0.2rem 0.65rem',
                        borderRadius: '9999px',
                        fontSize: '0.75rem',
                        fontFamily: 'var(--font-mono)',
                        fontWeight: 600,
                        background: 'rgba(0, 240, 255, 0.15)',
                        color: '#00f0ff',
                        border: '1px solid rgba(0, 240, 255, 0.3)'
                      }}
                    >
                      {exp.badge}
                    </span>
                  </div>
                  <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#818cf8', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <IconBriefcase size={18} />
                    <span>{exp.company}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.35rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#cbd5e1', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
                    <IconCalendar size={16} className="text-cyan-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748b', fontSize: '0.85rem' }}>
                    <IconMapPin size={15} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Summary Statement */}
              <p style={{ fontSize: '1.05rem', color: '#e2e8f0', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {exp.summary}
              </p>

              {/* Key Contributions List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2rem' }}>
                {exp.responsibilities.map((resp, rIdx) => (
                  <div key={rIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <IconCheckCircle2 size={18} style={{ color: '#00f0ff', marginTop: '3px', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.95rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                      {resp}
                    </span>
                  </div>
                ))}
              </div>

              {/* Tech Badges */}
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Technologies Utilized
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {exp.technologies.map((tech) => (
                    <span key={tech} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
