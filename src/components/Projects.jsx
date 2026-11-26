import React, { useState } from 'react';
import { projectsData } from '../data/portfolioData';
import ProjectCard from './ProjectCard';
import {
  IconSparkles,
  IconX,
  IconCheckCircle2,
  IconShield,
  IconServer,
  IconDatabase,
  IconCode,
  IconArrowUpRight
} from './Icons';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const isCyan = selectedProject?.visualTheme === 'cyan';
  const themeColor = isCyan ? '#00f0ff' : '#a855f7';

  return (
    <section
      id="projects"
      style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div className="section-tag">
            <IconSparkles size={14} />
            <span>Featured Software</span>
          </div>
          <h2 className="section-title">
            Engineered <span className="gradient-text">Projects & Systems</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Production-grade software systems architected for robust database integration, security access control, and seamless business workflows.
          </p>
        </div>

        {/* 3D Project Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '2.5rem'
          }}
        >
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={(p) => setSelectedProject(p)}
            />
          ))}
        </div>

        {/* Project Architecture Deep-Dive Modal */}
        {selectedProject && (
          <div
            className="modal-overlay"
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 100,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1.5rem'
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="glass-panel"
              style={{
                maxWidth: '680px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '2.5rem',
                position: 'relative',
                border: `1px solid ${themeColor}60`,
                boxShadow: `0 25px 60px rgba(0, 0, 0, 0.9), 0 0 40px ${themeColor}30`
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'rgba(255, 255, 255, 0.08)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#f8fafc',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = themeColor;
                  e.currentTarget.style.color = themeColor;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                  e.currentTarget.style.color = '#f8fafc';
                }}
              >
                <IconX size={18} />
              </button>

              {/* Modal Header */}
              <div style={{ marginBottom: '1.5rem' }}>
                <span
                  style={{
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '9999px',
                    background: `${selectedProject.statusColor}18`,
                    color: selectedProject.statusColor,
                    border: `1px solid ${selectedProject.statusColor}40`,
                    display: 'inline-block',
                    marginBottom: '0.75rem'
                  }}
                >
                  {selectedProject.status} • {selectedProject.period}
                </span>
                <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc' }}>
                  {selectedProject.title}
                </h3>
                <p style={{ fontSize: '1rem', color: themeColor, fontWeight: 600, marginBottom: selectedProject.liveUrl ? '1rem' : 0 }}>
                  {selectedProject.subtitle}
                </p>

                {selectedProject.liveUrl && (
                  <div style={{ marginTop: '0.75rem', marginBottom: '0.5rem' }}>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.65rem 1.4rem',
                        fontSize: '0.9rem',
                        textDecoration: 'none',
                        borderRadius: '10px',
                        boxShadow: `0 0 20px ${themeColor}40`
                      }}
                    >
                      <IconSparkles size={16} />
                      <span>Launch Live Platform</span>
                      <IconArrowUpRight size={16} />
                    </a>
                  </div>
                )}
              </div>

              {/* Project Tagline */}
              <p style={{ fontSize: '1rem', color: '#cbd5e1', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {selectedProject.tagline}
              </p>

              {/* System Architecture Specifications */}
              <div style={{ marginBottom: '1.75rem' }}>
                <h4 style={{ fontSize: '0.85rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  System Architecture Details
                </h4>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '0.75rem',
                    background: 'rgba(0, 0, 0, 0.4)',
                    padding: '1rem',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.06)'
                  }}
                >
                  {Object.entries(selectedProject.architecture).map(([key, val]) => (
                    <div key={key}>
                      <div style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
                        {key}
                      </div>
                      <div style={{ fontSize: '0.85rem', color: '#f1f5f9', fontWeight: 600 }}>
                        {val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Features Deep-Dive */}
              <div style={{ marginBottom: '1.75rem' }}>
                <h4 style={{ fontSize: '0.85rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Complete Feature Implementation
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  {selectedProject.features.map((feat, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                      <IconCheckCircle2 size={16} style={{ color: themeColor, marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Used */}
              <div>
                <h4 style={{ fontSize: '0.85rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Technology Stack
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {selectedProject.technologies.map((t) => (
                    <span key={t} className="tech-badge" style={{ color: '#f8fafc' }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action for Live Platform */}
              {selectedProject.liveUrl && (
                <div
                  style={{
                    marginTop: '2rem',
                    paddingTop: '1.25rem',
                    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                      Live Production URL
                    </div>
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: themeColor, fontWeight: 600, fontSize: '0.9rem', textDecoration: 'underline' }}
                    >
                      {selectedProject.liveUrl}
                    </a>
                  </div>
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{
                      padding: '0.6rem 1.25rem',
                      fontSize: '0.85rem',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      textDecoration: 'none'
                    }}
                  >
                    <span>Open Live Site</span>
                    <IconArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
