import { LuArrowUpRight } from 'react-icons/lu';

interface TileHeaderProps {
  title: string;
  href: string;
  linkLabel: string;
}
export function TileHeader({ title, href, linkLabel }: TileHeaderProps) {
  return (
    <header className="section">
      <h2>{title}</h2>
      <a href={href}>
        {linkLabel} <LuArrowUpRight />
      </a>
    </header>
  );
}
