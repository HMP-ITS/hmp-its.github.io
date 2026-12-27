import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, GraduationCap, Users, UserCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function DivisionsSection() {
  const [selectedDivId, setSelectedDivId] = useState(organizationData.divisions[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [programFilter, setProgramFilter] = useState('ALL');
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    window.setSelectedDivision = (id) => {
      setSelectedDivId(id);
      setSearchQuery('');
    };
    return () => {
      delete window.setSelectedDivision;
    };
  }, []);

  const currentDiv = organizationData.divisions.find(d => d.id === selectedDivId) || organizationData.divisions[0];

  // Global search across all divisions
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return null;
    const query = searchQuery.toLowerCase().trim();
    const results = [];

    organizationData.divisions.forEach(div => {
      if (div.leader.name.toLowerCase().includes(query) || div.leader.department.toLowerCase().includes(query)) {
        results.push({ ...div.leader, divisionName: div.name, divisionId: div.id });
      }
      if (div.secretary.name.toLowerCase().includes(query) || div.secretary.department.toLowerCase().includes(query)) {
        results.push({ ...div.secretary, divisionName: div.name, divisionId: div.id });
      }
      div.staff.forEach(s => {
        if (s.name.toLowerCase().includes(query) || s.department.toLowerCase().includes(query)) {
          results.push({ ...s, role: 'Staff Divisi', divisionName: div.name, divisionId: div.id });
        }
      });
    });

    return results;
  }, [searchQuery]);

  // Filter staff by program
  const filteredStaff = useMemo(() => {
    if (programFilter === 'ALL') return currentDiv.staff;
    if (programFilter === 'S2') return currentDiv.staff.filter(s => s.program.includes('S2'));
    if (programFilter === 'S3') return currentDiv.staff.filter(s => s.program.includes('S3'));
    return currentDiv.staff;
  }, [currentDiv, programFilter]);

  // Smooth scroll handler for mobile scrollbar
  const scrollTabs = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="divisions" className="py-24 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-semibold text-[#0071e3] tracking-wide uppercase">
            Struktur Kerja
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-neutral-900">
            7 Divisi HMP ITS.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
            Pilar-pilar penggerak organisasi yang mendedikasikan waktu dan gagasan untuk memajukan riset, keilmuan, dan pelayanan mahasiswa pascasarjana.
          </p>
        </div>

        {/* Apple Minimalist Search Bar */}
        <div className="max-w-md mx-auto mb-10">
          <div className="relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari pengurus atau departemen..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-16 py-2.5 rounded-full bg-[#f5f5f7] border border-neutral-200 text-xs sm:text-sm text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-neutral-400 hover:text-neutral-700"
              >
                Batal
              </button>
            )}
          </div>
        </div>

        {/* Global Search Results */}
        {searchResults !== null ? (
          <div className="bg-[#f5f5f7] rounded-[2rem] p-8 border border-neutral-200 space-y-6 mb-12">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-neutral-900">
                Hasil Pencarian: <span className="text-[#0071e3]">{searchResults.length} orang</span>
              </h3>
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-[#0071e3] hover:underline"
              >
                Kembali ke Tampilan Divisi
              </button>
            </div>

            {searchResults.length === 0 ? (
              <p className="text-xs text-neutral-500 py-6 text-center">
                Tidak ada pengurus dengan kata kunci &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {searchResults.map((res, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-neutral-200/80 shadow-sm space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-700">
                        {res.role}
                      </span>
                      <span className="text-[10px] font-medium text-neutral-500">
                        {res.program}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-neutral-900">{res.name}</h4>
                    <p className="text-xs text-neutral-500">{res.department}</p>
                    <div className="pt-2 border-t border-neutral-100 flex items-center justify-between text-[11px]">
                      <span className="text-neutral-600 truncate">{res.divisionName}</span>
                      <button
                        onClick={() => {
                          setSelectedDivId(res.divisionId);
                          setSearchQuery('');
                        }}
                        className="text-[#0071e3] font-medium hover:underline flex-shrink-0"
                      >
                        Buka →
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Normal Division Browser */
          <div className="space-y-8">
            
            {/* FIXED 7 DIVISIONS SWITCHER:
                - On desktop: wraps gracefully with justify-center, NEVER getting cut off.
                - On mobile: horizontal scroll container starting from scrollLeft: 0 (justify-start), with arrows. */}
            <div className="relative max-w-4xl mx-auto">
              {/* Mobile scroll buttons */}
              <div className="flex md:hidden items-center justify-between mb-2 px-1">
                <span className="text-[11px] text-neutral-400 font-medium">Geser untuk memilih divisi:</span>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => scrollTabs('left')}
                    className="p-1 rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                    aria-label="Scroll left"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={() => scrollTabs('right')}
                    className="p-1 rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                    aria-label="Scroll right"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Division buttons container */}
              <div 
                ref={scrollContainerRef}
                className="flex items-center gap-2 overflow-x-auto pb-2 scroll-smooth md:flex-wrap md:justify-center md:overflow-visible px-1"
              >
                {organizationData.divisions.map((div, idx) => {
                  const isSelected = div.id === selectedDivId;
                  return (
                    <button
                      key={div.id}
                      onClick={() => {
                        setSelectedDivId(div.id);
                        setProgramFilter('ALL');
                      }}
                      className={`flex-shrink-0 px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-2 ${
                        isSelected
                          ? 'bg-neutral-900 text-white font-semibold shadow-md scale-100 ring-2 ring-neutral-900/10'
                          : 'bg-[#f5f5f7] text-neutral-700 hover:text-neutral-900 hover:bg-neutral-200/80 border border-neutral-200/70'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isSelected ? 'bg-[#EAA023]' : 'bg-neutral-400'}`} />
                      <span className="whitespace-nowrap">{div.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Division Banner Card */}
            <div className="bg-[#121216] text-white rounded-[2.5rem] p-8 sm:p-12 border border-neutral-800 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 space-y-4 max-w-3xl">
                <span className="text-[11px] font-semibold text-[#EAA023] uppercase tracking-wider block">
                  Mandat & Ruang Lingkup Kerja
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-white">
                  {currentDiv.name}
                </h3>
                <p className="text-sm sm:text-base text-neutral-400 font-normal leading-relaxed">
                  {currentDiv.description}
                </p>
              </div>
            </div>

            {/* Pimpinan Divisi */}
            <div className="space-y-3">
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                Pimpinan Divisi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Ketua */}
                <div className="bg-[#f5f5f7] rounded-2xl p-5 border border-neutral-200/60 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-[#0071e3]" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-neutral-200/80 text-neutral-800 inline-block">
                      {currentDiv.leader.role}
                    </span>
                    <h4 className="text-sm font-semibold text-neutral-900 truncate">
                      {currentDiv.leader.name}
                    </h4>
                    <p className="text-xs text-neutral-500 truncate">
                      {currentDiv.leader.program} • {currentDiv.leader.department}
                    </p>
                    <p className="text-[10px] text-neutral-400 font-mono">
                      NRP: {currentDiv.leader.nrp}
                    </p>
                  </div>
                </div>

                {/* Sekretaris */}
                <div className="bg-[#f5f5f7] rounded-2xl p-5 border border-neutral-200/60 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-800 flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-neutral-200/80 text-neutral-800 inline-block">
                      {currentDiv.secretary.role}
                    </span>
                    <h4 className="text-sm font-semibold text-neutral-900 truncate">
                      {currentDiv.secretary.name}
                    </h4>
                    <p className="text-xs text-neutral-500 truncate">
                      {currentDiv.secretary.program} • {currentDiv.secretary.department}
                    </p>
                    <p className="text-[10px] text-neutral-400 font-mono">
                      NRP: {currentDiv.secretary.nrp}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Staf Divisi Bento Grid with Program Filter */}
            <div className="space-y-4 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block">
                  Anggota & Staf Divisi ({currentDiv.staff.length} orang)
                </span>

                {/* Filter Pills */}
                <div className="inline-flex p-1 bg-[#f5f5f7] rounded-full border border-neutral-200 text-xs">
                  <button
                    onClick={() => setProgramFilter('ALL')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      programFilter === 'ALL' ? 'bg-white shadow-sm text-neutral-900 font-semibold' : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Semua ({currentDiv.staff.length})
                  </button>
                  <button
                    onClick={() => setProgramFilter('S2')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      programFilter === 'S2' ? 'bg-white shadow-sm text-neutral-900 font-semibold' : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Magister S2
                  </button>
                  <button
                    onClick={() => setProgramFilter('S3')}
                    className={`px-3 py-1 rounded-full font-medium transition-all ${
                      programFilter === 'S3' ? 'bg-white shadow-sm text-neutral-900 font-semibold' : 'text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Doktor S3
                  </button>
                </div>
              </div>

              {/* Grid of Staff Members */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {filteredStaff.map((staff, sIdx) => (
                  <div 
                    key={sIdx}
                    className="bg-[#f5f5f7] rounded-2xl p-4 border border-neutral-200/60 hover:bg-white hover:border-neutral-300 hover:shadow-sm transition-all space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-semibold px-2 py-0.5 rounded-full bg-white text-neutral-700 border border-neutral-200/60">
                        {staff.program}
                      </span>
                      <span className="text-neutral-400 font-mono">
                        {staff.nrp}
                      </span>
                    </div>

                    <h5 className="text-xs sm:text-sm font-semibold text-neutral-900 truncate" title={staff.name}>
                      {staff.name}
                    </h5>

                    <p className="text-[11px] text-neutral-500 truncate" title={staff.department}>
                      {staff.department}
                    </p>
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
