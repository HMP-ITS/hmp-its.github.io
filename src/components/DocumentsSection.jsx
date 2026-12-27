import React from 'react';
import { Download, FileText, Clock, ShieldCheck, ChevronRight } from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function DocumentsSection() {
  return (
    <section id="documents" className="py-24 bg-[#f5f5f7] text-neutral-900 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-semibold text-[#0071e3] tracking-wide uppercase">
            Transparansi Organisasi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-neutral-900">
            Pusat Dokumen & Regulasi.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
            Akses langsung berkas konstitusi, tata tertib musyawarah, dan susunan kepengurusan resmi HMP ITS.
          </p>
        </div>

        {/* Apple Bento Document Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {organizationData.documents.map((doc, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-[2rem] p-7 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-6 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800">
                    {doc.format}
                  </span>
                  <span className="text-[11px] text-neutral-400 font-normal">
                    {doc.date}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 block">
                    {doc.category}
                  </span>
                  <h3 className="text-base font-semibold text-neutral-900 leading-snug">
                    {doc.title}
                  </h3>
                </div>

                <p className="text-xs text-neutral-500 leading-relaxed font-normal">
                  {doc.description}
                </p>
              </div>

              <div className="pt-4 border-t border-neutral-100">
                <a
                  href={doc.fileUrl}
                  download
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 hover:bg-black text-white text-xs font-semibold tracking-tight transition-all shadow-sm active:scale-[0.98]"
                >
                  <Download className="w-3.5 h-3.5 text-[#EAA023]" />
                  <span>Unduh {doc.format}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer Bento Card */}
        <div className="bg-white rounded-[2rem] p-6 sm:p-8 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] flex flex-col sm:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-800 flex-shrink-0">
            <ShieldCheck className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="space-y-1 text-center sm:text-left flex-1">
            <h4 className="text-sm font-semibold text-neutral-900">
              Keterbukaan Informasi Sivitas Pascasarjana
            </h4>
            <p className="text-xs text-neutral-500 leading-relaxed font-normal">
              Seluruh dokumen resmi Anggaran Dasar & Anggaran Rumah Tangga (AD/ART), tata tertib persidangan, dan susunan kepengurusan disediakan untuk menjamin transparansi dan ketertiban tata pamong HMP ITS.
            </p>
          </div>
          <a
            href={organizationData.contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#0071e3] hover:underline flex-shrink-0"
          >
            Pemberitahuan Resmi →
          </a>
        </div>

      </div>
    </section>
  );
}
