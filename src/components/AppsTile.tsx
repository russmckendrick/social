import type { CSSProperties } from 'react';
import { siteConfig } from '../config';
import { getHost } from '../utils/format';
import { TileHeader } from './TileHeader';

export function AppsTile() {
  return (
    <section className="projects">
      <TileHeader
        title="Apps & tools"
        href={`https://github.com/${siteConfig.github.username}?tab=repositories`}
        linkLabel="GitHub"
      />
      <div>
        {siteConfig.apps.map(({ href, description, icon, glow }, index) => (
          <article key={href} style={{ '--glow': glow, '--order': index } as CSSProperties}>
            <a href={href} aria-label={`${getHost(href)} — ${description}`}>
              <img src={icon} alt="" />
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
