import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  SEED_NOTICE,
  seedDivisions,
  seedMembers,
  seedResearch,
  seedDocumentation,
} from '../../src/lib/admin/seed.ts';

test('seed labels content as examples, not official', () => {
  assert.equal(SEED_NOTICE, 'Contoh / data contoh — bukan konten resmi.');
  assert.ok(seedDivisions.every((item) => item.status === 'published'));
  assert.ok(seedMembers.every((item) => item.status === 'published'));
  assert.ok(seedResearch.every((item) => item.status === 'published'));
  assert.ok(seedDocumentation.every((item) => item.status === 'published'));
});

test('Divisi seed preserves current eight sections + Strategy highlight', () => {
  assert.equal(seedDivisions.length, 8);
  assert.deepEqual(
    seedDivisions.map((item) => item.title),
    [
      'Secretary',
      'Treasurer',
      'Strategy',
      'Research',
      'Human Resource',
      'Partnership',
      'Event Organizer',
      'Media Communication',
    ],
  );
  assert.equal(seedDivisions.find((item) => item.title === 'Strategy')?.highlight, true);
  assert.equal(seedDivisions.filter((item) => item.highlight).length, 1);
  assert.deepEqual(seedDivisions.map((item) => item.sortOrder).sort((a, b) => a - b), [
    10, 20, 30, 40, 50, 60, 70, 80,
  ]);
});

test('Members seed preserves current placeholders without claiming official photos/content', () => {
  assert.equal(seedMembers.length, 4);
  assert.deepEqual(
    seedMembers.map((item) => item.role),
    ['Ketua Umum', 'Wakil Ketua', 'Sekretaris', 'Bendahara'],
  );
  assert.ok(seedMembers.every((item) => item.name.startsWith('Nama ')));
  assert.ok(seedMembers.every((item) => item.photoAssetId === null));
});

test('Research seed matches current publication examples', () => {
  assert.equal(seedResearch.length, 3);
  assert.deepEqual(seedResearch[0], {
    id: 'res-1',
    category: 'Equity Snapshot',
    date: '2026-10-28',
    title: 'Evaluasi Kinerja & Valuasi Fundamental Emiten Semen (IDX: SMGR)',
    description:
      'Analisis efisiensi biaya operasional, utilisasi kapasitas produksi terintegrasi di Jawa Timur, serta rasio valuasi PBV dan PER industri.',
    author: 'Tim Divisi Riset',
    actionLabel: 'Baca Riset',
    linkUrl: null,
    fileAssetId: null,
    coverAssetId: null,
    status: 'published',
    sortOrder: 10,
    createdAt: '2026-12-05T00:00:00.000Z',
    updatedAt: '2026-12-05T00:00:00.000Z',
  });
  assert.equal(
    seedResearch[1]?.title,
    'Mengenal Mekanisme Kliring KPEI dan Penyimpanan Aset KSEI',
  );
  assert.equal(seedResearch[1]?.actionLabel, 'Baca Modul');
  assert.equal(seedResearch[2]?.category, 'Metodologi');
  assert.equal(seedResearch[2]?.date, '2026-10-19');
  assert.equal(seedResearch[2]?.title, 'Screening Saham Sektor Konsumer Berdasarkan ROE dan Operating Cashflow');
  assert.equal(seedResearch[2]?.actionLabel, 'Unduh PDF');
  assert.ok(seedResearch.every((item) => item.linkUrl === null && item.fileAssetId === null));
});

test('Documentation seed preserves current two safe images + alt + ordering', () => {
  assert.equal(seedDocumentation.length, 2);
  assert.deepEqual(seedDocumentation.map((item) => item.imagePath), [
    '/images/hero-community-v3.png',
    '/images/hero-learning-v2.png',
  ]);
  assert.deepEqual(seedDocumentation.map((item) => item.alt), [
    'Dokumentasi kegiatan komunitas GIBEI',
    'Dokumentasi pembelajaran literasi pasar modal GIBEI',
  ]);
  assert.ok(seedDocumentation.every((item) => item.imageAssetId === null && item.caption === null));
  assert.deepEqual(seedDocumentation.map((item) => item.sortOrder), [10, 20]);
});

test('reversible Phase1 migration adds approved schema + RLS + ordered safe seed without scope creep', () => {
  const migrationPath = new URL(
    '../../supabase/migrations/20261205000000_admin_dashboard.sql',
    import.meta.url,
  );
  const sql = readFileSync(migrationPath, 'utf8');

  for (const table of ['admins', 'assets', 'divisions', 'members', 'research', 'documentation']) {
    assert.ok(sql.includes(`create table if not exists public.${table}`), table);
    assert.ok(sql.includes(`alter table public.${table} enable row level security`), table);
  }
  assert.ok(!sql.includes('create table public.events'));
  assert.ok(!sql.includes('create table if not exists public.events'));
  assert.ok(!sql.includes("'review'"));
  assert.ok(!sql.includes('service_role'));
  assert.ok(sql.includes('admins_one_active'));
  assert.ok(sql.includes('unique index if not exists admins_one_active'));
  assert.ok(sql.includes('on public.admins ((1))'));
  assert.ok(sql.includes('where is_active'));
  assert.ok(sql.includes('create or replace function public.is_admin()'));
  assert.ok(sql.includes('(select auth.uid())'));
  assert.ok(sql.includes('security definer'));
  assert.ok(sql.includes("set search_path = ''"));
  assert.ok(sql.includes("check (status in ('draft', 'published'))"));
  assert.ok(sql.includes('sort_order'));
  assert.ok(sql.includes('created_at'));
  assert.ok(sql.includes('updated_at'));
  assert.ok(sql.includes('owner_admin_id'));
  assert.ok(sql.includes('photo_asset_id'));
  assert.ok(sql.includes('file_asset_id'));
  assert.ok(sql.includes('cover_asset_id'));
  assert.ok(sql.includes('image_asset_id'));
  assert.ok(sql.includes('references public.assets(id)'));
  assert.ok(sql.includes('check (image_asset_id is not null or image_path is not null)'));
  assert.ok(sql.includes('status = \'published\''));
  assert.ok(sql.includes('public.is_admin()'));
  assert.ok(sql.includes('with check (public.is_admin())'));
  assert.ok(sql.includes('order by sort_order, id'));
  assert.ok(sql.includes('on conflict (id) do nothing'));
  assert.ok(sql.includes(SEED_NOTICE));
  assert.ok(sql.includes('drop table if exists public.documentation'));
  assert.ok(sql.includes('drop function if exists public.is_admin()'));
  assert.ok(sql.includes('drop function if exists public.set_updated_at()'));
  assert.ok(sql.includes('set_updated_at()'));
});
