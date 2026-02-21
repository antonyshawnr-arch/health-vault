'use server';

/**
 * @fileOverview AI tool that analyzes a patient's medical record for completeness.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const AnalyzeMedicalRecordInputSchema = z.object({
  medicalRecord: z.string().describe('The patient medical record data.'),
});
export type AnalyzeMedicalRecordInput = z.infer<typeof AnalyzeMedicalRecordInputSchema>;

const AnalyzeMedicalRecordOutputSchema = z.object({
  completenessReport: z.string().describe('A report on the completeness of the record.'),
  suggestedPrompts: z.array(z.string()).describe('Prompts for missing information.'),
});
export type AnalyzeMedicalRecordOutput = z.infer<typeof AnalyzeMedicalRecordOutputSchema>;

export async function analyzeMedicalRecord(input: AnalyzeMedicalRecordInput): Promise<AnalyzeMedicalRecordOutput> {
  return analyzeMedicalRecordFlow(input);
}

const analyzeMedicalRecordPrompt = ai.definePrompt({
  name: 'analyzeMedicalRecordPrompt',
  input: {schema: AnalyzeMedicalRecordInputSchema},
  output: {schema: AnalyzeMedicalRecordOutputSchema},
  prompt: `Analyze the following medical record and determine if any information is missing. Provide a report and suggest prompts for the user.

  Medical Record:
  {{{medicalRecord}}}`,
});

const analyzeMedicalRecordFlow = ai.defineFlow(
  {
    name: 'analyzeMedicalRecordFlow',
    inputSchema: AnalyzeMedicalRecordInputSchema,
    outputSchema: AnalyzeMedicalRecordOutputSchema,
  },
  async input => {
    const {output} = await analyzeMedicalRecordPrompt(input);
    return output!;
  }
);