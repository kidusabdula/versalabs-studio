import type { ProjectStatus } from '@/content/schema';
import { STATUS_LABEL } from '@/content/labels';
import { BADGE } from './styles';

// Where a product stands: a filled dot for in production, a ring for coming soon, and the words beside it. The shape
// carries the difference as well as the colour, so it reads the same on every panel.
export function StatusBadge({ status, className = '' }: { status: ProjectStatus; className?: string }) {
  return (
    <span className={`${BADGE} ${className}`}>
      <StatusDot status={status} />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function StatusDot({ status }: { status: ProjectStatus }) {
  return (
    <span
      aria-hidden="true"
      className={`h-2.5 w-2.5 shrink-0 rounded-full ${status === 'Production' ? 'bg-ok' : 'border-2 border-dev'}`}
    />
  );
}
