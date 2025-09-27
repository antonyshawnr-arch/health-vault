'use client';

import { Phone, ShieldAlert, Hospital, PhoneCall } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { sampleMedicalRecords, sampleUser } from '@/lib/data';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export default function EmergencyPage() {
  const { t } = useTranslation();
  const lastVisitedHospital = sampleMedicalRecords[0]?.hospital || 'N/A';

  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[calc(100vh-10rem)]">
      <div className="grid gap-8 w-full max-w-2xl">
        <Card className="border-destructive border-2 shadow-2xl shadow-destructive/20">
          <CardHeader className="bg-destructive text-destructive-foreground text-center p-4 rounded-t-lg">
            <div className="flex items-center justify-center gap-2">
              <ShieldAlert className="h-8 w-8" />
              <CardTitle className="text-3xl font-bold">{t('emergencyInformation')}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="p-6 md:p-8 grid gap-6">
            <div className="text-center">
              <p className="text-sm uppercase tracking-widest text-muted-foreground">{t('patientName')}</p>
              <p className="font-headline text-4xl font-bold">{sampleUser.name}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 text-center">
              <div className="bg-muted p-4 rounded-lg">
                <p className="text-sm uppercase tracking-widest text-muted-foreground">{t('bloodType')}</p>
                <p className="text-7xl font-extrabold text-destructive">{sampleUser.bloodType}</p>
              </div>
              <div className="bg-muted p-4 rounded-lg">
                 <p className="text-sm uppercase tracking-widest text-muted-foreground">{t('dob')}</p>
                <p className="text-4xl font-bold">{sampleUser.dob}</p>
              </div>
            </div>

            <div>
               <h3 className="font-headline font-semibold text-lg mb-2">{t('criticalInfo')}</h3>
              <div className="grid gap-2">
                  <div className="flex items-start gap-3">
                    <div className="font-semibold text-muted-foreground w-28">{t('allergies')}:</div>
                    <div className="flex flex-wrap gap-2">
                      {sampleUser.allergies.map(allergy => <Badge variant="destructive" key={allergy}>{allergy}</Badge>)}
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="font-semibold text-muted-foreground w-28">{t('conditions')}:</div>
                    <div className="flex flex-wrap gap-2">
                      {sampleUser.conditions.map(condition => <Badge variant="secondary" key={condition}>{condition}</Badge>)}
                    </div>
                  </div>
                   <div className="flex items-start gap-3">
                    <div className="font-semibold text-muted-foreground w-28">{t('medications')}:</div>
                    <p>{sampleUser.medications.join(', ')}</p>
                  </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-headline font-semibold text-lg mb-2 flex items-center gap-2"><Phone className="h-5 w-5" /> {t('emergencyContacts')}</h3>
              <div className="grid gap-4">
                {sampleUser.emergencyContacts.map(contact => (
                   <Card key={contact.phone} className="flex justify-between items-center p-4">
                      <div>
                        <p className="font-bold">{contact.name}</p>
                        <p className="text-sm text-muted-foreground">{contact.relationship}</p>
                      </div>
                      <Button asChild variant="outline">
                        <Link href={`tel:${contact.phone}`}>
                          <PhoneCall className="mr-2 h-4 w-4"/>
                          {t('call')}
                        </Link>
                      </Button>
                    </Card>
                ))}
              </div>
            </div>

          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-destructive">
                    <PhoneCall className="h-6 w-6"/>
                    <span>{t('emergencyServices')}</span>
                </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
                 <Button asChild size="lg" variant="destructive" className="h-16 text-lg">
                    <Link href="tel:112">
                        <PhoneCall className="mr-4 h-6 w-6"/>
                        {t('callEmergencyServices')}
                    </Link>
                </Button>
                 <Button asChild size="lg" variant="outline" className="h-16 text-lg">
                    <Link href={`tel:108`}>
                        <Hospital className="mr-4 h-6 w-6"/>
                        {t('callLastHospital', { hospital: lastVisitedHospital })}
                    </Link>
                </Button>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
