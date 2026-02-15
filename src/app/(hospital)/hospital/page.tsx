'use client';

import { useState } from 'react';
import { Search, User, FilePlus, Upload, FileText, ChevronRight, AlertCircle, Loader2, UserPlus, Sparkles, Languages, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { sampleUser, sampleMedicalRecords } from '@/lib/data';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { useTranslation } from '@/hooks/use-translation';
import { getPersonalizedHealthTips } from '@/ai/flows/personalized-health-tips';
import { Skeleton } from '@/components/ui/skeleton';

export default function HospitalPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedPatient, setSearchedPatient] = useState<typeof sampleUser | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [aiInsights, setAiInsights] = useState<string[]>([]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSearchedPatient(null);
    setAiInsights([]);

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

  const generateAiInsights = async () => {
    if (!searchedPatient) return;
    setIsAnalyzing(true);
    try {
      const result = await getPersonalizedHealthTips({
        medicalHistory: `Patient has ${searchedPatient.conditions.join(', ')}. Allergies: ${searchedPatient.allergies.join(', ')}.`,
        currentHealthData: "Provider is seeking cultural and clinical insights for migrant care.",
        location: "Kochi, Kerala (Migrant from North India)",
      });
      setAiInsights(result.healthTips);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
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
        <Card className="border-primary/20 shadow-lg">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-3 text-2xl">
                  <User className="h-6 w-6 text-primary" />
                  <span>{searchedPatient.name}</span>
                  <Badge variant="outline" className="ml-2 bg-primary/5">{t('migrantWorker')}</Badge>
                </CardTitle>
                <CardDescription className="text-base">
                  {t('dob')}: {searchedPatient.dob} | {t('bloodType')}: <span className="font-bold text-primary">{searchedPatient.bloodType}</span>
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Sparkles className="mr-2 h-4 w-4 text-primary" />
                      {t('aiCareInsights')}
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-2xl">
                    <DialogHeader>
                      <DialogTitle className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-primary" />
                        {t('aiMigrantCareAssistant')}
                      </DialogTitle>
                      <DialogDescription>
                        {t('aiInsightsDescription')}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      {aiInsights.length === 0 && !isAnalyzing && (
                        <div className="text-center py-8">
                          <Info className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                          <p className="text-muted-foreground">{t('generateToViewInsights')}</p>
                          <Button onClick={generateAiInsights} className="mt-4">
                            {t('generateInsights')}
                          </Button>
                        </div>
                      )}
                      {isAnalyzing && (
                        <div className="space-y-4">
                          <Skeleton className="h-20 w-full" />
                          <Skeleton className="h-20 w-full" />
                          <Skeleton className="h-20 w-full" />
                        </div>
                      )}
                      {aiInsights.length > 0 && (
                        <div className="grid gap-4">
                          {aiInsights.map((insight, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-lg bg-primary/5 border border-primary/10">
                              <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <span className="text-primary text-xs font-bold">{i + 1}</span>
                              </div>
                              <p className="text-sm leading-relaxed">{insight}</p>
                            </div>
                          ))}
                          <Button variant="outline" onClick={generateAiInsights} disabled={isAnalyzing}>
                            {t('regenerate')}
                          </Button>
                        </div>
                      )}
                    </div>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm">
                      <FilePlus className="mr-2 h-4 w-4" /> {t('addRecord')}
                    </Button>
                  </DialogTrigger>
                  <AddRecordDialog />
                </Dialog>

                <Button variant="secondary" size="sm">
                  <Upload className="mr-2 h-4 w-4" /> {t('uploadDocument')}
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="bg-muted/30">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    {t('allergies')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                   <div className="flex flex-wrap gap-1">
                    {searchedPatient.allergies.map(a => <Badge variant="destructive" key={a} className="text-[10px]">{a}</Badge>)}
                   </div>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Info className="h-4 w-4 text-blue-500" />
                    {t('conditions')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                   <div className="flex flex-wrap gap-1">
                    {searchedPatient.conditions.map(c => <Badge variant="secondary" key={c} className="text-[10px]">{c}</Badge>)}
                   </div>
                </CardContent>
              </Card>
              <Card className="bg-muted/30">
                <CardHeader className="p-4 pb-2">
                  <CardTitle className="text-sm font-medium flex items-center gap-2">
                    <Languages className="h-4 w-4 text-primary" />
                    {t('languagePreference')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                   <p className="text-sm font-bold">Hindi / English</p>
                   <p className="text-[10px] text-muted-foreground">{t('translatorRecommended')}</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                {t('medicalHistory')}
              </h3>
              <div className="border rounded-lg overflow-hidden">
                {sampleMedicalRecords.map((record, index) => (
                  <div key={record.id} className={`flex items-center justify-between p-4 text-sm hover:bg-muted/20 transition-colors ${index < sampleMedicalRecords.length - 1 ? 'border-b' : ''}`}>
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <p className="font-semibold">{record.title}</p>
                        <p className="text-xs text-muted-foreground">{record.doctor} at {record.hospital}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                       <Badge variant={record.type === 'Lab Report' ? 'default' : record.type === 'Prescription' ? 'destructive' : 'secondary'}>{record.type}</Badge>
                      <span className="w-24 text-right text-muted-foreground tabular-nums">{record.date}</span>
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
       <CardFooter className="px-0">
          <Button type="submit" className="w-full">{t('saveRecord')}</Button>
        </CardFooter>
    </DialogContent>
  )
}


function RegisterPatientDialog() {
  const { t } = useTranslation();
  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Patient registration submitted');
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
