import { LuArrowUpRight, LuHeadphones } from 'react-icons/lu';
import { siteConfig } from '../config';
import { useTunes } from '../hooks/useTunes';

export function TunesTile() {
  const { weeks, cover, loading } = useTunes();
  const latest = weeks[0];
  return (
    <a className="week feature" aria-busy={loading} href={latest?.link || siteConfig.tunes.pageUrl}>
      {cover && <img src={cover} alt="" onError={(e) => (e.currentTarget.hidden = true)} />}
      <b>
        <LuHeadphones />
        {latest?.week ? `Week ${latest.week}` : 'Tunes'}
      </b>
      <LuArrowUpRight />
      <h2>{siteConfig.tunes.title}</h2>
      {latest && <p>{latest.title}</p>}
    </a>
  );
}
