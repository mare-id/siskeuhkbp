import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DEMO_SETTINGS } from '../src/lib/demoData';
import { buildGuideChapters } from '../src/lib/guideData';
import { buildGuidePdfBuffer } from '../src/lib/guidePdfGenerator';
import { formatRupiah } from '../src/lib/formatters';

const settings = {
  ...DEMO_SETTINGS,
  active_year: 2027,
};

// 1. Generate /public/panduan.pdf
const pdfPath = resolve(process.cwd(), 'public', 'panduan.pdf');
const buffer = buildGuidePdfBuffer(settings);
writeFileSync(pdfPath, buffer);
console.log(`Generated ${pdfPath} (${buffer.byteLength} bytes)`);

// 2. Sync /BUKU_PANDUAN_SISKEU_HKBP_HUTARAJA.md from the same source
const chapters = buildGuideChapters(formatRupiah(settings.receipt_required_threshold || 500000));
const mdLines: string[] = [
  '# BUKU PANDUAN PENGGUNAAN APLIKASI',
  `## SISKEU HKBP - ${settings.church_name.toUpperCase()}`,
  `**${settings.church_subtext}**`,
  '*Standar: PPKU HKBP 2023 (Sentralisasi 55/45) & Basis Kas Dimodifikasi ISAK 35*',
  '*Rujukan Gerejawi: Aturan & Peraturan HKBP 2002 Amandemen IV*',
  '',
  '---',
  '',
  '## DAFTAR ISI',
  ...chapters.map((ch) => `${Number(ch.number)}. [BAB ${ch.number}: ${ch.title}](#${ch.id})`),
  '',
  '> Tersedia versi siap cetak/unduh lengkap di **`/public/panduan.pdf`** atau melalui tombol **Unduh panduan.pdf** di halaman **Panduan** aplikasi.',
  '',
  '---',
  '',
];

for (const ch of chapters) {
  mdLines.push(`<a id="${ch.id}"></a>`);
  mdLines.push(`## BAB ${ch.number}: ${ch.title}`);
  mdLines.push(`*${ch.subtitle}*`);
  mdLines.push('');

  for (const sec of ch.sections) {
    mdLines.push(`### ${sec.heading}`);
    if (sec.intro) {
      mdLines.push(sec.intro);
      mdLines.push('');
    }
    if (sec.orderedSteps) {
      sec.orderedSteps.forEach((step, idx) => mdLines.push(`${idx + 1}. ${step}`));
      mdLines.push('');
    }
    if (sec.bullets) {
      sec.bullets.forEach((b) => mdLines.push(`- ${b}`));
      mdLines.push('');
    }
    if (sec.table) {
      if (sec.table.caption) mdLines.push(`*${sec.table.caption}*`);
      mdLines.push('');
      mdLines.push(`| ${sec.table.headers.join(' | ')} |`);
      mdLines.push(`| ${sec.table.headers.map(() => ':---').join(' | ')} |`);
      for (const row of sec.table.rows) {
        mdLines.push(`| ${row.join(' | ')} |`);
      }
      mdLines.push('');
    }
    if (sec.examples) {
      for (const ex of sec.examples) {
        mdLines.push(`#### ${ex.code} — ${ex.title} *(Peran: ${ex.roleLabel})*`);
        mdLines.push(`**Skenario:** ${ex.scenario}`);
        mdLines.push('');
        mdLines.push('**Langkah Penyelesaian:**');
        ex.steps.forEach((s, idx) => mdLines.push(`${idx + 1}. ${s}`));
        mdLines.push('');
        mdLines.push(`**Hasil:** ${ex.result}`);
        mdLines.push('');
      }
    }
  }

  if (ch.faqs) {
    ch.faqs.forEach((f, idx) => {
      mdLines.push(`**T${idx + 1}: ${f.question}**`);
      mdLines.push(`*Jawaban:* ${f.answer}`);
      mdLines.push('');
    });
  }

  mdLines.push('---');
  mdLines.push('');
}

const mdPath = resolve(process.cwd(), 'BUKU_PANDUAN_SISKEU_HKBP_HUTARAJA.md');
writeFileSync(mdPath, mdLines.join('\n'), 'utf8');
console.log(`Synced ${mdPath}`);
