# Spec: Admin Dashboard Landing Page

## Objective

Membangun **satu admin dashboard** untuk mengubah konten empat section landing page **tanpa edit kode**.

**User admin:** satu akun admin dengan hak penuh.
**Pengguna lain:** hanya melihat landing page dan konten `published`; tidak dapat mengakses atau mengubah admin dashboard.
**Success:** konten dapat dikelola aman dan tampilan publik tidak berubah kecuali pada konten yang benar-benar diubah. Konten contoh tidak dianggap resmi.

### Four sections in scope

| Section | `id` | Admin-managed content | Remains in code |
| --- | --- | --- | --- |
| **Divisi** | `divisi` | `title`, `description`, `icon`, `highlight`, `status`, `sort_order` | Eyebrow, section title, layout, grid |
| **Anggota Pengurus** | `pengurus` | `name`, `role`, optional `photo`, photo `alt`, `status`, `sort_order` | Eyebrow, section heading, description, member note, layout; no claim that placeholder content is official |
| **Riset Terkini Mahasiswa** | `publikasi` | `category`, date-only `date`, `title`, `description`, `author`, `action_label`, optional HTTPS `link_url` or file `PDF/slide/dokumen`, optional `cover`, `status`, `sort_order` | Eyebrow, section heading, “Pratinjau konten” until content workflow is replaced safely, static disclaimer, layout; no broken CTA |
| **Foto & Dokumentasi Kegiatan GIBEI** | `kegiatan` | `image`, required `alt`, optional `caption`, `status`, `sort_order` | Eyebrow, title **Foto & Dokumentasi Kegiatan GIBEI**, description, `4/3`, `object-cover`, figure/grid layout |

**Section lainnya tetap di kode:** Hero, Tentang, Rekrutmen, Kontak, Mitra, Footer, navigasi, branding, section titles/eyebrows/layout, dan disclaimer. Hero statistik, kontak, mitra, dan konten section lain tidak ikut dikelola.

### Confirmed constraints

- Backend/auth/storage: **Supabase** (PostgreSQL + Supabase Auth + Supabase Storage); `@supabase/supabase-js` sudah ada; `@supabase/ssr` ditambahkan hanya setelah persetujuan dependency + verifikasi dokumentasi resmi.
- Satu admin; tidak ada public signup; tidak ada peran Admin/Media; tidak ada akses read-only untuk pihak lain.
- Workflow **draft→published**; **tidak ada antrean review**; tidak ada `review` status; tidak ada persetujuan pihak kedua.
- `draft` tidak pernah tampil publik; `published` tampil ordered by `sort_order`, kemudian key deterministik sekunder.
- Create, edit, delete, reorder, upload, draft, publish, unpublish; public revalidation setelah mutasi.
- Server-side authentication + session + authorization; server-side validation; **RLS**; no client `service_role`; no secrets in repo; safe upload; safe delete.
- Public rendering memakai Server Components; current static markup dipertahankan; public data hanya field whitelist; fallback statis hanya saat DB kosong/unavailable, tidak boleh menimpa konten `published` admin.
- Konten yang sama tidak menghasilkan perubahan visual; struktur markup publik dipertahankan; konten contoh diberi label contoh dan tidak diklaim resmi.
- Scope ini **tidak menghapus** konten statis dulu; migration + seed ditinjau di Supabase development terisolasi; **tidak apply remote/production**; database lama tidak disentuh.

### Out of scope

- Redesign landing page; perubahan judul/eyebrow/layout section; section lain; navigasi; branding.
- Hero, Tentang, Rekrutmen, Kontak, Mitra, Footer, Site Settings, i18n, SEO tools, notification, audit log UI.
- Event seminar, tanggal event, lokasi, pendaftaran, `event_status`, atau mengembalikan “Kegiatan & Seminar Mendatang”.
- Multi-role, Admin/Media, review queue, public editing, scheduled publishing, collaboration, version history.
- Konten resmi otomatis; aset resmi otomatis; apply migration remote; reset database lama.
- Fitur dashboard admin pada section lain; Portal Admin pada halaman publik.

