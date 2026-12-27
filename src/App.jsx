import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import DivisionsSection from './components/DivisionsSection';
import AcademicHub from './components/AcademicHub';
import DocumentsSection from './components/DocumentsSection';
import AspirationSection from './components/AspirationSection';
import HelpdeskFloatingButton from './components/HelpdeskFloatingButton';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateToDivision = (divisionId = null) => {
    if (divisionId && window.setSelectedDivision) {
      window.setSelectedDivision(divisionId);
    }
    handleNavigate('divisions');
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'divisions', 'academic', 'documents', 'aspirations'];
      const scrollPosition = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-900 font-sans selection:bg-[#0071e3] selection:text-white antialiased relative">
      {/* Apple Translucent Navbar */}
      <Navbar 
        activeSection={activeSection} 
        setActiveSection={setActiveSection} 
      />

      {/* Main Experience */}
      <main>
        <Hero onNavigate={handleNavigate} />
        <AboutSection onNavigateToDivisions={handleNavigateToDivision} />
        <DivisionsSection />
        <AcademicHub />
        <DocumentsSection />
        <AspirationSection />
      </main>

      {/* Floating Action Helpdesk */}
      <HelpdeskFloatingButton onNavigateToAspirations={() => handleNavigate('aspirations')} />

      {/* Apple Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
