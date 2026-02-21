
'use client';

import { ArrowRight, FileText, Heart, Phone, Play, Loader2, Headphones, Activity } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { sampleMedicalRecords, sampleUser } from '@/lib/data';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import { placeholderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { getAudioHealthBriefing } from '@/ai/flows/audio-health-briefing';

export default function DashboardPage() {
  const dashboardHeroImages = placeholderImages.filter(p => p.id.startsWith('dashboard-hero'));
  const { toast } = useToast();
  const { t } = useTranslation();

  const [briefingAudio, setBriefingAudio] = useState<string | null>(null);
  const [isGeneratingBriefing, setIsGeneratingBriefing] = useState(false);

  useEffect(() => {
    toast({
      variant: 'default',
      title: 'Security Alert',
      description: 'New login detected from Kochi, Kerala.',
      action: <Button variant="secondary" size="sm">Verify</Button>,
    });
  }, [toast]);

  const handleGenerateBriefing = async () => {
    setIsGeneratingBriefing(true);
    setBriefingAudio(null);
    try {
      const result = await getAudioHealthBriefing({
        userName: sampleUser.name,
        location: 'Kochi, India',
        recentActivity: `Last checkup was on ${sampleMedicalRecords[0].date}.`,
      });
      setBriefingAudio(result.audioDataUri);
    } catch (error) {
      console.error('Failed to generate audio briefing:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Briefing generation failed.',
      });
    } finally {
      setIsGeneratingBriefing(false);
    }
  };

  return (
    <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2 lg:grid-cols-2 xl:col-span-3 xl:grid-cols-4">
        <Card className="sm:col-span-2 md:col-span-2 lg:col-span-1 xl:col-span-2">
          <CardHeader className="pb-4">
            <CardTitle>{t('welcome')}, {sampleUser.name}!</CardTitle>
            <CardDescription>{t('healthHubDescription')}</CardDescription>
          </CardHeader>
          <CardContent>
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {dashboardHeroImages.map((img) => (
                  <CarouselItem key={img.id}>
                    <div className="relative aspect-video">
                      <Image
                        alt={img.description}
                        className="rounded-lg object-cover"
                        fill
                        src={img.imageUrl}
                        data-ai-hint={img.imageHint}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Headphones className="h-5 w-5 text-primary" />
              <span>Daily Audio Briefing</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center min-h-[120px] gap-4">
            {briefingAudio && !isGeneratingBriefing ? (
               <audio controls src={briefingAudio} className="w-full" />
            ) : (
               <p className="text-sm text-muted-foreground text-center">AI-generated health summary for today.</p>
            )}
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleGenerateBriefing} disabled={isGeneratingBriefing}>
              {isGeneratingBriefing ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Play className="mr-2 h-4 w-4" />}
              {isGeneratingBriefing ? 'Generating...' : 'Play Briefing'}
            </Button>
          </CardFooter>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              <span>{t('emergencyContact')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="font-semibold">{sampleUser.emergencyContacts[0].name}</div>
            <div className="text-xs text-muted-foreground">{sampleUser.emergencyContacts[0].relationship}</div>
          </CardContent>
          <CardFooter>
            <Link href="/emergency" className="w-full">
              <Button variant="destructive" className="w-full">{t('goToEmergencyView')}</Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-primary" />
              <span>{t('vitals')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <div className="flex justify-between">
              <span>{t('bloodType')}</span>
              <span className="font-bold">{sampleUser.bloodType}</span>
            </div>
            <div className="flex justify-between">
              <span>{t('allergies')}</span>
              <span className="font-medium text-right">{sampleUser.allergies.join(', ')}</span>
            </div>
          </CardContent>
        </Card>

      <Card className="lg:col-span-1 xl:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>{t('recentActivity')}</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {sampleMedicalRecords.slice(0, 3).map((record) => (
            <div key={record.id} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-3">
                <FileText className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="font-medium">{record.title}</div>
                  <div className="text-xs text-muted-foreground">{record.hospital}</div>
                </div>
              </div>
              <Badge variant="outline">{record.date}</Badge>
            </div>
          ))}
        </CardContent>
        <CardFooter>
           <Link href="/records" className="w-full">
            <Button variant="outline" className="w-full">
              {t('viewAllRecords')} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
           </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
