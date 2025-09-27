
'use client';

import { ArrowRight, FileText, Heart, Phone, AlertTriangle, Play, Loader2, Headphones } from 'lucide-react';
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
    // Simulate a notification for a new sign-in
    toast({
      variant: 'destructive',
      title: 'New Sign-In Alert',
      description: 'Your account was just accessed from a new device in Kochi, India.',
      action: <Button variant="secondary">Review Activity</Button>,
    });
  }, [toast]);

  const handleGenerateBriefing = async () => {
    setIsGeneratingBriefing(true);
    setBriefingAudio(null);
    try {
      const result = await getAudioHealthBriefing({
        userName: sampleUser.name,
        location: 'Kochi, India',
        recentActivity: `Your last medical record was a ${sampleMedicalRecords[0].type} on ${sampleMedicalRecords[0].date}.`,
      });
      setBriefingAudio(result.audioDataUri);
    } catch (error) {
      console.error('Failed to generate audio briefing:', error);
      toast({
        variant: 'destructive',
        title: 'Briefing Failed',
        description: 'Could not generate your audio health briefing at this time.',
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
            <CardDescription>
              {t('healthHubDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Carousel opts={{ loop: true }} className="w-full">
              <CarouselContent>
                {dashboardHeroImages.map((img) => (
                  <CarouselItem key={img.id}>
                    <Image
                      alt={img.description}
                      className="rounded-lg aspect-video object-cover"
                      height="400"
                      src={img.imageUrl}
                      width={800}
                      data-ai-hint={img.imageHint}
                    />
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
              <span>Daily Briefing</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center h-full gap-4">
            {briefingAudio && !isGeneratingBriefing ? (
               <audio controls src={briefingAudio} className="w-full" />
            ) : (
               <p className="text-sm text-muted-foreground text-center">Get a personalized audio summary of your day.</p>
            )}
          </CardContent>
          <CardFooter>
            <Button className="w-full" onClick={handleGenerateBriefing} disabled={isGeneratingBriefing}>
              {isGeneratingBriefing ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Play className="mr-2 h-4 w-4" />
              )}
              {isGeneratingBriefing ? 'Generating...' : 'Play My Briefing'}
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
            <p className="text-sm text-muted-foreground mb-2">{t('primaryContact')}</p>
            <div className="font-semibold">{sampleUser.emergencyContacts[0].name}</div>
            <div className="text-xs text-muted-foreground">{sampleUser.emergencyContacts[0].relationship}</div>
          </CardContent>
          <CardFooter>
            <Link href="/emergency" className="w-full">
              <Button variant="destructive" className="w-full text-base" size="lg">
                {t('goToEmergencyView')}
              </Button>
            </Link>
          </CardFooter>
        </Card>
      </div>
      
      <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Heart className="h-5 w-5 text-primary" />
              <span>{t('vitals')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('bloodType')}</span>
              <span className="font-bold">{sampleUser.bloodType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">{t('allergies')}</span>
              <span className="font-medium text-right">{sampleUser.allergies.join(', ')}</span>
            </div>
             <div className="flex justify-between">
              <span className="text-muted-foreground">{t('conditions')}</span>
              <span className="font-medium">{sampleUser.conditions.join(', ')}</span>
            </div>
          </CardContent>
        </Card>

      <Card className="lg:col-span-1 xl:col-span-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-primary" />
            <span>{t('recentActivity')}</span>
          </CardTitle>
          <CardDescription>
            {t('latestRecordsDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {sampleMedicalRecords.slice(0, 3).map((record) => (
            <div key={record.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 text-sm">
              <div className="flex items-center justify-center rounded-full bg-muted h-10 w-10">
                <FileText className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <div className="font-medium">{record.title}</div>
                <div className="text-xs text-muted-foreground">{record.hospital}</div>
              </div>
              <div className="text-right">
                <div className="font-medium">{record.date}</div>
                 <Badge variant="outline">{record.type}</Badge>
              </div>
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
