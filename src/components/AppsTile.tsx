import type { CSSProperties } from 'react';
import type { ColorScheme } from '../hooks/useColorScheme';
import { siteConfig } from '../config';
import { getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

export function AppsTile({ scheme }: { scheme: ColorScheme }) {
  const dark = scheme === 'dark';
  return (
    <section className="projects">
      <TileHeader
        title="Apps & tools"
        href={`https://github.com/${siteConfig.github.username}?tab=repositories`}
        linkLabel="GitHub"
      />
      <div>
        {siteConfig.apps.map(({ href, description, icon, darkIcon, glow, darkGlow }, index) => (
          <article key={href} style={{ '--glow': dark && darkGlow ? darkGlow : glow, '--order': index } as CSSProperties}>
            <a href={href} aria-label={`${getHost(href)} — ${description}`}>
              <img src={dark && darkIcon ? darkIcon : icon} alt="" />
              <span>
                {getHost(href)}
                <small>{description}</small>
              </span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
