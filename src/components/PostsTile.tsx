import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { BlogPost } from '../types/collection';
import { getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

export function PostsTile({ posts }: { posts: BlogPost[] }) {
  const { linkBaseUrl } = siteConfig.blogFeed;
  return (
    <section className="stories" id="stories">
      <TileHeader title="More writing" href={linkBaseUrl} linkLabel={getHost(linkBaseUrl)} />
      {posts.map(({ link, title, coverImage }) => (
        <a key={link} href={link}>
          {coverImage && <img src={coverImage} alt="" />}
          <span>{title}</span>
          <LuArrowUpRight />
        </a>
      ))}
    </section>
  );
}
