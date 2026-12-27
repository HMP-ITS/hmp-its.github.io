import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, BookOpen, ShieldCheck, 
  Users, Layers, FileText, MessageSquare, 
  Sparkles, ExternalLink, Menu, X
} from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function Navbar({ activeSection, setActiveSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [aboutDropdown, setAboutDropdown] = useState(false);
  const [divisionDropdown, setDivisionDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navTo = (sectionId, subTab = null) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    setAboutDropdown(false);
    setDivisionDropdown(false);

    if (subTab && window.setAboutTab) {
      window.setAboutTab(subTab);
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-[#000000]/80 backdrop-blur-2xl border-b border-white/[0.08] py-2.5 shadow-2xl' 
        : 'bg-[#000000]/60 backdrop-blur-xl border-b border-white/[0.05] py-3.5'
    }`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Apple Style Brand Emblem */}
          <button 
            onClick={() => navTo('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-white p-1 flex items-center justify-center shadow-sm ring-2 ring-white/20 group-hover:ring-its-gold transition-all">
              <img 
                src="/images/Lambang.png" 
                alt="Logo HMP ITS" 
                className="w-full h-full object-contain"
              />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-white text-xs font-semibold tracking-tight">
                  HMP ITS
                </span>
                <span className="text-[10px] text-white/40 font-normal">
                  2026
                </span>
              </div>
            </div>
          </button>

          {/* Apple Minimalist Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* Beranda */}
            <button
              onClick={() => navTo('home')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'home' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Beranda
            </button>

            {/* Tentang HMP */}
            <div 
              className="relative"
              onMouseEnter={() => setAboutDropdown(true)}
              onMouseLeave={() => setAboutDropdown(false)}
            >
              <button
                onClick={() => navTo('about')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === 'about' 
                    ? 'text-white bg-white/10' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Tentang
                <ChevronDown className={`w-3 h-3 opacity-60 transition-transform duration-200 ${aboutDropdown ? 'rotate-180' : ''}`} />
              </button>

              {aboutDropdown && (
                <div className="absolute top-full left-0 w-60 pt-2 animate-in fade-in zoom-in-95 duration-150">
                  <div className="bg-[#121214]/95 backdrop-blur-2xl rounded-2xl border border-white/10 p-1.5 shadow-2xl space-y-0.5">
                    <button
                      onClick={() => navTo('about', 'profil')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-sky-400" />
                      <span>Profil & Sejarah</span>
                    </button>
                    <button
                      onClick={() => navTo('about', 'visimisi')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Visi, Misi & Nilai</span>
                    </button>
                    <button
                      onClick={() => navTo('about', 'lambang')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Makna Lambang</span>
                    </button>
                    <button
                      onClick={() => navTo('about', 'struktur')}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors text-left"
                    >
                      <Users className="w-3.5 h-3.5 text-purple-400" />
                      <span>BPH & Pembina</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Divisi */}
            <div 
              className="relative"
              onMouseEnter={() => setDivisionDropdown(true)}
              onMouseLeave={() => setDivisionDropdown(false)}
            >
              <button
                onClick={() => navTo('divisions')}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === 'divisions' 
                    ? 'text-white bg-white/10' 
                    : 'text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                Divisi
                <ChevronDown className={`w-3 h-3 opacity-60 transition-transform duration-200 ${divisionDropdown ? 'rotate-180' : ''}`} />
              </button>

              {divisionDropdown && (
                <div className="absolute top-full left-0 w-72 pt-2 animate-in fade-in zoom-in-95 duration-150">
                  <div className="bg-[#121214]/95 backdrop-blur-2xl rounded-2xl border border-white/10 p-1.5 shadow-2xl space-y-0.5">
                    {organizationData.divisions.map((div) => (
                      <button
                        key={div.id}
                        onClick={() => {
                          navTo('divisions');
                          if (window.setSelectedDivision) {
                            window.setSelectedDivision(div.id);
                          }
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-neutral-300 hover:text-white hover:bg-white/10 transition-colors text-left truncate"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-its-gold flex-shrink-0" />
                        <span className="truncate">{div.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Akademik & Riset Hub */}
            <button
              onClick={() => navTo('academic')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'academic' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Akademik & Riset
            </button>

            {/* Dokumen */}
            <button
              onClick={() => navTo('documents')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'documents' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Dokumen & AD/ART
            </button>

            {/* Aspirasi */}
            <button
              onClick={() => navTo('aspirations')}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeSection === 'aspirations' 
                  ? 'text-white bg-white/10' 
                  : 'text-neutral-400 hover:text-white hover:bg-white/5'
              }`}
            >
              Layanan & Aspirasi
            </button>
          </nav>

          {/* Apple Pill Action CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href={organizationData.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white transition-colors p-1.5"
              title="Instagram HMP ITS"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <button
              onClick={() => navTo('aspirations')}
              className="px-3.5 py-1.5 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold tracking-tight transition-all"
            >
              Kirim Aspirasi
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-full text-neutral-400 hover:text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-[#000000]/95 backdrop-blur-3xl border-t border-white/10 px-6 py-6 space-y-4 animate-in fade-in duration-200">
          <button
            onClick={() => navTo('home')}
            className={`w-full text-left text-sm font-medium ${activeSection === 'home' ? 'text-white' : 'text-neutral-400'}`}
          >
            Beranda
          </button>
          <div className="pt-2 border-t border-white/10 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">Tentang HMP</span>
            <div className="pl-3 space-y-2">
              <button onClick={() => navTo('about', 'profil')} className="block text-xs text-neutral-400 hover:text-white">Profil & Sejarah</button>
              <button onClick={() => navTo('about', 'visimisi')} className="block text-xs text-neutral-400 hover:text-white">Visi, Misi & Nilai</button>
              <button onClick={() => navTo('about', 'lambang')} className="block text-xs text-neutral-400 hover:text-white">Makna Lambang</button>
              <button onClick={() => navTo('about', 'struktur')} className="block text-xs text-neutral-400 hover:text-white">BPH & Pembina</button>
            </div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <button onClick={() => navTo('divisions')} className={`w-full text-left text-sm font-medium ${activeSection === 'divisions' ? 'text-white' : 'text-neutral-400'}`}>
              Daftar 7 Divisi
            </button>
          </div>
          <button onClick={() => navTo('academic')} className={`w-full text-left text-sm font-medium ${activeSection === 'academic' ? 'text-white' : 'text-neutral-400'}`}>
            Pusat Akademik & Riset
          </button>
          <button onClick={() => navTo('documents')} className={`w-full text-left text-sm font-medium ${activeSection === 'documents' ? 'text-white' : 'text-neutral-400'}`}>
            Dokumen & AD/ART
          </button>
          <button onClick={() => navTo('aspirations')} className={`w-full text-left text-sm font-medium ${activeSection === 'aspirations' ? 'text-white' : 'text-neutral-400'}`}>
            Layanan & Aspirasi
          </button>
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <a href={organizationData.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-neutral-400 hover:text-white">
              Instagram @{organizationData.contact.instagram}
            </a>
            <button onClick={() => navTo('aspirations')} className="px-4 py-1.5 rounded-full bg-white text-black text-xs font-semibold">
              Kirim Aspirasi
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
