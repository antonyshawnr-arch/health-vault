'use client';

import { getPersonalizedHealthTips } from '@/ai/flows/personalized-health-tips';
import { Sparkles, Wand2 } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { sampleUser } from '@/lib/data';
import { useTranslation } from '@/hooks/use-translation';

export default function HealthTipsPage() {
  const { t } = useTranslation();
  const [healthData, setHealthData] = useState(
    `Current Conditions: ${sampleUser.conditions.join(', ')}\nAllergies: ${sampleUser.allergies.join(', ')}`
  );
  const [location, setLocation] = useState('Kochi, Kerala, India');
  const [tips, setTips] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setTips([]);

    try {
      const result = await getPersonalizedHealthTips({
        medicalHistory: healthData,
        currentHealthData: 'User is feeling healthy today.',
        location,
      });
      setTips(result.healthTips);
    } catch (err) {
      setError(t('failedToGenerateHealthTips'));
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>{t('generateHealthTips')}</CardTitle>
            <CardDescription>
              {t('healthTipsDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="health-data">{t('yourHealthProfile')}</Label>
                <Textarea
                  id="health-data"
                  value={healthData}
                  onChange={(e) => setHealthData(e.target.value)}
                  rows={5}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">{t('yourLocation')}</Label>
                <Textarea
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  rows={1}
                />
              </div>
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? t('generating') : <> <Wand2 className="mr-2 h-4 w-4" /> {t('generate')} </>}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
             <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <span>{t('yourPersonalizedTips')}</span>
             </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading && (
              <div className="grid gap-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-4/5" />
              </div>
            )}
            {error && <p className="text-destructive">{error}</p>}
            {!isLoading && !error && tips.length === 0 && (
              <div className="text-center text-muted-foreground py-12">
                <p>{t('healthTipsAppearHere')}</p>
              </div>
            )}
            {tips.length > 0 && (
              <ul className="grid gap-3">
                {tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 rounded-lg border p-3 text-sm">
                     <div className="flex-shrink-0 mt-1 h-2 w-2 rounded-full bg-primary" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
