import React, { useState } from 'react';
import { personalInfo, skillCategories, experienceData, projectsData, educationData, certificationsData } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/resumeGenerator';
import {
  IconX,
  IconCopy,
  IconCheck,
  IconMail,
  IconPhone,
  IconMapPin,
  IconGithub,
  IconLinkedin,
  IconDownload,
  IconPrinter,
  IconSparkles,
  IconFileText,
  IconArrowUpRight
} from './Icons';

export default function ResumeModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPDF = () => {
    setDownloading(true);
    setTimeout(() => {
      downloadResumePDF();
      setDownloading(false);
    }, 200);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyProfile = () => {
    const text = `
ANUBHAV TRIPATHI
+91-7307030396 | anubhavtripathitripathiprs38@gmail.com | github.com/Anubhavt120 | linkedin.com/in/t-anubhav-tripathi | Greater Noida, India

OBJECTIVE
${personalInfo.objective}

EDUCATION
B.Tech — Computer Science & Engineering Batch (2025 – pursuing)
Noida Institute of Engineering and Technology, Greater Noida | CGPA: 7.82/10
Diploma — Computer Science & Engineering Batch (2022 – 2025)
Hewett Polytechnic Lucknow | 70%

TECHNICAL SKILLS
Languages: C, Java
Databases: MySQL ,MongoDB
Frameworks: ASP.Net MVC , Mern Stack 
Tools: GitHub, VS Code, IntelliJ IDEA,
CS Fundamentals: DSA, OOP, DBMS, Operating Systems

EXPERIENCE
Full Stack Web Development Intern (Sep – Nov 2026)
Zidio Development
• Engineered IntellMeet, an AI-powered enterprise meeting and collaboration platform with WebRTC video conferencing, automated transcription, and real-time collaboration.
• Integrated Socket.io for low-latency messaging, Google Gemini AI for smart meeting summaries and action item extraction, and Kanban workflows.

ASP.Net MVC Development Intern 2024 (July - August)
Techpile Technology (P) Ltd., Lucknow
• Developed web application modules implementing student, faculty, course, and attendance management workflows.
• Designed and integrated CRUD operations, user authentication, and database connectivity using Entity Framework, ensuring efficient data management and a user-friendly interface.

PROJECTS
IntellMeet | AI-Powered Enterprise Meeting & Collaboration Platform (Sep – Nov 2026)
Live: https://intellmeet-ochre-omega.vercel.app/
• Developed an AI-powered enterprise meeting and collaboration platform during Full Stack Web Development Internship at Zidio Development.
• Implemented low-latency WebRTC video conferencing with real-time video/audio streaming, live meeting chat, Q&A, and interactive polling using Socket.io.
• Integrated AI Meeting Intelligence for automated real-time speech transcription, concise meeting summaries, and automatic extraction of key action items with Kanban task tracking.

Carpet Management System: -Ongoing (2026)
• Developed a Carpet Management System to manage carpet inventory, customer details, orders, and sales efficiently through a centralized system.
• Implemented features for carpet stock management, order tracking, customer management, and reporting, reducing manual record-keeping and improving data accessibility.

CERTIFICATIONS
• Database Programming with SQL (Oracle)
• Intro to Cybersecurity (Cisco)
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div
      className="modal-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem'
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel"
        style={{
          maxWidth: '820px',
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '2rem 2.5rem',
          position: 'relative',
          border: '1px solid rgba(0, 240, 255, 0.35)',
          boxShadow: '0 25px 70px rgba(0, 0, 0, 0.95), 0 0 50px rgba(0, 240, 255, 0.2)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <IconFileText size={20} className="text-cyan-400" />
            <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-mono)', color: '#00f0ff', textTransform: 'uppercase', fontWeight: 600 }}>
              Curriculum Vitae Preview
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button
              onClick={handleDownloadPDF}
              className="btn-primary"
              disabled={downloading}
              style={{ padding: '0.45rem 1rem', fontSize: '0.82rem', borderRadius: '8px', gap: '0.4rem' }}
            >
              <IconDownload size={15} />
              <span>{downloading ? 'Downloading...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem', borderRadius: '8px' }}
            >
              <IconPrinter size={15} />
              <span>Print</span>
            </button>

            <button
              onClick={handleCopyProfile}
              className="btn-secondary"
              style={{ padding: '0.45rem 0.85rem', fontSize: '0.82rem', borderRadius: '8px' }}
            >
              {copied ? <IconCheck size={14} style={{ color: '#10b981' }} /> : <IconCopy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={onClose}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#f8fafc',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <IconX size={16} />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        {/* Header Profile */}
        <div style={{ textAlign: 'center', marginBottom: '1.75rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#f8fafc', letterSpacing: '0.04em' }}>
            {personalInfo.name}
          </h2>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.5rem', display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span>{personalInfo.phone}</span>
            <span>•</span>
            <span style={{ color: '#00f0ff' }}>{personalInfo.email}</span>
            <span>•</span>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" style={{ color: '#cbd5e1', textDecoration: 'none' }}>
              github.com/{personalInfo.githubUsername}
            </a>
            <span>•</span>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#38bdf8', textDecoration: 'none' }}>
              linkedin.com/in/{personalInfo.linkedinUsername}
            </a>
            <span>•</span>
            <span>{personalInfo.location}</span>
          </div>
        </div>

        {/* Objective */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Objective
          </h3>
          <p style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.65, background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px' }}>
            {personalInfo.objective}
          </p>
        </div>

        {/* Education */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Education
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            {educationData.map((edu) => (
              <div key={edu.id} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f1f5f9' }}>{edu.degree}</span>
                  <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>{edu.period}</span>
                </div>
                <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  {edu.institution} | <span style={{ color: '#f1f5f9', fontWeight: 600 }}>{edu.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Technical Skills
          </h3>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.88rem' }}>
            <div><strong style={{ color: '#f8fafc', width: '140px', display: 'inline-block' }}>Languages:</strong> <span style={{ color: '#cbd5e1' }}>C, Java</span></div>
            <div><strong style={{ color: '#f8fafc', width: '140px', display: 'inline-block' }}>Databases:</strong> <span style={{ color: '#cbd5e1' }}>MySQL ,MongoDB</span></div>
            <div><strong style={{ color: '#f8fafc', width: '140px', display: 'inline-block' }}>Frameworks:</strong> <span style={{ color: '#cbd5e1' }}>ASP.Net MVC , Mern Stack</span></div>
            <div><strong style={{ color: '#f8fafc', width: '140px', display: 'inline-block' }}>Tools:</strong> <span style={{ color: '#cbd5e1' }}>GitHub, VS Code, IntelliJ IDEA,</span></div>
            <div><strong style={{ color: '#f8fafc', width: '140px', display: 'inline-block' }}>CS Fundamentals:</strong> <span style={{ color: '#cbd5e1' }}>DSA, OOP, DBMS, Operating Systems</span></div>
          </div>
        </div>

        {/* Experience */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Experience
          </h3>
          {experienceData.map((exp) => (
            <div key={exp.id} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <span style={{ fontWeight: 700, color: '#f1f5f9' }}>{exp.role}</span>
                <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>{exp.period}</span>
              </div>
              <div style={{ fontSize: '0.85rem', color: '#818cf8', marginBottom: '0.4rem', fontStyle: 'italic' }}>{exp.company}</div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Projects */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Projects
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {projectsData.map((proj) => (
              <div key={proj.id} style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, color: '#f1f5f9', fontSize: '0.92rem' }}>
                    {proj.title} {proj.subtitle && `(${proj.subtitle})`}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>{proj.period}</span>
                </div>
                {proj.liveUrl && (
                  <div style={{ marginTop: '0.2rem', marginBottom: '0.25rem' }}>
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: '0.8rem',
                        color: '#00f0ff',
                        fontFamily: 'var(--font-mono)',
                        textDecoration: 'none',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem'
                      }}
                    >
                      <span>Live: {proj.liveUrl.replace('https://', '')}</span>
                      <IconArrowUpRight size={13} />
                    </a>
                  </div>
                )}
                <ul style={{ margin: '0.3rem 0 0 0', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                  {proj.features.map((feat, idx) => (
                    <li key={idx} style={{ fontSize: '0.85rem', color: '#cbd5e1', lineHeight: 1.55 }}>
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 style={{ fontSize: '0.85rem', color: '#00f0ff', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Certifications
          </h3>
          <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '0.85rem', borderRadius: '8px' }}>
            <ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              {certificationsData.map((c) => (
                <li key={c.id} style={{ fontSize: '0.85rem', color: '#cbd5e1' }}>
                  {c.title} ({c.issuer})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
