import React from 'react';
import { personalInfo } from '../data/portfolioData';
import { IconGithub, IconLinkedin, IconMail, IconFileText, IconSun, IconMoon } from './Icons';

export default function Footer({ onOpenResume, theme = 'dark', onToggleTheme }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLight = theme === 'light';

  return (
    <footer
      style={{
        padding: '3rem 1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: isLight ? 'rgba(241, 245, 249, 0.98)' : 'rgba(6, 8, 16, 0.95)',
        position: 'relative',
        zIndex: 1,
        transition: 'all 0.3s ease'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem'
        }}
      >
        {/* Brand & Copyright */}
        <div>
          <div style={{ fontWeight: 800, fontSize: '1.1rem', color: isLight ? '#0f172a' : '#f8fafc' }}>
            ANUBHAV TRIPATHI
          </div>
          <div style={{ fontSize: '0.85rem', color: isLight ? '#64748b' : '#94a3b8', marginTop: '0.25rem' }}>
            Full Stack Developer (MERN Stack) • Greater Noida, India
          </div>
        </div>

        {/* Action Links, Theme Switcher & Social Icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          {/* Light / Dark Mode Toggle Switch */}
          {onToggleTheme && (
            <button
              onClick={onToggleTheme}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.45rem 0.95rem',
                borderRadius: '9999px',
                background: isLight ? 'rgba(0, 0, 0, 0.06)' : 'rgba(255, 255, 255, 0.06)',
                border: isLight ? '1px solid rgba(0, 0, 0, 0.15)' : '1px solid rgba(255, 255, 255, 0.15)',
                color: isLight ? '#0f172a' : '#f8fafc',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.25s ease'
              }}
              title={isLight ? "Switch to Dark Mode" : "Switch to Light Mode"}
            >
              {isLight ? (
                <>
                  <IconMoon size={16} style={{ color: '#6366f1' }} />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <IconSun size={16} style={{ color: '#00f0ff' }} />
                  <span>Light Mode</span>
                </>
              )}
            </button>
          )}

          {onOpenResume && (
            <button
              onClick={onOpenResume}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.45rem 0.95rem',
                borderRadius: '9999px',
                background: 'rgba(0, 240, 255, 0.1)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                color: isLight ? '#0284c7' : '#00f0ff',
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.2)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <IconFileText size={15} />
              <span>Resume & Credentials</span>
            </button>
          )}

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            style={{ color: isLight ? '#334155' : '#94a3b8', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#00f0ff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isLight ? '#334155' : '#94a3b8')}
          >
            <IconGithub size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            style={{ color: isLight ? '#334155' : '#94a3b8', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#38bdf8')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isLight ? '#334155' : '#94a3b8')}
          >
            <IconLinkedin size={20} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            aria-label="Email"
            style={{ color: isLight ? '#334155' : '#94a3b8', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#a855f7')}
            onMouseLeave={(e) => (e.currentTarget.style.color = isLight ? '#334155' : '#94a3b8')}
          >
            <IconMail size={20} />
          </a>
          <button
            onClick={scrollToTop}
            style={{
              padding: '0.4rem 0.8rem',
              borderRadius: '9999px',
              background: isLight ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
              border: isLight ? '1px solid rgba(0, 0, 0, 0.1)' : '1px solid rgba(255, 255, 255, 0.1)',
              color: isLight ? '#334155' : '#cbd5e1',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#00f0ff';
              e.currentTarget.style.color = isLight ? '#0284c7' : '#00f0ff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = isLight ? 'rgba(0, 0, 0, 0.1)' : 'rgba(255, 255, 255, 0.1)';
              e.currentTarget.style.color = isLight ? '#334155' : '#cbd5e1';
            }}
          >
            ↑ Top
          </button>
        </div>
      </div>
    </footer>
  );
}
