import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafeHttpsUrl,
  isValidDateOnly,
  isSafeStoragePath,
  isAllowedAssetMime,
  isPublishStatus,
  isAssetKind,
  FORBIDDEN_INPUT_KEYS,
} from '../../src/lib/admin/validation.ts';
import type {
  PublicDivision,
  PublicMember,
  PublicResearch,
  PublicDocumentation,
} from '../../src/lib/admin/contracts.ts';

type Assert<T extends true> = T;
type NoKeys<T, K extends PropertyKey> = Extract<K, keyof T> extends never ? true : false;
type Omitted = 'createdAt' | 'updatedAt' | 'status';

export type _PublicDivisionOmitsAuditAndDraft = Assert<NoKeys<PublicDivision, Omitted>>;
export type _PublicMemberOmitsAuditAndDraft = Assert<NoKeys<PublicMember, Omitted>>;
export type _PublicResearchOmitsAuditAndDraft = Assert<NoKeys<PublicResearch, Omitted>>;
export type _PublicDocumentationOmitsAuditAndDraft = Assert<NoKeys<PublicDocumentation, Omitted>>;

test('isSafeHttpsUrl hanya https', () => {
  assert.equal(isSafeHttpsUrl('https://example.com/a'), true);
  assert.equal(isSafeHttpsUrl('http://example.com'), false);
  assert.equal(isSafeHttpsUrl('javascript:alert(1)'), false);
  assert.equal(isSafeHttpsUrl('data:text/html,x'), false);
  assert.equal(isSafeHttpsUrl('https://example.com\n/x'), false);
  assert.equal(isSafeHttpsUrl(''), false);
});

test('isValidDateOnly', () => {
  assert.equal(isValidDateOnly('2026-10-28'), true);
  assert.equal(isValidDateOnly('2026-02-30'), false);
  assert.equal(isValidDateOnly('2026-10-28T00:00:00Z'), false);
});

test('isSafeStoragePath menolak traversal/absolut/URL', () => {
  assert.equal(isSafeStoragePath('documentation/foto-1.webp'), true);
  assert.equal(isSafeStoragePath('../secret'), false);
  assert.equal(isSafeStoragePath('/etc/passwd'), false);
  assert.equal(isSafeStoragePath('a\\b'), false);
  assert.equal(isSafeStoragePath('https://evil/x'), false);
  assert.equal(isSafeStoragePath('a b'), false);
});

test('mime + status + kind', () => {
  assert.equal(isAssetKind('image'), true);
  assert.equal(isAssetKind('svg'), false);
  assert.equal(isAllowedAssetMime('image', 'image/png'), true);
  assert.equal(isAllowedAssetMime('image', 'image/svg+xml'), false);
  assert.equal(isAllowedAssetMime('pdf', 'application/pdf'), true);
  assert.equal(isAllowedAssetMime('image', 'text/html'), false);
  assert.equal(isPublishStatus('draft'), true);
  assert.equal(isPublishStatus('published'), true);
  assert.equal(isPublishStatus('review'), false);
});

test('FORBIDDEN_INPUT_KEYS melarang field admin/status/judul-section', () => {
  for (const k of ['is_admin', 'isAdmin', 'status', 'published', 'sectionTitle', 'owner_admin_id']) {
    assert.ok((FORBIDDEN_INPUT_KEYS as readonly string[]).includes(k), k);
  }
});

test('FORBIDDEN_INPUT_KEYS melarang server-controlled + admin-role + alias field', () => {
  for (const k of [
    'id',
    'role',
    'createdAt',
    'updatedAt',
    'created_at',
    'updated_at',
    'ownerId',
    'ownerAdminId',
    'owner_admin_id',
    'user_id',
    'userId',
    'is_active',
    'isActive',
    'section_title',
  ]) {
    assert.ok((FORBIDDEN_INPUT_KEYS as readonly string[]).includes(k), k);
  }
});
