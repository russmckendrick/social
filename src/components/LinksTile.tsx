import { LuMail, LuMoon, LuRss, LuSun } from 'react-icons/lu';
import { siteConfig } from '../config';
import type { useColorScheme } from '../hooks/useColorScheme';
import { getIcon } from '../utils/icons';

const socials = ['code', 'social', 'listening', 'writing'].flatMap((group) =>
  siteConfig.author.links.filter((link) => link.group === group),
);

export function LinksTile({ email, theme }: { email?: string; theme: ReturnType<typeof useColorScheme> }) {
  return (
    <nav aria-label="Social feeds" className="socials">
      {socials.map(({ href, icon, text, group, iconColor, darkIconColor }, i) => {
        const Icon = getIcon(icon.library, icon.name);
        const separate = (group === 'listening' || group === 'writing') && socials[i - 1]?.group !== group;
        return (
          <a key={href} className={separate ? 'separate' : undefined} aria-label={text} href={href}>
            <Icon color={theme.scheme === 'dark' && darkIconColor ? darkIconColor : iconColor} />
          </a>
        );
      })}
      <a className="separate" aria-label="RSS" href={siteConfig.blogFeed.feedUrl}>
        <LuRss color="#f26522" />
      </a>
      {email && (
        <a aria-label="Email Russ" href={email}>
          <LuMail />
        </a>
      )}
      <button
        type="button"
        className="scheme"
        aria-label={`Switch to ${theme.next} mode`}
        onClick={theme.toggle}
      >
        {theme.next === 'light' ? <LuSun /> : <LuMoon />}
      </button>
    </nav>
  );
}
