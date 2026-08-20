import React, { useState, useEffect, useRef } from 'react';
import { skillCategories } from '../data/portfolioData';
import {
  IconCode,
  IconDatabase,
  IconLayers,
  IconTool,
  IconCpu,
  IconSparkles,
  IconReact
} from './Icons';

// Verified skill mastery levels requested by user (.NET & CS removed, DSA in Java set to 70%)
export const skillMetrics = [
  {
    id: 'fullstack-mern',
    name: 'Full Stack (MERN & React)',
    percentage: 90,
    category: 'Full-Stack Web Development',
    color: '#818cf8',
    icon: <IconReact size={22} />,
    tag: 'Production Web Apps',
    desc: 'React.js, Node.js, Express.js, MongoDB, RESTful APIs, modern component architectures, and responsive UI.'
  },
  {
    id: 'databases',
    name: 'Databases (MySQL & MongoDB)',
    percentage: 85,
    category: 'Database Architectures',
    color: '#38bdf8',
    icon: <IconDatabase size={22} />,
    tag: 'Relational & NoSQL',
    desc: 'Relational database schema design, ACID transactions, complex SQL queries, and MongoDB NoSQL document stores.'
  },
  {
    id: 'c-lang',
    name: 'C Programming',
    percentage: 75,
    category: 'Systems Programming',
    color: '#10b981',
    icon: <IconTool size={22} />,
    tag: 'Systems & Pointers',
    desc: 'Low-level systems programming, pointers, memory allocation, data representation, and algorithmic efficiency.'
  },
  {
    id: 'dsa-java',
    name: 'DSA in Java',
    percentage: 70,
    category: 'Algorithmic Problem Solving',
    color: '#00f0ff',
    icon: <IconCode size={22} />,
    tag: 'Data Structures & Algorithms',
    desc: 'Data Structures, Graph Theory, Dynamic Programming, Trees, Sorting, and Object-Oriented implementations in Java.'
  }
];