## Tech Stack

- **Framework:** Next.js `16.4.6`, App Router, React `19.3.1`, TypeScript `5.9.3`, Server Components + protected Server Actions/Route Handlers as appropriate.
- **Styling:** Tailwind CSS `4.3.3`; existing `globals.css`; existing icons/components; no new UI kit.
- **Backend:** Supabase PostgreSQL; Supabase Auth; Supabase Storage; Supabase JS `2.119.2`; `@supabase/ssr` (to add after approval + source verification).
- **Validation:** server-side runtime validation; inspect existing `src/lib/admin/validation.ts`; no client-only validation. Add a schema-validation dependency only after separate approval if needed.
- **Migration:** reversible Supabase SQL migration; inspect existing untracked `supabase/migrations/20261205000000_admin_dashboard.sql`, but reconcile its stale “3 admin” wording with this spec’s **one admin**; do not overwrite it blindly; no remote apply.
- **Package manager:** pnpm `10.24.0`; Node.js `24.22.1`.
- **Source references:** `src/app/page.tsx`; `src/components/home/DivisionsSection.tsx`; `MembersSection.tsx`; `PublicationSection.tsx`; `EventsSection.tsx`; `src/lib/admin/contracts.ts`; `src/lib/admin/seed.ts`; `src/lib/supabase/client.ts`; `tests/browser/beranda.mjs`; `tests/unit/admin-validation.test.ts`.
- **Next.js rule:** read relevant installed guides under `node_modules/next/dist/docs/`, especially `01-app/02-guides/server-actions.md`, `authentication.md`, `data-security.md`, `forms.md`, and revalidation docs; heed deprecation notices. Do not rely on model memory for Next 16 APIs.

## Commands

```sh
# Development
pnpm install --frozen-lockfile
pnpm dev

# Quality gates
pnpm lint
pnpm typecheck
pnpm build
pnpm test:ui

# Existing unit tests / relevant new unit tests (verify runner in package.json before adding a script)
node --test "tests/unit/*.test.ts"

```

On Windows, repo development/build uses Webpack scripts already defined in `package.json`; do not replace them. `pnpm test:ui` requires a server running on `http://127.0.0.1:3000`, Playwright + axe availability; if unavailable, report it honestly, not as passed.

Supabase local verification, only against an isolated development project/local stack after explicit approval:

```sh
supabase start
supabase db reset
supabase test db
```

No command in this spec applies a migration to remote/production.

## Project Structure

