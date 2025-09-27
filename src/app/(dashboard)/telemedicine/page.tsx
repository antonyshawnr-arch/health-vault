'use client';

import { Video } from 'lucide-react';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { sampleDoctors } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';

export default function TelemedicinePage() {
  const { t } = useTranslation();
  const getDoctorAvatar = (id: string) => {
    const placeholder = placeholderImages.find(p => p.id === `doctor-avatar-${id.replace('doc','' )}`);
    return placeholder?.imageUrl || `https://picsum.photos/seed/${id}/100/100`;
  }

  return (
    <div className="grid gap-4 md:gap-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('onlineDoctorConsultation')}</CardTitle>
          <CardDescription>
            {t('onlineDoctorConsultationDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleDoctors.map((doctor) => (
            <Card key={doctor.id} className="flex flex-col">
              <CardHeader className="flex flex-row items-center gap-4">
                <Avatar className="h-12 w-12">
                   <AvatarImage src={getDoctorAvatar(doctor.id)} alt={doctor.name} data-ai-hint="doctor portrait" />
                  <AvatarFallback>{doctor.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base">{doctor.name}</CardTitle>
                  <CardDescription>{doctor.specialty}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                 <p className="text-sm text-muted-foreground">
                  {t('availability')}: {doctor.availability}
                </p>
                <p className="text-lg font-semibold mt-2">
                  {t('fee')}: ₹{doctor.fee}
                </p>
              </CardContent>
              <CardFooter>
                <Link href={`/payment?doctorId=${doctor.id}&amount=${doctor.fee}`} className="w-full">
                    <Button className="w-full">
                        <Video className="mr-2 h-4 w-4" />
                        {t('consultNow')}
                    </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </CardContent>
      </Card>
       <Card>
        <CardHeader>
          <CardTitle>{t('ePrescriptions')}</CardTitle>
          <CardDescription>
            {t('ePrescriptionsDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground py-12">
            <p>{t('noPrescriptionsFound')}</p>
        </CardContent>
      </Card>
    </div>
  );
}
