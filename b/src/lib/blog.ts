import { getCollection, type CollectionEntry } from 'astro:content';
import blogIndex from '../data/blog.json';
import { compareNewestFirst, orderPublishedFirst } from './blog-order.mjs';

const includeDrafts = import.meta.env.DEV;

export async function getBlogPosts(): Promise<CollectionEntry<'blog'>[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft || includeDrafts);
  const postsByKey = new Map(posts.map((post) => [`${post.data.language}/${post.data.slug}`, post]));

  const indexed = blogIndex.entries.map((key) => {
    const post = postsByKey.get(key);
    if (!post) throw new Error(`Blog index references missing Markdown post: ${key}`);
    return post;
  });

  if (!includeDrafts) return orderPublishedFirst(indexed);

  const drafts = posts.filter((post) => !blogIndex.entries.includes(`${post.data.language}/${post.data.slug}`));
  return orderPublishedFirst([...indexed, ...drafts]);
}
