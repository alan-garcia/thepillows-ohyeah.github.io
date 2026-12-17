import type { ReactNode } from 'react';

type StatCardAccent = 'orange' | 'blue';

interface StatCardProps {
  icon?: ReactNode;
  accent?: StatCardAccent;
  badge?: string;
  className?: string;
  children: ReactNode;
}

export function StatCard({
  icon,
  accent = 'orange',
  badge,
  className,
  children,
}: StatCardProps) {
  const cardClassName = ['stat-card', className].filter(Boolean).join(' ');
  const hasHeader = Boolean(icon) || Boolean(badge);

  return (
    <div className={cardClassName}>
      {hasHeader && (
        <div className="stat-header">
          {icon && <div className={`icon ${accent}`}>{icon}</div>}
          {badge && <span className="badge">{badge}</span>}
        </div>
      )}

      {children}
    </div>
  );
}
