import { useState } from 'react';
import { siteConfig } from '../config';
import type { ShelfRecord } from '../utils/collection';
import { getHost } from '../utils/format';
import { StatTile } from './StatTile';
import { TileHeader } from './TileHeader';

const { assetBaseUrl, linkBaseUrl } = siteConfig.recordWall;
const cover = (record: ShelfRecord) =>
  record.images_uri_release?.medium ? assetBaseUrl + record.images_uri_release.medium : undefined;
const caption = (record: ShelfRecord) => record.release_name + ' by ' + record.release_artist;

interface Props {
  records: ShelfRecord[];
  count?: number;
  loading: boolean;
}
export function RecordsTile({ records, count, loading }: Props) {
  const [hovered, setHovered] = useState<number>();
  const [focused, setFocused] = useState<number>();
  const index = hovered ?? focused;
  const active = records[index ?? 0];
  return (
    <>
      <StatTile
        className={index === undefined ? 'count' : 'count spinning'}
        href={linkBaseUrl}
        count={count}
        label="Vinyl records"
        loading={loading}
      >
        <div className="disc" aria-hidden="true">
          <i />
        </div>
        {active && cover(active) && (
          <img
            key={active.uri_release}
            className="sleeve"
            src={cover(active)}
            alt=""
            onError={(e) => (e.currentTarget.hidden = true)}
          />
        )}
      </StatTile>
      <section className="vinyl" aria-busy={loading}>
        <TileHeader title="New on the shelf" href={linkBaseUrl} linkLabel={getHost(linkBaseUrl)} />
        <div>
          {records.map((record, i) => (
            <a
              key={record.uri_release}
              href={linkBaseUrl + record.uri_release}
              aria-label={caption(record)}
              onPointerEnter={() => setHovered(i)}
              onPointerLeave={() => setHovered(undefined)}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(undefined)}
            >
              {cover(record) && (
                <img src={cover(record)} alt="" onError={(e) => (e.currentTarget.hidden = true)} />
              )}
            </a>
          ))}
        </div>
        <p>{active ? caption(active) : loading ? 'Loading records…' : 'Browse the record collection'}</p>
      </section>
    </>
  );
}
