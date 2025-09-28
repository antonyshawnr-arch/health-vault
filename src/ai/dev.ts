'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/hospital-independent-record-tool.ts';
import '@/ai/flows/personalized-health-tips.ts';
import '@/ai/flows/audio-health-briefing.ts';
