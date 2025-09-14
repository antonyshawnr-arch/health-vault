// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview AI tool that analyzes a patient's medical record for completeness and suggests prompts for missing information.
 *
 * - analyzeMedicalRecord - Analyzes medical records and identifies missing information.
 * - AnalyzeMedicalRecordInput - Input schema for the analyzeMedicalRecord function.
 * - AnalyzeMedicalRecordOutput - Output schema for the analyzeMedicalRecord function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeMedicalRecordInputSchema = z.object({
  medicalRecord: z
    .string()
    .describe('The patient medical record data to be analyzed.'),
});
export type AnalyzeMedicalRecordInput = z.infer<
  typeof AnalyzeMedicalRecordInputSchema
>;

const AnalyzeMedicalRecordOutputSchema = z.object({
  completenessReport: z
    .string()
    .describe('A report on the completeness of the medical record.'),
  suggestedPrompts: z
    .array(z.string())
    .describe('An array of prompts for missing information.'),
});

export type AnalyzeMedicalRecordOutput = z.infer<
  typeof AnalyzeMedicalRecordOutputSchema
>;

export async function analyzeMedicalRecord(
  input: AnalyzeMedicalRecordInput
): Promise<AnalyzeMedicalRecordOutput> {
  return analyzeMedicalRecordFlow(input);
}

const analyzeMedicalRecordPrompt = ai.definePrompt({
  name: 'analyzeMedicalRecordPrompt',
  input: {schema: AnalyzeMedicalRecordInputSchema},
  output: {schema: AnalyzeMedicalRecordOutputSchema},
  prompt: `You are an AI assistant designed to analyze medical records for completeness.

  Analyze the following medical record and determine if any information is missing. Provide a completeness report and suggest prompts for the user to provide the missing information.

  Medical Record:
  {{medicalRecord}}

  Completeness Report:
  Suggested Prompts:`,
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
