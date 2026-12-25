import { Globe, LayoutDashboard, ScanEye, ShoppingBag, type LucideIcon } from 'lucide-react';
import type { Service } from '@/content/services';
import { tintClass } from '@/content/showcase';

const ICONS: Record<Service['id'], LucideIcon> = {
  erp: LayoutDashboard,
  ecommerce: ShoppingBag,
  website: Globe,
  ai: ScanEye,
};

// A service's icon on a solid square of its own colour.
export default function ServiceIcon({ service }: { service: Pick<Service, 'id' | 'tint'> }) {
  const Icon = ICONS[service.id];
  return (
    <span className={`${tintClass(service.tint)} inline-flex h-14 w-14 items-center justify-center rounded-[18px] bg-background text-foreground`}>
      <Icon className="h-7 w-7" strokeWidth={1.9} aria-hidden="true" />
    </span>
  );
}
