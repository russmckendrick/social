import type { CSSProperties } from 'react';
import { LuMail, LuMoon, LuRss, LuSun } from 'react-icons/lu';
import { siteConfig, type SocialLink } from '../config';
import type { useColorScheme } from '../hooks/useColorScheme';
import { getIcon } from '../utils/icons';

interface Props {
  links: SocialLink[];
  contactHref?: string;
  theme: ReturnType<typeof useColorScheme>;
}

export function LinksTile({ links, contactHref, theme }: Props) {
  const groups = ['code', 'social', 'listening', 'writing'];
  const socials = groups.flatMap((group) => links.filter((link) => link.group === group));
  return (
    <section className="networks">
      <h2>Find me</h2>
      <div>
        {socials.map(({ type, href, text, icon, iconColor, group }, index) => {
          const Icon = getIcon(icon.library, icon.name);
          const separate =
            (group === 'listening' || group === 'writing') && socials[index - 1]?.group !== group;
          return (
            <a
              className={separate ? 'separate' : undefined}
              key={type}
              href={href}
              aria-label={text}
              style={{ '--color': iconColor } as CSSProperties}
            >
              <Icon />
              <span>{text}</span>
            </a>
          );
        })}
        <a href={siteConfig.blogFeed.feedUrl} aria-label="RSS">
          <LuRss />
          <span>RSS</span>
        </a>
      </div>
      {contactHref && (
        <a className="mail" href={contactHref}>
          <LuMail /> Say hello
        </a>
      )}
      <button
        type="button"
        className="scheme"
        onClick={theme.toggle}
        aria-label={`Switch to ${theme.next} mode`}
      >
        {theme.next === 'light' ? <LuSun /> : <LuMoon />}
      </button>
    </section>
  );
}
