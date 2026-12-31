import { Globe, LayoutDashboard, ScanEye, ShoppingBag, type LucideIcon } from 'lucide-react';
import type { Service } from '@/content/services';

const ICONS: Record<Service['id'], LucideIcon> = {
  erp: LayoutDashboard,
  ecommerce: ShoppingBag,
  website: Globe,
  ai: ScanEye,
};

// A service's icon, drawn large in its sheet's text colour.
export default function ServiceIcon({ id, className = 'h-14 w-14' }: { id: Service['id']; className?: string }) {
  const Icon = ICONS[id];
  return <Icon className={className} strokeWidth={1.6} aria-hidden="true" />;
}
