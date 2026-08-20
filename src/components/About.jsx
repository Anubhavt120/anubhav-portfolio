import React from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  IconCode,
  IconDatabase,
  IconCpu,
  IconCheckCircle2,
  IconSparkles
} from './Icons';

export default function About() {
  const highlights = [
    {
      icon: <IconCode size={24} className="text-cyan-400" />,
      title: "Full-Stack Web Engineering",
      desc: "Architecting responsive, high-performance web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and modern RESTful APIs.",
      color: "#00f0ff"
    },
    {
      icon: <IconDatabase size={24} className="text-indigo-400" />,
      title: "Database Architectures",
      desc: "Proficient in designing normalized relational schemas, handling transactional integrity with MySQL and SQL Server, and NoSQL with MongoDB.",
      color: "#818cf8"
    },
    {
      icon: <IconCpu size={24} className="text-purple-400" />,
      title: "Core Computer Science",
      desc: "Robust foundation in Data Structures & Algorithms, Object-Oriented Design, Operating Systems internals, and memory management.",
      color: "#a855f7"
    }
  ];

  return (
    <section
      id="about"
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
            <span>Profile Overview</span>
          </div>
          <h2 className="section-title">
            Engineered with <span className="gradient-cyan-indigo">Precision & Code</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            {personalInfo.aboutShort}
          </p>
        </div>

        {/* 3D Glass Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.75rem'
          }}
        >
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="glass-card"
              style={{
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.borderColor = item.color;
                e.currentTarget.style.boxShadow = `0 15px 35px ${item.color}22`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              {/* Top Accent Line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: `linear-gradient(90deg, ${item.color}, transparent)`
                }}
              />

              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: `${item.color}15`,
                  border: `1px solid ${item.color}40`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: item.color
                }}
              >
                {item.icon}
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#f8fafc' }}>
                {item.title}
              </h3>

              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.65 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Highlights Summary Panel */}
        <div
          className="glass-panel"
          style={{
            marginTop: '2.5rem',
            padding: '1.75rem 2rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
            alignItems: 'center'
          }}
        >
          {personalInfo.aboutHighlights.map((hl, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <IconCheckCircle2 size={18} style={{ color: '#00f0ff', marginTop: '2px', flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                  {hl.label}
                </div>
                <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#e2e8f0' }}>
                  {hl.value}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
