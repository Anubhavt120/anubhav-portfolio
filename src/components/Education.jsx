import React from 'react';
import { educationData, certificationsData } from '../data/portfolioData';
import { IconGraduationCap, IconSparkles, IconShield, IconDatabase, IconCheckCircle2 } from './Icons';

export default function Education() {
  return (
    <section
      id="education"
      style={{
        padding: '5rem 1.5rem',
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
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="section-tag">
            <IconSparkles size={14} />
            <span>Academic & Certifications</span>
          </div>
          <h2 className="section-title">
            Formal <span className="gradient-cyan-indigo">Education & Credentials</span>
          </h2>
        </div>

        {/* Education Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '3rem'
          }}
        >
          {educationData.map((edu, idx) => (
            <div
              key={edu.id}
              className="glass-card"
              style={{
                padding: '2rem',
                position: 'relative',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.borderColor = idx === 0 ? '#00f0ff' : '#818cf8';
                e.currentTarget.style.boxShadow = idx === 0
                  ? '0 15px 35px rgba(0, 240, 255, 0.15)'
                  : '0 15px 35px rgba(129, 140, 248, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: idx === 0 ? 'rgba(0, 240, 255, 0.12)' : 'rgba(129, 140, 248, 0.12)',
                  border: idx === 0 ? '1px solid rgba(0, 240, 255, 0.3)' : '1px solid rgba(129, 140, 248, 0.3)',
                  color: idx === 0 ? '#00f0ff' : '#818cf8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}
              >
                <IconGraduationCap size={24} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f8fafc' }}>
                    {edu.degree}
                  </h3>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#00f0ff', background: 'rgba(0, 240, 255, 0.1)', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                    {edu.period}
                  </span>
                </div>
                <div style={{ fontSize: '0.95rem', color: '#cbd5e1', fontWeight: 500, marginBottom: '0.35rem' }}>
                  {edu.institution}
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <span style={{ fontSize: '0.85rem', color: '#10b981', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                    Score: {edu.score}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                    {edu.location}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="glass-panel" style={{ padding: '2rem 2.5rem', border: '1px solid rgba(168, 85, 247, 0.25)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
            <IconShield size={20} className="text-purple-400" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#f8fafc', letterSpacing: '-0.01em' }}>
              Professional Certifications
            </h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {certificationsData.map((cert) => (
              <div
                key={cert.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '1rem 1.25rem',
                  borderRadius: '12px',
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    background: cert.issuer === 'Oracle' ? 'rgba(0, 240, 255, 0.12)' : 'rgba(168, 85, 247, 0.12)',
                    border: cert.issuer === 'Oracle' ? '1px solid rgba(0, 240, 255, 0.3)' : '1px solid rgba(168, 85, 247, 0.3)',
                    color: cert.issuer === 'Oracle' ? '#00f0ff' : '#a855f7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  {cert.issuer === 'Oracle' ? <IconDatabase size={20} /> : <IconShield size={20} />}
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                    {cert.title}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.15rem' }}>
                    <span>Issuer: <strong style={{ color: '#cbd5e1' }}>{cert.issuer}</strong></span>
                    <span>•</span>
                    <span style={{ color: '#10b981', fontWeight: 600 }}>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
