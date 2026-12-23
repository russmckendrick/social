import { useState } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import type { BlogPost } from '../types/collection';
import { formatShortDate } from '../utils/format';

interface Props {
  label: string;
  post?: Pick<BlogPost, 'title' | 'link' | 'pubDate'>;
  image?: string;
  fallbackTitle: string;
  fallbackUrl: string;
}

export function FeaturedPostTile({ label, post, image, fallbackTitle, fallbackUrl }: Props) {
  const [failed, setFailed] = useState(false);
  return (
    <a href={post?.link || fallbackUrl}>
      <div className="photo">
        {image && !failed && <img src={image} alt="" onError={() => setFailed(true)} />}
      </div>
      <div>
        <small>
          {label}
          <span>{formatShortDate(post?.pubDate)}</span>
          <LuArrowUpRight />
        </small>
        <h2>{post?.title || fallbackTitle}</h2>
      </div>
    </a>
  );
}
