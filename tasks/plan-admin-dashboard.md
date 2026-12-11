# Rencana Implementasi: Admin Dashboard (scope sempit) GIBEI UISI

> **REKONSILIASI 2026-12-11 — SUPERSEDED HISTORICAL DRAFT**
>
> **Otoritatif sekarang:** `tasks/spec-admin-dashboard.md`, `tasks/plan-admin-dashboard-v2.md`, `tasks/todo-admin-dashboard-v2.md`.
>
> Keputusan terbaru pengguna: **satu admin** (bukan 3); **empat section**; **Supabase**; **draft→published**; **tidak ada antrean review**; judul/layout + section lain tetap di kode; no `events`; no remote apply; no secrets. Konflik di body historis di bawah tidak menghapus keputusan v2; poin `3 admin`, `review`, `AD-xxx`, status lama tetap dipertahankan sebagai catatan sejarah, tidak boleh diimplementasi.

Tanggal asli: 2026-12-05. Status: **Superseded; lihat v2**. Bahasa: Indonesian.
File TERPISAH: tidak menyentuh `tasks/plan.md`, `tasks/todo.md`, `docs/rebuild-v2.md`, PRD, `tasks/github-project-5/*`.
Pasangan task historis: `tasks/todo-admin-dashboard.md`. **Update repo terbaru diikuti.**

## Overview

Admin dashboard minimum agar konten + aset pada **empat section landing page** bisa diubah tanpa edit
kode; **tampilan publik sama**. Hanya admin. **3 akun admin terpisah, akses sama.** **Judul/layout
section & section lain tetap di kode.** **Tidak ada antrean review** untuk scope ini (minimum
draft→published); konflik dengan rebuild-v2 **tidak** diam-diam dibatalkan.

## Scope empat section (ikut repo terbaru `67c4c7c`)

1. **Divisi** — `DivisionsSection`, `id="divisi"`: 8 divisi; icon; `highlight` (Strategy); judul section statis.
2. **Anggota Pengurus** — `MembersSection`, `id="pengurus"`: nama, jabatan, **foto per anggota**, urutan; placeholder tidak diklaim resmi; judul statis.
3. **Riset Terkini Mahasiswa** — `PublicationSection`, `id="publikasi"`: kategori, tanggal, judul, deskripsi, penulis, label aksi, **tautan/file PDF-slide-dokumen**, optional cover; **disclaimer edukasi tetap statis**; judul statis.
4. **Foto & Dokumentasi Kegiatan GIBEI** — `EventsSection`, `id="kegiatan"` (**bukan lagi Kegiatan & Seminar Mendatang**):
   section eyebrow **Dokumentasi**, judul **Foto & Dokumentasi Kegiatan GIBEI**, deskripsi statis;
   **gambar/dokumentasi kegiatan** + **alt** + optional caption + `sort_order` + draft/published.
   **Tidak ada model event seminar, tanggal event, link pendaftaran, `event_status`.**
   Sumber konten saat ini = 2 gambar `hero-community-v3.png`, `hero-learning-v2.png`; `fill`, `object-cover`, ratio 4/3.

**Aset:** gambar + PDF/slide/dokumen di dalam 4 section + metadata; aset section lain tetap statis.
**Statis:** judul/eyebrow/layout section; section lain (**Hero** [termasuk statistik terbaru: `1,200+`, `8 Divisi`, `40+`, `100% Resmi Mitra BEI` + catatan data contoh], **Tentang**, **Rekrutmen**, **Kontak**, **Mitra**, **Footer**); navigasi; disclaimer; brand.
**Out of scope tahap ini:** mengelola Hero, mengembalikan event seminar, mengedit judul section, section lain, review workflow, multi-role, i18n, SEO, notifikasi, apply DB remote, konten resmi otomatis.

## Repo terkini (fakta)

