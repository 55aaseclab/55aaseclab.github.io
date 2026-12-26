import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareNewestFirst, orderPublishedFirst } from '../src/lib/blog-order.mjs';

const post = (name, data) => ({ id: name, data });

test('same-day posts with datetime are ordered newest first', () => {
  const posts = [
    post('earlier', { date: '2026-09-19', datetime: '2026-09-19T15:01:08Z' }),
    post('latest', { date: '2026-09-19', datetime: '2026-09-19T17:17:00Z' }),
    post('middle', { date: '2026-09-19', datetime: '2026-09-19T16:10:40Z' }),
  ];
  const ids = [...posts].sort(compareNewestFirst).map((p) => p.id);
  assert.deepEqual(ids, ['latest', 'middle', 'earlier']);
});

test('datetime offsets are compared by instant, not by text', () => {
  // 18:00 at +08:00 is 10:00Z, which is earlier than 12:00Z.
  const posts = [
    post('plus8-later-text', { date: '2026-12-14', datetime: '2026-12-14T18:00:00+08:00' }),
    post('utc-noon', { date: '2026-12-14', datetime: '2026-12-14T12:00:00Z' }),
  ];
  const ids = [...posts].sort(compareNewestFirst).map((p) => p.id);
  assert.deepEqual(ids, ['utc-noon', 'plus8-later-text']);
});

test('posts on different days are ordered by date', () => {
  const posts = [
    post('old', { date: '2026-09-19', datetime: '2026-09-19T23:59:00Z' }),
    post('new', { date: '2026-10-07' }),
  ];
  const ids = [...posts].sort(compareNewestFirst).map((p) => p.id);
  assert.deepEqual(ids, ['new', 'old']);
});

test('a post without datetime sorts as the start of its date', () => {
  const posts = [
    post('no-time', { date: '2026-09-19' }),
    post('with-time', { date: '2026-09-19', datetime: '2026-09-19T08:00:00Z' }),
  ];
  const ids = [...posts].sort(compareNewestFirst).map((p) => p.id);
  assert.deepEqual(ids, ['with-time', 'no-time']);
});

test('drafts are listed after published posts, even when newer', () => {
  const posts = [
    post('draft-newest', { date: '2026-12-14', datetime: '2026-12-14T10:07:40Z', draft: true }),
    post('published-old', { date: '2026-09-19', datetime: '2026-09-19T15:01:08Z', draft: false }),
    post('published-new', { date: '2026-12-14', datetime: '2026-12-14T09:12:02Z' }),
    post('draft-old', { date: '2026-09-01', draft: true }),
  ];
  const ids = orderPublishedFirst(posts).map((p) => p.id);
  assert.deepEqual(ids, ['published-new', 'published-old', 'draft-newest', 'draft-old']);
});
