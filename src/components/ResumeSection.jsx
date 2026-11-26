import React, { useState } from 'react';
import { personalInfo, educationData, skillCategories, experienceData, projectsData, certificationsData } from '../data/portfolioData';
import { downloadResumePDF } from '../utils/resumeGenerator';
import {
  IconSparkles,
  IconDownload,
  IconPrinter,
  IconCopy,
  IconCheck,
  IconMail,
  IconPhone,
  IconMapPin,
  IconGithub,
  IconLinkedin,
  IconCheckCircle2,
  IconFileText,
  IconArrowUpRight
} from './Icons';

export default function ResumeSection({ onOpenModal }) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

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

  const handleCopyText = () => {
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
    <section
      id="resume"
      className="resume-section"
      style={{
        padding: '6rem 1.5rem',
        position: 'relative',
        zIndex: 1
      }}
    >
      <div
        style={{
          maxWidth: '960px',
          margin: '0 auto'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div className="section-tag">
            <IconSparkles size={14} />
            <span>Curriculum Vitae</span>
          </div>
          <h2 className="section-title">
            Official <span className="gradient-cyan-indigo">Resume & Credentials</span>
          </h2>
          <p className="section-desc" style={{ margin: '0 auto' }}>
            Verified software engineering resume. Download the official PDF document or review the interactive credentials below.
          </p>
        </div>

        {/* Action Controls Bar */}
        <div
          className="glass-panel"
          style={{
            padding: '1.25rem 1.75rem',
            marginBottom: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            border: '1px solid rgba(0, 240, 255, 0.3)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4), 0 0 25px rgba(0, 240, 255, 0.1)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '10px',
                background: 'rgba(0, 240, 255, 0.15)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                color: '#00f0ff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <IconFileText size={20} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                Anubhav_Tripathi_Resume.pdf
              </div>
              <div style={{ fontSize: '0.75rem', color: '#94a3b8', fontFamily: 'var(--font-mono)' }}>
                Official 1-Page Document • Ready for Download & Print
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {/* Direct Download Button */}
            <button
              onClick={handleDownloadPDF}
              className="btn-primary"
              disabled={downloading}
              style={{
                padding: '0.65rem 1.4rem',
                fontSize: '0.9rem',
                gap: '0.5rem'
              }}
            >
              <IconDownload size={17} />
              <span>{downloading ? 'Preparing PDF...' : 'Download Resume (PDF)'}</span>
            </button>

            {/* Print Button */}
            <button
              onClick={handlePrint}
              className="btn-secondary"
              style={{
                padding: '0.65rem 1.1rem',
                fontSize: '0.9rem',
                gap: '0.45rem'
              }}
              title="Print or Save as PDF"
            >
              <IconPrinter size={17} />
              <span>Print CV</span>
            </button>

            {/* Copy Text Button */}
            <button
              onClick={handleCopyText}
              className="btn-secondary"
              style={{
                padding: '0.65rem 1.1rem',
                fontSize: '0.9rem',
                gap: '0.45rem'
              }}
              title="Copy formatted resume text"
            >
              {copied ? <IconCheck size={17} style={{ color: '#10b981' }} /> : <IconCopy size={17} />}
              <span>{copied ? 'Copied!' : 'Copy Text'}</span>
            </button>
          </div>
        </div>

        {/* Printable & Interactive Resume Paper Frame */}
        <div
          id="printable-resume-frame"
          className="resume-paper-frame glass-panel"
          style={{
            background: 'linear-gradient(180deg, rgba(13, 18, 38, 0.95) 0%, rgba(9, 13, 26, 0.98) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '16px',
            padding: '3rem 3rem',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 240, 255, 0.08)',
            position: 'relative'
          }}
        >
          {/* Subtle Top Accent */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              background: 'linear-gradient(90deg, #00f0ff 0%, #6366f1 50%, #a855f7 100%)',
              borderTopLeftRadius: '16px',
              borderTopRightRadius: '16px'
            }}
          />

          {/* 1. Header (Centered) */}
          <div style={{ textAlign: 'center', marginBottom: '2rem', paddingBottom: '1.25rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <h1
              style={{
                fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)',
                fontWeight: 900,
                letterSpacing: '0.04em',
                color: '#f8fafc',
                marginBottom: '0.6rem'
              }}
            >
              ANUBHAV TRIPATHI
            </h1>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: '0.85rem',
                fontSize: '0.88rem',
                color: '#94a3b8'
              }}
            >
              <a
                href={`tel:${personalInfo.phone}`}
                style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <IconPhone size={14} className="text-cyan-400" />
                <span>{personalInfo.phone}</span>
              </a>
              <span>|</span>
              <a
                href={`mailto:${personalInfo.email}`}
                style={{ color: '#00f0ff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <IconMail size={14} />
                <span>{personalInfo.email}</span>
              </a>
              <span>|</span>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#cbd5e1', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <IconGithub size={14} />
                <span>github.com/{personalInfo.githubUsername}</span>
              </a>
              <span>|</span>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#38bdf8', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <IconLinkedin size={14} />
                <span>linkedin.com/in/{personalInfo.linkedinUsername}</span>
              </a>
              <span>|</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <IconMapPin size={14} />
                <span>{personalInfo.location}</span>
              </span>
            </div>
          </div>

          {/* 2. OBJECTIVE */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              OBJECTIVE
            </div>
            <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: '#cbd5e1', margin: 0 }}>
              {personalInfo.objective}
            </p>
          </div>

          {/* 3. EDUCATION */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              EDUCATION
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {educationData.map((edu) => (
                <div key={edu.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                      {edu.degree}
                    </span>
                    <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                      {edu.period}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    {edu.institution} | <span style={{ color: '#e2e8f0', fontWeight: 600 }}>{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. TECHNICAL SKILLS */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              TECHNICAL SKILLS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                <strong style={{ color: '#f8fafc', minWidth: '150px', display: 'inline-block' }}>Languages:</strong>
                <span>C, Java</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                <strong style={{ color: '#f8fafc', minWidth: '150px', display: 'inline-block' }}>Databases:</strong>
                <span>MySQL ,MongoDB</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                <strong style={{ color: '#f8fafc', minWidth: '150px', display: 'inline-block' }}>Frameworks:</strong>
                <span>ASP.Net MVC , Mern Stack</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                <strong style={{ color: '#f8fafc', minWidth: '150px', display: 'inline-block' }}>Tools:</strong>
                <span>GitHub, VS Code, IntelliJ IDEA,</span>
              </div>
              <div style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>
                <strong style={{ color: '#f8fafc', minWidth: '150px', display: 'inline-block' }}>CS Fundamentals:</strong>
                <span>DSA, OOP, DBMS, Operating Systems</span>
              </div>
            </div>
          </div>

          {/* 5. EXPERIENCE */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              EXPERIENCE
            </div>
            {experienceData.map((exp) => (
              <div key={exp.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                    {exp.role}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                    {exp.period}
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', color: '#818cf8', fontWeight: 600, fontStyle: 'italic', marginBottom: '0.5rem' }}>
                  {exp.company}
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* 6. PROJECTS */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              PROJECTS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Project 1 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                    IntellMeet | AI-Powered Enterprise Meeting & Collaboration Platform
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                    (Sep – Nov 2026)
                  </span>
                </div>
                <div style={{ margin: '0.2rem 0 0.35rem 0' }}>
                  <a
                    href="https://intellmeet-ochre-omega.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: '0.82rem',
                      color: '#00f0ff',
                      fontFamily: 'var(--font-mono)',
                      textDecoration: 'none',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}
                  >
                    <span>Live Demo: intellmeet-ochre-omega.vercel.app</span>
                    <IconArrowUpRight size={13} />
                  </a>
                </div>
                <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                    Architected and developed an AI-powered enterprise meeting platform during Full Stack Web Development Internship at Zidio Development.
                  </li>
                  <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                    Engineered low-latency WebRTC video conferencing with real-time video/audio streaming, live meeting chat, Q&A, and interactive polling using Socket.io.
                  </li>
                  <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                    Integrated AI Meeting Intelligence for automated real-time speech transcription, concise meeting summaries, and automatic extraction of key action items with Kanban task tracking.
                  </li>
                </ul>
              </div>

              {/* Project 2 */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#f8fafc' }}>
                    Carpet Management System: -Ongoing
                  </span>
                  <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontFamily: 'var(--font-mono)' }}>
                    (2026)
                  </span>
                </div>
                <ul style={{ margin: '0.4rem 0 0 0', paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                    Developed a Carpet Management System to manage carpet inventory, customer details, orders, and sales efficiently through a centralized system.
                  </li>
                  <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                    Implemented features for carpet stock management, order tracking, customer management, and reporting, reducing manual record-keeping and improving data accessibility.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 7. CERTIFICATIONS */}
          <div>
            <div
              style={{
                fontSize: '0.95rem',
                fontWeight: 800,
                color: '#00f0ff',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                paddingBottom: '0.35rem',
                marginBottom: '0.75rem',
                borderBottom: '1.5px solid rgba(0, 240, 255, 0.4)'
              }}
            >
              CERTIFICATIONS
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Database Programming with SQL (Oracle)
              </li>
              <li style={{ fontSize: '0.9rem', color: '#cbd5e1', lineHeight: 1.6 }}>
                Intro to Cybersecurity (Cisco)
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA Card */}
        <div
          style={{
            marginTop: '2rem',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap'
          }}
        >
          <button
            onClick={handleDownloadPDF}
            className="btn-primary"
            style={{
              padding: '0.85rem 2rem',
              fontSize: '1rem'
            }}
          >
            <IconDownload size={20} />
            <span>Download Official PDF Resume</span>
          </button>

          <a
            href="/Anubhav_Tripathi_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{
              padding: '0.85rem 1.8rem',
              fontSize: '1rem'
            }}
          >
            <IconFileText size={20} />
            <span>Open PDF in New Tab</span>
          </a>
        </div>
      </div>
    </section>
  );
}
