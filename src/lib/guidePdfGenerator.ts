/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { jsPDF } from 'jspdf';
import autoTableImport from 'jspdf-autotable';
import { AppSettings } from '../types/database';
import { formatRupiah } from './formatters';
import { buildGuideChapters, GuideExampleCase } from './guideData';

const autoTable = ((autoTableImport as unknown as { default?: typeof autoTableImport })?.default ||
  autoTableImport) as typeof autoTableImport;

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_L = 15;
const MARGIN_R = 15;
const CONTENT_W = PAGE_W - MARGIN_L - MARGIN_R; // 180mm
const TOP_Y = 18;
const BOTTOM_LIMIT = 278;

function sanitizePdfText(input: string): string {
  return String(input || '')
    .replace(/→|➜|➔/g, '->')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/[–—]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/…/g, '...');
}

function drawRunningHeader(doc: jsPDF, churchName: string) {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(sanitizePdfText(`Buku Panduan SISKEU HKBP - ${churchName}`), MARGIN_L, 10);
  doc.text('PPKU HKBP 2023 & ISAK 35', PAGE_W - MARGIN_R, 10, { align: 'right' });
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.line(MARGIN_L, 12.5, PAGE_W - MARGIN_R, 12.5);
}

function ensureSpace(doc: jsPDF, y: number, needed: number, churchName: string): number {
  if (y + needed > BOTTOM_LIMIT) {
    doc.addPage();
    drawRunningHeader(doc, churchName);
    return TOP_Y;
  }
  return y;
}

function writeWrappedParagraph(
  doc: jsPDF,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  churchName: string
): number {
  const lines = doc.splitTextToSize(sanitizePdfText(text), maxWidth) as string[];
  let curY = y;
  for (const line of lines) {
    curY = ensureSpace(doc, curY, lineHeight + 1, churchName);
    doc.text(line, x, curY);
    curY += lineHeight;
  }
  return curY;
}

function drawExampleCard(
  doc: jsPDF,
  ex: GuideExampleCase,
  yStart: number,
  churchName: string
): number {
  const padX = 5;
  const innerW = CONTENT_W - padX * 2;
  const titleText = sanitizePdfText(`${ex.code}: ${ex.title}`);
  const roleText = sanitizePdfText(`Peran: ${ex.roleLabel}`);
  const scenarioText = sanitizePdfText(`Skenario: ${ex.scenario}`);
  const resultText = sanitizePdfText(`Hasil: ${ex.result}`);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  const titleLines = doc.splitTextToSize(titleText, innerW) as string[];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const scenarioLines = doc.splitTextToSize(scenarioText, innerW) as string[];

  const stepLineGroups = ex.steps.map((st, idx) => {
    const wrapped = doc.splitTextToSize(sanitizePdfText(`${idx + 1}. ${st}`), innerW - 4) as string[];
    return wrapped;
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  const resultLines = doc.splitTextToSize(resultText, innerW) as string[];

  const headerH = 7 + titleLines.length * 4.3 + 4;
  const bodyH =
    scenarioLines.length * 4 +
    3 +
    4.5 +
    stepLineGroups.reduce((acc, g) => acc + g.length * 3.9 + 1, 0) +
    3 +
    resultLines.length * 4 +
    4;
  const totalH = headerH + bodyH;

  let y = ensureSpace(doc, yStart, Math.min(totalH, 115), churchName);

  // If the entire card fits on the current page, draw neat single box; otherwise draw multi-page cleanly
  if (y + totalH <= BOTTOM_LIMIT) {
    // Card background & border
    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.35);
    doc.roundedRect(MARGIN_L, y, CONTENT_W, totalH, 1.5, 1.5, 'FD');

    // Header band
    doc.setFillColor(241, 245, 249);
    doc.rect(MARGIN_L + 0.2, y + 0.2, CONTENT_W - 0.4, headerH, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.line(MARGIN_L, y + headerH, PAGE_W - MARGIN_R, y + headerH);

    // Role label
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 58, 138);
    doc.text(roleText, MARGIN_L + padX, y + 4.8);

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    let cy = y + 9.4;
    for (const tl of titleLines) {
      doc.text(tl, MARGIN_L + padX, cy);
      cy += 4.3;
    }

    // Body
    cy = y + headerH + 4.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    for (const sl of scenarioLines) {
      doc.text(sl, MARGIN_L + padX, cy);
      cy += 4;
    }

    cy += 1.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Langkah Penyelesaian:', MARGIN_L + padX, cy);
    cy += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    for (const group of stepLineGroups) {
      for (let i = 0; i < group.length; i++) {
        doc.text(group[i], MARGIN_L + padX + (i === 0 ? 1.5 : 4.5), cy);
        cy += 3.9;
      }
      cy += 1;
    }

    cy += 1.5;
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(4, 120, 87);
    for (const rl of resultLines) {
      doc.text(rl, MARGIN_L + padX, cy);
      cy += 4;
    }

    return y + totalH + 4.5;
  }

  // Fallback for very tall example cards: render without outer single-page box so it flows cleanly across pages
  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.35);
  doc.rect(MARGIN_L, y, CONTENT_W, headerH, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(30, 58, 138);
  doc.text(roleText, MARGIN_L + padX, y + 4.8);

  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  let cy = y + 9.4;
  for (const tl of titleLines) {
    doc.text(tl, MARGIN_L + padX, cy);
    cy += 4.3;
  }

  cy = y + headerH + 4.5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(51, 65, 85);
  cy = writeWrappedParagraph(doc, scenarioText, MARGIN_L + padX, cy, innerW, 4, churchName);

  cy = ensureSpace(doc, cy + 1.5, 6, churchName);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 23, 42);
  doc.text('Langkah Penyelesaian:', MARGIN_L + padX, cy);
  cy += 4.2;

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  for (let sIdx = 0; sIdx < ex.steps.length; sIdx++) {
    cy = writeWrappedParagraph(
      doc,
      `${sIdx + 1}. ${ex.steps[sIdx]}`,
      MARGIN_L + padX + 1.5,
      cy,
      innerW - 2,
      3.9,
      churchName
    );
    cy += 1;
  }

  cy += 1.5;
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(4, 120, 87);
  cy = writeWrappedParagraph(doc, resultText, MARGIN_L + padX, cy, innerW, 4, churchName);

  return cy + 4.5;
}

