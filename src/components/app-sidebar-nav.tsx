
'use client';

import { LayoutDashboard, FileText, Stethoscope, Lightbulb, ClipboardCheck, Siren, HandHeart, CreditCard, User, Settings } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/use-translation';

export function AppSidebarNav() {
  const pathname = usePathname();
  const { t } = useTranslation();

  const navItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: t('dashboard') },
    { href: '/records', icon: FileText, label: t('medicalRecords') },
    { href: '/telemedicine', icon: Stethoscope, label: t('telemedicine') },
    { href: '/payment', icon: CreditCard, label: t('payment') },
    { href: '/health-tips', icon: Lightbulb, label: t('healthTips') },
    { href: '/record-analyzer', icon: ClipboardCheck, label: t('recordAnalyzer') },
    { href: '/profile', icon: User, label: t('profile') },
    { href: '/settings', icon: Settings, label: t('settings') },
  ];

  const emergencyNavItem = { href: '/emergency', icon: Siren, label: t('emergency') };

  return (
    <TooltipProvider>
      <nav className="flex flex-col items-center gap-4 px-2 sm:py-5">
        <Link
          href="/dashboard"
          className="group flex h-9 w-9 shrink-0 items-center justify-center gap-2 rounded-full bg-primary text-lg font-semibold text-primary-foreground md:h-8 md:w-8 md:text-base"
        >
          <HandHeart className="h-5 w-5 transition-all group-hover:scale-110" />
          <span className="sr-only">Health Vault</span>
        </Link>
        {navItems.map((item) => (
          <Tooltip key={item.href}>
            <TooltipTrigger asChild>
              <Link
                href={item.href}
                className={cn(
                  'flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:text-foreground md:h-8 md:w-8',
                  pathname.startsWith(item.href) && 'bg-accent text-accent-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">{item.label}</TooltipContent>
          </Tooltip>
        ))}
         <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href={emergencyNavItem.href}
                className={cn(
                  'mt-auto flex h-9 w-9 items-center justify-center rounded-lg text-destructive transition-colors hover:bg-destructive hover:text-destructive-foreground md:h-8 md:w-8',
                   pathname.startsWith(emergencyNavItem.href) && 'bg-destructive text-destructive-foreground'
                )}
              >
                <emergencyNavItem.icon className="h-5 w-5" />
                <span className="sr-only">{emergencyNavItem.label}</span>
              </Link>
            </TooltipTrigger>
            <TooltipContent side="right">{emergencyNavItem.label}</TooltipContent>
          </Tooltip>
      </nav>
    </TooltipProvider>
  );
}
