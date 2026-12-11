# Checklist Implementasi: Admin Dashboard (scope sempit) GIBEI UISI

> **REKONSILIASI 2026-12-11 — SUPERSEDED HISTORICAL CHECKLIST**
>
> **Otoritatif:** `tasks/spec-admin-dashboard.md`; `tasks/plan-admin-dashboard-v2.md`; `tasks/todo-admin-dashboard-v2.md`.
>
> Latest approved: **one admin**; **four sections**; **Supabase**; **draft→published**; **no review**; preserve title/layout + other sections; no `events`. Original `AD-*` checklist + conflicts di bawah dipertahankan sebagai historical, **tidak boleh** diimplementasi atau menandakan selesai hanya karena box terisi di versi lama. Versi v2 **P1-01 selesai**; sisanya tidak.

Tanggal asli: 2026-12-05. Rencana historis: `plan-admin-dashboard.md`. Terpisah; tidak menyentuh `tasks/plan.md`, `tasks/todo.md`, rebuild-v2, PRD.
**Update repo terbaru diikuti:** section keempat = **Foto & Dokumentasi Kegiatan GIBEI**, bukan **Kegiatan & Seminar Mendatang**.

## Cara pakai

- Satu task setelah dependensi; `[x]` hanya setelah acceptance + verification + **Bukti**.
- **S/M**; ≤5 file; pecah `AD-xxx.1/.2`; tidak XL. **TDD**. **No test weakened.** **No secret.**
- **Tidak ada implementasi sebelum** AD-001+AD-002 + rencana/konflik disetujui.
- **Read `node_modules/next/dist/docs/`** sebelum kode Next; **Next 16**.
- **Verification:** `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:ui`, + test relevan; `pnpm test:ui` butuh `playwright`.
- `pnpm test:ui` gagal di environment sebelumnya karena **`Cannot find package 'playwright'`**, **bukan** klaim selesai.
- **No apply DB remote**; no reset lama; no service-role client; no secret repo/log; no public editing.

## Fase 1 — Fondasi

### AD-001 Rekam scope + update repo + konflik
- [ ] Catat niat + **update `67c4c7c`** + section keempat dokumentasi + tidak ada event + konflik rebuild-v2; tidak edit existing plan/PRD.
- **Acceptance:** scope in/out + role + workflow + sumber; open questions; `git diff` hanya file baru.
- **Dependencies:** None. **Scope:** S.

### AD-002 Pilih backend/auth/storage + ADR + sumber
- [ ] Putuskan backend + auth/session + ORM/migrasi + storage; verifikasi **Next 16 + React 19 + provider sumber resmi**; isolasi DB/media; no apply remote.
- **Acceptance:** ADR; 3 admin auth; RLS plan; no service-role client; migration plan; confirm tambah `@supabase/ssr`/dependency; source-driven.
- **Dependencies:** AD-001. **Scope:** M.

### AD-003 Kontrak data + mapping konten statis + aset
- [ ] Kontrak `divisions`, `members`, `research`, **`documentation`**, `assets`; **tidak ada `events`**; map current static incl **`documentations` 2 gambar**, **8 divisi**, member placeholder, riset contoh, **Hero stats baru statis**; field public vs admin.
- **Acceptance:** fields + validation + defaults + `sort_order` + `published` + timestamps; judul section tidak masuk; aset contract; no admin field publik.
- **Dependencies:** AD-002. **Scope:** S.

### AD-004 Skema DB + migration + RLS + seed
- [ ] Tabel + relasi + index + **RLS** + `admins` + seed; `documentation` not `events`; reversible; **no remote apply**.
- **Acceptance:** apply re-run on empty dev; no secret; publik only published; admin only mutate; FK aset; seed contoh berlabel; existing DB untouched.
- **Dependencies:** AD-003. **Scope:** M.

### AD-005 3 admin + auth + proteksi + RLS
- [ ] Bootstrap **3 admin sama hak**; login/logout/session; `/admin` + mutations protected server-side; no public signup; admin terakhir dilindungi; no password repo/log.
- **Acceptance:** anonim/non-admin ditolak API+page+RLS; no service-role client; 3 admins; reset password; **negative auth test**.
- **Dependencies:** AD-004. **Scope:** M.

#### CP-1 Fondasi
- [ ] Tests + build + lint/typecheck; admin protected; RLS negative; review.

### AD-006 Asset storage + upload + validasi + serving + safe delete
- [ ] Upload **gambar + PDF/slide/dokumen**; validasi tipe+signature+ukuran; safe name; alt; metadata; safe delete; public only published; **no public raw dir**.
- **Acceptance:** valid accepted; SVG/HTML/exec/MIME palsu/oversized ditolak; admin only; anonim no private; referenced safe delete; server-side.
- **Dependencies:** AD-005. **Scope:** M.

### AD-007 Admin shell + a11y + responsif
- [ ] `/admin`, nav **4 section**, list/form minimal, error/success, keyboard, 320px, **public unchanged**; Portal Admin tidak otomatis diaktifkan.
- **Acceptance:** a11y + responsive + no public change; not just hiding buttons.
- **Dependencies:** AD-005. **Scope:** S.

#### CP-2 Aset + admin shell
- [ ] Tests + build + lint/typecheck; review.

## Fase 2 — Slice vertikal (schema+seed+admin CRUD+aset+public+revalidate+test; judul statis; public sama)

### AD-008 Divisi
- [ ] CRUD `divisions`; icon; `highlight`; `sort_order`; draft/published; publik `DivisionsSection`; **8 default**; judul statis.
- **Dependencies:** AD-005, AD-007. **Scope:** M.

