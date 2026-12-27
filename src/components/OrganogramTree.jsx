import React, { useState } from 'react';
import { 
  GraduationCap, Users, ShieldCheck, ChevronDown, 
  Layers, ArrowDown, UserCheck 
} from 'lucide-react';
import { organizationData } from '../data/organizationData';

export default function OrganogramTree({ onSelectDivision }) {
  const [selectedNode, setSelectedNode] = useState(null);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Intro info */}
      <div className="text-center max-w-xl mx-auto space-y-1">
        <span className="text-[11px] font-semibold text-[#0071e3] uppercase tracking-wider block">
          Visualisasi Hirarki
        </span>
        <h4 className="text-xl font-semibold text-neutral-900">
          Bagan Struktur Organisasi HMP ITS 2026
        </h4>
        <p className="text-xs text-neutral-500">
          Klik pada setiap elemen bagan untuk melihat rincian peran dan tugas kepengurusan.
        </p>
      </div>

      {/* Interactive Organogram Tree Canvas */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border border-neutral-200/80 shadow-[0_4px_24px_rgba(0,0,0,0.03)] overflow-x-auto">
        <div className="min-w-[700px] flex flex-col items-center space-y-6">
          
          {/* LEVEL 1: DEWAN PEMBINA */}
          <div className="flex flex-col items-center">
            <div 
              onClick={() => setSelectedNode({
                title: "Dewan Pembina Himpunan",
                role: "Pengarah & Pembimbing Kebijakan ITS",
                desc: "Membimbing, mengarahkan tata kelola keorganisasian kemahasiswaan pascasarjana, serta memastikan keselarasan program kerja dengan Tri Dharma Perguruan Tinggi di ITS.",
                members: organizationData.advisors.map(a => `${a.name} (${a.nip})`)
              })}
              className="cursor-pointer group bg-[#f5f5f7] hover:bg-neutral-900 hover:text-white p-4 rounded-2xl border border-neutral-300 text-center transition-all shadow-sm w-72"
            >
              <span className="text-[10px] font-semibold uppercase text-[#0071e3] group-hover:text-[#EAA023] block mb-1">
                Tingkat Pembina
              </span>
              <h5 className="text-xs font-semibold">Dewan Pembina Himpunan</h5>
              <p className="text-[10px] text-neutral-500 group-hover:text-neutral-400 mt-0.5">
                M. Nurif, S.E., M.T. & Dr. Nasori, M.Si.
              </p>
            </div>

            {/* Connecting Vertical Line */}
            <div className="w-0.5 h-6 bg-neutral-300" />
          </div>

          {/* LEVEL 2: KETUA UMUM & WAKIL KETUA UMUM */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-4">
              
              {/* Ketua Umum */}
              <div 
                onClick={() => setSelectedNode({
                  title: "Ketua Umum HMP ITS",
                  role: "Pimpinan Tertinggi Eksekutif",
                  desc: organizationData.bph[0].bio,
                  members: [`${organizationData.bph[0].name} (${organizationData.bph[0].program} - ${organizationData.bph[0].department})`]
                })}
                className="cursor-pointer group bg-neutral-900 text-white p-4 rounded-2xl border border-neutral-800 text-center transition-all shadow-md w-64 hover:ring-2 hover:ring-[#EAA023]"
              >
                <span className="text-[10px] font-semibold uppercase text-[#EAA023] block mb-0.5">
                  Ketua Umum
                </span>
                <h5 className="text-xs font-semibold">{organizationData.bph[0].name}</h5>
                <p className="text-[10px] text-neutral-400">{organizationData.bph[0].department}</p>
              </div>

              {/* Garis Horizontal Penghubung */}
              <div className="w-6 h-0.5 bg-neutral-300" />

              {/* Wakil Ketua Umum */}
              <div 
                onClick={() => setSelectedNode({
                  title: "Wakil Ketua Umum HMP ITS",
                  role: "Pendamping Eksekutif & Koordinasi Internal",
                  desc: organizationData.bph[1].bio,
                  members: [`${organizationData.bph[1].name} (${organizationData.bph[1].program} - ${organizationData.bph[1].department})`]
                })}
                className="cursor-pointer group bg-[#f5f5f7] hover:bg-neutral-900 hover:text-white p-4 rounded-2xl border border-neutral-300 text-center transition-all shadow-sm w-64"
              >
                <span className="text-[10px] font-semibold uppercase text-[#0071e3] group-hover:text-[#EAA023] block mb-0.5">
                  Wakil Ketua Umum
                </span>
                <h5 className="text-xs font-semibold">{organizationData.bph[1].name}</h5>
                <p className="text-[10px] text-neutral-500 group-hover:text-neutral-400">{organizationData.bph[1].department}</p>
              </div>

            </div>

            {/* Connecting Vertical Line */}
            <div className="w-0.5 h-6 bg-neutral-300" />
          </div>

          {/* LEVEL 3: KESEKRETARIATAN & PERBENDAHARAAN */}
          <div className="flex flex-col items-center">
            <div className="grid grid-cols-3 gap-3 w-full max-w-2xl">
              
              {/* Sekretaris Umum */}
              <div 
                onClick={() => setSelectedNode({
                  title: "Sekretaris Umum",
                  role: "Tata Kelola Administrasi & Persuratan",
                  desc: organizationData.bph[2].bio,
                  members: [`${organizationData.bph[2].name} (${organizationData.bph[2].program} - ${organizationData.bph[2].department})`]
                })}
                className="cursor-pointer group bg-[#f5f5f7] hover:bg-neutral-900 hover:text-white p-3 rounded-2xl border border-neutral-300 text-center transition-all shadow-sm"
              >
                <span className="text-[9px] font-semibold uppercase text-[#0071e3] group-hover:text-white block mb-0.5">
                  Sekretaris Umum
                </span>
                <h6 className="text-[11px] font-semibold truncate">{organizationData.bph[2].name}</h6>
                <p className="text-[9px] text-neutral-500 group-hover:text-neutral-400 truncate">{organizationData.bph[2].department}</p>
              </div>

              {/* Bendahara 1 */}
              <div 
                onClick={() => setSelectedNode({
                  title: "Bendahara Umum 1",
                  role: "Pengelolaan Perbendaharaan Organisasi",
                  desc: organizationData.bph[3].bio,
                  members: [`${organizationData.bph[3].name} (${organizationData.bph[3].program} - ${organizationData.bph[3].department})`]
                })}
                className="cursor-pointer group bg-[#f5f5f7] hover:bg-neutral-900 hover:text-white p-3 rounded-2xl border border-neutral-300 text-center transition-all shadow-sm"
              >
                <span className="text-[9px] font-semibold uppercase text-emerald-600 group-hover:text-white block mb-0.5">
                  Bendahara Umum 1
                </span>
                <h6 className="text-[11px] font-semibold truncate">{organizationData.bph[3].name}</h6>
                <p className="text-[9px] text-neutral-500 group-hover:text-neutral-400 truncate">{organizationData.bph[3].department}</p>
              </div>

              {/* Bendahara 2 */}
              <div 
                onClick={() => setSelectedNode({
                  title: "Bendahara Umum 2",
                  role: "Perencanaan & Anggaran Divisi",
                  desc: organizationData.bph[4].bio,
                  members: [`${organizationData.bph[4].name} (${organizationData.bph[4].program} - ${organizationData.bph[4].department})`]
                })}
                className="cursor-pointer group bg-[#f5f5f7] hover:bg-neutral-900 hover:text-white p-3 rounded-2xl border border-neutral-300 text-center transition-all shadow-sm"
              >
                <span className="text-[9px] font-semibold uppercase text-emerald-600 group-hover:text-white block mb-0.5">
                  Bendahara Umum 2
                </span>
                <h6 className="text-[11px] font-semibold truncate">{organizationData.bph[4].name}</h6>
                <p className="text-[9px] text-neutral-500 group-hover:text-neutral-400 truncate">{organizationData.bph[4].department}</p>
              </div>

            </div>

            {/* Connecting Vertical Line */}
            <div className="w-0.5 h-6 bg-neutral-300" />
          </div>

          {/* LEVEL 4: 7 DIVISI KERJA */}
          <div className="w-full">
            <div className="text-center mb-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                7 Divisi Operasional HMP ITS
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {organizationData.divisions.map((div, dIdx) => (
                <div
                  key={div.id}
                  onClick={() => {
                    setSelectedNode({
                      title: div.name,
                      role: `Ketua: ${div.leader.name} | Sekretaris: ${div.secretary.name}`,
                      desc: div.description,
                      members: [
                        `Ketua: ${div.leader.name} (${div.leader.program} ${div.leader.department})`,
                        `Sekretaris: ${div.secretary.name} (${div.secretary.program} ${div.secretary.department})`,
                        `Staf (${div.staff.length} orang): ${div.staff.map(s => s.name).join(', ')}`
                      ],
                      divId: div.id
                    });
                  }}
                  className="cursor-pointer group bg-[#f5f5f7] hover:bg-[#0071e3] hover:text-white p-3 rounded-2xl border border-neutral-200/80 text-center transition-all shadow-sm flex flex-col justify-between"
                >
                  <span className="text-[9px] font-bold text-[#EAA023] group-hover:text-white block mb-1">
                    0{dIdx + 1}
                  </span>
                  <h6 className="text-[10px] font-semibold leading-tight line-clamp-2">
                    {div.name.replace('Divisi ', '')}
                  </h6>
                  <p className="text-[9px] text-neutral-400 group-hover:text-neutral-200 mt-1">
                    {div.staff.length + 2} Anggota
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* Selected Node Details Box */}
      {selectedNode && (
        <div className="bg-white rounded-3xl p-6 border border-neutral-300 shadow-md space-y-3 animate-in fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
            <div>
              <span className="text-[10px] font-semibold uppercase text-[#0071e3] block">
                {selectedNode.role}
              </span>
              <h5 className="text-base font-semibold text-neutral-900">
                {selectedNode.title}
              </h5>
            </div>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-xs text-neutral-400 hover:text-neutral-800"
            >
              Tutup
            </button>
          </div>

          <p className="text-xs text-neutral-600 leading-relaxed">
            {selectedNode.desc}
          </p>

          <div className="pt-2 text-[11px] text-neutral-500 space-y-1">
            <span className="font-semibold text-neutral-800 block">Personil Terkait:</span>
            {selectedNode.members.map((m, i) => (
              <p key={i} className="leading-snug text-neutral-600">• {m}</p>
            ))}
          </div>

          {selectedNode.divId && onSelectDivision && (
            <div className="pt-2">
              <button
                onClick={() => onSelectDivision(selectedNode.divId)}
                className="text-xs font-semibold text-[#0071e3] hover:underline"
              >
                Buka Halaman Lengkap Divisi Ini →
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  );
}

