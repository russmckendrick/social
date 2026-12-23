import { useState, useSyncExternalStore } from 'react';
import { LuArrowUpRight as Out, LuArrowRight, LuArrowLeft, LuDisc3 } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { ShelfRecord } from '../utils/collection';
import { formatCount, getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

const { recordWall } = siteConfig;
const host = getHost(recordWall.linkBaseUrl);
const album = (record: ShelfRecord) => recordWall.assetBaseUrl + record.images_uri_release.medium;
const url = (record: ShelfRecord) => recordWall.linkBaseUrl + record.uri_release;
const recordLabel = (record: ShelfRecord) => record.release_name + ' by ' + record.release_artist;

// The mobile covers are direct album links. Desktop covers select a preview instead.
const mobile = window.matchMedia('(max-width: 680px)');
function subscribe(notify: () => void) {
  mobile.addEventListener('change', notify);
  return () => mobile.removeEventListener('change', notify);
}

function Sleeve({ record }: { record: ShelfRecord }) {
  const [failed, setFailed] = useState(false);
  return record.images_uri_release.medium && !failed ? (
    <img src={album(record)} onError={() => setFailed(true)} alt="" />
  ) : (
    <span className="missing-sleeve">
      <LuDisc3 aria-hidden="true" />
    </span>
  );
}

export function RecordsTile({ records, count }: { records: ShelfRecord[]; count?: number }) {
  const compact = useSyncExternalStore(subscribe, () => mobile.matches);
  const [selected, select] = useState(0);
  const record = records[selected];
  const total = count ? formatCount(count) + ' records' : '';
  if (compact || !record) {
    return (
      <section id="records">
        <TileHeader
          title="New on the shelf"
          href={recordWall.linkBaseUrl}
          linkLabel={total || 'Visit ' + host}
        />
        {records.length > 0 && (
          <div className="record-grid">
            {records.map((release) => (
              <a
                key={release.uri_release}
                href={url(release)}
                aria-label={recordLabel(release)}
                title={recordLabel(release)}
              >
                <Sleeve record={release} />
              </a>
            ))}
          </div>
        )}
      </section>
    );
  }

  const position = String(selected + 1).padStart(2, '0') + ' of ' + String(records.length).padStart(2, '0');
  const step = (delta: number) => select((i) => (i + delta + records.length) % records.length);
  const arrows = records.length > 1 && (
    <div className="controls">
      <button aria-label="Previous sleeve" onClick={() => step(-1)}>
        <LuArrowLeft />
      </button>
      <small>{position}</small>
      <button aria-label="Next sleeve" onClick={() => step(1)}>
        <LuArrowRight />
      </button>
    </div>
  );
  return (
    <section id="records" aria-label="New on the shelf">
      <header className="section">
        <h2>New on the shelf</h2>
        {arrows}
      </header>
      <div className="turntable">
        <a href={url(record)} className="deck" aria-label={recordLabel(record)}>
          <i aria-hidden="true" />
          <Sleeve key={record.uri_release} record={record} />
        </a>
        <div className="track">
          <div aria-live="polite" aria-atomic="true" className="album-info">
            {/* Layer the captions in one grid cell so the tallest sets the height at each width. */}
            {records.map((r, i) => (
              <a
                key={r.uri_release}
                href={url(r)}
                aria-hidden={selected !== i}
                tabIndex={selected === i ? 0 : -1}
              >
                <h3 className={r.release_name.length > 35 ? 'long-title' : undefined}>{r.release_name}</h3>
                <p>
                  {r.release_artist} <Out />
                </p>
              </a>
            ))}
          </div>
          <div className="choices" role="group" aria-label="Choose a record">
            {records.map((r, i) => (
              <button
                key={r.uri_release}
                aria-label={recordLabel(r)}
                aria-pressed={selected === i}
                onClick={() => select(i)}
                onKeyDown={(event) => {
                  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                  event.preventDefault();
                  const next = (i + (event.key === 'ArrowLeft' ? -1 : 1) + records.length) % records.length;
                  select(next);
                  event.currentTarget.parentElement?.querySelectorAll('button')[next].focus();
                }}
                title={recordLabel(r)}
              >
                <Sleeve record={r} />
              </button>
            ))}
          </div>
          <div className="collection-link">
            <a href={recordWall.linkBaseUrl}>
              {total ? total + ' on ' + host : 'Visit ' + host} <Out />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
