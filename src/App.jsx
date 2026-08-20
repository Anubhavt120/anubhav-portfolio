import React, { useState, useEffect } from 'react';
import Hero3DCanvas from './components/Hero3DCanvas';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio_theme') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div
      data-theme={theme}
      style={{
        position: 'relative',
        minHeight: '100vh',
        backgroundColor: theme === 'light' ? '#f8fafc' : '#060810',
        color: theme === 'light' ? '#0f172a' : '#f8fafc',
        transition: 'background-color 0.3s ease, color 0.3s ease'
      }}
    >
      {/* 3D Background Canvas Layer */}
      <Hero3DCanvas theme={theme} />

      {/* Navigation Bar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} theme={theme} onToggleTheme={toggleTheme} />

      {/* Main Content Sections */}
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      {/* Footer with Dark/Light Mode toggle and Resume action */}
      <Footer onOpenResume={() => setResumeOpen(true)} theme={theme} onToggleTheme={toggleTheme} />

      {/* Complete Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
