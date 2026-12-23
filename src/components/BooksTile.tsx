import { siteConfig } from '../config';
import { TileHeader } from './TileHeader';

const { bookShelf } = siteConfig;
const books = [...bookShelf.books].reverse();

export function BooksTile() {
  return (
    <section className="shelf" id="books">
      <TileHeader title="Books" href={bookShelf.allBooksUrl} linkLabel={`All ${books.length}`} />
      <div>
        {books.map(({ title, href, imageUrl }) => (
          <a key={title} href={href || bookShelf.allBooksUrl} title={title}>
            <img src={imageUrl} alt={title} loading="lazy" />
          </a>
        ))}
      </div>
    </section>
  );
}
