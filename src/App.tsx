import { useEffect } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from './config';
import { useColorScheme } from './hooks/useColorScheme';
import { useMixedContent } from './hooks/useMixedContent';
import { useTunes } from './hooks/useTunes';
import { AppsTile } from './components/AppsTile';
import { BooksTile } from './components/BooksTile';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FeaturedPostTile } from './components/FeaturedPostTile';
import { GitHubTile } from './components/GitHubTile';
import { PostsTile } from './components/PostsTile';
import { ProfileTile } from './components/ProfileTile';
import { RecordsTile } from './components/RecordsTile';

export default function App() {
  const theme = useColorScheme();
  const { posts, records, count, contactHref, loadingPosts, loadingRecords } = useMixedContent();
  const { weeks, cover, loading: loadingTunes } = useTunes();
  const { blogFeed, tunes, footer } = siteConfig;
  const loading = loadingPosts || loadingRecords || loadingTunes;

  // Direct links may arrive before React mounts the section or its feed fills in.
  useEffect(() => {
    if (!loading && location.hash && window.scrollY === 0) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
  }, [loading]);

  return (
    <div className="page">
      <ProfileTile email={contactHref} theme={theme} />
      <main>
        <section className="features" id="writing" aria-label="Latest posts">
          <ErrorBoundary label="featured-post">
            <FeaturedPostTile
              label="Latest writing"
              post={posts[0]}
              image={posts[0]?.coverImage}
              fallbackTitle="Read the blog"
              fallbackUrl={blogFeed.linkBaseUrl}
            />
          </ErrorBoundary>
          <ErrorBoundary label="tunes">
            <FeaturedPostTile
              label="Listened to this week"
              post={weeks[0]}
              image={cover}
              fallbackTitle="Tunes"
              fallbackUrl={tunes.pageUrl}
            />
          </ErrorBoundary>
        </section>
        <AppsTile scheme={theme.scheme} />
        <ErrorBoundary label="records">
          <RecordsTile records={records} count={count} />
        </ErrorBoundary>
        <div className="split">
          <ErrorBoundary label="blog-posts">
            <PostsTile posts={posts.slice(1)} />
          </ErrorBoundary>
          <ErrorBoundary label="github">
            <GitHubTile scheme={theme.scheme} />
          </ErrorBoundary>
        </div>
        <BooksTile />
      </main>
      <footer>
        {footer.text}
        {footer.showSource && footer.sourceUrl && (
          <a href={footer.sourceUrl}>
            Source <LuArrowUpRight />
          </a>
        )}
      </footer>
    </div>
  );
}
