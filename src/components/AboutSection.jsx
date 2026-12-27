import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Sparkles, ShieldCheck, Users, 
  Target, Award, GraduationCap, Cog, PenTool, 
  ChevronRight, Calendar, Landmark, GitFork, LayoutGrid
} from 'lucide-react';
import { organizationData } from '../data/organizationData';
import OrganogramTree from './OrganogramTree';

export default function AboutSection({ onNavigateToDivisions }) {
  const [activeTab, setActiveTab] = useState('profil');
  const [structureView, setStructureView] = useState('cards'); // 'cards' or 'tree'

  useEffect(() => {
    window.setAboutTab = (tab) => {
      setActiveTab(tab);
    };
    return () => {
      delete window.setAboutTab;
    };
  }, []);

  const tabs = [
    { id: 'profil', label: 'Profil & Sejarah' },
    { id: 'visimisi', label: 'Visi, Misi & Nilai' },
    { id: 'lambang', label: 'Makna Lambang' },
    { id: 'struktur', label: 'BPH & Pembina' },
  ];

  return (
    <section id="about" className="py-24 bg-[#f5f5f7] text-neutral-900 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold text-[#0071e3] tracking-wide uppercase">
            Tentang Organisasi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-neutral-900">
            Mengenal HMP ITS.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
            Organisasi kemahasiswaan yang berorientasi pada integritas ilmiah, kebebasan akademik, dan sinergi lintas disiplin keilmuan di Institut Teknologi Sepuluh Nopember.
          </p>
        </div>

        {/* Apple Segmented Control Pills */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-neutral-200/70 backdrop-blur-md rounded-full border border-neutral-300/50 shadow-inner overflow-x-auto max-w-full">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-neutral-900 shadow-sm font-semibold'
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Profil & Sejarah (Apple Bento Grid) */}
        {activeTab === 'profil' && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 animate-in fade-in duration-300">
            
            {/* Bento Card 1: Profil Utama (Large Focal Card) */}
            <div className="md:col-span-7 bg-white rounded-[2rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                  Identitas Kelembagaan
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 leading-snug">
                  Wadah Tunggal Pascasarjana Magister & Doktoral ITS.
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                  Himpunan Mahasiswa Pascasarjana Institut Teknologi Sepuluh Nopember (HMP ITS) menaungi seluruh mahasiswa program Magister (S2) dan Doktoral (S3) di lingkungan ITS Surabaya.
                </p>
                <p className="text-sm text-neutral-600 leading-relaxed font-normal">
                  HMP ITS berperan sebagai episentrum pengembangan kapasitas intelektual, advokasi kemahasiswaan, serta forum kolaborasi riset strategis guna menghasilkan kontribusi nyata bagi bangsa.
                </p>
              </div>

              {/* Sifat & Asas Minimalist Pills */}
              <div className="pt-4 border-t border-neutral-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-[#f5f5f7] p-3.5 rounded-2xl border border-neutral-200/60">
                  <span className="font-semibold text-neutral-900 block mb-0.5">Asas Organisasi</span>
                  <span className="text-neutral-500 text-[11px] leading-relaxed">
                    Pancasila dan UUD 1945 serta etika akademik perguruan tinggi.
                  </span>
                </div>
                <div className="bg-[#f5f5f7] p-3.5 rounded-2xl border border-neutral-200/60">
                  <span className="font-semibold text-neutral-900 block mb-0.5">Sifat Keorganisasian</span>
                  <span className="text-neutral-500 text-[11px] leading-relaxed">
                    Akademik, profesional, mandiri, inklusif, inovatif, kolaboratif, kontributif, dan bukan organisasi politik praktis.
                  </span>
                </div>
              </div>
            </div>

            {/* Bento Card 2: Sejarah & SK Rektor */}
            <div className="md:col-span-5 bg-[#121216] text-white rounded-[2rem] p-8 sm:p-10 border border-neutral-800 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#EAA023]">
                  <Calendar className="w-4 h-4" />
                  <span>5 Januari 2026</span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-white leading-snug">
                  Sejarah Kelahiran & Legalitas Organisasi.
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  HMP ITS didirikan secara resmi di Surabaya sebagai babak baru keterpaduan seluruh departemen pascasarjana di lingkungan Kampus ITS Sukolilo.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 text-xs text-neutral-300 space-y-1">
                  <span className="font-semibold text-white block">Surat Keputusan Rektor:</span>
                  <span className="text-[11px] text-neutral-400 block font-mono">
                    Nomor 179/IT2/T/HK.00.01/I/2026
                  </span>
                  <span className="text-[11px] text-neutral-400 block">
                    Tentang Susunan Kepengurusan Organisasi Kemahasiswaan ITS Periode 2026.
                  </span>
                </div>

                <div className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 text-xs text-neutral-300">
                  <span className="font-semibold text-white block mb-0.5">Kabinet & Musyawarah Besar:</span>
                  <span className="text-[11px] text-neutral-400 block">
                    {organizationData.cabinetName} (AD Aturan Tambahan Pasal 16). MUBES menjadi forum tertinggi yang mengesahkan AD/ART secara konstitusional.
                  </span>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: Visi, Misi & Nilai */}
        {activeTab === 'visimisi' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            
            {/* Visi Showcase (Apple Keynote Minimalist Card) */}
            <div className="bg-white rounded-[2rem] p-8 sm:p-12 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] text-center space-y-4">
              <span className="text-[11px] font-semibold text-[#0071e3] uppercase tracking-wider block">
                Visi Jangka Panjang
              </span>
              <p className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight text-neutral-900 max-w-3xl mx-auto leading-relaxed">
                &ldquo;{organizationData.vision}&rdquo;
              </p>
              <p className="text-xs text-neutral-400 font-medium">
                Anggaran Dasar (AD) HMP ITS 2026 — Bab III Pasal 7
              </p>
            </div>

            {/* 5 Misi (Apple Clean Numbered List) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {organizationData.mission.map((item, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-[1.75rem] p-6 border border-neutral-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] space-y-3"
                >
                  <span className="text-xs font-semibold text-neutral-400 block">
                    Misi 0{idx + 1}
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed font-normal">
                    {item}
                  </p>
                </div>
              ))}
            </div>

            {/* Nilai-Nilai Organisasi */}
            <div className="bg-white rounded-[2rem] p-8 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                  Tata Nilai Fundamental
                </span>
                <span className="text-[11px] text-neutral-400">
                  AD Bab III Pasal 9: Pancasila, Nilai ITS, Integritas, Profesionalisme, Sinergi, Pelayanan, Kolaborasi, Kebermanfaatan, Keadilan &amp; Tanggung Jawab Ilmiah
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {organizationData.values.map((val, idx) => (
                  <div key={idx} className="bg-[#f5f5f7] rounded-2xl p-4 border border-neutral-200/60 space-y-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EAA023] block" />
                    <h4 className="text-xs font-semibold text-neutral-900">{val.title}</h4>
                    <p className="text-[11px] text-neutral-500 leading-relaxed font-normal">{val.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: Makna Lambang */}
        {activeTab === 'lambang' && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Emblem Presentation Podium */}
              <div className="md:col-span-5 bg-white rounded-[2rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] text-center space-y-4">
                <div className="w-48 h-48 sm:w-56 sm:h-56 mx-auto p-4 bg-[#f5f5f7] rounded-3xl flex items-center justify-center border border-neutral-200/80">
                  <img 
                    src="/images/Lambang_with_Text.png" 
                    alt="Lambang HMP ITS" 
                    className="w-full h-full object-contain filter drop-shadow-sm"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-neutral-900">Lambang Resmi HMP ITS</h4>
                  <p className="text-xs text-neutral-500 mt-1 max-w-xs mx-auto">
                    Termaktub dalam Anggaran Rumah Tangga (ART) Bab IV Pasal 25.
                  </p>
                </div>
              </div>

              {/* Elements Breakdown */}
              <div className="md:col-span-7 space-y-3">
                {organizationData.logoPhilosophy.elements.map((el, idx) => (
                  <div 
                    key={idx}
                    className="bg-white rounded-[1.5rem] p-5 border border-neutral-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-2xl bg-[#f5f5f7] border border-neutral-200/60 flex items-center justify-center text-neutral-800 flex-shrink-0">
                      {idx === 0 && <Cog className="w-5 h-5 text-[#0071e3]" />}
                      {idx === 1 && <GraduationCap className="w-5 h-5 text-[#EAA023]" />}
                      {idx === 2 && <BookOpen className="w-5 h-5 text-emerald-600" />}
                      {idx === 3 && <PenTool className="w-5 h-5 text-purple-600" />}
                    </div>
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold text-neutral-900">{el.name}</h4>
                        <span className="text-[11px] text-neutral-400 font-normal">• {el.subtitle}</span>
                      </div>
                      <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                        {el.meaning}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

            </div>

            {/* Colors Breakdown */}
            <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-4">
              <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                Filosofi Warna Resmi
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {organizationData.logoPhilosophy.colors.map((c, idx) => (
                  <div key={idx} className="bg-[#f5f5f7] rounded-2xl p-4 border border-neutral-200/60 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ backgroundColor: c.code }} />
                        <span className="text-xs font-semibold text-neutral-900">{c.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-neutral-500">{c.code}</span>
                    </div>
                    <p className="text-xs text-neutral-600 leading-relaxed font-normal">
                      {c.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: BPH & Pembina */}
        {activeTab === 'struktur' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* View Switcher (Cards vs Organogram Tree) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200">
              <div className="space-y-0.5">
                <span className="text-[11px] font-semibold text-[#0071e3] uppercase tracking-wider block">
                  Struktur Kepengurusan 2026
                </span>
                <h3 className="text-xl font-semibold text-neutral-900">
                  Dewan Pembina & Badan Pengurus Harian
                </h3>
              </div>

              {/* Segmented Switch */}
              <div className="inline-flex p-1 bg-neutral-200/80 rounded-full border border-neutral-300/50 text-xs self-start sm:self-auto shadow-inner">
                <button
                  onClick={() => setStructureView('cards')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition-all ${
                    structureView === 'cards' 
                      ? 'bg-white shadow-sm text-neutral-900 font-semibold' 
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Daftar Kartu</span>
                </button>
                <button
                  onClick={() => setStructureView('tree')}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-medium transition-all ${
                    structureView === 'tree' 
                      ? 'bg-white shadow-sm text-neutral-900 font-semibold' 
                      : 'text-neutral-600 hover:text-neutral-900'
                  }`}
                >
                  <GitFork className="w-3.5 h-3.5" />
                  <span>Bagan Organogram (Tree)</span>
                </button>
              </div>
            </div>

            {structureView === 'tree' ? (
              /* Tampilan Bagan Hirarki Organogram */
              <OrganogramTree onSelectDivision={onNavigateToDivisions} />
            ) : (
              /* Tampilan Reguler Kartu BPH & Pembina */
              <div className="space-y-8">
                {/* Pembina */}
                <div className="bg-white rounded-[2rem] p-8 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block">
                      Bimbingan Keorganisasian
                    </span>
                    <h3 className="text-xl font-semibold text-neutral-900">Dewan Pembina HMP ITS</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {organizationData.advisors.map((adv, idx) => (
                      <div key={idx} className="bg-[#f5f5f7] rounded-2xl p-5 border border-neutral-200/60 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white border border-neutral-200/80 flex items-center justify-center text-neutral-700 flex-shrink-0">
                          <GraduationCap className="w-6 h-6 text-[#0071e3]" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-semibold text-neutral-900 truncate">{adv.name}</h4>
                          <p className="text-xs text-neutral-500">{adv.role}</p>
                          <p className="text-[10px] text-neutral-400 font-mono mt-0.5">NIP: {adv.nip}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* BPH Cards */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[11px] font-semibold text-[#EAA023] uppercase tracking-wider block">
                      Kepemimpinan 2026
                    </span>
                    <h3 className="text-2xl font-semibold text-neutral-900">Badan Pengurus Harian (BPH)</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {organizationData.bph.map((member, idx) => (
                      <div 
                        key={idx}
                        className={`bg-white rounded-[1.75rem] p-6 border shadow-[0_4px_20px_rgba(0,0,0,0.02)] space-y-4 transition-all hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] ${
                          idx === 0 
                            ? 'border-neutral-900 ring-1 ring-neutral-900/10 md:col-span-2 lg:col-span-1' 
                            : 'border-neutral-200/80'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div className="w-12 h-12 rounded-2xl bg-[#f5f5f7] border border-neutral-200/80 p-2 flex items-center justify-center flex-shrink-0">
                            <img 
                              src="/images/Lambang.png" 
                              alt="Avatar HMP" 
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0">
                            <span className="text-[10px] font-semibold uppercase px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-700 inline-block mb-1">
                              {member.role}
                            </span>
                            <h4 className="text-base font-semibold text-neutral-900 truncate">
                              {member.name}
                            </h4>
                            <p className="text-xs text-neutral-500 truncate">
                              {member.program} • {member.department}
                            </p>
                          </div>
                        </div>

                        <p className="text-xs text-neutral-600 leading-relaxed pt-2 border-t border-neutral-100">
                          {member.bio}
                        </p>

                        <div className="text-[10px] text-neutral-400 font-mono">
                          NRP: {member.nrp}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => onNavigateToDivisions()}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071e3] hover:underline"
                    >
                      <span>Lihat Seluruh 7 Divisi Kepengurusan</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </section>
  );
}
