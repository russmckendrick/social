import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from '../config';
import { useMixedContent } from '../hooks/useMixedContent';
import { useColorScheme } from '../hooks/useColorScheme';
import { AppsTile } from './AppsTile';
import { BooksTile } from './BooksTile';
import { ErrorBoundary } from './ErrorBoundary';
import { FeaturedPostTile } from './FeaturedPostTile';
import { GitHubTile } from './GitHubTile';
import { LinksTile } from './LinksTile';
import { PostsTile } from './PostsTile';
import { ProfileTile } from './ProfileTile';
import { RecordsTile } from './RecordsTile';
import { TunesTile } from './TunesTile';

export function BentoGrid() {
  const { loadingPosts, loadingRecords, posts, records, count, contactHref } = useMixedContent();
  const theme = useColorScheme();
  const { author, footer } = siteConfig;
  return (
    <main>
      <ProfileTile />
      <ErrorBoundary label="featured-post">
        <FeaturedPostTile post={posts[0]} loading={loadingPosts} />
      </ErrorBoundary>
      <LinksTile links={author.links} contactHref={contactHref} theme={theme} />
      <ErrorBoundary label="records">
        <RecordsTile records={records} count={count} loading={loadingRecords} />
      </ErrorBoundary>
      <BooksTile />
      <ErrorBoundary label="github">
        <GitHubTile scheme={theme.scheme} />
      </ErrorBoundary>
      <ErrorBoundary label="tunes">
        <TunesTile />
      </ErrorBoundary>
      <AppsTile scheme={theme.scheme} />
      <ErrorBoundary label="blog-posts">
        <PostsTile posts={posts.slice(1)} loading={loadingPosts} />
      </ErrorBoundary>
      <footer>
        {footer.text}
        {footer.showSource && footer.sourceUrl && (
          <a href={footer.sourceUrl}>
            Source <LuArrowUpRight />
          </a>
        )}
      </footer>
    </main>
  );
}
