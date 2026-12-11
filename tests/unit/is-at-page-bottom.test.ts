import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BOTTOM_SCROLL_TOLERANCE_PX,
  isAtPageBottom,
  SCROLL_PADDING_TOLERANCE_PX,
} from '../../src/components/site/is-at-page-bottom.ts';

test('named scroll tolerances preserve the existing CSS-pixel allowance', () => {
  assert.equal(BOTTOM_SCROLL_TOLERANCE_PX, 2);
  assert.equal(SCROLL_PADDING_TOLERANCE_PX, 2);
});

test('isAtPageBottom returns true at the existing scrollHeight - 2 boundary', () => {
  const viewportHeight = 500;
  const scrollHeight = 1000;
  const scrollY = scrollHeight - viewportHeight - BOTTOM_SCROLL_TOLERANCE_PX;

  assert.equal(isAtPageBottom(scrollY, viewportHeight, scrollHeight, BOTTOM_SCROLL_TOLERANCE_PX), true);
  assert.equal(isAtPageBottom(scrollY - 1, viewportHeight, scrollHeight, BOTTOM_SCROLL_TOLERANCE_PX), false);
});

test('isAtPageBottom returns true when the viewport reaches scrollHeight', () => {
  const viewportHeight = 500;
  const scrollHeight = 1000;
  const scrollY = scrollHeight - viewportHeight;

  assert.equal(isAtPageBottom(scrollY, viewportHeight, scrollHeight, BOTTOM_SCROLL_TOLERANCE_PX), true);
});

test('isAtPageBottom accepts an explicit tolerance without changing comparison semantics', () => {
  assert.equal(isAtPageBottom(490, 500, 1000, 10), true);
  assert.equal(isAtPageBottom(489, 500, 1000, 10), false);
});

test('isAtPageBottom returns true when content has no scrolling distance', () => {
  assert.equal(isAtPageBottom(0, 500, 500, BOTTOM_SCROLL_TOLERANCE_PX), true);
});
