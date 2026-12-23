import { LuArrowUpRight } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { ColorScheme } from '../hooks/useColorScheme';
import { getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

export function AppsTile({ scheme }: { scheme: ColorScheme }) {
  return (
    <section id="apps" className="directory">
      <TileHeader
        title="Apps & tools"
        href={`https://github.com/${siteConfig.github.username}?tab=repositories`}
        linkLabel="All repositories"
      />
      <div className="apps">
        {siteConfig.apps.map(({ href, description, icon, darkIcon }) => (
          <a key={href} href={href} title={description} aria-label={`${getHost(href)} — ${description}`}>
            <img alt="" src={scheme === 'dark' && darkIcon ? darkIcon : icon} />
            <span>
              {getHost(href)}
              <small>{description}</small>
            </span>
            <LuArrowUpRight />
          </a>
        ))}
      </div>
    </section>
  );
}
