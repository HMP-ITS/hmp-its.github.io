import React from 'react';
import { ChevronRight, Download, ShieldCheck, Sparkles, Layers } from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#000000] text-white">
      {/* Apple Ambient Aura Lighting */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-[#013880]/40 via-[#0066CC]/25 to-[#EAA023]/15 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-[#013880]/20 blur-[140px] pointer-events-none rounded-full" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Center Stage Hero */}
        <div className="text-center space-y-6">
          
          {/* LOGO DI BAGIAN TENGAH ATAS DENGAN PODIUM PUTIH ELEGAN */}
          <div className="flex justify-center pb-2">
            <div className="relative group">
              {/* Glowing backlight */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#0071e3] via-[#013880] to-[#EAA023] rounded-[2.5rem] opacity-40 blur-2xl group-hover:opacity-70 transition-all duration-500" />
              
              {/* Apple Clean White Podium */}
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-[2rem] bg-white p-5 sm:p-6 flex items-center justify-center shadow-[0_25px_60px_rgba(0,0,0,0.6)] ring-4 ring-white/30 transition-transform duration-300 group-hover:scale-105">
                <img 
                  src="/images/Lambang_with_Text.png" 
                  alt="Lambang Resmi HMP ITS" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Pill Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-neutral-300 backdrop-blur-xl">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EAA023] animate-pulse" />
            <span>HMP ITS • {organizationData.cabinetName} (Periode 2026)</span>
          </div>

          {/* Main Grand Apple Headlines */}
          <div className="space-y-3 max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.03em] leading-[1.1] text-white">
              Integritas. Riset. Kolaborasi.
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl font-normal text-neutral-300 tracking-tight">
              Satu Wadah Resmi Pascasarjana Magister & Doktoral ITS.
            </p>
          </div>

          {/* Description */}
          <p className="text-sm sm:text-base text-neutral-400 font-normal max-w-2xl mx-auto leading-relaxed">
            Menaungi seluruh mahasiswa program Magister (S2) dan Doktoral (S3) di lingkungan Institut Teknologi Sepuluh Nopember untuk berjejaring keilmuan, berkolaborasi riset unggul, dan menghadirkan dampak nyata bagi bangsa.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-[#0071e3] hover:bg-[#0077ed] text-white text-xs sm:text-sm font-semibold tracking-tight transition-all shadow-lg shadow-[#0071e3]/25 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Jelajahi Profil</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => onNavigate('divisions')}
              className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-white border border-white/[0.14] text-xs sm:text-sm font-medium tracking-tight backdrop-blur-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Layers className="w-3.5 h-3.5 text-[#EAA023]" />
              <span>Daftar 7 Divisi</span>
            </button>

            <button
              onClick={() => onNavigate('documents')}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-transparent hover:bg-white/[0.06] text-neutral-300 hover:text-white text-xs sm:text-sm font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-[#EAA023]" />
              <span>Unduh AD/ART 2026</span>
            </button>
          </div>

          {/* Legal basis */}
          <div className="pt-2 flex items-center justify-center gap-1.5 text-xs text-neutral-500">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Keputusan Rektor ITS Nomor 179/IT2/T/HK.00.01/I/2026</span>
          </div>

        </div>

        {/* Apple Minimalist Bento Grid Stats */}
        <div className="mt-14 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-[#121216]/70 border border-white/[0.08] rounded-3xl p-5 text-center backdrop-blur-xl transition-all hover:border-white/20">
            <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">60+</div>
            <div className="text-xs text-neutral-400 mt-1 font-normal">Pengurus Terpilih</div>
          </div>
          <div className="bg-[#121216]/70 border border-white/[0.08] rounded-3xl p-5 text-center backdrop-blur-xl transition-all hover:border-white/20">
            <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#EAA023]">7</div>
            <div className="text-xs text-neutral-400 mt-1 font-normal">Divisi Kerja</div>
          </div>
          <div className="bg-[#121216]/70 border border-white/[0.08] rounded-3xl p-5 text-center backdrop-blur-xl transition-all hover:border-white/20">
            <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">S2 & S3</div>
            <div className="text-xs text-neutral-400 mt-1 font-normal">Seluruh ITS</div>
          </div>
          <div className="bg-[#121216]/70 border border-white/[0.08] rounded-3xl p-5 text-center backdrop-blur-xl transition-all hover:border-white/20">
            <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-400">2026</div>
            <div className="text-xs text-neutral-400 mt-1 font-normal">Tahun Pendirian</div>
          </div>
        </div>

      </div>
    </section>
  );
}
