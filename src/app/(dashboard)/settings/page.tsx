
'use client';

import { useTheme } from 'next-themes';
import { Languages, Palette } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useTranslation } from '@/hooks/use-translation';

export default function SettingsPage() {
  const { t, setLanguage, language } = useTranslation();
  const { setTheme, theme } = useTheme();

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="h-5 w-5 text-primary" />
            {t('appearance')}
          </CardTitle>
          <CardDescription>{t('appearanceDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={theme} onValueChange={setTheme} className="grid sm:grid-cols-3 gap-4">
            <div>
              <RadioGroupItem value="light" id="light" className="peer sr-only" />
              <Label
                htmlFor="light"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                <div className="space-y-2 text-center">
                    <div className="w-16 h-12 rounded-md bg-white border border-gray-300" />
                    <p>{t('light')}</p>
                </div>
              </Label>
            </div>
             <div>
              <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
              <Label
                htmlFor="dark"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                 <div className="space-y-2 text-center">
                    <div className="w-16 h-12 rounded-md bg-slate-900 border border-slate-700" />
                    <p>{t('dark')}</p>
                </div>
              </Label>
            </div>
             <div>
              <RadioGroupItem value="system" id="system" className="peer sr-only" />
              <Label
                htmlFor="system"
                className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
              >
                  <div className="space-y-2 text-center">
                    <div className="w-16 h-12 rounded-md border border-gray-300 bg-gradient-to-br from-white from-50% to-slate-900 to-50%" />
                    <p>{t('system')}</p>
                </div>
              </Label>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

       <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-primary" />
             {t('language')}
          </CardTitle>
          <CardDescription>{t('languageDescription')}</CardDescription>
        </CardHeader>
        <CardContent>
           <RadioGroup value={language} onValueChange={(value) => setLanguage(value as 'en' | 'ml' | 'ta')} className="grid sm:grid-cols-3 gap-4">
              <div>
                <RadioGroupItem value="en" id="en" className="peer sr-only" />
                <Label htmlFor="en" className="block text-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <p className="font-bold text-lg">English</p>
                    <p className="text-sm text-muted-foreground">English</p>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="ml" id="ml" className="peer sr-only" />
                <Label htmlFor="ml" className="block text-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <p className="font-bold text-lg">മലയാളം</p>
                    <p className="text-sm text-muted-foreground">Malayalam</p>
                </Label>
              </div>
              <div>
                <RadioGroupItem value="ta" id="ta" className="peer sr-only" />
                <Label htmlFor="ta" className="block text-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <p className="font-bold text-lg">தமிழ்</p>
                    <p className="text-sm text-muted-foreground">Tamil</p>
                </Label>
              </div>
          </RadioGroup>
        </CardContent>
      </Card>
    </div>
  );
}
