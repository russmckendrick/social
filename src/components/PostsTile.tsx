import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { BlogPost } from '../types/collection';
import { getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

export function PostsTile({ posts, loading }: { posts: BlogPost[]; loading: boolean }) {
  const href = siteConfig.blogFeed.linkBaseUrl;
  return (
    <section className="writing" aria-busy={loading}>
      <TileHeader title="More writing" href={href} linkLabel={getHost(href)} />
      {posts.map((post) => (
        <a key={post.link} href={post.link}>
          {post.coverImage && (
            <img
              loading="lazy"
              src={post.coverImage}
              alt=""
              onError={(e) => (e.currentTarget.hidden = true)}
            />
          )}
          <span>{post.title}</span>
          <LuArrowUpRight />
        </a>
      ))}
      {!posts.length && <p>{loading ? 'Loading posts…' : 'Visit the blog for more posts.'}</p>}
    </section>
  );
}