### AD-009 Anggota Pengurus
- [ ] CRUD `members`; **foto per anggota**; alt; `sort_order`; draft/published; publik `MembersSection`; layout sama; judul statis; placeholder tidak dipaksakan; no admin leak.
- **Dependencies:** AD-005, AD-006, AD-007. **Scope:** M.

#### CP-3 Divisi + Pengurus
- [ ] Tests + build + lint/typecheck; no-change; draft no leak; review.

### AD-010 Riset Terkini Mahasiswa
- [ ] CRUD `research`; kategori; **date-only**; judul; deskripsi; penulis; label aksi; **tautan https/file PDF/slide/dokumen**; optional cover; `sort_order`; draft/published; publik `PublicationSection`; **judul + disclaimer statis**; file terbit = versi terunduh; no broken CTA.
- **Dependencies:** AD-005, AD-006, AD-007. **Scope:** M.

### AD-011 **Foto & Dokumentasi Kegiatan GIBEI** *(scope disesuaikan; bukan event seminar)*
- [ ] CRUD **`documentation`**; **gambar/dokumentasi kegiatan**; alt wajib; optional caption; `sort_order`; draft/published; publik `EventsSection`; `id="kegiatan"`; eyebrow **Dokumentasi**; judul **Foto & Dokumentasi Kegiatan GIBEI**; deskripsi **statis**; **tidak** memulihkan `Kegiatan & Seminar Mendatang`; **tidak ada** label/title event/deskripsi event/tanggal/jam/lokasi/link pendaftaran/`event_status`.
- **Acceptance:** admin tambah/ubah/hapus/urut gambar + alt; upload asset aman; publik `<figure>/<Image fill sizes object-cover>` ratio 4/3 sama; hanya terbit; no draft leak; **no visual change kalau konten sama**; **no event model**.
- **Dependencies:** AD-005, AD-006, AD-007. **Scope:** M.

#### CP-4 Riset + Dokumentasi
- [ ] Tests + build + lint/typecheck; no-change; disclaimer + section statis tetap; review.

## Fase 3 — Lintas section

### AD-012 Publik rendering + revalidate + no visual change
- [ ] Server render 4 section; revalidate; draft no leak; safe fallback; no markup/visual change; judul statis; **`EventsSection` tetap docs 2 gambar model**.
- **Dependencies:** AD-008–AD-011. **Scope:** M.

### AD-013 Draft/published + urutan + validasi
- [ ] `published` + `sort_order` + server validation; no mass assignment; hanya admin set; no client `published`; **no review queue**; catat konflik rebuild-v2, tidak dibatalkan.
- **Dependencies:** AD-008–AD-011. **Scope:** S.

#### CP-5 Lintas section
- [ ] Tests + build + lint/typecheck; no-change; draft/publish; review.

### AD-014 Keamanan & izin
- [ ] security-and-hardening: auth, RLS, upload, injection, XSS, CSRF, secrets, least privilege, negative test; no service-role client; no admin/draft public; safe delete; no own crypto.
- **Dependencies:** AD-005, AD-006, AD-008–AD-011. **Scope:** M.

### AD-015 Regresi + a11y + lint/typecheck/build
- [ ] Full tests; a11y admin+public; responsive; lint; typecheck; build; no regression; no test weakened; `pnpm test:ui` requires `playwright`; existing landing no-change.
- **Dependencies:** AD-012, AD-013, AD-014. **Scope:** M.

#### CP-6 Final quality
- [ ] All acceptance; build clean; no regression; review.

### AD-016 Docs + panduan admin + seed + 3 akun admin
- [ ] Clean start; env placeholder; migration; seed; **safe 3 admin creation no secret**; per-section guide incl **Dokumentasi**; conflicts; reset/revalidate; update docs not existing plan.
- **Dependencies:** AD-015. **Scope:** S.

## Rekonsiliasi terbaru

- **Satu admin**, bukan `3 admin`, `3 akun admin`, Admin+Media, multi-role, atau reviewer.
- **No review**, workflow `draft→published`; tidak ada `review` status / antrean review.
- Scope **four sections**; no `events`; no event seminar; no title/layout edit; no other section.
- Backend **Supabase**; `@supabase/ssr` perlu persetujuan + verifikasi source; `mysql-dashboard` bukan auto.
- Content + validation + public projection + mass-assignment **P1-01 complete** pada `tasks/todo-admin-dashboard-v2.md`.
- Older `3 admin`, `review`, `AD-*`, conflicts di checklist historis di atas **superseded**, tidak dihapus untuk memberi trace.
- No test weakened; no secrets; no remote apply; no claims test/DB passed without output.

## Open questions

1. Conflicts rebuild-v2 (Admin/Media, review, 11 modules, RB) tetap pemilik; tidak diam-diam dibatalkan; v2 latest scope jika user tidak mengubah.
2. Backend detail pending; `@supabase/ssr`; storage; env; isolated DB; no remote; no service-role.
3. Scope section keempat konfirmasi; no restore event. *(AD-011 historical / P3-04 v2)*
4. Konten + hak aset resmi; konten contoh vs migrasi; Hero tetap statis.
5. Pembuatan **satu akun admin** + reset + pemilik (tanpa secret); verify no other active admin.
6. `playwright` + `@axe-core/playwright` untuk `pnpm test:ui`.
7. Existing artifacts + untracked drafts preserved; v2 separate; no `git clean`; no overwrite.

## Verification before implementation
- [ ] Every task acceptance + verification + dependency.
- [ ] No task >5 files; S/M; checkpoints.
- [ ] Conflicts answered; **human approves**; no code without AD-001+AD-002.
