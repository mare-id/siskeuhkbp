-- =============================================================================
-- SISKEU HKBP - RESET BERSIH DATA LATIHAN & MULAI RESMI TAHUN 2027
-- =============================================================================
-- KAPAN DIJALANKAN:
--   Jalankan skrip ini di Supabase -> SQL Editor SETELAH seluruh pelatihan selesai,
--   tepat sebelum pembukuan resmi dimulai pada 1 Januari 2027.
--
-- YANG DIHAPUS / DIRESET (DATA LATIHAN 2026):
--   - Semua transaksi kas, transfer antar kas, dan riwayat edit/audit trail
--   - Semua anggaran (APBG), item anggaran, dan realokasi anggaran
--   - Semua saldo awal latihan, penyesuaian, dan pembukaan buku 2026
--   - Semua tutup buku bulanan, rekonsiliasi bank, panjar, utang/piutang, aset tetap
--   - Semua temuan audit, tinjauan auditor, cash count, dan laporan semester/LPJ latihan
--   - Tahun dasar aplikasi dipindahkan resmi ke 2027 (mulai 2027-01-01)
--
-- YANG TETAP AMAN (TIDAK DIHAPUS):
--   - Akun login pengurus & kata sandi (profiles) serta hak akses kas (user_kas_access)
--   - Daftar Kas (kas), rekening bank/brankas (storage_accounts), kategori (categories)
--   - Identitas gereja & pejabat penandatangan (app_settings)
--   - Susunan Badan Audit (audit_body_members) & aturan LPJ (lpj_settings)
--   - Data Lingkungan & Keluarga Jemaat / Pelean Taon (church_lingkungan, congregation_families)
--
-- CATATAN PENTING SETELAH MENJALANKAN SQL INI:
--   1. Buka folder Google Drive bukti transaksi, lalu hapus manual foto/PDF contoh latihan.
--   2. Muat ulang (Refresh) browser aplikasi SISKEU agar data terbaru termuat.
--   3. Bendahara mulai input Saldo Awal resmi per 31 Des 2026 di menu "Pembukaan Buku".
-- =============================================================================

begin;

-- 1. Bersihkan seluruh data operasional & latihan (aman meski ada tabel opsional yang belum ada)
do $$
declare
  tbl text;
  tables_to_clear text[] := array[
    'audit_final_opinions',
    'audit_reviews',
    'audit_findings',
    'audit_period_verifications',
    'audit_engagements',
    'cash_counts',
    'lpj_exceptions',
    'semester_reports',
    'lpj_reports',
    'advance_settlements',
    'advances',
    'receivable_payable_payments',
    'receivables_payables',
    'asset_depreciations',
    'fixed_assets',
    'budget_reallocations',
    'budget_items',
    'budgets',
    'period_closings',
    'reconciliations',
    'transactions',
    'opening_balance_adjustments',
    'opening_other_positions',
    'prior_year_summaries',
    'opening_balances',
    'audit_logs'
  ];
begin
  -- Buka kunci entri saldo awal latihan agar boleh dihapus oleh trigger proteksi
  if to_regclass('public.opening_balance_entries') is not null then
    update public.opening_balance_entries set status = 'drafting';
    delete from public.opening_balance_entries;
  end if;

  foreach tbl in array tables_to_clear loop
    if to_regclass(format('public.%I', tbl)) is not null then
      execute format('delete from public.%I;', tbl);
    end if;
  end loop;
end $$;

-- 2. Pindahkan Tahun Operasional & Pembukaan Buku Resmi ke 2027
update public.app_settings
set active_year = 2027
where id = 'main';

insert into public.opening_setup (id, first_year, go_live_date, status, notes, updated_at)
values (
  'main',
  2027,
  '2027-01-01',
  'in_progress',
  'Pembukaan Buku Keuangan Resmi Tahun Anggaran 2027',
  now()
)
on conflict (id) do update set
  first_year = 2027,
  go_live_date = '2027-01-01',
  status = 'in_progress',
  notes = 'Pembukaan Buku Keuangan Resmi Tahun Anggaran 2027',
  updated_at = now();

-- 3. Atur Tahun Anggaran (2026 ke bawah ditutup, 2027 dijadikan Aktif)
update public.fiscal_years
set status = 'closed',
    is_budget_locked = true
