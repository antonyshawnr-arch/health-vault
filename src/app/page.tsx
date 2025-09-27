'use client';

import { Fingerprint, Hospital, Languages } from 'lucide-react';
import Link from 'next/link';

import { HealthVaultLogo } from '@/components/health-vault-logo';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTranslation } from '@/hooks/use-translation';


export default function LoginPage() {
  const { t, setLanguage } = useTranslation();

  return (
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <div className="absolute top-4 right-4 z-20">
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
        </div>
       <div className="login-background absolute inset-0 z-0" />
      <div className="z-10 mb-4 flex flex-col items-center gap-3 text-foreground">
        <HealthVaultLogo />
        <h1 className="font-headline text-3xl font-bold tracking-tight">{t('appTitle')}</h1>
        <p className="text-sm text-muted-foreground">{t('appSubtitle')}</p>
      </div>
      <Card className="z-10 w-full max-w-sm shadow-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{t('welcomeBack')}</CardTitle>
          <CardDescription>{t('signInDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="patient" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="patient">{t('patient')}</TabsTrigger>
              <TabsTrigger value="hospital">{t('hospital')}</TabsTrigger>
            </TabsList>
            <TabsContent value="patient" className="grid gap-4 pt-4">
                <div className="grid gap-2">
                  <Label htmlFor="id">{t('userIdLabel')}</Label>
                  <Input id="id" type="text" placeholder={t('userIdPlaceholder')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">{t('passwordLabel')}</Label>
                  <Input id="password" type="password" required />
                </div>
                <div className="relative my-2">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">{t('or')}</span>
                  </div>
                </div>
                <Link href="/face-lock" className="w-full">
                  <Button variant="outline" className="w-full">
                    <Fingerprint className="mr-2 h-4 w-4" />
                    {t('signInBiometrics')}
                  </Button>
                </Link>
                <Link href="/dashboard" className="w-full">
                    <Button className="w-full">{t('signIn')}</Button>
                </Link>
            </TabsContent>
            <TabsContent value="hospital" className="grid gap-4 pt-4">
                 <div className="grid gap-2">
                  <Label htmlFor="hospital-id">{t('hospitalIdLabel')}</Label>
                  <Input id="hospital-id" type="text" placeholder={t('hospitalIdPlaceholder')} required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="hospital-password">{t('passwordLabel')}</Label>
                  <Input id="hospital-password" type="password" required />
                </div>
                 <Link href="/hospital" className="w-full mt-4">
                    <Button className="w-full">
                        <Hospital className="mr-2 h-4 w-4" />
                        {t('signInAsHospital')}
                    </Button>
                </Link>
            </TabsContent>
          </Tabs>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
           <p className="text-center text-xs text-muted-foreground">
            {t('hospitalAccessContact')}
          </p>
        </CardFooter>
      </Card>
    </main>
  );
}
