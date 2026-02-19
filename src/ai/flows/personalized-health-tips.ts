'use server';

/**
 * @fileOverview A personalized health tips AI agent for migrant users.
 *
 * - getPersonalizedHealthTips - A function that generates personalized health tips.
 * - PersonalizedHealthTipsInput - The input type for the getPersonalizedHealthTips function.
 * - PersonalizedHealthTipsOutput - The return type for the getPersonalizedHealthTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const PersonalizedHealthTipsInputSchema = z.object({
  medicalHistory: z
    .string()
    .describe('The medical history of the user, including past diagnoses, treatments, and medications.'),
  currentHealthData: z
    .string()
    .describe('The current health data of the user, including vital signs, lab results, and symptoms.'),
  location: z
    .string()
    .describe('The current location of the user, including city, state, and country.'),
});
export type PersonalizedHealthTipsInput = z.infer<typeof PersonalizedHealthTipsInputSchema>;

const PersonalizedHealthTipsOutputSchema = z.object({
  healthTips: z.array(
    z.string().describe('A list of personalized health tips for the user.')
  ),
});
export type PersonalizedHealthTipsOutput = z.infer<typeof PersonalizedHealthTipsOutputSchema>;

export async function getPersonalizedHealthTips(
  input: PersonalizedHealthTipsInput
): Promise<PersonalizedHealthTipsOutput> {
  return personalizedHealthTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHealthTipsPrompt',
  input: {schema: PersonalizedHealthTipsInputSchema},
  output: {schema: PersonalizedHealthTipsOutputSchema},
  prompt: `You are a health expert providing personalized health tips to migrant users based on their medical history, current health data, and location.

  Medical History: {{{medicalHistory}}}
  Current Health Data: {{{currentHealthData}}}
  Location: {{{location}}}

  Provide a list of actionable and relevant health tips that the user can follow to improve their health and well-being in their new environment. Consider local health risks (like regional infectious diseases), common migrant health issues (nutrition, transition stress), and cultural factors.

  Format the tips as a list of strings. Keep them practical and supportive.`,
});

const personalizedHealthTipsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthTipsFlow',
    inputSchema: PersonalizedHealthTipsInputSchema,
    outputSchema: PersonalizedHealthTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);