where year < 2027;

update public.fiscal_years
set status = 'active',
    is_budget_locked = false,
    start_date = '2027-01-01',
    end_date = '2027-12-31',
    notes = 'Tahun anggaran operasional resmi Huria (mulai 2027).'
where year = 2027;

insert into public.fiscal_years (year, theme, start_date, end_date, status, is_budget_locked, notes)
select
  2027,
  'Tahun Kesehatian Pelayanan & Misi HKBP',
  '2027-01-01',
  '2027-12-31',
  'active',
  false,
  'Tahun anggaran operasional resmi Huria (mulai 2027).'
where not exists (
  select 1 from public.fiscal_years where year = 2027
);

update public.fiscal_years
set status = 'planning',
    is_budget_locked = false
where year > 2027;

-- 4. Reset Catatan & Template Laporan Semester / LPJ / Penugasan Audit untuk Tahun 2027
do $$
begin
  if to_regclass('public.lpj_notes') is not null then
    update public.lpj_notes
    set year = 2027,
        accounting_basis = 'Laporan Keuangan Tahun 2027 disusun dengan Basis Kas yang Dimodifikasi (Modified Cash Basis) berdasarkan pedoman ISAK 35 untuk Entitas Berorientasi Nonlaba.',
        significant_items_notes = null,
        budget_variance_notes = null,
        significant_events = null,
        restricted_funds_notes = null,
        post_reporting_events = null,
        updated_at = now();
  end if;

  if to_regclass('public.semester_reports') is not null then
    insert into public.semester_reports (tahun, semester, status, version, checklist_result)
    values
      (2027, 1, 'preparation', 1, '{"months_closed": false, "no_draft_transactions": true, "storages_reconciled": false, "advances_reviewed": true, "budget_variance_explained": false, "prior_findings_resolved": true, "details": {}}'::jsonb),
      (2027, 2, 'preparation', 1, '{"months_closed": false, "no_draft_transactions": true, "storages_reconciled": false, "advances_reviewed": true, "budget_variance_explained": false, "prior_findings_resolved": true, "details": {}}'::jsonb);
  end if;

  if to_regclass('public.lpj_reports') is not null then
    insert into public.lpj_reports (tahun, nomor_dokumen, status, version, checklist_result)
    values (
      2027,
      'HKBP-HTR/LPJ/2027/001',
      'preparation',
      1,
      '{"all_months_closed": false, "no_pending_transactions": true, "all_reconciliations_completed": false, "overdue_advances_cleared_or_reserved": true, "budget_deviations_clarified": false, "audit_findings_settled": true, "inventory_physical_checked": false, "details": {}}'::jsonb
    );
  end if;

  if to_regclass('public.audit_engagements') is not null then
    insert into public.audit_engagements (
      tahun, jenis, judul, deskripsi, semester_report_id, lpj_id, status, dibuka_pada, batas_waktu, combined_with_lpj
    )
    values
      (
        2027,
        'opening',
        'Pemeriksaan Saldo Awal & Pembukaan Buku SISKEU 2027',
        'Audit independen atas migrasi saldo pindahan per 31 Desember 2026 ke pembukuan resmi 1 Januari 2027',
        null,
        null,
        'draft',
        '2027-01-02',
        '2027-01-15',
        false
      ),
      (
        2027,
        'semester_1',
        'Pemeriksaan Keuangan Semester I Tahun 2027',
        'Audit berkala realisasi pendapatan, belanja, kas fisik, dan panjar periode Januari - Juni 2027',
        (select id from public.semester_reports where tahun = 2027 and semester = 1 limit 1),
        null,
        'draft',
        '2027-07-01',
        '2027-07-15',
        false
      ),
      (
        2027,
        'tahunan',
        'Pemeriksaan Laporan Pertanggungjawaban (LPJ) Tahunan ISAK 35 Tahun 2027',
        'Audit menyeluruh laporan keuangan tahunan huria dan ressort sebelum diajukan ke Rapat Huria',
        null,
        (select id from public.lpj_reports where tahun = 2027 limit 1),
        'draft',
        '2027-12-15',
        '2028-01-15',
        true
      );
  end if;
end $$;

commit;
