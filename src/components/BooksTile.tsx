import { siteConfig } from '../config';
import { StatTile } from './StatTile';
import { TileHeader } from './TileHeader';

const { books, allBooksUrl } = siteConfig.bookShelf;
const newest = [...books].reverse();

export function BooksTile() {
  return (
    <>
      <StatTile className="published" href={allBooksUrl} count={books.length} label="Books published">
        <div className="covers" aria-hidden="true">
          {books.slice(-3).map((book) => (
            <img
              key={book.title}
              src={book.imageUrl}
              alt=""
              onError={(e) => (e.currentTarget.hidden = true)}
            />
          ))}
        </div>
      </StatTile>
      <section className="library">
        <TileHeader title="My books" href={allBooksUrl} linkLabel="All books" />
        <div>
          {newest.map((book) => (
            <a key={book.title} href={book.href || allBooksUrl} title={book.title}>
              <img loading="lazy" src={book.imageUrl} alt={book.title} />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
