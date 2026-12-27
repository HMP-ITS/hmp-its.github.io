import React, { useState } from 'react';
import { 
  GraduationCap, BookOpen, Calendar, Compass, 
  ExternalLink, ArrowUpRight, Copy, Check, FileCheck, 
  Wifi, CreditCard, HeartPulse, ShieldAlert, Sparkles
} from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function AcademicHub() {
  const [activeSubTab, setActiveSubTab] = useState('links'); // 'links', 'onboarding', 'templates', 'calendar'
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2500);
  };

  return (
    <section id="academic" className="py-24 bg-[#f5f5f7] text-neutral-900 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold text-[#0071e3] tracking-wide uppercase">
            Ekosistem Riset & Studi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-neutral-900">
            Pusat Akademik & Riset.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
            Portal terpadu instrumen beasiswa, panduan mahasiswa baru, standar afiliasi publikasi jurnal, dan kalender kelulusan pascasarjana ITS.
          </p>
        </div>

        {/* Apple Segmented Switcher (4 Tabs) */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-neutral-200/70 backdrop-blur-md rounded-full border border-neutral-300/50 shadow-inner overflow-x-auto max-w-full">
            <button
              onClick={() => setActiveSubTab('links')}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeSubTab === 'links'
                  ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Tautan Cepat
            </button>
            <button
              onClick={() => setActiveSubTab('onboarding')}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeSubTab === 'onboarding'
                  ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Panduan Mahasiswa Baru
            </button>
            <button
              onClick={() => setActiveSubTab('templates')}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeSubTab === 'templates'
                  ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Template & Publikasi
            </button>
            <button
              onClick={() => setActiveSubTab('calendar')}
              className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                activeSubTab === 'calendar'
                  ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Kalender Akademik
            </button>
          </div>
        </div>

        {/* SUBTAB 1: TAUTAN CEPAT AKADEMIK */}
        {activeSubTab === 'links' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in duration-300">
            {organizationData.academicHub.quickLinks.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-[2rem] p-7 sm:p-8 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] hover:border-neutral-300 transition-all flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                      {item.badge}
                    </span>
                    <span className="text-xs text-neutral-400 font-medium">
                      {item.source}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-neutral-900 group-hover:text-[#0071e3] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs text-neutral-500 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#0071e3]">
                  <span>Kunjungi Portal Resmi</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </a>
            ))}
          </div>
        )}

        {/* SUBTAB 2: PANDUAN MAHASISWA BARU (ONBOARDING) */}
        {activeSubTab === 'onboarding' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="bg-white rounded-[2.5rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-2">
              <span className="text-[11px] font-semibold text-[#0071e3] uppercase tracking-wider block">
                Langkah Awal Studi Pascasarjana
              </span>
              <h3 className="text-2xl font-semibold text-neutral-900">
                {organizationData.academicHub.onboardingGuide.headline}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-500 max-w-2xl leading-relaxed">
                {organizationData.academicHub.onboardingGuide.subheadline}
              </p>
            </div>

            {/* Steps Bento Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {organizationData.academicHub.onboardingGuide.steps.map((step, sIdx) => (
                <div 
                  key={sIdx}
                  className="bg-white rounded-[2rem] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#EAA023] tracking-widest">
                        LANGKAH {step.number}
                      </span>
                      <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                        {step.category}
                      </span>
                    </div>

                    <h4 className="text-base font-semibold text-neutral-900 leading-snug">
                      {step.title}
                    </h4>

                    <p className="text-xs text-neutral-500 leading-relaxed font-normal">
                      {step.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100">
                    <a
                      href={step.actionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071e3] hover:underline"
                    >
                      <span>{step.actionText}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUBTAB 3: TEMPLATE & PANDUAN PUBLIKASI ILMIAH */}
        {activeSubTab === 'templates' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Standar Afiliasi Resmi ITS (Box Khusus Anti-Gagal Scopus) */}
            <div className="bg-[#121216] text-white rounded-[2.5rem] p-8 sm:p-10 border border-neutral-800 shadow-xl space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold text-[#EAA023] uppercase tracking-wider block">
                  Standar Wajib Publikasi Ilmiah
                </span>
                <h3 className="text-2xl font-semibold text-white">
                  {organizationData.academicHub.templatesAndPublishing.affiliationGuide.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
                  {organizationData.academicHub.templatesAndPublishing.affiliationGuide.importantNote}
                </p>
              </div>

              {/* Format Cards with One-Click Copy */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {organizationData.academicHub.templatesAndPublishing.affiliationGuide.formats.map((af, aIdx) => (
                  <div 
                    key={aIdx}
                    className="bg-white/[0.05] border border-white/10 rounded-2xl p-5 space-y-3 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-neutral-300">
                        {af.lang}
                      </span>
                      <button
                        onClick={() => copyToClipboard(af.format, aIdx)}
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 hover:text-white bg-white/10 hover:bg-white/20 px-2.5 py-1 rounded-full transition-colors"
                        title="Salin ke papan klip"
                      >
                        {copiedIndex === aIdx ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Tersalin!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Salin</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="p-3 bg-black/40 rounded-xl font-mono text-[11px] text-neutral-200 border border-white/5 leading-relaxed">
                      {af.format}
                    </div>

                    <div className="text-[10px] text-neutral-400 leading-normal">
                      <span className="text-neutral-500 font-semibold block">Contoh Penerapan:</span>
                      <span className="italic">{af.example}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Resources & Checkers Grid */}
            <div className="space-y-4">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                Instrumen Pendukung Riset & Publikasi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {organizationData.academicHub.templatesAndPublishing.resources.map((res, rIdx) => (
                  <a
                    key={rIdx}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group bg-white rounded-[2rem] p-6 sm:p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.02)] hover:border-neutral-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                          {res.badge}
                        </span>
                        <span className="text-[11px] text-neutral-400 font-medium">
                          {res.type}
                        </span>
                      </div>

                      <h4 className="text-base font-semibold text-neutral-900 group-hover:text-[#0071e3] transition-colors leading-snug">
                        {res.title}
                      </h4>

                      <p className="text-xs text-neutral-500 leading-relaxed font-normal">
                        {res.desc}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#0071e3]">
                      <span>Buka Tautan Resmi</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </a>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* SUBTAB 4: KALENDER AKADEMIK */}
        {activeSubTab === 'calendar' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Calendar Banner */}
            <div className="bg-[#121216] text-white rounded-[2.5rem] p-8 sm:p-10 border border-neutral-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-[11px] font-semibold text-[#EAA023] uppercase tracking-wider block">
                  Jadwal Resmi Semester Aktif
                </span>
                <h3 className="text-2xl font-semibold text-white">
                  Kalender Akademik Institut Teknologi Sepuluh Nopember
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 max-w-xl">
                  Pantau tanggal-tanggal penting masa perkuliahan, registrasi FRS/KRS, batas sidang tesis/disertasi, hingga agenda wisuda pascasarjana.
                </p>
              </div>

              <a
                href={organizationData.academicHub.academicCalendar.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-white text-black hover:bg-neutral-200 text-xs font-semibold tracking-tight transition-all shadow-md flex items-center gap-2 flex-shrink-0"
              >
                <span>Buka Dokumen Kalender Resmi ITS</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Timeline Milestones Pascasarjana */}
            <div className="bg-white rounded-[2rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                Tahapan Kunci Linimasa Pascasarjana (S2 & S3)
              </span>

              <div className="space-y-4">
                {organizationData.academicHub.academicCalendar.timelineEvents.map((event, eIdx) => (
                  <div 
                    key={eIdx}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-[#f5f5f7] border border-neutral-200/60 gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#0071e3]" />
                        <span className="text-xs font-semibold text-neutral-900">{event.title}</span>
                      </div>
                      <p className="text-xs text-neutral-500 pl-4">{event.desc}</p>
                    </div>

                    <span className="text-[10px] font-semibold uppercase px-3 py-1 rounded-full bg-white text-neutral-700 border border-neutral-200/60 self-start sm:self-auto flex-shrink-0">
                      {event.phase}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
