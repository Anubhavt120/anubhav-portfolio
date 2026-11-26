import React, { useState, useRef } from 'react';
import {
  IconCheckCircle2,
  IconChevronRight,
  IconArrowUpRight,
  IconDatabase,
  IconShield,
  IconServer,
  IconSparkles,
  IconCode
} from './Icons';

export default function ProjectCard({ project, onSelect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = -((y - centerY) / centerY) * 10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setTilt({ rotateX, rotateY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isCyan = project.visualTheme === 'cyan';
  const themeColor = isCyan ? '#00f0ff' : '#a855f7';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      className="glass-card"
      style={{
        padding: '2.5rem',
        position: 'relative',
        overflow: 'hidden',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.75rem',
        borderRadius: '20px',
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) ${isHovered ? 'translateZ(10px)' : 'translateZ(0)'}`,
        transition: 'transform 0.15s ease-out, border-color 0.3s ease, box-shadow 0.3s ease',
        border: isHovered ? `1px solid ${themeColor}` : '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: isHovered
          ? `0 25px 50px rgba(0, 0, 0, 0.6), 0 0 30px ${themeColor}22`
          : '0 15px 35px rgba(0, 0, 0, 0.4)'
      }}
    >
      {/* Dynamic 3D Abstract Visual Graphic */}
      <div
        style={{
          width: '100%',
          height: '200px',
          borderRadius: '14px',
          background: isCyan
            ? 'linear-gradient(135deg, #091528 0%, #0d1e38 100%)'
            : 'linear-gradient(135deg, #180d28 0%, #25123d 100%)',
          border: `1px solid ${themeColor}30`,
          position: 'relative',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '1.25rem',
          boxShadow: 'inset 0 0 30px rgba(0, 0, 0, 0.6)'
        }}
      >
        {/* Abstract Background Grid & Glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `radial-gradient(circle at 80% 20%, ${themeColor}20 0%, transparent 60%)`,
            pointerEvents: 'none'
          }}
        />

        {/* Header Bar inside Abstract Visualization */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#eab308' }} />
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
            <span
              style={{
                marginLeft: '0.5rem',
                fontSize: '0.7rem',
                fontFamily: 'var(--font-mono)',
                color: '#94a3b8'
              }}
            >
              {project.id}.sys
            </span>
          </div>

          <span
            style={{
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              padding: '0.2rem 0.6rem',
              borderRadius: '9999px',
              background: `${project.statusColor}20`,
              color: project.statusColor,
              border: `1px solid ${project.statusColor}40`
            }}
          >
            {project.status} ({project.period})
          </span>
        </div>

        {/* Visual Content inside 3D screen */}
        {isCyan ? (
          /* IntellMeet AI Visualizer */
          <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div
                style={{
                  flex: 1,
                  background: 'rgba(0, 240, 255, 0.08)',
                  border: '1px solid rgba(0, 240, 255, 0.25)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.8rem'
                }}
              >
                <div style={{ fontSize: '0.65rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>ENTERPRISE COLLAB</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#00f0ff' }}>WebRTC Video • AI Summaries • Kanban</div>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <IconSparkles size={16} className="text-cyan-400" />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#cbd5e1' }}>AI Live Sync</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(0, 0, 0, 0.4)',
                borderRadius: '6px',
                padding: '0.4rem 0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                [WebRTC / Socket.io] ↔ [Express & Node API] ↔ [Gemini AI Engine]
              </span>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00f0ff', boxShadow: '0 0 6px #00f0ff' }} />
            </div>
          </div>
        ) : (
          /* Carpet Management UI Visualizer */
          <div style={{ zIndex: 2, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div
                style={{
                  flex: 1,
                  background: 'rgba(168, 85, 247, 0.08)',
                  border: '1px solid rgba(168, 85, 247, 0.25)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.8rem'
                }}
              >
                <div style={{ fontSize: '0.65rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>INVENTORY PIPELINE</div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#c084fc' }}>Stock • Orders • CRM • Sales</div>
              </div>
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '8px',
                  padding: '0.6rem 0.8rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <IconServer size={16} className="text-purple-400" />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#cbd5e1' }}>MERN Stack</span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: 'rgba(0, 0, 0, 0.4)',
                borderRadius: '6px',
                padding: '0.4rem 0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                [MongoDB NoSQL] ↔ [Express & Node.js API] ↔ [React UI]
              </span>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 6px #a855f7' }} />
            </div>
          </div>
        )}
      </div>

      {/* Project Heading & Details */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.4rem' }}>
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: 800,
              color: '#f8fafc',
              margin: 0
            }}
          >
            {project.title}
          </h3>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              title="Open Live Platform"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.7rem',
                borderRadius: '8px',
                background: `${themeColor}18`,
                border: `1px solid ${themeColor}60`,
                color: themeColor,
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontWeight: 700,
                transition: 'all 0.2s ease',
                zIndex: 3
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${themeColor}35`;
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${themeColor}18`;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Live App</span>
              <IconArrowUpRight size={15} />
            </a>
          ) : (
            <IconArrowUpRight
              size={20}
              style={{
                color: isHovered ? themeColor : '#64748b',
                transform: isHovered ? 'translate(2px, -2px)' : 'none',
                transition: 'all 0.2s ease'
              }}
            />
          )}
        </div>

        <div style={{ fontSize: '0.9rem', color: themeColor, fontWeight: 600, marginBottom: '0.75rem' }}>
          {project.subtitle}
        </div>
        <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.65, marginBottom: project.liveUrl ? '1rem' : 0 }}>
          {project.tagline}
        </p>

        {project.liveUrl && (
          <div style={{ marginBottom: '1rem' }}>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                width: '100%',
                padding: '0.7rem 1rem',
                borderRadius: '10px',
                background: `linear-gradient(135deg, ${themeColor}25 0%, ${themeColor}10 100%)`,
                border: `1.5px solid ${themeColor}`,
                color: '#ffffff',
                fontWeight: 700,
                fontSize: '0.88rem',
                textDecoration: 'none',
                boxShadow: `0 4px 15px ${themeColor}25`,
                transition: 'all 0.25s ease',
                cursor: 'pointer',
                zIndex: 3
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${themeColor}45 0%, ${themeColor}25 100%)`;
                e.currentTarget.style.boxShadow = `0 6px 20px ${themeColor}50`;
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `linear-gradient(135deg, ${themeColor}25 0%, ${themeColor}10 100%)`;
                e.currentTarget.style.boxShadow = `0 4px 15px ${themeColor}25`;
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <IconSparkles size={16} style={{ color: themeColor }} />
              <span>Visit Live Platform ↗</span>
            </a>
          </div>
        )}
      </div>

      {/* Core Features List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
        {project.features.slice(0, 4).map((feat, fIdx) => (
          <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
            <IconCheckCircle2 size={16} style={{ color: themeColor, marginTop: '3px', flexShrink: 0 }} />
            <span style={{ fontSize: '0.875rem', color: '#cbd5e1' }}>
              {feat}
            </span>
          </div>
        ))}
      </div>

      {/* Technology Badges */}
      <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-badge" style={{ fontSize: '0.75rem' }}>
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Click for Architecture Deep-Dive Notice */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.6rem 0.85rem',
          borderRadius: '8px',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          fontSize: '0.8rem',
          color: isHovered ? themeColor : '#94a3b8',
          transition: 'all 0.2s ease'
        }}
      >
        <span>Click to expand architecture details</span>
        <IconChevronRight size={16} />
      </div>
    </div>
  );
}
