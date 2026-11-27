/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Church,
  Database,
  DollarSign,
  Download,
  FileText,
  HelpCircle,
  Landmark,
  Printer,
  ReceiptText,
  Search,
  Shield,
  Users,
  CheckSquare,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { PPKU_DOCUMENT_URL } from '../lib/ppkuRules';
import { formatRupiah } from '../lib/formatters';
import {
  buildGuideChapters,
  GUIDE_ROLE_FILTERS,
  GuideChapterData,
  GuideRoleId,
} from '../lib/guideData';
import { downloadGuidePdf } from '../lib/guidePdfGenerator';

const ROLE_ICONS: Record<GuideRoleId, React.ComponentType<{ className?: string }>> = {
  all: BookOpen,
  bendahara_umum: DollarSign,
  bendahara_seksi: ReceiptText,
  ketua_seksi: CheckSquare,
  pendeta_ressort: Church,
  sekretaris: FileText,
  auditor: Shield,
  admin: Database,
};

export const UserGuidePage: React.FC = () => {
  const { currentUser, hasBendaharaKasAccess, hasKetuaKasAccess } = useAuth();
  const { settings } = useData();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<GuideRoleId>('all');
  const [openChapterIds, setOpenChapterIds] = useState<string[]>(['bab-data-awal']);
  const [downloadingPdf, setDownloadingPdf] = useState(false);

  const detectCurrentUserFilter = (): GuideRoleId => {
    if (!currentUser) return 'all';
    if (currentUser.role === 'admin') return 'admin';
    if (currentUser.role === 'bendahara_umum') return 'bendahara_umum';
    if (currentUser.role === 'auditor') return 'auditor';
    if (currentUser.role === 'pendeta_ressort') return 'pendeta_ressort';
    if (currentUser.role === 'sekretaris') return 'sekretaris';
    if (currentUser.role === 'majelis') return 'ketua_seksi';
    if (currentUser.role === 'pengurus_kas') {
      if (hasKetuaKasAccess && !hasBendaharaKasAccess) return 'ketua_seksi';
      return 'bendahara_seksi';
    }
    return 'all';
  };

  const receiptThresholdText = formatRupiah(settings.receipt_required_threshold || 500000);

  const chapters: GuideChapterData[] = useMemo(
    () => buildGuideChapters(receiptThresholdText),
    [receiptThresholdText]
  );

  const totalExampleCount = useMemo(
    () =>
      chapters.reduce(
        (sum, ch) =>
          sum + ch.sections.reduce((secSum, sec) => secSum + (sec.examples?.length || 0), 0),
        0
      ),
    [chapters]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      const matchRole = selectedRole === 'all' || ch.roles.includes(selectedRole);
      if (!matchRole) return false;
      if (!q) return true;

      if (
        ch.title.toLowerCase().includes(q) ||
        ch.subtitle.toLowerCase().includes(q) ||
        ch.number.toLowerCase().includes(q) ||
        ch.keywords.toLowerCase().includes(q)
      ) {
        return true;
      }

      return (
        ch.sections.some(
          (sec) =>
            sec.heading.toLowerCase().includes(q) ||
            (sec.intro && sec.intro.toLowerCase().includes(q)) ||
            sec.examples?.some(
              (ex) =>
                ex.code.toLowerCase().includes(q) ||
                ex.title.toLowerCase().includes(q) ||
                ex.scenario.toLowerCase().includes(q)
            )
        ) || ch.faqs?.some((f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q))
      );
    });
  }, [chapters, selectedRole, searchQuery]);

  const allFilteredOpen =
    filteredChapters.length > 0 &&
    filteredChapters.every((ch) => openChapterIds.includes(ch.id));

  const toggleChapter = (id: string) => {
    setOpenChapterIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleAll = () => {
    if (allFilteredOpen) {
      setOpenChapterIds([]);
    } else {
      setOpenChapterIds(filteredChapters.map((ch) => ch.id));
    }
  };

  const handleDownloadPdf = () => {
    setDownloadingPdf(true);
    try {
      downloadGuidePdf(settings);
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handlePrintScreen = () => {
    const allIds = filteredChapters.map((ch) => ch.id);
    setOpenChapterIds(allIds);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const myDetectedRole = detectCurrentUserFilter();

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16 min-w-0">
      {/* Header Banner */}
      <div className="rounded-2xl bg-[#0B132B] text-white p-6 sm:p-8 border border-slate-800 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-slate-300 flex flex-wrap items-center gap-2">
              <span>Dokumentasi Operasional SISKEU</span>
              <span aria-hidden="true">·</span>
              <span>{settings.church_name || 'HKBP Hutaraja'}</span>
              <span aria-hidden="true">·</span>
              <span>10 Bab &amp; {totalExampleCount} Contoh Soal</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white text-balance">
              Buku Panduan Penggunaan Aplikasi &amp; Studi Kasus
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Panduan lengkap langkah kerja per peran mulai dari kustomisasi data awal, pembukaan buku, pencatatan transaksi &amp; bukti Google Drive, proses audit, tutup buku, hingga penerbitan Warta Keuangan, Laporan Semester, dan LPJ ISAK 35.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="min-h-[44px] sm:min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
            >
              <Download className="w-4 h-4" />
              <span>{downloadingPdf ? 'Menyiapkan PDF...' : 'Unduh panduan.pdf'}</span>
            </button>
            <a
              href={PPKU_DOCUMENT_URL}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] sm:min-h-[40px] px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 font-semibold text-xs rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <Landmark className="w-4 h-4" />
              <span>Dokumen PPKU HKBP</span>
            </a>
            <button
              type="button"
              onClick={handlePrintScreen}
              className="min-h-[44px] sm:min-h-[40px] px-3.5 py-2 bg-white text-slate-900 hover:bg-slate-100 font-semibold text-xs rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-4 h-4 text-slate-700" />
              <span>Cetak</span>
            </button>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative max-w-xl no-print">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari topik atau contoh soal (mis. 'data awal', 'audit', 'opname', 'lpj', '2027', 'excel')..."
            className="w-full min-h-[44px] sm:min-h-[40px] pl-10 pr-16 py-2 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-300 text-xs font-medium focus:outline-hidden focus:ring-2 focus:ring-amber-300"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 min-h-[34px] px-2.5 text-xs text-slate-200 hover:text-white cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Role Filter Bar & Expand Controls */}
      <div className="space-y-3 no-print">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
            <Users className="w-4 h-4 text-blue-700" />
            <span>Saring Panduan Berdasarkan Peran Pengguna</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span>
              Akun Anda: <strong className="text-slate-900">{currentUser?.full_name || currentUser?.role}</strong>
            </span>
            {myDetectedRole !== 'all' && selectedRole !== myDetectedRole && (
              <button
                type="button"
                onClick={() => {
                  setSelectedRole(myDetectedRole);
                  const firstMatch = chapters.find((c) => c.roles.includes(myDetectedRole));
                  if (firstMatch) setOpenChapterIds([firstMatch.id]);
                }}
                className="text-blue-700 hover:underline font-semibold whitespace-nowrap cursor-pointer"
              >
                Tampilkan Peran Saya
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleAll}
              className="text-slate-700 hover:text-slate-900 font-semibold underline underline-offset-2 whitespace-nowrap cursor-pointer"
            >
              {allFilteredOpen ? 'Tutup Semua Bab' : 'Buka Semua Bab'}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {GUIDE_ROLE_FILTERS.map((rf) => {
            const Icon = ROLE_ICONS[rf.id];
            const isSelected = selectedRole === rf.id;
            return (
              <button
                key={rf.id}
                type="button"
                onClick={() => {
                  setSelectedRole(rf.id);
                  const matching = chapters.filter((c) => rf.id === 'all' || c.roles.includes(rf.id));
                  if (matching.length > 0) setOpenChapterIds([matching[0].id]);
                }}
                className={`px-3.5 py-2 min-h-[44px] sm:min-h-[38px] rounded-xl text-xs font-semibold inline-flex items-center gap-2 shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-2xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                <span>{rf.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chapters List */}
      <div className="space-y-4">
        {filteredChapters.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-200 space-y-2">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="font-bold text-slate-800 text-sm">Topik panduan tidak ditemukan</p>
            <p className="text-xs text-slate-500">
              Tidak ada bab yang cocok dengan kata kunci &quot;{searchQuery}&quot;. Coba kata kunci lain seperti &quot;data awal&quot;, &quot;excel&quot;, &quot;audit&quot;, atau &quot;laporan&quot;.
            </p>
          </div>
        ) : (
          filteredChapters.map((ch) => {
            const isOpen = openChapterIds.includes(ch.id);
            const exampleCount = ch.sections.reduce(
              (acc, sec) => acc + (sec.examples?.length || 0),
              0
            );
            return (
              <div
                key={ch.id}
                id={ch.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleChapter(ch.id)}
                  className={`w-full p-5 text-left flex items-start sm:items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isOpen ? 'bg-slate-50/90 border-b border-slate-200' : 'hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-mono font-bold text-xs shrink-0 transition-colors ${
                        isOpen ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {ch.number}
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <h2 className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                        {ch.title}
                      </h2>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {ch.subtitle}
                        {exampleCount > 0 && ` · ${exampleCount} Contoh Soal`}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 p-1.5 rounded-lg text-slate-400 no-print">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-blue-600" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="p-5 sm:p-7 divide-y divide-slate-200/80 space-y-7 text-xs sm:text-[13px] text-slate-700 leading-relaxed">
                    {ch.sections.map((sec, sIdx) => (
                      <section
                        key={sec.heading}
                        className={sIdx === 0 ? 'space-y-4' : 'pt-6 space-y-4'}
                      >
                        <h3 className="font-bold text-slate-900 text-sm sm:text-[15px]">
                          {sec.heading}
                        </h3>

                        {sec.intro && (
                          <p className="text-slate-600 leading-relaxed max-w-4xl">{sec.intro}</p>
                        )}

                        {sec.orderedSteps && sec.orderedSteps.length > 0 && (
                          <ol className="list-decimal pl-5 space-y-2 text-slate-700">
                            {sec.orderedSteps.map((step, idx) => (
                              <li key={idx} className="leading-relaxed">
                                {step}
                              </li>
                            ))}
                          </ol>
                        )}

                        {sec.bullets && sec.bullets.length > 0 && (
                          <ul className="list-disc pl-5 space-y-2 text-slate-700">
                            {sec.bullets.map((bullet, idx) => {
                              const colonIdx = bullet.indexOf(':');
                              if (colonIdx > 0 && colonIdx < 55) {
                                const lead = bullet.slice(0, colonIdx);
                                const rest = bullet.slice(colonIdx + 1);
                                return (
                                  <li key={idx} className="leading-relaxed">
                                    <strong className="text-slate-900">{lead}:</strong>
                                    {rest}
                                  </li>
                                );
                              }
                              return (
                                <li key={idx} className="leading-relaxed">
                                  {bullet}
                                </li>
                              );
                            })}
                          </ul>
                        )}

                        {sec.table && (
                          <div className="space-y-2">
                            {sec.table.caption && (
                              <p className="text-xs text-slate-500 italic">{sec.table.caption}</p>
                            )}
                            <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
                              <table className="w-full text-left text-xs border-collapse min-w-[640px]">
                                <thead className="bg-slate-50 border-b border-slate-200 text-slate-800 font-semibold">
                                  <tr>
                                    {sec.table.headers.map((h) => (
                                      <th key={h} className="p-3">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-slate-600">
                                  {sec.table.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:bg-slate-50/60">
                                      {row.map((cell, cIdx) => (
                                        <td
                                          key={cIdx}
                                          className={`p-3 align-top ${
                                            cIdx === 0 ? 'font-semibold text-slate-900' : ''
                                          }`}
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {sec.examples && sec.examples.length > 0 && (
                          <div className="space-y-4 pt-1">
                            {sec.examples.map((ex) => (
                              <article
                                key={ex.code}
                                className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 sm:p-5 space-y-3"
                              >
                                <div className="space-y-1">
                                  <div className="text-xs font-medium text-blue-700 flex flex-wrap items-center gap-2">
                                    <span>{ex.code}</span>
                                    <span aria-hidden="true">·</span>
                                    <span>{ex.roleLabel}</span>
                                  </div>
                                  <h4 className="font-bold text-slate-900 text-sm">{ex.title}</h4>
                                </div>

                                <p className="text-slate-600 leading-relaxed">
                                  <strong className="text-slate-900">Skenario: </strong>
                                  {ex.scenario}
                                </p>

                                <div className="space-y-1.5">
                                  <p className="font-semibold text-slate-900">Langkah Penyelesaian:</p>
                                  <ol className="list-decimal pl-5 space-y-1.5 text-slate-700">
                                    {ex.steps.map((st, stIdx) => (
                                      <li key={stIdx} className="leading-relaxed">
                                        {st}
                                      </li>
                                    ))}
                                  </ol>
                                </div>

                                <p className="pt-2 border-t border-slate-200/80 text-emerald-800 font-medium leading-relaxed">
                                  <strong>Hasil: </strong>
                                  {ex.result}
                                </p>
                              </article>
                            ))}
                          </div>
                        )}
                      </section>
                    ))}

                    {ch.faqs && ch.faqs.length > 0 && (
                      <div className="divide-y divide-slate-200/80 -my-2">
                        {ch.faqs.map((faq, idx) => (
                          <div key={idx} className="py-4 space-y-1.5">
                            <p className="font-bold text-slate-900">
                              T{idx + 1}: {faq.question}
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                              <strong className="text-slate-800">Jawaban: </strong>
                              {faq.answer}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer Help Strip */}
      <div className="bg-slate-900 rounded-2xl p-5 sm:p-6 text-white flex flex-col md:flex-row items-center justify-between gap-4 no-print">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-bold text-sm sm:text-base text-white">
            Simpan Panduan untuk Pelatihan Pengurus
          </h3>
          <p className="text-xs text-slate-300 max-w-xl">
            Unduh berkas <strong>panduan.pdf</strong> untuk dibagikan kepada seluruh pengurus kas, Majelis, dan Badan Audit {settings.church_name} sebagai bahan latihan bersama.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto justify-center md:justify-end shrink-0">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={downloadingPdf}
            className="min-h-[44px] sm:min-h-[40px] px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 rounded-xl text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Unduh panduan.pdf</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole('all');
              setOpenChapterIds(['bab-faq']);
              setTimeout(() => {
                const el = document.getElementById('bab-faq');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 80);
            }}
            className="min-h-[44px] sm:min-h-[40px] px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
          >
            Buka FAQ Cepat
          </button>
        </div>
      </div>
    </div>
  );
};
