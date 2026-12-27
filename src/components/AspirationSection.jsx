import React, { useState } from 'react';
import { 
  Send, CheckCircle2, AlertCircle, Loader2,
  ChevronDown, Mail, Instagram, MapPin,
  HeartHandshake, Copy, Check, ShieldCheck
} from 'lucide-react';
import { organizationData } from '../data/organizationData';

const ASPIRATION_SCRIPT_URL =
  import.meta.env.VITE_ASPIRATION_SCRIPT_URL ||
  organizationData.aspirations?.scriptUrl ||
  '';

export default function AspirationSection() {
  const [formState, setFormState] = useState({
    name: '',
    nrp: '',
    program: 'Magister (S2)',
    department: '',
    category: 'Akademik & Riset',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [copiedAccount, setCopiedAccount] = useState(false);

  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(organizationData.bankAccount.accountNumberRaw);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = organizationData.bankAccount.accountNumberRaw;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.message.trim() || isSubmitting) return;

    setErrorMessage('');

    // Jika URL Google Apps Script belum diatur, jalankan mode simulasi lokal
    if (!ASPIRATION_SCRIPT_URL) {
      setIsDemoMode(true);
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(ASPIRATION_SCRIPT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: formState.name.trim(),
          nrp: formState.nrp.trim(),
          program: formState.program,
          department: formState.department.trim(),
          category: formState.category,
          message: formState.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const result = await response.json();
      if (!result.ok) {
        throw new Error(result.error || 'Gagal menyimpan aspirasi.');
      }

      setIsDemoMode(false);
      setIsSubmitted(true);
    } catch (err) {
      setErrorMessage(
        'Aspirasi gagal dikirim ke server. Silakan coba beberapa saat lagi atau kirim langsung melalui email resmi HMP ITS.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormState({
      name: '',
      nrp: '',
      program: 'Magister (S2)',
      department: '',
      category: 'Akademik & Riset',
      message: ''
    });
    setIsSubmitted(false);
    setIsDemoMode(false);
    setErrorMessage('');
  };

  return (
    <section id="aspirations" className="py-24 bg-white text-neutral-900 border-b border-neutral-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Apple Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-xs font-semibold text-[#0071e3] tracking-wide uppercase">
            Layanan & Advokasi
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.02em] text-neutral-900">
            Kanal Aspirasi.
          </h2>
          <p className="text-sm sm:text-base text-neutral-500 font-normal leading-relaxed">
            Sampaikan masukan, kendala riset, atau ide pengembangan Anda secara langsung kepada jajaran pengurus HMP ITS.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Apple Form Bento */}
          <div className="lg:col-span-7 bg-[#f5f5f7] rounded-[2.5rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] space-y-6">
            <div className="space-y-1 pb-4 border-b border-neutral-200">
              <h3 className="text-xl font-semibold text-neutral-900">Formulir Suara Mahasiswa</h3>
              <p className="text-xs text-neutral-500">Pesan Anda akan ditelaah oleh BPH dan Divisi Kesejahteraan Mahasiswa.</p>
            </div>

            {isSubmitted ? (
              <div className="bg-white rounded-3xl p-8 text-center space-y-4 border border-neutral-200 animate-in fade-in">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-semibold text-neutral-900">
                    {isDemoMode ? 'Aspirasi Diterima (Mode Pratinjau)' : 'Aspirasi Berhasil Dikirim'}
                  </h4>
                  <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                    Terima kasih, <strong>{formState.name}</strong>. Pesan dan aspirasi Anda telah kami terima untuk tindak lanjut koordinasi kelembagaan.
                  </p>
                  {isDemoMode && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 max-w-md mx-auto mt-2">
                      Endpoint Google Sheets belum dikonfigurasi (<code>VITE_ASPIRATION_SCRIPT_URL</code>), sehingga pengiriman ini berjalan dalam mode pratinjau lokal.
                    </p>
                  )}
                </div>
                <button
                  onClick={handleReset}
                  className="px-5 py-2 rounded-full bg-neutral-900 text-white text-xs font-semibold hover:bg-black transition-all"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Nama Anda"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                      NRP (Opsional)
                    </label>
                    <input
                      type="text"
                      placeholder="NRP"
                      value={formState.nrp}
                      onChange={(e) => setFormState({ ...formState, nrp: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                      Jenjang Studi *
                    </label>
                    <select
                      value={formState.program}
                      onChange={(e) => setFormState({ ...formState, program: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all"
                    >
                      <option value="Magister (S2)">Magister (S2)</option>
                      <option value="Doktoral (S3)">Doktoral (S3)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                      Departemen / Program Studi
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Teknik Informatika"
                      value={formState.department}
                      onChange={(e) => setFormState({ ...formState, department: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all"
                  >
                    <option value="Akademik & Riset">Akademik, Riset & Publikasi Ilmiah</option>
                    <option value="Beasiswa & Finansial">Beasiswa & Bantuan Studi</option>
                    <option value="Fasilitas Kampus">Fasilitas Laboratorium & Kampus ITS</option>
                    <option value="Kesejahteraan Mahasiswa">Kesejahteraan & Advokasi Pascasarjana</option>
                    <option value="Saran Keorganisasian">Saran & Masukan HMP ITS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-neutral-700 mb-1.5">
                    Uraian Pesan / Aspirasi *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tuliskan pesan atau saran Anda secara ringkas dan jelas..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-white border border-neutral-200 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#0071e3]/30 transition-all resize-none"
                  />
                </div>

                {errorMessage && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-700">
                    <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] hover:bg-[#0077ed] disabled:opacity-60 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold tracking-tight transition-all shadow-lg shadow-[#0071e3]/20 active:scale-[0.98]"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Mengirim Aspirasi...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5" />
                        <span>Kirim Aspirasi</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* FAQ & Kontak */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Apple Minimalist FAQ */}
            <div className="bg-[#f5f5f7] rounded-[2.5rem] p-8 border border-neutral-200/80 space-y-4">
              <h4 className="text-base font-semibold text-neutral-900 pb-2 border-b border-neutral-200">
                Pertanyaan Umum (FAQ)
              </h4>

              <div className="space-y-2">
                {organizationData.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div 
                      key={idx}
                      className="bg-white rounded-2xl border border-neutral-200/80 overflow-hidden transition-all"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-4 text-left text-xs font-semibold text-neutral-800 hover:text-[#0071e3] transition-colors"
                      >
                        <span className="pr-2">{faq.q}</span>
                        <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform duration-200 flex-shrink-0 ${isOpen ? 'rotate-180 text-[#0071e3]' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs text-neutral-500 leading-relaxed border-t border-neutral-100 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Apple Titanium Contact Card */}
            <div className="bg-[#121216] text-white rounded-[2.5rem] p-8 border border-neutral-800 shadow-xl space-y-5">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold text-[#EAA023] uppercase tracking-wider block">
                  Saluran Resmi
                </span>
                <h4 className="text-lg font-semibold text-white">Hubungi Kami Langsung</h4>
              </div>

              <div className="space-y-3 text-xs">
                <a
                  href={`mailto:${organizationData.contact.email}`}
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#EAA023] flex-shrink-0" />
                  <div className="truncate">
                    <span className="text-[10px] text-neutral-400 block">Surat Elektronik (Email)</span>
                    <span className="font-medium text-white truncate">{organizationData.contact.email}</span>
                  </div>
                </a>

                <a
                  href={organizationData.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-neutral-400 block">Instagram Resmi</span>
                    <span className="font-medium text-white">@{organizationData.contact.instagram}</span>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                  <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-[10px] text-neutral-400 block">Sekretariat</span>
                    <span className="font-normal text-neutral-300 text-[11px] leading-relaxed">
                      {organizationData.contact.address}
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Dukungan & Donasi Operasional HMP ITS */}
        <div className="mt-10 bg-[#f5f5f7] rounded-[2.5rem] p-8 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200 text-[11px] font-semibold text-[#13355B]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#D9A040]" />
                <span>Dukung Gerak Bersama HMP ITS</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900">
                Turut Berkarya untuk Ekosistem Pascasarjana ITS.
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-2xl">
                Setiap dukungan sukarela Anda membantu memperkuat operasional program kerja, forum riset lintas disiplin, advokasi mahasiswa, serta layanan kemahasiswaan S2 dan S3 ITS secara transparan dan akuntabel.
              </p>
              <div className="flex items-center gap-1.5 text-[11px] text-neutral-500 pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>Rekening resmi organisasi sesuai AD Bab VII Pasal 13 tentang Keuangan.</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 border border-neutral-200/80 shadow-sm space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                    Rekening Resmi Organisasi
                  </span>
                  {organizationData.bankAccount.bankName && (
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-[#13355B]/10 text-[#13355B]">
                      {organizationData.bankAccount.bankName}
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <p className="text-xl sm:text-2xl font-semibold tracking-wider text-[#13355B] font-mono">
                    {organizationData.bankAccount.accountNumber}
                  </p>
                  <p className="text-xs font-semibold text-neutral-700">
                    a.n. {organizationData.bankAccount.accountName}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAccount}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#13355B] hover:bg-[#0f2b4a] text-white text-xs font-semibold transition-all active:scale-[0.98]"
                  >
                    {copiedAccount ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-300" />
                        <span>Nomor Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#D9A040]" />
                        <span>Salin No. Rekening</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`https://wa.me/${organizationData.helpdesk.whatsappNumber}?text=${encodeURIComponent(
                      'Halo Admin HMP ITS, saya ingin mengonfirmasi dukungan/donasi operasional ke rekening resmi HMP ITS.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#f5f5f7] hover:bg-neutral-200/80 text-neutral-800 text-xs font-semibold transition-all border border-neutral-200"
                  >
                    <span>Konfirmasi</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
