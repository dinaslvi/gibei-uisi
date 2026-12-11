import test from 'node:test';
import assert from 'node:assert/strict';
import type { SupabaseClient } from '@supabase/supabase-js';
import { AdminDeniedError, requireAdmin } from '../../src/lib/admin/auth.ts';
import { ADMIN_SECTIONS, isAdminSection } from '../../src/lib/admin/contracts.ts';

interface QueryCalls {
  from?: string;
  select?: string;
  eq: Array<[string, unknown]>;
}

interface SupabaseStubOptions {
  getUser: unknown;
  maybeSingle?: unknown;
}

function createSupabaseStub(options: SupabaseStubOptions) {
  const calls: QueryCalls = { eq: [] };

  const query = {
    select(column: string) {
      calls.select = column;
      return query;
    },
    eq(column: string, value: unknown) {
      calls.eq.push([column, value]);
      return query;
    },
    async maybeSingle() {
      return options.maybeSingle ?? { data: null, error: null };
    },
  };

  const supabase = {
    auth: {
      async getUser() {
        return options.getUser;
      },
    },
    from(table: string) {
      calls.from = table;
      return query;
    },
  } as unknown as SupabaseClient;

  return { supabase, calls };
}

function assertAdminDenied(error: unknown) {
  assert.ok(error instanceof AdminDeniedError);
  assert.equal(error.message, 'Admin access denied.');
  return true;
}

test('requireAdmin rejects anonymous users before checking admin membership', async () => {
  const { supabase, calls } = createSupabaseStub({
    getUser: { data: { user: null }, error: null },
  });

  await assert.rejects(requireAdmin(supabase), assertAdminDenied);
  assert.equal(calls.from, undefined);
});

test('requireAdmin rejects authentication errors with a safe generic denial', async () => {
  const { supabase } = createSupabaseStub({
    getUser: { data: { user: null }, error: { message: 'sensitive auth detail' } },
  });

  await assert.rejects(requireAdmin(supabase), (error) => {
    assertAdminDenied(error);
    assert.ok(!String((error as Error).message).includes('sensitive auth detail'));
    return true;
  });
});

test('requireAdmin rejects verified non-admin users', async () => {
  const { supabase, calls } = createSupabaseStub({
    getUser: { data: { user: { id: 'user-1' } }, error: null },
    maybeSingle: { data: null, error: null },
  });

  await assert.rejects(requireAdmin(supabase), assertAdminDenied);
  assert.equal(calls.from, 'admins');
  assert.equal(calls.select, 'created_at');
  assert.deepEqual(calls.eq, [
    ['user_id', 'user-1'],
    ['is_active', true],
  ]);
});

test('requireAdmin rejects admin lookup errors without exposing database details', async () => {
  const { supabase } = createSupabaseStub({
    getUser: { data: { user: { id: 'user-1' } }, error: null },
    maybeSingle: { data: null, error: { message: 'sensitive database detail' } },
  });

  await assert.rejects(requireAdmin(supabase), (error) => {
    assertAdminDenied(error);
    assert.ok(!String((error as Error).message).includes('sensitive database detail'));
    return true;
  });
});

test('requireAdmin accepts verified active admin membership', async () => {
  const createdAt = '2026-01-01T00:00:00.000Z';
  const { supabase } = createSupabaseStub({
    getUser: { data: { user: { id: 'user-1' } }, error: null },
    maybeSingle: { data: { created_at: createdAt }, error: null },
  });

  const admin = await requireAdmin(supabase);

  assert.deepEqual(admin, {
    id: 'user-1',
    isActive: true,
    createdAt,
  });
});

test('protected admin shell exposes only four approved sections', () => {
  assert.deepEqual(
    ADMIN_SECTIONS.map((section) => section.id).sort(),
    ['divisi', 'dokumentasi', 'pengurus', 'riset'].sort(),
  );
  assert.deepEqual(
    ADMIN_SECTIONS.map((section) => section.href),
    ['/admin/divisi', '/admin/pengurus', '/admin/riset', '/admin/dokumentasi'],
  );
  assert.ok(ADMIN_SECTIONS.some((section) => section.id === 'dokumentasi' && section.label.includes('Dokumentasi')));
  for (const section of ADMIN_SECTIONS) assert.ok(section.label.trim().length > 0);
  assert.equal(isAdminSection('divisi'), true);
  assert.equal(isAdminSection('dokumentasi'), true);
  assert.equal(isAdminSection('events'), false);
  assert.equal(isAdminSection('review'), false);
  assert.equal(isAdminSection('pengaturan'), false);
});
