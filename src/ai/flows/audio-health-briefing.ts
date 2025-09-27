'use server';

/**
 * @fileOverview Generates a personalized audio health briefing for the user.
 *
 * - getAudioHealthBriefing - A function that generates a text summary and converts it to speech.
 * - AudioHealthBriefingInput - The input type for the getAudioHealthBriefing function.
 * - AudioHealthBriefingOutput - The return type for the getAudioHealthBriefing function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import wav from 'wav';
import {googleAI} from '@genkit-ai/googleai';

const AudioHealthBriefingInputSchema = z.object({
  userName: z.string().describe('The name of the user.'),
  location: z.string().describe('The current location of the user.'),
  recentActivity: z
    .string()
    .describe('A brief summary of recent health activity.'),
});
export type AudioHealthBriefingInput = z.infer<
  typeof AudioHealthBriefingInputSchema
>;

const AudioHealthBriefingOutputSchema = z.object({
  audioDataUri: z
    .string()
    .describe(
      "The generated audio as a data URI in WAV format. Format: 'data:audio/wav;base64,<encoded_data>'"
    ),
});
export type AudioHealthBriefingOutput = z.infer<
  typeof AudioHealthBriefingOutputSchema
>;

export async function getAudioHealthBriefing(
  input: AudioHealthBriefingInput
): Promise<AudioHealthBriefingOutput> {
  return audioHealthBriefingFlow(input);
}

const textGenerationPrompt = ai.definePrompt({
  name: 'healthBriefingTextPrompt',
  input: {schema: AudioHealthBriefingInputSchema},
  prompt: `You are a friendly and encouraging health assistant. Generate a short, personalized morning health briefing for the user.
  
  Keep it concise, under 50 words.
  
  User Name: {{{userName}}}
  Location: {{{location}}}
  Recent Health Activity: {{{recentActivity}}}
  
  Start with a greeting. Mention something about their recent activity and provide a simple, location-specific wellness tip for the day. End with a positive and encouraging sign-off.`,
});

const audioHealthBriefingFlow = ai.defineFlow(
  {
    name: 'audioHealthBriefingFlow',
    inputSchema: AudioHealthBriefingInputSchema,
    outputSchema: AudioHealthBriefingOutputSchema,
  },
  async input => {
    // 1. Generate the text script
    const {text: script} = await textGenerationPrompt(input);

    // 2. Convert the script to speech
    const {media} = await ai.generate({
      model: googleAI.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {voiceName: 'Algenib'},
          },
        },
      },
      prompt: script,
    });

    if (!media) {
      throw new Error('Audio generation failed.');
    }

    // 3. Convert the raw PCM audio to WAV format
    const pcmBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );
    const wavBuffer = await toWav(pcmBuffer);

    return {
      audioDataUri: 'data:audio/wav;base64,' + wavBuffer.toString('base64'),
    };
  }
);

// Helper function to convert raw PCM audio buffer to a WAV buffer
async function toWav(
  pcmData: Buffer,
  channels = 1,
  sampleRate = 24000,
  sampleWidth = 2
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('error', reject);
    writer.on('data', d => {
      bufs.push(d);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs));
    });

    writer.write(pcmData);
    writer.end();
  });
}