export default function Skills() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const wheelRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);

  const selectedSkill = skillMetrics[selectedIndex];
  const totalSkills = skillMetrics.length;
  const radius = 150; // radius of orbital circle in pixels

  // Auto slow rotation when idle
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.35) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, [isHovered]);

  // Touch and mouse drag rotation handler
  const handleTouchStart = (e) => {
    isDragging.current = true;
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current) return;
    const currentX = e.touches ? e.touches[0].clientX : e.clientX;
    const deltaX = currentX - startX.current;
    setRotationAngle((prev) => prev + deltaX * 0.4);
    startX.current = currentX;
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const selectSkillAtIndex = (idx) => {
    setSelectedIndex(idx);
    const targetAngle = - (idx * (360 / totalSkills));
    setRotationAngle(targetAngle);
  };

  // SVG Circular progress math
  const circleSize = 210;
  const strokeWidth = 10;
  const circleRadius = (circleSize - strokeWidth) / 2;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference - (selectedSkill.percentage / 100) * circumference;

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'code':
        return <IconCode size={22} />;
      case 'database':
        return <IconDatabase size={22} />;
      case 'layers':
        return <IconLayers size={22} />;
      case 'tool':
        return <IconTool size={22} />;
      case 'cpu':
        return <IconCpu size={22} />;
      default:
        return <IconSparkles size={22} />;
    }
  };

  return (
    <section
      id="skills"
      style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 1,
        overflow: 'hidden'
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
            <span>Technical Expertise</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Competencies</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Comprehensive domain categories followed by an interactive 3D rotating graph with verified Technical Expertise metrics.
          </p>
        </div>

        {/* 1. Skill Categories (First Part) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
            marginBottom: '4.5rem'
          }}
        >
          {skillCategories.map((cat) => (
            <div
              key={cat.category}
              className="glass-card"
              style={{
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    background: `${cat.color}15`,
                    border: `1px solid ${cat.color}40`,
                    color: cat.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {getCategoryIcon(cat.icon)}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f8fafc' }}>
                    {cat.category}
                  </h3>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                    {cat.description}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: '10px',
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${cat.color}12`;
                      e.currentTarget.style.borderColor = `${cat.color}50`;
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    <div>
                      <span style={{ fontWeight: 600, fontSize: '0.95rem', color: '#f1f5f9', display: 'block' }}>
                        {skill.name}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                        {skill.desc}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '0.2rem 0.5rem',
                        borderRadius: '6px',
                        background: `${cat.color}18`,
                        color: cat.color,
                        border: `1px solid ${cat.color}35`,
                        flexShrink: 0
                      }}
                    >
                      {skill.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 2. Interactive 3D Circular Rotating Graph (Placed directly AFTER Categories) */}
        <div
          className="glass-panel"
          style={{
            padding: '3rem 2rem',
            border: '1px solid rgba(0, 240, 255, 0.25)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6), 0 0 35px rgba(0, 240, 255, 0.1)'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span
              style={{
                fontSize: '0.8rem',
                color: '#00f0ff',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontWeight: 700
              }}
            >
              🔄 Interactive 3D Skill Wheel
            </span>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.35rem' }}>
              Technical <span className="gradient-cyan-indigo">Expertise Graph</span>
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#94a3b8', maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
              Touch or click any node on the circular orbit to inspect verified Technical Expertise scores (<strong style={{ color: '#818cf8' }}>90% Full Stack</strong>, <strong style={{ color: '#38bdf8' }}>85% Databases</strong>, <strong style={{ color: '#10b981' }}>75% C</strong>, and <strong style={{ color: '#00f0ff' }}>70% DSA in Java</strong>).
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '3rem',
              alignItems: 'center'
            }}
          >
            {/* Left: 3D Interactive Circular Orbit Wheel */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                minHeight: '380px'
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleTouchStart}
              onMouseMove={handleTouchMove}
              onMouseUp={handleTouchEnd}
            >
              {/* Center Ambient Backlight Sphere */}
              <div
                style={{
                  position: 'absolute',
                  width: '280px',
                  height: '280px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle, ${selectedSkill.color}35 0%, rgba(99, 102, 241, 0.15) 50%, transparent 70%)`,
                  filter: 'blur(35px)',
                  pointerEvents: 'none',
                  transition: 'background 0.5s ease'
                }}
              />

              {/* Orbit Guide Circles */}
              <div
                style={{
                  position: 'absolute',
                  width: `${radius * 2}px`,
                  height: `${radius * 2}px`,
                  borderRadius: '50%',
                  border: '1.5px dashed rgba(255, 255, 255, 0.15)',
                  boxShadow: `0 0 25px ${selectedSkill.color}20`,
                  pointerEvents: 'none'
                }}
              />

              {/* Central Active Skill Circle with SVG Progress */}
              <div
                className="glass-panel"
                style={{
                  width: `${circleSize}px`,
                  height: `${circleSize}px`,
                  borderRadius: '50%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  zIndex: 10,
                  border: `2px solid ${selectedSkill.color}50`,
                  boxShadow: `0 0 35px ${selectedSkill.color}30, inset 0 0 20px ${selectedSkill.color}20`,
                  backgroundColor: 'rgba(6, 10, 24, 0.92)'
                }}
              >
                {/* SVG Progress Circle Ring */}
                <svg
                  width={circleSize}
                  height={circleSize}
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transform: 'rotate(-90deg)',
                    pointerEvents: 'none'
                  }}
                >
                  <circle
                    cx={circleSize / 2}
                    cy={circleSize / 2}
                    r={circleRadius}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.06)"
                    strokeWidth={strokeWidth}
                  />
                  <circle
                    cx={circleSize / 2}
                    cy={circleSize / 2}
                    r={circleRadius}
                    fill="none"
                    stroke={selectedSkill.color}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    style={{
                      transition: 'stroke-dashoffset 0.7s cubic-bezier(0.16, 1, 0.3, 1), stroke 0.4s ease',
                      filter: `drop-shadow(0 0 8px ${selectedSkill.color})`
                    }}
                  />
                </svg>

                {/* Center Content */}
                <div style={{ color: selectedSkill.color, marginBottom: '0.2rem' }}>
                  {selectedSkill.icon}
                </div>

                <div
                  style={{
                    fontSize: '2.4rem',
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    color: '#f8fafc',
                    lineHeight: 1,
                    textShadow: `0 0 20px ${selectedSkill.color}`
                  }}
                >
                  {selectedSkill.percentage}%
                </div>

                <div
                  style={{
                    fontSize: '0.7rem',
                    color: selectedSkill.color,
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginTop: '0.3rem'
                  }}
                >
                  Technical Expertise
                </div>

                <div
                  style={{
                    fontSize: '0.75rem',
                    color: '#94a3b8',
                    marginTop: '0.15rem',
                    textAlign: 'center',
                    maxWidth: '130px',
                    fontWeight: 600
                  }}
                >
                  {selectedSkill.name}
                </div>
              </div>

              {/* 4 Rotating Orbital Nodes */}
              <div
                ref={wheelRef}
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transform: `rotate(${rotationAngle}deg)`,
                  transition: isHovered ? 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
                  pointerEvents: 'none'
                }}
              >
                {skillMetrics.map((skill, idx) => {
                  const angleDeg = idx * (360 / totalSkills);
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = Math.cos(angleRad) * radius;
                  const y = Math.sin(angleRad) * radius;
                  const isSelected = selectedIndex === idx;

                  return (
                    <div
                      key={skill.id}
                      onClick={() => selectSkillAtIndex(idx)}
                      style={{
                        position: 'absolute',
                        transform: `translate(${x}px, ${y}px) rotate(${-rotationAngle}deg)`,
                        width: isSelected ? '64px' : '52px',
                        height: isSelected ? '64px' : '52px',
                        borderRadius: '50%',
                        background: isSelected
                          ? `linear-gradient(135deg, ${skill.color}, #0b0f1d)`
                          : 'rgba(11, 15, 29, 0.95)',
                        border: isSelected
                          ? `2px solid ${skill.color}`
                          : '1px solid rgba(255, 255, 255, 0.15)',
                        boxShadow: isSelected
                          ? `0 0 30px ${skill.color}, 0 10px 20px rgba(0, 0, 0, 0.8)`
                          : '0 8px 20px rgba(0, 0, 0, 0.5)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSelected ? '#000000' : skill.color,
                        cursor: 'pointer',
                        pointerEvents: 'auto',
                        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        zIndex: isSelected ? 20 : 15
                      }}
                      title={`${skill.name}: ${skill.percentage}%`}
                    >
                      <div style={{ transform: isSelected ? 'scale(1.15)' : 'scale(1)' }}>
                        {skill.icon}
                      </div>
                      <span
                        style={{
                          fontSize: '0.62rem',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 800,
                          color: isSelected ? '#000000' : '#ffffff',
                          marginTop: '2px'
                        }}
                      >
                        {skill.percentage}%
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Interaction Hint */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '0px',
                  fontSize: '0.75rem',
                  color: '#64748b',
                  fontFamily: 'var(--font-mono)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  background: 'rgba(0, 0, 0, 0.5)',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(255, 255, 255, 0.06)'
                }}
              >
                <span>👆 Touch / Drag circle or Click nodes to rotate</span>
              </div>
            </div>

            {/* Right: Selected Skill Detail & Quick Selector Grid */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div
                className="glass-panel"
                style={{
                  padding: '1.75rem',
                  border: `1.5px solid ${selectedSkill.color}50`,
                  boxShadow: `0 15px 40px rgba(0, 0, 0, 0.5), 0 0 25px ${selectedSkill.color}15`,
                  position: 'relative'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        color: selectedSkill.color,
                        background: `${selectedSkill.color}15`,
                        border: `1px solid ${selectedSkill.color}35`,
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        display: 'inline-block',
                        marginBottom: '0.4rem'
                      }}
                    >
                      {selectedSkill.category}
                    </span>
                    <h4 style={{ fontSize: '1.45rem', fontWeight: 800, color: '#f8fafc', margin: 0 }}>
                      {selectedSkill.name}
                    </h4>
                  </div>

                  <div
                    style={{
                      background: `linear-gradient(135deg, ${selectedSkill.color}25, ${selectedSkill.color}10)`,
                      border: `1.5px solid ${selectedSkill.color}60`,
                      padding: '0.4rem 0.85rem',
                      borderRadius: '10px',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: '1.3rem', fontWeight: 900, color: selectedSkill.color, lineHeight: 1 }}>
                      {selectedSkill.percentage}%
                    </div>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', textTransform: 'uppercase' }}>
                      Technical Expertise
                    </div>
                  </div>
                </div>

                <p style={{ fontSize: '0.92rem', color: '#cbd5e1', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                  {selectedSkill.desc}
                </p>

                {/* Progress Bar */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', color: '#94a3b8', fontFamily: 'var(--font-mono)', marginBottom: '0.35rem' }}>
                    <span>Technical Expertise</span>
                    <span style={{ color: selectedSkill.color, fontWeight: 700 }}>{selectedSkill.percentage}% Score</span>
                  </div>
                  <div
                    style={{
                      height: '8px',
                      background: 'rgba(255, 255, 255, 0.06)',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      border: '1px solid rgba(255, 255, 255, 0.1)'
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${selectedSkill.percentage}%`,
                        background: `linear-gradient(90deg, ${selectedSkill.color}88, ${selectedSkill.color})`,
                        borderRadius: '9999px',
                        boxShadow: `0 0 12px ${selectedSkill.color}`,
                        transition: 'width 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Selector Matrix of All 4 Core Skills */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '0.6rem'
                }}
              >
                {skillMetrics.map((sk, i) => (
                  <div
                    key={sk.id}
                    onClick={() => selectSkillAtIndex(i)}
                    className="glass-card"
                    style={{
                      padding: '0.65rem 0.85rem',
                      cursor: 'pointer',
                      border: selectedIndex === i ? `1.5px solid ${sk.color}` : '1px solid rgba(255, 255, 255, 0.08)',
                      background: selectedIndex === i ? `${sk.color}15` : 'rgba(13, 18, 35, 0.5)',
                      boxShadow: selectedIndex === i ? `0 0 20px ${sk.color}25` : 'none',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: selectedIndex === i ? '#ffffff' : '#cbd5e1' }}>
                        {sk.name.split(' ')[0]}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: sk.color, fontFamily: 'var(--font-mono)' }}>
                        {sk.percentage}%
                      </div>
                    </div>
                    <div style={{ color: sk.color }}>
                      {sk.icon}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
