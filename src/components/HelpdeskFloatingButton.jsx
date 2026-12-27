import React, { useState } from 'react';
import { MessageCircle, X, Mail, Send, ExternalLink, HelpCircle, HeartHandshake } from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function HelpdeskFloatingButton({ onNavigateToAspirations }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      
      {/* Floating Modal / Popover */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-2xl space-y-4 animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <HeartHandshake className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-semibold text-neutral-900">Helpdesk Mahasiswa</h5>
                <p className="text-[10px] text-neutral-400">HMP ITS Siap Membantu</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full text-neutral-400 hover:text-neutral-700"
              aria-label="Tutup"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-[11px] text-neutral-600 leading-relaxed font-normal">
            Ada kendala studi, pertanyaan seputar beasiswa, fasilitas riset, atau advokasi akademik? Hubungi tim kami:
          </p>

          <div className="space-y-2">
            {/* WhatsApp Direct */}
            <a
              href={organizationData.helpdesk.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors border border-emerald-200/60"
            >
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-semibold">WhatsApp Helpdesk</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-600" />
            </a>

            {/* Email Resmi */}
            <a
              href={`mailto:${organizationData.contact.email}?subject=Konsultasi%20Mahasiswa%20Pascasarjana%20ITS`}
              className="flex items-center justify-between p-3 rounded-2xl bg-[#f5f5f7] hover:bg-neutral-200 text-neutral-800 transition-colors border border-neutral-200/60"
            >
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0071e3]" />
                <span className="text-xs font-semibold">Kirim Email Resmi</span>
              </div>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-400" />
            </a>

            {/* Formulir Aspirasi Web */}
            <button
              onClick={() => {
                setIsOpen(false);
                if (onNavigateToAspirations) onNavigateToAspirations();
              }}
              className="w-full flex items-center justify-between p-3 rounded-2xl bg-neutral-900 hover:bg-black text-white transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <Send className="w-4 h-4 text-[#EAA023]" />
                <span className="text-xs font-semibold">Buka Formulir Aspirasi</span>
              </div>
              <span className="text-xs text-neutral-400">→</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Trigger Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/30 hover:scale-105 active:scale-95 transition-all"
        aria-label="Helpdesk WhatsApp Mahasiswa Pasca"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span className="text-xs font-semibold tracking-tight hidden sm:inline">
          Helpdesk Pascasarjana
        </span>
      </button>

    </div>
  );
}

