import { LuArrowUpRight, LuCloud, LuDisc3 } from 'react-icons/lu';
import { siteConfig } from '../config';
import { getHost } from '../utils/format';

const levels = Array.from({ length: 57 }, (_, i) => ({
  height: `${14 + Math.abs(Math.cos(i * 0.23) * 26 + Math.sin(i * 2) * 15 + Math.sin(i * 0.5) * 25)}%`,
  animationDelay: `-${(i * 0.13) % 1.7}s`,
}));

export function ProfileTile() {
  const { name, headline, image, links } = siteConfig.author;
  const [first, ...last] = name.split(' ');
  return (
    <section className="profile" aria-label={name}>
      <div className="halo" aria-hidden="true">
        <div className="levels">
          {levels.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </div>
      </div>
      <img className="avatar" src={image} alt="" fetchPriority="high" />
      <div className="bio">
        <h1>
          {first} <span>{last.join(' ')}</span>
        </h1>
        <p>{headline}</p>
      </div>
      <div className="sites">
        {links
          .filter((link) => link.group === 'site')
          .map((link) => (
            <a key={link.type} href={link.href}>
              {link.type === 'records' ? <LuDisc3 /> : <LuCloud />}
              {getHost(link.href)} <LuArrowUpRight />
            </a>
          ))}
      </div>
      <svg className="flair" viewBox="0 0 800 360" fill="none" aria-hidden="true">
        <g stroke="#fff" strokeLinecap="round" strokeWidth="8">
          <path d="M488 78l-24 -21M511 61l-7 -33M470 99l-29 -6" />
          <path d="M22 196q154 -29 366 -12q-220 -3 -263 20" strokeWidth="5" transform="translate(20 -8)" />
        </g>
        <path d="M436 231q-5 27 -29 35q29 1 36 26q1 -27 28 -34q-27 -3 -35 -27Z" fill="#fff" />
      </svg>
    </section>
  );
}
