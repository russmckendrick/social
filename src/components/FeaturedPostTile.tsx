import { LuArrowUpRight, LuPenLine } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { BlogPost } from '../types/collection';

export function FeaturedPostTile({ post, loading }: { post?: BlogPost; loading: boolean }) {
  return (
    <a className="post feature" aria-busy={loading} href={post?.link || siteConfig.blogFeed.linkBaseUrl}>
      {post?.coverImage && (
        <img
          src={post.coverImage}
          fetchPriority="high"
          alt=""
          onError={(e) => (e.currentTarget.hidden = true)}
        />
      )}
      <b>
        <LuPenLine /> Latest post
      </b>
      <LuArrowUpRight />
      <h2>{post?.title || (loading ? 'Loading…' : 'Read the blog')}</h2>
    </a>
  );
}
