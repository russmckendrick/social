import type { ReactNode } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import { formatCount } from '../utils/format';

interface Props {
  className: string;
  href: string;
  label: string;
  count?: number;
  loading?: boolean;
  children: ReactNode;
}

export function StatTile({ className, href, label, count, loading, children }: Props) {
  return (
    <a className={`stat ${className}`} href={href} aria-busy={loading}>
      <span>
        {label}
        <LuArrowUpRight />
      </span>
      <strong>{count === undefined ? (loading ? '…' : '—') : formatCount(count)}</strong>
      {children}
    </a>
  );
}
