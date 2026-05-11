# Health Vault: CareCloud Passport

## The Problem: Fragmented Health Data for Vulnerable Populations
Kerala hosts a significant migrant population that often lacks access to comprehensive and portable health record systems. This fragmentation of medical data not only hinders individual care but also poses a serious public health risk. Migrants can unintentionally serve as carriers for infectious diseases, making public health surveillance and disease elimination efforts difficult to coordinate.

## The Solution: A Digital Health Passport for All
Health Vault (CareCloud Passport) is an intelligent software solution designed to bridge this gap. By providing a secure, multilingual, and AI-powered digital health passport, we aim to:
- **Empower Individuals:** Give migrants ownership of their health records, ensuring continuous care across borders.
- **Strengthen Public Health:** Enable better surveillance and prevention of infectious disease transmission.
- **Ensure Healthcare Equity:** Promote fair and impartial healthcare access for everyone, regardless of origin or language.

## Key Features
- **Unified Health Dashboard:** A single source of truth for vitals, conditions, and records.
- **One-Tap Emergency View:** High-visibility critical data for first responders (accessible pre-login).
- **AI Migrant Care Assistant:** Providing clinicians with cultural and epidemiological insights for migrant patients.
- **Personalized AI Wellness:** Proactive health tips and daily audio briefings (AI TTS).
- **Full Multilingual Support:** Localized in English, Malayalam, and Tamil.
- **Face Lock Simulation:** Biometric-ready authentication flow.

## Technical Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS & ShadCN UI
- **AI:** Google Gemini via Genkit
- **Backend:** Firebase App Hosting

---

## Collaboration & Team Access
If you are working with a team, please refer to the [Collaboration Guide](docs/collaboration_guide.md) for instructions on setting up a shared GitHub repository.

## Local Development Setup

### 1. Prerequisites
- **Node.js:** Ensure you have Node.js 18 or later installed.
- **Google AI API Key:** You will need an API key from [Google AI Studio](https://aistudio.google.com/).

### 2. Installation
```bash
npm install
```

### 3. Environment Variables
Create a file named `.env` in the root directory:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Running the App
```bash
npm run dev
```
The app will be available at `http://localhost:9002`.
