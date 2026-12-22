import { GitHubCalendar } from 'react-github-calendar';
import { LuArrowUpRight, LuStar } from 'react-icons/lu';
import { SiGithub } from 'react-icons/si';
import { siteConfig } from '../config';
import type { ColorScheme } from '../hooks/useColorScheme';
import { useGitHub } from '../hooks/useGitHub';
import { formatCount } from '../utils/format';

const calendarTheme = {
  light: ['#ecedf0', '#c9d0fb', '#8e9cf4', '#5468ec', '#2e46e6'],
  dark: ['#282931', '#3c4070', '#565ba0', '#757cce', '#a3aef7'],
};

export function GitHubTile({ scheme }: { scheme: ColorScheme }) {
  const { repos, profile } = useGitHub();
  const { username } = siteConfig.github;
  const href = 'https://github.com/' + username;
  return (
    <section className="chart">
      <header>
        <h2>
          <SiGithub /> GitHub
        </h2>
        <a href={href}>
          {profile ? formatCount(profile.public_repos) + ' repos' : username} <LuArrowUpRight />
        </a>
      </header>
      <div className="calendar">
        <GitHubCalendar
          username={username}
          blockSize={12}
          blockMargin={3}
          blockRadius={3}
          colorScheme={scheme}
          theme={calendarTheme}
          showColorLegend={false}
          showMonthLabels={false}
          errorMessage="Contribution graph unavailable right now."
        />
      </div>
      {repos.length > 0 && (
        <div className="repos">
          {repos.map((repo) => (
            <a href={repo.url} key={repo.url} title={repo.description}>
              <span>{repo.name}</span> <LuStar aria-label="stars" />
              {formatCount(repo.stars)}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
