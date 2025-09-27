'use client';

import { analyzeMedicalRecord } from '@/ai/flows/hospital-independent-record-tool';
import { Bot, CheckCircle, Lightbulb, Wand2 } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import { useTranslation } from '@/hooks/use-translation';

const sampleRecordText = `Patient Name: Priya Sharma\nDate: 2024-05-15\n\nNotes:\nPatient reports recurring headaches. Frequency has increased to 3-4 times a week.\n\nPrescription:\n- Sumatriptan 50mg, as needed.`;

export default function RecordAnalyzerPage() {
  const { t } = useTranslation();
  const [recordText, setRecordText] = useState(sampleRecordText);
  const [analysis, setAnalysis] = useState<{
    completenessReport: string;
    suggestedPrompts: string[];
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    try {
      const result = await analyzeMedicalRecord({
        medicalRecord: recordText,
      });
      setAnalysis(result);
    } catch (err) {
      setError(t('failedToAnalyzeRecord'));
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
            <CardTitle>{t('recordCompletenessTool')}</CardTitle>
            <CardDescription>
              {t('recordCompletenessDescription')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="grid gap-4">
              <Textarea
                value={recordText}
                onChange={(e) => setRecordText(e.target.value)}
                rows={12}
                placeholder="Paste medical record text here..."
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                 {isLoading ? t('analyzing') : <> <Wand2 className="mr-2 h-4 w-4" /> {t('analyzeRecord')}</>}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
       <div className="md:col-span-2">
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    <span>{t('aiAnalysis')}</span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                 {isLoading && (
                    <div className="grid gap-4">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-10 w-full" />
                         <Skeleton className="h-4 w-1/3 mt-4" />
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-10 w-4/5" />
                    </div>
                 )}
                {error && <p className="text-destructive">{error}</p>}
                {!isLoading && !error && !analysis && (
                    <div className="text-center text-muted-foreground py-16">
                        <p>{t('analysisAppearHere')}</p>
                    </div>
                )}
                {analysis && (
                    <div className="grid gap-6">
                        <div>
                            <h3 className="font-semibold mb-2 flex items-center gap-2"><CheckCircle className="h-5 w-5 text-green-600" /> {t('completenessReport')}</h3>
                            <p className="text-sm bg-muted p-3 rounded-md">{analysis.completenessReport}</p>
                        </div>
                        <div>
                            <h3 className="font-semibold mb-2 flex items-center gap-2"><Lightbulb className="h-5 w-5 text-yellow-500" /> {t('suggestedQuestions')}</h3>
                            <ul className="grid gap-3">
                                {analysis.suggestedPrompts.map((prompt, index) => (
                                <li key={index} className="flex items-start gap-3 rounded-lg border p-3 text-sm">
                                    <div className="flex-shrink-0 mt-1 h-2 w-2 rounded-full bg-primary" />
                                    <span>{prompt}</span>
                                </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
       </div>
    </div>
  );
}
