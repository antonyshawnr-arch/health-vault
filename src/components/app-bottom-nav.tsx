'use client';

import {
  LayoutDashboard,
  FileText,
  Stethoscope,
  Siren,
  CreditCard,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/records', icon: FileText, label: 'Records' },
  { href: '/telemedicine', icon: Stethoscope, label: 'Consult' },
  { href: '/payment', icon: CreditCard, label: 'Payment' },
  { href: '/emergency', icon: Siren, label: 'Emergency' },
];

export function AppBottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-10 border-t bg-background/95 backdrop-blur-sm sm:hidden">
      <nav className="grid h-16 grid-cols-5 items-center gap-2 px-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-1 rounded-lg p-2 text-muted-foreground transition-colors',
               pathname.startsWith(item.href) ? 'text-primary font-semibold' : 'hover:text-primary'
            )}
          >
            <item.icon className="h-5 w-5" />
            <span className="text-xs text-center">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
