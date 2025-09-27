
'use client';

import {
  Bell,
  Languages,
  LogOut,
  Settings,
  User,
  Moon,
  Sun,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from 'next-themes';


import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { sampleUser } from '@/lib/data';

import { placeholderImages } from '@/lib/placeholder-images';
import { HealthVaultLogo } from './health-vault-logo';
import { useTranslation } from '@/hooks/use-translation';

const getPageTitle = (pathname: string, t: (key: string) => string) => {
  const segment = pathname.split('/').pop() || 'dashboard';

  switch (segment) {
    case 'dashboard': return t('dashboard');
    case 'records': return t('medicalRecords');
    case 'telemedicine': return t('telemedicine');
    case 'payment': return t('payment');
    case 'health-tips': return t('healthTips');
    case 'record-analyzer': return t('recordAnalyzer');
    case 'profile': return t('profile');
    case 'settings': return t('settings');
    case 'emergency': return t('emergency');
    default:
      if (pathname.includes('/telemedicine/')) return t('videoCall');
      return segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' ');
  }
};

export function AppHeader() {
  const pathname = usePathname();
  const { t, setLanguage } = useTranslation();
  const pageTitle = getPageTitle(pathname, t);
  const { setTheme, theme } = useTheme()
  const userAvatar = placeholderImages.find(p => p.id === 'user-avatar');


  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
       <div className="sm:hidden">
          <HealthVaultLogo className="h-8 w-8" />
      </div>
      
      <div className="flex-1">
        <h1 className="font-headline text-xl font-semibold">{pageTitle}</h1>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Languages className="h-5 w-5" />
            <span className="sr-only">Change language</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => setLanguage('en')}>English</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setLanguage('ml')}>മലയാളം (Malayalam)</DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setLanguage('ta')}>தமிழ் (Tamil)</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Button variant="outline" size="icon">
        <Bell className="h-5 w-5" />
        <span className="sr-only">Notifications</span>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setTheme('light')}>
            Light
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme('dark')}>
            Dark
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => setTheme('system')}>
            System
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
            <Avatar>
              <AvatarImage src={userAvatar?.imageUrl} alt={sampleUser.name} data-ai-hint={userAvatar?.imageHint} />
              <AvatarFallback>{sampleUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{t('myAccount')}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/profile">
              <User className="mr-2 h-4 w-4" />
              {t('profile')}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings className="mr-2 h-4 w-4" />
              {t('settings')}
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
             <Link href="/">
              <LogOut className="mr-2 h-4 w-4" />
              {t('logout')}
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