```text
src/app/                     → Next.js App Router; `page.tsx`; protected `/admin/*`; server actions/route handlers
src/components/home/         → existing public landing sections; preserve markup/layout
src/components/admin/        → admin shell, forms, lists, upload controls, feedback
src/components/site/         → shared branding/icons/header/footer
src/lib/admin/               → contracts, validation, data access, authorization, server-only actions
src/lib/supabase/            → server + browser Supabase clients as required; no service-role client
src/content/                 → existing static public content; safe fallback/source mapping
supabase/migrations/         → reversible SQL schema + RLS + seed migration
supabase/tests/              → RLS + schema tests if local Supabase test tooling is available
tests/unit/                  → validation, mapping, auth/permission unit tests
tests/browser/               → responsive/a11y/no-change regression tests
docs/                        → admin user guide, env placeholders, backup/reset notes
tasks/                       → this spec; later approved plan/todo
```

Existing untracked `src/lib/admin`, `supabase/`, `tests/unit`, `tasks/plan-admin-dashboard.md`, and `tasks/todo-admin-dashboard.md` are **not assumed verified**; inspect + reconcile, don't overwrite. Existing `next-env.d.ts` changes are not part of this spec.

## Code Style

Match existing repo style: TypeScript strict; named exports; single quotes; semicolons; path alias `@/*`; concise components; Server Components by default; client components only for interactivity; accessible labels + error/success messages; no `any`; no dangerous HTML; no secrets.

Example current style:

```tsx
import { Icon, type IconName } from '@/components/site/Icon';

export function DivisionsSection() {
  return (
    <section className="section section-tinted" id="divisi" aria-labelledby="divisions-title" tabIndex={-1}>
      <div className="container">
        <h2 id="divisions-title">Divisi</h2>
        {/* Content source changes; markup/layout stays stable. */}
      </div>
    </section>
  );
}
```

Server actions must independently authenticate + authorize, validate all `FormData`, reject forbidden keys, constrain returned fields, and call revalidation. Client hiding of buttons is not a security boundary. Public rendering must explicitly select safe `published` fields only.

## Content & Asset Rules

### Relational content

- `divisions`, `members`, `research`, `documentation`, `assets`, `admins`.
- No `events`.
- Common fields where appropriate: `id`, `status`, `sort_order`, `created_at`, `updated_at`.
- Public projections omit admin/auth/audit/internal storage fields.
- `PublishStatus = 'draft' | 'published'`.
- `sort_order` integer; ordering deterministic; reorder must not duplicate unsafe ordering assumptions without verification.
- Server-controlled `id`, `created_at`, `updated_at`, `owner_admin_id`; clients cannot mass-assign admin/status restrictions except explicitly validated `status` + `sort_order` allowed to admin.
- No forbidden public field leaks; section title/layout cannot be changed through form input.

### Assets

- Kinds: `image`, `pdf`, `slide`, `document`.
- Image types initially: JPEG, PNG, WebP; no SVG/HTML/executable; PDF; PowerPoint `.ppt/.pptx`; Word `.doc/.docx`; plain text only if explicitly kept from existing contract. Final MIME allowlist must match actual product need; verify magic bytes/signature, not filename extension or client MIME alone.
- Conservative per-kind size limits, server-enforced. Recommended starting values for review: image **5 MiB**, document/slide/PDF **20 MiB**; exact values remain an open question until approved.
- Safe random server-generated object names; no client-controlled path; no `..`, absolute paths, backslashes, URLs, or path traversal; no public raw directory.
- Required `alt` for informative images; `alt=''` only when genuinely decorative. Member/documentation images need appropriate alt; optional caption is separate.
- Asset metadata: `kind`, `mime`, `size_bytes`, `storage_path`, `bucket`, `width`, `height`, `alt`, `caption`, `title`, `is_public`, `created_at`.
- Public access only for `published` content + safe published assets. Private storage served through controlled server-side signed URLs or app route checks; no `service_role` in client; no accidental public drafts.
- Replace/delete only after checking references; safe delete; don't break referenced published assets; don't delete unrelated existing files; verify current reference before removing storage object + metadata.
- Failed upload/DB sync must clean up partially uploaded object; don't leave orphan private/public assets silently.

## Testing Strategy

**Framework:** Node test runner for unit tests; Playwright + axe for browser/a11y regression (`tests/browser/beranda.mjs` pattern); Supabase local RLS tests if available; Next build/lint/typecheck. No test weakened; no checks silently disabled; no records/logs/test data changed to force green.

**Test levels:**

- **Unit:** validation (required fields, max lengths, HTTPS-only, date-only validity, safe MIME + signature helper, safe path, forbidden keys, publish status, ordering); DB↔public mapping; no draft/internal field projection.
- **Server actions/API:** authentication + authorization; invalid input; mass-assignment; CSRF framework checks; safe errors; revalidation; upload rejection; safe delete; no service-role client.
- **Database/RLS:** anonymous + non-admin + active admin; public reads only `published`; admin-only create/update/delete; asset reference integrity; sort + timestamps; seed reruns; migration re-runs on empty isolated DB; rollback; existing schema untouched.
- **Public rendering:** eight default divisions when seeded; current member/research/documentation content mapping; only `published`; correct order; safe fallback; no visual/markup change when content unchanged; section titles + all other sections unchanged; no draft leak; no broken CTA; optional fields render only when safe; public landing a11y + responsive.
- **Admin UI:** shell + four nav sections; list/form; create/edit/delete/reorder; draft/publish/unpublish; upload + validation; alt; caption; success/error; keyboard; focus; responsive **320px** + wider; admin a11y; admin-only server enforcement, not just hidden UI.
- **End-to-end vertical slices:** schema + safe seed + admin CRUD + asset + public render + revalidation + negative auth + no-change + no-draft-leak for Divisi, Anggota Pengurus, Riset Terkini Mahasiswa, Foto & Dokumentasi Kegiatan GIBEI.

## Boundaries

### Always

- Read relevant installed Next.js docs before writing Next.js code.
- Preserve public markup/layout, section titles, static scope, current content unless intentionally changed, accessibility, responsive behavior.
- Validate all input server-side; authenticate + authorize every admin page + mutation; enforce RLS; least privilege.
- Render only `published`; hide drafts; strip internal fields; protect secrets; safe uploads; safe deletes.
- Use `revalidatePath('/')` (or verified narrower revalidation) after mutation; preserve current content when DB has no published replacement unless explicitly seeded.
- Add/update tests first where practical; run relevant tests + `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:ui`, regression checks; report exactly what ran and what didn't.
- Check `git status`; don't overwrite existing untracked work; don't touch `next-env.d.ts`, existing plans, existing PRD, rebuild-v2, Kanban, remote DB, logs, or test data.

### Ask first

- Database schema changes outside this approved four-section scope; applying migration; remote/production DB; resetting DB; touching existing schema/data.
- Adding dependencies (including `@supabase/ssr`, schema validation, auth extras); changing CI; changing environment; adding secrets.
- Changing public markup/layout, section titles, other sections, content source fallback semantics, static disclaimer, workflow, roles, number of admins, scope.
- Deleting existing content/assets; replacing current static content without safe seed/fallback; applying official content; changing upload size/MIME limits.
- Choosing optional fields beyond those listed; changing service-role/storage policy; destructive operations.

### Never

- Commit secrets, passwords, service-role keys, private keys, real admin credentials, `.env`, private data; no secrets in logs/messages/notes/commits.
- Put `service_role` in `NEXT_PUBLIC_*`, browser/client, Server Actions return values, or logs; no own crypto.
- Allow anonymous/non-admin access to admin pages, mutations, private drafts/assets, or admin fields.
- Allow mass assignment, client-set ownership/admin flags, arbitrary HTML, SVG/HTML/executable uploads, unsafe storage paths, unsafe delete, draft leaks.
- Edit vendor directories; remove failing tests; weaken tests; claim tests/runtime/DB checks passed without evidence.
- Restore `events` / event seminar model; add `review` workflow; add extra admin roles; add unrelated refactors.

## Success Criteria

1. `/admin` and nested admin routes are server-side protected; only the single active admin can access; anonymous + non-admin receive denial; all mutations independently authenticate + authorize; public rendering never receives admin-only data.
2. Four sections have CRUD + `sort_order` + `draft`/`published`; required per-section fields are validated; public `published` output renders ordered content; `draft` never leaks; `unpublish` + delete remove public content after revalidation; no broken CTA.
3. Admin can add/edit/replace/remove appropriate assets; upload type/signature/size checks reject invalid + oversized + MIME-spoofed + SVG/HTML/executable + unsafe names; alt requirements enforced; safe delete checks references; anonymous cannot read private assets; published public assets work; no raw public upload directory.
4. Public landing renders from Supabase `published` records with safe static fallback; current markup/layout + section titles + disclaimer + all out-of-scope sections remain unchanged; content unchanged means visual/no-markup-change; public `DivisionsSection`, `MembersSection`, `PublicationSection`, `EventsSection` preserve existing layout; `EventsSection` uses `figure` + `Image fill` + `object-cover` + `4/3`; current 2 documentation images can be mapped.
5. Content defaults reproduce current landing safely: 8 Divisi (including `highlight` on Strategy), 4 member placeholders not claimed official, 3 research examples not claimed official, 2 documentation images not claimed official; no content invention; seed rerunnable; examples labeled contoh.
6. Admin UI accessible + responsive at 320px; keyboard operable; labels; error/success; destructive confirmation; no public admin link required; no redesign.
7. Supabase migration reversible; RLS + FK + indexes; no `events`; no remote apply; no secret; no service-role client; no existing DB touched; env placeholders only; admin account creation documented without password in repo; reset password documented.
8. Relevant unit + auth + RLS + vertical + browser + no-change + no-draft-leak + security tests pass; `pnpm lint`, `pnpm typecheck`, `pnpm build`, `pnpm test:ui`, relevant tests pass; no regressions; no test weakened. If a check cannot run, report why + what remains unverified.
9. Admin guide documents login/logout, each section, draft/published, ordering, upload/alt/caption, safe replace/delete, HTTPS/file CTA for research, published rendering, revalidation, safe admin creation/reset, backup/restore, no-review scope, and conflicts with older repo drafts.

## Assumptions

1. Approved restate from user maps to this spec; user explicitly approved scope + constraints + industry-standard technical defaults.
2. “Hanya admin saja” + later clarification means one admin for dashboard; other users are landing-page visitors, not non-admin dashboard users.
3. “Tidak ada antrean review” means `draft→published`, not `draft→review→publish`.
4. Current public components are static; implementation will add safe server-side published-data reads without changing markup.
5. Existing hardcoded content remains fallback/source for migration until safe published DB replacement exists; no static content deletion in first slice.
6. Existing `src/lib/admin` + untracked Supabase draft + tests are scaffolding to inspect/reconcile, not proof implementation works; in particular replace stale three-admin wording/contracts with one-admin confirmed scope before use.
7. Content fields are based on current components + `src/lib/admin/contracts.ts` + existing untracked `plan-admin-dashboard.md`, but only fields listed above are in scope.
8. Official content/assets, real admin email, upload limits beyond proposed defaults, production environment, remote Supabase target, and production deployment are not supplied.
9. Supabase is “sudah siap,” but no Supabase URL/key, admin credential, isolated test target, or remote permission is assumed; verify env without printing secrets.
10. Industry-standard choices requested do not relax human review of this spec, dependency additions, schema changes, security policy, or production actions.

## Open Questions

Resolved by user:

- Four sections confirmed; titles/layout + other sections stay in code.
- Only admin can access/mutate; other users use public landing; no non-admin dashboard role.
- One admin account, equal/full access irrelevant because only one; no public signup.
- No review queue; draft→published.
- Backend/auth/storage = Supabase only.
- No remote apply inferred; user has not explicitly named remote target.

Still requires confirmation or implementation-time verification:

1. Review/approve this spec before PLAN/TASKS/IMPLEMENT. Existing `tasks/plan-admin-dashboard.md` + `tasks/todo-admin-dashboard.md` are older untracked drafts and conflict on **3 admins**; reconcile rather than silently cancel rebuild-v2 conflicts.
2. Confirm actual Supabase project separation + local test target + env names, without pasting secrets; verify `@supabase/ssr` version + official Next 16 + Supabase guidance.
3. Confirm official content + asset ownership + which current placeholders remain; confirm no real personal data or official claims.
4. Confirm optional caption rendering + member-photo alt source + research cover/disclaimer/CTA details if stricter no-visual-change checks reveal conflicts.
5. Confirm exact per-kind upload size + MIME allowlist + storage quota; recommended starting values are not yet approved.
6. Confirm `IconName` values available for Divisi `icon`; disallow arbitrary HTML.
7. Confirm public cache/revalidation behavior on current Next 16 rendering mode + whether static fallback should be shown on empty DB vs error.
8. Confirm admin account email + password reset ownership without recording password; how admin is bootstrapped in `admins`.
9. Confirm deletion policy for replacing assets + whether unpublished referenced assets can be removed; no safe delete weakening.
10. Confirm test scripts + Playwright availability + Supabase CLI/local test availability in this environment; failures must be reported, not claimed as passed.
11. Reconcile conflicting older requirements in `docs/rebuild-v2.md`, PRD, existing tasks, `src/lib/admin/contracts.ts`, and untracked migration comments **without modifying those existing documents/files unless separately requested**; this spec reflects latest user confirmation.
