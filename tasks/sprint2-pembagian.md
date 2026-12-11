# Pembagian Tugas Sprint 2 — Clean Code & Refactoring

**Repository:** [gibei-uisi](https://github.com/silkiy/gibei-uisi.git)
**Sprint:** Sprint 2
**Anggota (5):** Silki, Fadhil, Dina, Aqil, Erika
**Tugas:** Laporan rencana + progress 2–3 halaman, dengan bukti sebelum dan sesudah.

> **Catatan:** Pembagian di bawah menentukan owner dan output. Slot *smell kandidat* harus diganti dengan **code smell nyata yang sudah ditemukan dan diverifikasi di repository**. Jangan mengarang lokasi, metrik, hasil test, commit, atau PR.

---

## A. Rencana

### 1. Coding standard yang dipilih tim

Koordinator repository + seluruh anggota perlu menyepakati dan mencatat:

- [ ] Linter/formatter yang dipakai.
- [ ] Konfigurasi yang sudah ada di repository.
- [ ] Konvensi penamaan variabel, fungsi, komponen, kelas, file, dan folder.
- [ ] Konvensi bahasa/framework; untuk repo ini, pemeriksaan awal menunjukkan Next.js + React + TypeScript.
- [ ] Standar test sebelum dan sesudah refactoring.
- [ ] Standar commit/PR, misalnya Conventional Commits.
- [ ] Scope pemeriksaan tools dan file generated yang dikecualikan.

### 2. Baseline awal dari tools

Catat untuk pengukuran **sebelum refactoring**:

- **Commit baseline:** `[SHA commit awal]`
- **Commit final:** `[SHA commit akhir]`
- **Tools + versi:** `[nama tool + versi]`
- **Perintah:** `[perintah yang dijalankan]`
- **Environment:** `[OS, runtime, package manager, kondisi test]`
- **Output baseline:** `[tautan output lengkap di repository]`

Metrik yang dicatat:

- [ ] Linter/formatter: error, warning, file bermasalah, aturan yang dilanggar.
- [ ] Complexity: fungsi terlalu panjang/rumit, CCN tertinggi/rata-rata, fungsi melewati ambang.
- [ ] Duplication: clone, baris terduplikasi, persentase duplikasi, lokasi contoh.
- [ ] Test: passed, failed, skipped, total + keluaran test.
- [ ] Typecheck/build bila tersedia.
- [ ] Scope + pengecualian pemeriksaan.

### 3. Lima code smell + teknik perbaikan

| No. | Owner | Smell aktual | Teknik refactoring | Lokasi | Bukti smell | Commit/PR |
|---:|---|---|---|---|---|---|
| 1 | **Silki** | `[smell nyata + verifikasi]` | `[teknik, mis. Extract Function]` | `[file + fungsi + baris]` | `[output tool / penjelasan kode]` | `[tautan commit/PR]` |
| 2 | **Fadhil** | `[smell nyata + verifikasi]` | `[teknik, mis. Extract Component/shared utility]` | `[file + fungsi + baris]` | `[output tool / penjelasan kode]` | `[tautan commit/PR]` |
| 3 | **Dina** | `[smell nyata + verifikasi]` | `[teknik, mis. Decompose Conditional + Guard Clauses]` | `[file + fungsi + baris]` | `[output tool / penjelasan kode]` | `[tautan commit/PR]` |
| 4 | **Aqil** | `[smell nyata + verifikasi]` | `[teknik, mis. Extract Component + custom hook / Extract Class + Move Function]` | `[file + fungsi + baris]` | `[output tool / penjelasan kode]` | `[tautan commit/PR]` |
| 5 | **Erika** | `[smell nyata + verifikasi]` | `[teknik, mis. Introduce Parameter Object + grouped props]` | `[file + fungsi + baris]` | `[output tool / penjelasan kode]` | `[tautan commit/PR]` |

**Smell kandidat bila cocok dengan kondisi repo; pilih yang nyata, bukan memaksa kategori:**

| Smell | Teknik refactoring |
|---|---|
| Long Function / fungsi terlalu panjang | Extract Function; pisahkan langkah-langkah bermakna |
| Duplicated Code | Extract Function; Extract Component; shared utility; custom hook; Extract Class |
| Conditional Complexity | Decompose Conditional; Consolidate Conditional; Replace Nested Conditional with Guard Clauses |
| Large Component / Large Class | Extract Component; Extract Class; Move Function; custom hook; Single Responsibility |
| Long Parameter List | Introduce Parameter Object; Preserve Whole Object; Remove Flag Argument; grouped props/options |
| Primitive Obsession | Replace Primitive with Object; Introduce Value Object; enum/union type |
| Magic Number / Magic String | Replace Magic Literal with Named Constant |
| Data Clumps | Introduce Parameter Object; Extract Class |
| Feature Envy | Move Function ke module/object/komponen yang memiliki data |
| Shotgun Surgery | Move Function; Move Field; Extract Class agar perubahan terlokalisasi |

### 4. Pembagian tugas per anggota

#### Silki

- [ ] Koordinasi repository, branch/PR, commit baseline, dan commit final.
- [ ] Konfirmasi coding standard tim.
- [ ] Verifikasi dan perbaiki **1 code smell** (tabel no. 1).
- [ ] Jalankan test + pengukuran sebelum dan sesudah.
- [ ] Simpan output tools.
- [ ] Tulis bagian laporan + repository link.
- **Output:** commit/PR, output before/after, test lolos sebelum dan sesudah, ringkasan.

#### Fadhil

- [ ] Scan bersama dan verifikasi **1 code smell** (tabel no. 2).
- [ ] Pilih teknik refactoring + rencanakan test.
- [ ] Jalankan test sebelum; refactor; jalankan test sesudah.
- [ ] Jalankan ulang tool terkait dan bandingkan dengan baseline.
- [ ] Simpan commit/PR + output tools.
- [ ] Tulis bagian laporan.
- **Output:** perbaikan + metrik + test + evidence.

#### Dina

- [ ] Kumpulkan baseline linter/formatter + complexity.
- [ ] Verifikasi + perbaiki **1 code smell** (tabel no. 3).
- [ ] Pastikan kondisi kode tidak berubah secara perilaku.
- [ ] Jalankan test before/after + remeasure.
- [ ] Simpan commit/PR + output tools.
- [ ] Tulis bagian laporan.
- **Output:** perbaikan + metrik + test + evidence.

#### Aqil

- [ ] Kumpulkan baseline test + pemeriksaan regresi.
- [ ] Verifikasi + perbaiki **1 code smell** (tabel no. 4).
- [ ] Hindari mengubah test hanya agar lolos.
- [ ] Jalankan test before/after + seluruh test relevan.
- [ ] Jalankan ulang complexity/linter + simpan output.
- [ ] Simpan commit/PR.
- [ ] Tulis bagian laporan.
- **Output:** perbaikan + metrik + test + evidence.

#### Erika

- [ ] Kumpulkan baseline duplication + pemeriksaan kode duplikat.
- [ ] Verifikasi + perbaiki **1 code smell** (tabel no. 5).
- [ ] Jalankan test before/after + remeasure.
- [ ] Simpan commit/PR + output tools.
- [ ] Rekap kendala dan rencana sisa sprint.
- [ ] Tulis bagian laporan + pemeriksaan akhir.
- **Output:** perbaikan + metrik + test + kendala + rencana sisa sprint.

**Pembagian pendukung:** apa pun di atas bisa disesuaikan tim, tetapi pastikan **setiap anggota memiliki satu smell, satu commit/PR, output before/after, test before/after, dan bagian laporan**. Hindari beberapa anggota mengubah fungsi/file yang sama tanpa koordinasi.

---

## B. Progress

### 1. Refactoring yang sudah selesai

| No. | Owner | Teknik | Perubahan singkat | Commit/PR | Status |
|---:|---|---|---|---|---|
| 1 | Silki | `[teknik]` | `[perubahan]` | `[tautan]` | Belum / proses / selesai |
| 2 | Fadhil | `[teknik]` | `[perubahan]` | `[tautan]` | Belum / proses / selesai |
| 3 | Dina | `[teknik]` | `[perubahan]` | `[tautan]` | Belum / proses / selesai |
| 4 | Aqil | `[teknik]` | `[perubahan]` | `[tautan]` | Belum / proses / selesai |
| 5 | Erika | `[teknik]` | `[perubahan]` | `[tautan]` | Belum / proses / selesai |

### 2. Hasil ukur ulang vs baseline

Ukur ulang dengan **tools, versi, scope, command, environment, dan kondisi test yang sama**. Simpan keluaran sesudahnya dan bandingkan dengan baseline.

| No. | Metrik | Baseline | Sesudah | Perubahan | Bukti output |
|---:|---|---:|---:|---:|---|
| 1 | `[metrik smell 1]` | `[angka]` | `[angka]` | `[delta]` | `[tautan]` |
| 2 | `[metrik smell 2]` | `[angka]` | `[angka]` | `[delta]` | `[tautan]` |
| 3 | `[metrik smell 3]` | `[angka]` | `[angka]` | `[delta]` | `[tautan]` |
| 4 | `[metrik smell 4]` | `[angka]` | `[angka]` | `[delta]` | `[tautan]` |
| 5 | `[metrik smell 5]` | `[angka]` | `[angka]` | `[delta]` | `[tautan]` |

Catat metrik yang membaik, tidak berubah, memburuk, atau tidak dapat diukur. Pengukuran individual sebaiknya dilengkapi pengukuran akhir pada **hasil merge / commit final**.

### 3. Bukti test lolos sebelum dan sesudah

Untuk setiap refactoring, pertahankan perilaku eksternal dan simpan output test:

| No. | Test command | Test scope | Sebelum refactoring | Sesudah refactoring | Output |
|---:|---|---|---|---|---|
| 1 | `[command]` | `[test relevan / full suite]` | `[passed/failed/skipped + output]` | `[passed/failed/skipped + output]` | `[tautan]` |
| 2 | `[command]` | `[test relevan / full suite]` | `[passed/failed/skipped + output]` | `[passed/failed/skipped + output]` | `[tautan]` |
| 3 | `[command]` | `[test relevan / full suite]` | `[passed/failed/skipped + output]` | `[passed/failed/skipped + output]` | `[tautan]` |
| 4 | `[command]` | `[test relevan / full suite]` | `[passed/failed/skipped + output]` | `[passed/failed/skipped + output]` | `[tautan]` |
| 5 | `[command]` | `[test relevan / full suite]` | `[passed/failed/skipped + output]` | `[passed/failed/skipped + output]` | `[tautan]` |

Checklist:

- [ ] Test relevan **lolos pada kode original** sebelum refactoring.
- [ ] Test yang sama **lolos setelah refactoring**.
- [ ] Seluruh test relevan / regression suite lolos pada commit final.
- [ ] Lint dan typecheck lolos bila tersedia.
- [ ] Build lolos bila tersedia.
- [ ] Test tidak dipermudah, dihapus, di-skip, atau diubah hanya agar lolos.
- [ ] Perubahan requirement, bila ada, sudah disetujui pemiliknya.
- [ ] Test tambahan, bila ada, dipisahkan dan dijelaskan.

### 4. Kendala dan rencana sisa sprint

| Kendala | Dampak | Tindakan sudah dicoba | Bantuan / keputusan diperlukan | Owner | Rencana sisa sprint |
|---|---|---|---|---|---|
| `[kendala nyata]` | `[dampak]` | `[tindakan]` | `[bantuan]` | `[nama]` | `[prioritas + target + verifikasi]` |
| `[kendala nyata]` | `[dampak]` | `[tindakan]` | `[bantuan]` | `[nama]` | `[prioritas + target + verifikasi]` |

**Rencana sisa sprint:**

- [ ] Pekerjaan yang belum selesai + prioritas.
- [ ] Owner + target penyelesaian.
- [ ] Smell tambahan yang tidak sempat dikerjakan.
- [ ] Test/typecheck/build yang masih perlu dijalankan.
- [ ] Merge conflict + coordination yang perlu diselesaikan.
- [ ] Risiko + mitigasi.
- [ ] Apa yang dibawa ke sprint berikutnya.

---

## Checklist pengujian kebersihan kode

| Yang diperiksa | Jenis tools (pilih sesuai bahasa) | Jalankan sebelum + sesudah | Output |
|---|---|---|---|
| Sesuai coding standard? | Linter/formatter: ESLint, Prettier, Checkstyle, Pylint, PHP_CodeSniffer, dll. | [ ] Sebelum  [ ] Sesudah | `[tautan]` |
| Fungsi terlalu panjang atau rumit? | Complexity: Lizard, Radon, PMD | [ ] Sebelum  [ ] Sesudah | `[tautan]` |
| Ada kode duplikat? | Duplication: jscpd, PMD CPD | [ ] Sebelum  [ ] Sesudah | `[tautan]` |
| Perilaku tetap sama? | Framework test sesuai bahasa; test lolos sebelum dan sesudah | [ ] Sebelum  [ ] Sesudah | `[tautan]` |

**Skrip yang terlihat di `package.json` repo ini (jalankan bila environment tersedia):**

```text
pnpm lint
pnpm typecheck
pnpm test:ui
pnpm build
```

**Untuk repo ini:** ESLint memakai konfigurasi Next.js + TypeScript; Prettier tidak tercantum di `package.json`. `pnpm test:ui` membutuhkan aplikasi berjalan + Playwright/Chrome + dependency pendukung. Tools complexity/duplication perlu dipilih tim. **Tidak ada hasil tool/test yang diasumsikan lolos sampai outputnya benar-benar diterima.**

---

## Pengemasan laporan 2–3 halaman

- [ ] Judul + Sprint 2.
- [ ] Nama: Silki, Fadhil, Dina, Aqil, Erika.
- [ ] **Tautan repository:** [gibei-uisi](https://github.com/silkiy/gibei-uisi).
- [ ] Commit baseline + commit final.
- [ ] Repository berisi output tools + test lengkap.
- [ ] **A. Rencana:** standard, baseline, minimal 5 smell + teknik, pembagian tugas.
- [ ] **B. Progress:** commit/PR, remeasure vs baseline, test before/after, kendala + sisa sprint.
- [ ] Tautan output disertakan; output panjang ditempatkan di repository/appendix.
- [ ] Laporan panjangnya **2–3 halaman**.
- [ ] Semua klaim berasal dari output tool/test yang benar-benar dijalankan; tidak ada metrik yang diarang.