`main` `67c4c7c` PR #72; tree bersih; **Next 16.4.6 + React 19.3.1 + TS + Tailwind 4**; App Router;
`src/app/page.tsx` order tetap; `@supabase/supabase-js` 2.119.2; **tidak ada admin**; **tidak ada Payload**;
**tidak ada migration aktif**; `supabase/migrations` kosong; `src/lib/supabase/client.ts` helper publishable;
`AGENTS.md` Next 16; `node_modules/next/dist/docs/`. **Read installed docs before code.** **No secrets.**
`docs/rebuild-v2.md` tetap terpisah.

## ASSUMPTIONS I'M MAKING

1. **Scope** di atas; **nama section keempat ikut update repo** (`Foto & Dokumentasi Kegiatan GIBEI`), bukan event. *(pemilik koreksi scope kegiatan; confirmed)*
2. **3 admin** sama hak; admin saja; tidak ada role hierarchy; tidak ada pendaftaran publik; admin terakhir dilindungi.
3. **Workflow** draft→published minimal; **konflik** dengan rebuild-v2 draft→review→publish terbuka.
4. **Backend** belum final; **peluang Supabase (Postgres+Auth+Storage)** pending **AD-002**; custom admin; **no Payload dependency**; **no service-role client**; DB/media baru terisolasi; tidak reset lama; **tidak apply remote**.
5. **Konten contoh** seed berlabel; tidak klaim resmi; tidak hapus konten statis dulu; konten resmi dari pemilik.
6. **Keamanan** server-side + RLS; public field whitelist; safe upload; safe delete; HTTPS; no own crypto; no secrets.
7. **TDD** test relevan; build/lint/typecheck; honest reporting; **no test weakened**; **no runtime claim tanpa verifikasi**.

## Arsitektur

- **Public:** Server Components; baca hanya `published`; order `sort_order`; fallback statis; **revalidate**; no draft leak; **no visual change**; **existing markup preserved** (`EventsSection` `<figure>/<Image fill ...>` etc.).
- **Admin:** `/admin/*` protected; 3 admin; server actions/Route Handlers; no client DB; admin-only; proper session (provider; **@supabase/ssr** pending AD-002 permission).
- **Data:** `divisions`, `members`, `research`, **`documentation`** (ganti `events` untuk section keempat), `assets`, `admins`. **Tidak ada `events`.**
- **Asset:** object storage + metadata; validate type+signature+size; safe names; alt; public only if published; safe delete; no public raw dir.
- **Migration** reversible; no remote apply; no DB lama touched.

## Conflicts + rekonsiliasi

### Keputusan terbaru yang menggantikan body historis
- **Satu admin**, bukan `3 admin`, `3 akun admin`, Admin+Media, multi-role, atau reviewer kedua.
- **draft→published**, bukan `draft→review→publish`; **tidak ada antrean review**.
- **Empat section** di scope; no `events`; no event seminar; no section tambahan.
- **Judul/eyebrow/layout + section lain** tetap di kode.
- Backend terpilih **Supabase**; `@supabase/ssr` tetap perlu persetujuan + verifikasi source; `mysql-dashboard` bukan auto-pilihan.
- Branch `main` untuk latest approved v2; `rebuild/website-v2` + kartu RB + rebuild-v2 + PRD tidak diubah atau diam-diam dibatalkan.
- Source spec v2 + plan v2 + todo v2 adalah otoritatif; halaman ini historical.

### Masih terbuka
- Source + version verification; isolated DB + storage; env; konten + aset resmi; fallback empty/unavailable; upload limits; admin bootstrap + reset; Playwright; verifikasi runtime; conflicts di rebuild-v2 tetap perlu persetujuan pemilik jika scope diubah.
- Kartu RB existing tidak diubah; keputusan baru ini terpisah.

## Verification

Per task acceptance + verification; checkpoint; `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:ui`, + test relevan; **`pnpm test:ui` butuh `playwright`** (di environment sebelumnya gagal `Cannot find package 'playwright'`, bukan klaim lulus); **no runtime DB claim** tanpa target terisolasi; **DoD** `references/definition-of-done.md`.
