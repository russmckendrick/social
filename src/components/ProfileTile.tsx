import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { useColorScheme } from '../hooks/useColorScheme';
import { getHost } from '../utils/format';
import { LinksTile } from './LinksTile';

const { author } = siteConfig;
const sites = author.links.filter(({ group }) => group === 'site');

export function ProfileTile({ email, theme }: { email?: string; theme: ReturnType<typeof useColorScheme> }) {
  return (
    <header>
      <img className="portrait" src={author.image} alt="" width="1552" height="1254" fetchPriority="high" />
      <div className="identity">
        <h1>{author.name}</h1>
        <nav className="links" aria-label="My sites">
          {sites.map(({ href, text }) => (
            <a key={href} href={href} title={text}>
              {getHost(href)} <LuArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
      <LinksTile email={email} theme={theme} />
    </header>
  );
}
