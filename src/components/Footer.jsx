import React from 'react';
import { ArrowUp } from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#f5f5f7] text-neutral-500 text-[11px] border-t border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Apple Style Footnotes / Disclaimers */}
        <div className="space-y-2 pb-8 border-b border-neutral-200 text-neutral-400 leading-relaxed font-normal">
          <p>
            1. Himpunan Mahasiswa Pascasarjana Institut Teknologi Sepuluh Nopember (HMP ITS) dibentuk berdasarkan Keputusan Rektor Institut Teknologi Sepuluh Nopember Nomor 179/IT2/T/HK.00.01/I/2026.
          </p>
          <p>
            2. Keanggotaan mencakup seluruh mahasiswa aktif dan mahasiswa cuti resmi program Magister (S2) dan Doktoral (S3) di seluruh fakultas lingkungan ITS Surabaya sesuai AD Bab IV Pasal 10.
          </p>
        </div>

        {/* Apple Directory Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          
          {/* Kolom 1 */}
          <div className="space-y-3">
            <h4 className="text-neutral-900 font-semibold text-xs tracking-tight">Halaman Utama</h4>
            <ul className="space-y-2 text-neutral-600">
              <li><button onClick={() => onNavigate('home')} className="hover:text-neutral-900 transition-colors">Beranda</button></li>
              <li><button onClick={() => { if (window.setAboutTab) window.setAboutTab('profil'); onNavigate('about'); }} className="hover:text-neutral-900 transition-colors">Profil HMP ITS</button></li>
              <li><button onClick={() => { if (window.setAboutTab) window.setAboutTab('visimisi'); onNavigate('about'); }} className="hover:text-neutral-900 transition-colors">Visi & Misi</button></li>
              <li><button onClick={() => { if (window.setAboutTab) window.setAboutTab('lambang'); onNavigate('about'); }} className="hover:text-neutral-900 transition-colors">Filosofi Lambang</button></li>
              <li><button onClick={() => { if (window.setAboutTab) window.setAboutTab('struktur'); onNavigate('about'); }} className="hover:text-neutral-900 transition-colors">Badan Pengurus Harian</button></li>
            </ul>
          </div>

          {/* Kolom 2 */}
          <div className="space-y-3">
            <h4 className="text-neutral-900 font-semibold text-xs tracking-tight">7 Divisi Kerja</h4>
            <ul className="space-y-2 text-neutral-600">
              {organizationData.divisions.map((div) => (
                <li key={div.id}>
                  <button 
                    onClick={() => {
                      onNavigate('divisions');
                      if (window.setSelectedDivision) window.setSelectedDivision(div.id);
                    }} 
                    className="hover:text-neutral-900 transition-colors truncate max-w-full text-left"
                  >
                    {div.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3 */}
          <div className="space-y-3">
            <h4 className="text-neutral-900 font-semibold text-xs tracking-tight">Pusat Regulasi</h4>
            <ul className="space-y-2 text-neutral-600">
              {organizationData.documents.map((doc, idx) => (
                <li key={idx}>
                  <a href={doc.fileUrl} download className="hover:text-neutral-900 transition-colors">
                    {doc.title} ({doc.format})
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 4 */}
          <div className="space-y-3">
            <h4 className="text-neutral-900 font-semibold text-xs tracking-tight">Kanal Komunikasi</h4>
            <ul className="space-y-2 text-neutral-600">
              <li><a href={`mailto:${organizationData.contact.email}`} className="hover:text-neutral-900 transition-colors truncate block">{organizationData.contact.email}</a></li>
              <li><a href={organizationData.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-neutral-900 transition-colors">Instagram @{organizationData.contact.instagram}</a></li>
              <li><button onClick={() => onNavigate('aspirations')} className="hover:text-neutral-900 transition-colors">Kanal Aspirasi Mahasiswa</button></li>
              <li><span className="text-neutral-400 block pt-1">Kampus ITS Sukolilo, Surabaya</span></li>
            </ul>
          </div>

        </div>

        {/* Apple Bottom Legal Bar */}
        <div className="pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400">
          <div>
            Copyright © 2026 Himpunan Mahasiswa Pascasarjana ITS. Hak Cipta Dilindungi Undang-Undang.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            <span>Kembali ke atas</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
}
