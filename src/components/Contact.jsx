import React, { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  IconMail,
  IconGithub,
  IconLinkedin,
  IconMapPin,
  IconCopy,
  IconCheck,
  IconArrowUpRight,
  IconSparkles
} from './Icons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      style={{
        padding: '6rem 1.5rem 4rem 1.5rem',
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
        {/* Main CTA Panel */}
        <div
          className="glass-panel"
          style={{
            padding: '3.5rem 2.5rem',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 240, 255, 0.15)',
            textAlign: 'center'
          }}
        >
          {/* Ambient Glows */}
          <div
            style={{
              position: 'absolute',
              top: '-50px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '350px',
              height: '150px',
              background: 'radial-gradient(ellipse, rgba(0, 240, 255, 0.35) 0%, rgba(99, 102, 241, 0.15) 60%, transparent 80%)',
              filter: 'blur(30px)',
              pointerEvents: 'none'
            }}
          />

          <div className="section-tag" style={{ margin: '0 auto 1rem auto' }}>
            <IconSparkles size={14} />
            <span>Get In Touch</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)',
              fontWeight: 900,
              letterSpacing: '-0.03em',
              marginBottom: '1rem'
            }}
          >
            Let's Build <span className="gradient-text">Something Great</span>
          </h2>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#cbd5e1',
              maxWidth: '580px',
              margin: '0 auto 2.5rem auto',
              lineHeight: 1.7
            }}
          >
            I am actively seeking Software Engineering and Developer opportunities. Feel free to connect or drop an email directly.
          </p>

          {/* Quick Action Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '3rem'
            }}
          >
            <a href={`mailto:${personalInfo.email}`} className="btn-primary">
              <IconMail size={18} />
              <span>Send Direct Email</span>
            </a>

            <button
              onClick={handleCopyEmail}
              className="btn-secondary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              {copied ? <IconCheck size={18} style={{ color: '#10b981' }} /> : <IconCopy size={18} />}
              <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
            </button>
          </div>

          {/* Contact Details Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            {/* Email Card */}
            <a
              href={`mailto:${personalInfo.email}`}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                textDecoration: 'none',
                color: '#f8fafc',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00f0ff';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0, 240, 255, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ color: '#00f0ff' }}>
                <IconMail size={22} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                EMAIL
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, wordBreak: 'break-all' }}>
                {personalInfo.email}
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                textDecoration: 'none',
                color: '#f8fafc',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#6366f1';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(99, 102, 241, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ color: '#818cf8' }}>
                <IconGithub size={22} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                GITHUB
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span>github.com/{personalInfo.githubUsername}</span>
                <IconArrowUpRight size={14} />
              </div>
            </a>

            {/* LinkedIn Card */}
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                textDecoration: 'none',
                color: '#f8fafc',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#a855f7';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(168, 85, 247, 0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ color: '#c084fc' }}>
                <IconLinkedin size={22} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                LINKEDIN
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <span>in/{personalInfo.linkedinUsername}</span>
                <IconArrowUpRight size={14} />
              </div>
            </a>

            {/* Location Card */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '1.25rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}
            >
              <div style={{ color: '#38bdf8' }}>
                <IconMapPin size={22} />
              </div>
              <div style={{ fontSize: '0.75rem', color: '#64748b', fontFamily: 'var(--font-mono)' }}>
                LOCATION
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f8fafc' }}>
                {personalInfo.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
