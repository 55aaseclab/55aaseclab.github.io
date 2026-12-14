// Ordering for blog posts, newest first.
//
// Posts carry a calendar `date`. When several posts share a date, the optional
// `datetime` frontmatter (ISO 8601, UTC) gives the publication order within the
// day. Posts without `datetime` sort as the start of their date.

export function publishedAt(data) {
  const value = data.datetime ?? `${data.date}T00:00:00Z`;
  return Date.parse(value);
}

export function compareNewestFirst(a, b) {
  return publishedAt(b.data) - publishedAt(a.data);
}

// Published posts first, then drafts; each group newest first. Drafts never
// interleave with published posts.
export function orderPublishedFirst(posts) {
  const isDraft = (post) => (post.data.draft ? 1 : 0);
  return [...posts].sort((a, b) => isDraft(a) - isDraft(b) || compareNewestFirst(a, b));
}