export function createGuidePdfDocument(settings: AppSettings): jsPDF {
  const doc = new jsPDF('p', 'mm', 'a4');
  const churchName = settings.church_name || 'HKBP Ressort Hutaraja';
  const thresholdText = formatRupiah(settings.receipt_required_threshold || 500000);
  const chapters = buildGuideChapters(thresholdText);

  // =========================================================================
  // HALAMAN 1: KOP SURAT RESMI, SAMPUL & DAFTAR ISI
  // =========================================================================
  let y = 16;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(15, 23, 42);
  doc.text('HURIA KRISTEN BATAK PROTESTAN (HKBP)', 105, y, { align: 'center' });

  doc.setFontSize(15);
  doc.text(sanitizePdfText(churchName.toUpperCase()), 105, y + 6.5, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(sanitizePdfText(settings.church_subtext || 'Ressort Khusus'), 105, y + 12, { align: 'center' });
  doc.text(
    sanitizePdfText(`${settings.church_address || '-'} | Telp: ${settings.church_phone || '-'} | Email: ${settings.church_email || '-'}`),
    105,
    y + 16.5,
    { align: 'center' }
  );

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(1);
  doc.line(MARGIN_L, y + 20, PAGE_W - MARGIN_R, y + 20);
  doc.setLineWidth(0.35);
  doc.line(MARGIN_L, y + 21.3, PAGE_W - MARGIN_R, y + 21.3);

  y += 29;

  // Title Banner
  doc.setFillColor(11, 19, 43);
  doc.roundedRect(MARGIN_L, y, CONTENT_W, 30, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text('BUKU PANDUAN PENGGUNAAN APLIKASI', 105, y + 10, { align: 'center' });
  doc.setFontSize(11);
  doc.setTextColor(251, 191, 36);
  doc.text('SISKEU HKBP - SISTEM INFORMASI KEUANGAN HURIA', 105, y + 17, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    sanitizePdfText('Standar PPKU HKBP 2023 (Sentralisasi 55/45) & ISAK 35 | 10 Bab Panduan & 26 Contoh Soal Praktik'),
    105,
    y + 24,
    { align: 'center' }
  );

  y += 37;

  // Daftar Isi Bab
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text('DAFTAR ISI BUKU PANDUAN', MARGIN_L, y);
  y += 3;

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN_L, right: MARGIN_R },
    head: [['Bab', 'Judul Pembahasan', 'Peran Utama']],
    body: chapters.map((ch) => [
      `Bab ${ch.number}`,
      sanitizePdfText(ch.title),
      sanitizePdfText(
        ch.roles.includes('all') && ch.roles.length > 5
          ? 'Semua Peran'
          : ch.roles
              .filter((r) => r !== 'all')
              .map((r) =>
                r === 'bendahara_umum'
                  ? 'Bendahara Umum'
                  : r === 'bendahara_seksi'
                  ? 'Bendahara Seksi'
                  : r === 'ketua_seksi'
                  ? 'Ketua Kas & Majelis'
                  : r === 'pendeta_ressort'
                  ? 'Pendeta Ressort'
                  : r === 'sekretaris'
                  ? 'Sekretaris'
                  : r === 'auditor'
                  ? 'Badan Audit'
                  : 'Administrator'
              )
              .join(', ')
      ),
    ]),
    styles: { fontSize: 8, cellPadding: 2.3, textColor: [30, 41, 59] },
    headStyles: { fillColor: [30, 58, 138], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 16, fontStyle: 'bold' },
      1: { cellWidth: 112 },
      2: { cellWidth: 52 },
    },
  });

  // =========================================================================
  // HALAMAN 2: INDEKS 26 CONTOH SOAL & STUDI KASUS
  // =========================================================================
  doc.addPage();
  drawRunningHeader(doc, churchName);
  y = TOP_Y;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(15, 23, 42);
  doc.text('INDEKS 26 CONTOH SOAL & STUDI KASUS PRAKTIK', MARGIN_L, y);
  y += 4.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    'Gunakan daftar di bawah ini sebagai bahan latihan tiap peran (kustomisasi awal, transaksi, audit, tutup buku, & laporan).',
    MARGIN_L,
    y
  );
  y += 4;

  const allExamplesRows: string[][] = [];
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      if (sec.examples) {
        for (const ex of sec.examples) {
          allExamplesRows.push([
            sanitizePdfText(ex.code),
            sanitizePdfText(ex.title),
            sanitizePdfText(ex.roleLabel),
            `Bab ${ch.number}`,
          ]);
        }
      }
    }
  }

  autoTable(doc, {
    startY: y,
    margin: { left: MARGIN_L, right: MARGIN_R },
    head: [['Kode', 'Topik Contoh Soal / Studi Kasus', 'Peran Pelaksana', 'Bab']],
    body: allExamplesRows,
    styles: { fontSize: 7.8, cellPadding: 2, textColor: [30, 41, 59] },
    headStyles: { fillColor: [15, 23, 42], textColor: [255, 255, 255], fontStyle: 'bold' },
    alternateRowStyles: { fillColor: [248, 250, 252] },
    columnStyles: {
      0: { cellWidth: 25, fontStyle: 'bold' },
      1: { cellWidth: 97 },
      2: { cellWidth: 42 },
      3: { cellWidth: 16, halign: 'center' },
    },
  });

  // =========================================================================
  // ISI LENGKAP BAB 01 s.d. BAB 10
  // =========================================================================
  for (const ch of chapters) {
    doc.addPage();
    drawRunningHeader(doc, churchName);
    y = TOP_Y;

    // Chapter Header Band
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    const subLines = doc.splitTextToSize(sanitizePdfText(ch.subtitle), CONTENT_W - 10) as string[];
    const bannerH = 14 + subLines.length * 4;

    doc.setFillColor(15, 23, 42);
    doc.roundedRect(MARGIN_L, y, CONTENT_W, bannerH, 1.5, 1.5, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(251, 191, 36);
    doc.text(`BAB ${ch.number}`, MARGIN_L + 5, y + 5.5);

    doc.setFontSize(11.5);
    doc.setTextColor(255, 255, 255);
    doc.text(sanitizePdfText(ch.title), MARGIN_L + 5, y + 11);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(203, 213, 225);
    let sy = y + 16;
    for (const sl of subLines) {
      doc.text(sl, MARGIN_L + 5, sy);
      sy += 4;
    }

    y += bannerH + 6;

    // Sections
    for (const sec of ch.sections) {
      y = ensureSpace(doc, y, 16, churchName);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(30, 58, 138);
      doc.text(sanitizePdfText(sec.heading), MARGIN_L, y);
      y += 5;

      if (sec.intro) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        y = writeWrappedParagraph(doc, sec.intro, MARGIN_L, y, CONTENT_W, 4.3, churchName);
        y += 2;
      }

      if (sec.orderedSteps && sec.orderedSteps.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.8);
        doc.setTextColor(30, 41, 59);
        for (let i = 0; i < sec.orderedSteps.length; i++) {
          const numStr = `${i + 1}.`;
          const stepLines = doc.splitTextToSize(sanitizePdfText(sec.orderedSteps[i]), CONTENT_W - 8) as string[];
          y = ensureSpace(doc, y, stepLines.length * 4.2 + 1.5, churchName);
          doc.setFont('helvetica', 'bold');
          doc.text(numStr, MARGIN_L + 1, y);
          doc.setFont('helvetica', 'normal');
          for (const sl of stepLines) {
            doc.text(sl, MARGIN_L + 7.5, y);
            y += 4.2;
          }
          y += 1.2;
        }
        y += 2;
      }

      if (sec.bullets && sec.bullets.length > 0) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.8);
        doc.setTextColor(30, 41, 59);
        for (const bullet of sec.bullets) {
          const bLines = doc.splitTextToSize(sanitizePdfText(bullet), CONTENT_W - 7) as string[];
          y = ensureSpace(doc, y, bLines.length * 4.2 + 1.5, churchName);
          doc.setFont('helvetica', 'bold');
          doc.text('-', MARGIN_L + 1.5, y);
          doc.setFont('helvetica', 'normal');
          for (const bl of bLines) {
            doc.text(bl, MARGIN_L + 6, y);
            y += 4.2;
          }
          y += 1.2;
        }
        y += 2;
      }

      if (sec.table) {
        y = ensureSpace(doc, y, 28, churchName);
        if (sec.table.caption) {
          doc.setFont('helvetica', 'italic');
          doc.setFontSize(8.2);
          doc.setTextColor(71, 85, 105);
          doc.text(sanitizePdfText(sec.table.caption), MARGIN_L, y);
          y += 3;
        }
        autoTable(doc, {
          startY: y,
          margin: { left: MARGIN_L, right: MARGIN_R },
          head: [sec.table.headers.map(sanitizePdfText)],
          body: sec.table.rows.map((r) => r.map(sanitizePdfText)),
          styles: { fontSize: 7.8, cellPadding: 2.2, textColor: [30, 41, 59] },
          headStyles: { fillColor: [30, 58, 138], textColor: [255, 255, 255], fontStyle: 'bold' },
          alternateRowStyles: { fillColor: [248, 250, 252] },
          didDrawPage: () => {
            drawRunningHeader(doc, churchName);
          },
        });
        y = ((doc as unknown as { lastAutoTable?: { finalY?: number } }).lastAutoTable?.finalY || y) + 6;
      }

      if (sec.examples && sec.examples.length > 0) {
        for (const ex of sec.examples) {
          y = drawExampleCard(doc, ex, y, churchName);
        }
      }

      y += 2;
    }

    // FAQs if present
    if (ch.faqs && ch.faqs.length > 0) {
      for (let i = 0; i < ch.faqs.length; i++) {
        const faq = ch.faqs[i];
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        const qLines = doc.splitTextToSize(sanitizePdfText(`T${i + 1}: ${faq.question}`), CONTENT_W - 10) as string[];
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        const aLines = doc.splitTextToSize(sanitizePdfText(`J: ${faq.answer}`), CONTENT_W - 10) as string[];
        const boxH = qLines.length * 4.2 + aLines.length * 4 + 8.5;

        y = ensureSpace(doc, y, boxH + 2, churchName);
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(203, 213, 225);
        doc.setLineWidth(0.3);
        doc.roundedRect(MARGIN_L, y, CONTENT_W, boxH, 1.5, 1.5, 'FD');

        let fy = y + 5;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8.8);
        doc.setTextColor(15, 23, 42);
        for (const ql of qLines) {
          doc.text(ql, MARGIN_L + 5, fy);
          fy += 4.2;
        }

        fy += 1;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8.5);
        doc.setTextColor(51, 65, 85);
        for (const al of aLines) {
          doc.text(al, MARGIN_L + 5, fy);
          fy += 4;
        }

        y += boxH + 3.5;
      }
    }
  }

  // Add global footer with page numbers on every page
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(MARGIN_L, PAGE_H - 13, PAGE_W - MARGIN_R, PAGE_H - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(100, 116, 139);
    doc.text(sanitizePdfText(`${churchName} - Panduan Operasional SISKEU HKBP`), MARGIN_L, PAGE_H - 8.5);
    doc.text(`Halaman ${p} dari ${totalPages}`, PAGE_W - MARGIN_R, PAGE_H - 8.5, { align: 'right' });
  }

  return doc;
}

export function downloadGuidePdf(settings: AppSettings): void {
  const doc = createGuidePdfDocument(settings);
  doc.save('panduan.pdf');
}

export function buildGuidePdfBuffer(settings: AppSettings): Uint8Array {
  const doc = createGuidePdfDocument(settings);
  const arrayBuffer = doc.output('arraybuffer');
  return new Uint8Array(arrayBuffer);
}
