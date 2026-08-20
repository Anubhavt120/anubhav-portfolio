import React, { useState, useRef } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  IconGithub,
  IconLinkedin,
  IconMail,
  IconMapPin,
  IconChevronRight,
  IconCode,
  IconReact,
  IconDatabase,
  IconLayers,
  IconCpu
} from './Icons';

export default function Hero() {
  const [cardTransform, setCardTransform] = useState({
    rotateX: 0,
    rotateY: 0,
    translateZ: 0
  });
  const photoContainerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!photoContainerRef.current) return;
    const rect = photoContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Smooth 3D tilt calculation
    const mouseX = (e.clientX - centerX) / (rect.width / 2);
    const mouseY = (e.clientY - centerY) / (rect.height / 2);
    
    const rotateX = -mouseY * 18; // Max 18 deg
    const rotateY = mouseX * 18;
    
    setCardTransform({
      rotateX: Number(rotateX.toFixed(2)),
      rotateY: Number(rotateY.toFixed(2)),
      translateZ: 25
    });
  };

  const handleMouseLeave = () => {
    setCardTransform({
      rotateX: 0,
      rotateY: 0,
      translateZ: 0
    });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '7rem 1.5rem 4rem 1.5rem',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}
      >
        {/* Left Column: Hero Typography & Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Status & Location Badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              className="tech-badge"
              style={{
                background: 'rgba(0, 240, 255, 0.08)',
                borderColor: 'rgba(0, 240, 255, 0.3)',
                color: '#00f0ff'
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: '#00f0ff',
                  boxShadow: '0 0 10px #00f0ff'
                }}
              />
              Available for Full Stack Developer
            </span>

            <span
              className="tech-badge"
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                color: 'var(--text-secondary, #cbd5e1)'
              }}
            >
              <IconMapPin size={14} />
              {personalInfo.location}
            </span>
          </div>

          {/* Main Name Heading */}
          <div>
            <div
              style={{
                fontSize: '0.95rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#00f0ff',
                fontFamily: 'var(--font-mono)',
                fontWeight: 600,
                marginBottom: '0.5rem'
              }}
            >
              Hello, World! I am
            </div>
            <h1
              style={{
                fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
                fontWeight: 900,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                margin: 0
              }}
            >
              <span className="gradient-text">{personalInfo.name}</span>
            </h1>
          </div>

          {/* Professional Role Title */}
          <div
            style={{
              fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
              fontWeight: 600,
              color: '#38bdf8',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '-0.01em',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <IconReact size={24} className="text-cyan-400" />
            <span>{personalInfo.title}</span>
          </div>

          {/* Short 1-2 line Introduction */}
          <p
            style={{
              fontSize: '1.05rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary, #cbd5e1)',
              maxWidth: '540px'
            }}
          >
            {personalInfo.headline}
          </p>

          {/* Call to Action Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginTop: '0.5rem'
            }}
          >
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <IconChevronRight size={18} />
            </a>

            <a href="#contact" className="btn-secondary">
              <IconMail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Links & Quick Contact */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.25rem',
              marginTop: '0.75rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <span
              style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted, #64748b)',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              Connect:
            </span>

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary, #f8fafc)',
                textDecoration: 'none',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#00f0ff';
                e.currentTarget.style.color = '#00f0ff';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(0, 240, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'var(--text-primary, #f8fafc)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <IconGithub size={20} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary, #f8fafc)',
                textDecoration: 'none',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#38bdf8';
                e.currentTarget.style.color = '#38bdf8';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(56, 189, 248, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'var(--text-primary, #f8fafc)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <IconLinkedin size={20} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Direct Email"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-primary, #f8fafc)',
                textDecoration: 'none',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#a855f7';
                e.currentTarget.style.color = '#a855f7';
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 15px rgba(168, 85, 247, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.color = 'var(--text-primary, #f8fafc)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <IconMail size={20} />
            </a>
          </div>
        </div>

        {/* Right Column: 3D Photo Avatar Centerpiece with 4 Orbit Border Badges (Java, DSA, MERN, React) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            perspective: '1200px'
          }}
        >
          {/* Subtle Ambient Backlight Spheres */}
          <div
            style={{
              position: 'absolute',
              width: '380px',
              height: '380px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(0, 240, 255, 0.25) 0%, rgba(99, 102, 241, 0.15) 50%, transparent 75%)',
              filter: 'blur(40px)',
              pointerEvents: 'none',
              zIndex: 0
            }}
          />

          {/* Interactive 3D Card Container */}
          <div
            ref={photoContainerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="animate-float"
            style={{
              position: 'relative',
              width: '340px',
              height: '340px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transformStyle: 'preserve-3d',
              transform: `rotateX(${cardTransform.rotateX}deg) rotateY(${cardTransform.rotateY}deg) translateZ(${cardTransform.translateZ}px)`,
              transition: 'transform 0.15s ease-out',
              cursor: 'pointer',
              zIndex: 2
            }}
          >
            {/* Outer Orbit Cyber Ring */}
            <div
              className="cyber-ring-outer"
              style={{
                position: 'absolute',
                inset: '-22px',
                borderRadius: '50%',
                border: '2px dashed rgba(0, 240, 255, 0.4)',
                boxShadow: '0 0 25px rgba(0, 240, 255, 0.2)',
                pointerEvents: 'none'
              }}
            />

            {/* Inner Counter-Rotating Cyber Ring */}
            <div
              className="cyber-ring-inner"
              style={{
                position: 'absolute',
                inset: '-10px',
                borderRadius: '50%',
                border: '1.5px solid rgba(168, 85, 247, 0.4)',
                borderTopColor: '#00f0ff',
                borderBottomColor: '#a855f7',
                pointerEvents: 'none'
              }}
            />

            {/* Glowing Rounded Avatar Housing with User's Photo */}
            <div
              style={{
                position: 'relative',
                width: '280px',
                height: '280px',
                borderRadius: '50%',
                padding: '8px',
                background: 'linear-gradient(135deg, rgba(0, 240, 255, 0.6), rgba(99, 102, 241, 0.4), rgba(168, 85, 247, 0.6))',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8), 0 0 30px rgba(0, 240, 255, 0.35)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Actual Profile Photo */}
              <img
                src="/profile.jpg"
                alt="Anubhav Tripathi"
                onError={(e) => {
                  if (e.currentTarget.src.endsWith('.jpg')) {
                    e.currentTarget.src = '/profile.png';
                  }
                }}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center 10%',
                  display: 'block',
                  backgroundColor: '#0d1223'
                }}
              />

              {/* Subtle glass reflection overlay */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, transparent 60%)',
                  pointerEvents: 'none'
                }}
              />
            </div>

            {/* 1. Java Orbit Border Badge (Top Right) */}
            <div
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-18px',
                background: 'rgba(10, 14, 28, 0.92)',
                border: '1.5px solid #00f0ff',
                borderRadius: '9999px',
                padding: '0.4rem 0.85rem',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 240, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#00f0ff',
                fontFamily: 'var(--font-mono)',
                transform: 'translateZ(40px)',
                pointerEvents: 'none'
              }}
            >
              <IconCode size={15} />
              <span>Java</span>
            </div>

            {/* 2. DSA Orbit Border Badge (Top Left) */}
            <div
              style={{
                position: 'absolute',
                top: '-8px',
                left: '-18px',
                background: 'rgba(10, 14, 28, 0.92)',
                border: '1.5px solid #ec4899',
                borderRadius: '9999px',
                padding: '0.4rem 0.85rem',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 20px rgba(236, 72, 153, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#f472b6',
                fontFamily: 'var(--font-mono)',
                transform: 'translateZ(40px)',
                pointerEvents: 'none'
              }}
            >
              <IconCpu size={15} />
              <span>DSA</span>
            </div>

            {/* 3. MERN Orbit Border Badge (Bottom Right) */}
            <div
              style={{
                position: 'absolute',
                bottom: '8px',
                right: '-22px',
                background: 'rgba(10, 14, 28, 0.92)',
                border: '1.5px solid #a855f7',
                borderRadius: '9999px',
                padding: '0.4rem 0.85rem',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 20px rgba(168, 85, 247, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#c084fc',
                fontFamily: 'var(--font-mono)',
                transform: 'translateZ(40px)',
                pointerEvents: 'none'
              }}
            >
              <IconDatabase size={15} />
              <span>MERN</span>
            </div>

            {/* 4. React Orbit Border Badge (Bottom Left) */}
            <div
              style={{
                position: 'absolute',
                bottom: '8px',
                left: '-22px',
                background: 'rgba(10, 14, 28, 0.92)',
                border: '1.5px solid #38bdf8',
                borderRadius: '9999px',
                padding: '0.4rem 0.85rem',
                backdropFilter: 'blur(12px)',
                boxShadow: '0 10px 25px rgba(0, 0, 0, 0.6), 0 0 20px rgba(56, 189, 248, 0.35)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                fontWeight: 800,
                color: '#38bdf8',
                fontFamily: 'var(--font-mono)',
                transform: 'translateZ(40px)',
                pointerEvents: 'none'
              }}
            >
              <IconReact size={16} />
              <span>React</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
