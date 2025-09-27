'use client';

import { UserCircle } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { sampleMedicalRecords, sampleUser } from '@/lib/data';
import { useTranslation } from '@/hooks/use-translation';
import React from 'react';

export default function RecordsPage() {
  const { t } = useTranslation();
  
  return (
    <Tabs defaultValue="all">
      <div className="flex items-center">
        <TabsList>
          <TabsTrigger value="all">{t('allRecords')}</TabsTrigger>
          <TabsTrigger value="reports">{t('labReports')}</TabsTrigger>
          <TabsTrigger value="prescriptions">{t('prescriptions')}</TabsTrigger>
          <TabsTrigger value="notes">{t('consultations')}</TabsTrigger>
        </TabsList>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-3 mt-4">
        <div className="lg:col-span-2">
            <TabsContent value="all">
                <RecordsTable 
                    records={sampleMedicalRecords} 
                    title={t('allMedicalRecords')} 
                    description={t('allMedicalRecordsDescription')}
                />
            </TabsContent>
            <TabsContent value="reports">
                <RecordsTable 
                    records={sampleMedicalRecords.filter(r => r.type === 'Lab Report')} 
                    title={t('labReports')} 
                    description={t('labReportsDescription')}
                />
            </TabsContent>
             <TabsContent value="prescriptions">
                <RecordsTable 
                    records={sampleMedicalRecords.filter(r => r.type === 'Prescription')} 
                    title={t('prescriptions')} 
                    description={t('prescriptionsDescription')}
                />
            </TabsContent>
            <TabsContent value="notes">
                <RecordsTable 
                    records={sampleMedicalRecords.filter(r => r.type === 'Consultation Note')} 
                    title={t('consultations')} 
                    description={t('consultationNotesDescription')}
                />
            </TabsContent>
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className='flex items-center gap-2'><UserCircle className='w-6 h-6' /> {t('patientDetails')}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('name')}</span>
                        <span className="font-medium">{sampleUser.name}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('dob')}</span>
                        <span className="font-medium">{sampleUser.dob}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">{t('bloodType')}</span>
                        <span className="font-bold text-lg">{sampleUser.bloodType}</span>
                    </div>
                     <div className="flex justify-between items-start">
                        <span className="text-muted-foreground pt-1">{t('allergies')}</span>
                        <div className="flex flex-wrap gap-1 justify-end">
                            {sampleUser.allergies.map(a => <Badge key={a} variant="secondary">{a}</Badge>)}
                        </div>
                    </div>
                    <div className="flex justify-between items-start">
                        <span className="text-muted-foreground pt-1">{t('conditions')}</span>
                         <div className="flex flex-wrap gap-1 justify-end">
                            {sampleUser.conditions.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </Tabs>
  );
}

function RecordsTable({records, title, description}: {records: typeof sampleMedicalRecords, title: string, description: string}) {
    const { t } = useTranslation();
    return (
        <Card>
            <CardHeader>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t('date')}</TableHead>
                    <TableHead>{t('type')}</TableHead>
                    <TableHead>{t('details')}</TableHead>
                    <TableHead>{t('provider')}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.type}</Badge>
                      </TableCell>
                      <TableCell>{record.title}</TableCell>
                      <TableCell>
                        <div className="font-medium">{record.doctor}</div>
                        <div className="text-sm text-muted-foreground">{record.hospital}</div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
    )
}
