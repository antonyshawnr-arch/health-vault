'use client';

import { useState } from 'react';
import { Search, User, FilePlus, Upload, FileText, ChevronRight, AlertCircle, Loader2, UserPlus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { sampleUser, sampleMedicalRecords } from '@/lib/data';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useTranslation } from '@/hooks/use-translation';

export default function HospitalPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedPatient, setSearchedPatient] = useState<typeof sampleUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSearchedPatient(null);

    // Simulate API call
    setTimeout(() => {
      if (searchQuery.toLowerCase() === 'priya sharma' || searchQuery === '1234567890') {
        setSearchedPatient(sampleUser);
      } else {
        setError(t('patientNotFound'));
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>{t('patientLookup')}</CardTitle>
              <CardDescription>{t('patientLookupDescription')}</CardDescription>
            </div>
             <Dialog>
                <DialogTrigger asChild>
                    <Button>
                        <UserPlus className="mr-2 h-4 w-4" />
                        {t('registerPatient')}
                    </Button>
                </DialogTrigger>
                <RegisterPatientDialog />
            </Dialog>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSearch} className="flex items-center gap-4">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t('searchPlaceholder')}
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
              <span className="ml-2 hidden sm:inline">{t('search')}</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {error && (
        <Card className="bg-destructive/10 border-destructive">
          <CardHeader className="flex-row items-center gap-3 space-y-0">
            <AlertCircle className="h-6 w-6 text-destructive" />
            <div>
              <CardTitle className="text-destructive">{t('searchFailed')}</CardTitle>
              <CardDescription className="text-destructive/80">{error}</CardDescription>
            </div>
          </CardHeader>
        </Card>
      )}

      {searchedPatient && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-3">
                  <User className="h-6 w-6 text-primary" />
                  <span>{searchedPatient.name}</span>
                </CardTitle>
                <CardDescription>
                  {t('dob')}: {searchedPatient.dob} | {t('bloodType')}: <span className="font-bold">{searchedPatient.bloodType}</span>
                </CardDescription>
              </div>
              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline">
                      <FilePlus className="mr-2 h-4 w-4" /> {t('addRecord')}
                    </Button>
                  </DialogTrigger>
                  <AddRecordDialog />
                </Dialog>

                <Button disabled>
                  <Upload className="mr-2 h-4 w-4" /> {t('uploadDocument')}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">{t('keyInformation')}</h3>
              <div className="flex flex-wrap gap-2">
                 <div className="text-sm">
                  <span className="font-semibold">{t('allergies')}: </span> 
                  {searchedPatient.allergies.map(a => <Badge variant="secondary" key={a}>{a}</Badge>)}
                 </div>
                 <div className="text-sm">
                   <span className="font-semibold">{t('conditions')}: </span>
                   {searchedPatient.conditions.map(c => <Badge variant="outline" key={c}>{c}</Badge>)}
                 </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2">{t('medicalHistory')}</h3>
              <div className="border rounded-lg">
                {sampleMedicalRecords.map((record, index) => (
                  <div key={record.id} className={`flex items-center justify-between p-4 text-sm ${index < sampleMedicalRecords.length - 1 ? 'border-b' : ''}`}>
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-medium">{record.title}</p>
                        <p className="text-xs text-muted-foreground">{record.doctor} at {record.hospital}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <Badge variant={record.type === 'Lab Report' ? 'default' : record.type === 'Prescription' ? 'destructive' : 'secondary'}>{record.type}</Badge>
                      <span className="w-24 text-right text-muted-foreground">{record.date}</span>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function AddRecordDialog() {
  const { t } = useTranslation();
  return (
    <DialogContent className="sm:max-w-lg">
      <DialogHeader>
        <DialogTitle>{t('addNewMedicalRecord')}</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 py-4">
        <div className="grid gap-2">
          <Label htmlFor="record-type">{t('recordType')}</Label>
          <select id="record-type" className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
            <option>{t('consultationNote')}</option>
            <option>{t('labReport')}</option>
            <option>{t('prescription')}</option>
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="record-title">{t('titleDetails')}</Label>
          <Input id="record-title" placeholder={t('titleDetailsPlaceholder')} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="record-notes">{t('notesContent')}</Label>
          <Textarea id="record-notes" placeholder={t('notesContentPlaceholder')} rows={6} />
        </div>
      </div>
       <CardFooter>
          <Button type="submit" className="w-full">{t('saveRecord')}</Button>
        </CardFooter>
    </DialogContent>
  )
}


function RegisterPatientDialog() {
  const { t } = useTranslation();
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission to your backend here.
    // For this prototype, we can just log to console and maybe show a success toast.
    console.log('Patient registration submitted');
    // Here you would likely close the dialog. We'll leave it for the user to close for now.
  };

  return (
     <DialogContent className="sm:max-w-2xl">
      <DialogHeader>
        <DialogTitle>{t('registerNewPatient')}</DialogTitle>
        <CardDescription>
            {t('registerNewPatientDescription')}
        </CardDescription>
      </DialogHeader>
       <form onSubmit={handleRegister} className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            <div className="grid gap-2">
              <Label htmlFor="fullName">{t('fullName')}</Label>
              <Input id="fullName" placeholder="Priya Sharma" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dob">{t('dob')}</Label>
              <Input id="dob" type="date" required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="userId">{t('userIdLabel')}</Label>
              <Input id="userId" placeholder={t('userIdPlaceholder')} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="bloodType">{t('bloodType')}</Label>
              <Input id="bloodType" placeholder="e.g. O+" />
            </div>
            <div className="grid gap-2 md:col-span-2">
              <Label htmlFor="password">{t('setInitialPassword')}</Label>
              <Input id="password" type="password" required />
            </div>
             <div className="md:col-span-2 mt-4">
                 <Button type="submit" className="w-full" size="lg">
                    {t('createPatientAccount')}
                </Button>
            </div>
          </form>
    </DialogContent>
  )
}
