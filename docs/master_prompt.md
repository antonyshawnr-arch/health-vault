# Health Vault: CareCloud Passport - Master Prompt

This document contains the comprehensive prompt used to define and build the Health Vault application.

## Project Vision
To provide a secure, intelligent, and multilingual digital health passport that bridges the healthcare gap for migrant populations, ensuring continuous care and strengthening public health surveillance.

## Core Features
1. **Biometric Face Lock**: A camera-based scanning simulation for secure, quick authentication.
2. **Multilingual Interface**: Full localization in English, Malayalam, and Tamil.
3. **One-Tap Emergency View**: High-visibility screen for first responders with blood type, allergies, and emergency contacts.
4. **AI Audio Health Briefing**: Converts complex health data into accessible daily audio summaries using Gemini TTS.
5. **AI Record Analyzer**: Analyzes medical records for completeness and suggests missing data points.
6. **AI Migrant Care Assistant**: Provides clinicians with cultural and epidemiological insights for migrant care.
7. **Personalized AI Wellness**: Actionable health tips based on medical history and geographic location.

## Technical Stack
- **Framework**: Next.js 15 (App Router)
- **UI/UX**: ShadCN UI + Tailwind CSS
- **AI Intelligence**: Genkit + Gemini Models
- **Infrastructure**: Firebase App Hosting

---

## Key AI Implementation Guidance
- **TTS Flow**: Use `gemini-2.5-flash-preview-tts` for audio summaries.
- **Multilingual Support**: Use a custom React Context for dynamic language switching.
- **Biometrics**: Implement a scan-to-enter simulation using the browser's MediaDevices API.
