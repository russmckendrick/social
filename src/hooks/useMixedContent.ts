import { useEffect, useState } from 'react';
import { getShelf } from '../utils/collection';
import { siteConfig } from '../config';
import type { BlogPost } from '../types/collection';
import { fetchWithProxyFallback } from '../utils/fetch';

const BLOG_NAMESPACE = 'https://www.russ.cloud/rss/ns';

async function loadRecords(signal: AbortSignal) {
  const response = await fetchWithProxyFallback(siteConfig.recordWall.collectionUrl, signal, 'shelf');
  if (!response.ok) throw new Error('Collection unavailable');
  return getShelf(await response.json());
}

async function loadPosts(signal: AbortSignal) {
  const response = await fetchWithProxyFallback(siteConfig.blogFeed.feedUrl, signal);
  if (!response.ok) throw new Error('Blog unavailable');
  const feed = new DOMParser().parseFromString(await response.text(), 'text/xml');
  if (feed.querySelector('parsererror')) throw new Error('Invalid blog feed');
  const editor = feed.querySelector('channel > managingEditor')?.textContent;
  const email = editor?.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0];
  const posts: BlogPost[] = [];
  for (const item of feed.querySelectorAll('item')) {
    const title = item.querySelector('title')?.textContent?.trim();
    const link = item.querySelector('link')?.textContent?.trim();
    if (!title || !link?.startsWith('https://')) continue;
    const field = (key: string) => item.getElementsByTagNameNS(BLOG_NAMESPACE, key)[0]?.textContent?.trim();
    posts.push({
      title,
      link,
      coverImage: field('coverImage') || field('ogImage') || link.replace(/\/$/, '') + '-og.png',
      pubDate: item.querySelector('pubDate')?.textContent ?? '',
      description: item.querySelector('description')?.textContent ?? '',
    });
    if (posts.length === 4) break;
  }
  return { posts, contactHref: email ? 'mailto:' + email : undefined };
}

// Each source settles independently. Undefined is pending, null is unavailable.
function useSource<T>(load: (signal: AbortSignal) => Promise<T>) {
  const [value, setValue] = useState<T | null>();
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    load(signal)
      .then((result) => {
        if (!signal.aborted) setValue(result);
      })
      .catch((error) => {
        if (!signal.aborted) {
          console.warn(error);
          setValue(null);
        }
      });
    return () => controller.abort();
  }, [load]);
  return value;
}

export function useMixedContent() {
  const blog = useSource(loadPosts);
  const collection = useSource(loadRecords);
  return {
    posts: blog?.posts ?? [],
    contactHref: blog?.contactHref,
    loadingPosts: blog === undefined,
    records: collection?.records ?? [],
    count: collection?.count,
    loadingRecords: collection === undefined,
  };
}
