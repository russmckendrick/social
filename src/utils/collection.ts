// The full collection includes artist biographies and other metadata the shelf never uses.
export function getShelf(input: unknown) {
  const data = Array.isArray(input) ? { records: input, count: input.length } : input;
  if (
    !data ||
    typeof data !== 'object' ||
    !('records' in data) ||
    !Array.isArray(data.records) ||
    !('count' in data) ||
    typeof data.count !== 'number' ||
    !Number.isSafeInteger(data.count) ||
    data.count < data.records.length
  )
    throw new Error('Invalid collection');

  const records: ShelfRecord[] = [];
  let count = data.count;
  for (const entry of data.records) {
    // russ.fm links each album inside a box set to its parent with `boxset`.
    // Count the parent once and skip the extra entries, even after the shelf fills.
    if (entry?.boxset != null) {
      count--;
      continue;
    }
    if (records.length === 6) continue;
    if (
      typeof entry?.uri_release !== 'string' ||
      typeof entry.release_name !== 'string' ||
      typeof entry.release_artist !== 'string'
    )
      continue;
    const medium = entry.images_uri_release?.medium;
    records.push({
      uri_release: entry.uri_release,
      release_name: entry.release_name,
      release_artist: entry.release_artist,
      images_uri_release: { medium: typeof medium === 'string' ? medium : '' },
    });
  }
  return { count, records };
}

export interface ShelfRecord {
  uri_release: string;
  release_name: string;
  release_artist: string;
  images_uri_release: { medium: string };
}
