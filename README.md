# Health Vault: CareCloud Passport

## The Problem: Fragmented Health Data for Vulnerable Populations

Kerala hosts a significant migrant population that often lacks access to comprehensive and portable health record systems. This fragmentation of medical data not only hinders individual care but also poses a serious public health risk. Migrants can unintentionally serve as carriers for infectious diseases, making public health surveillance and disease elimination efforts difficult to coordinate.

## The Solution: A Digital Health Passport for All

Health Vault (CareCloud Passport) is an intelligent software solution designed to bridge this gap. By providing a secure, multilingual, and AI-powered digital health passport, we aim to:

-   **Empower Individuals:** Give migrants ownership of their health records, ensuring continuous care across borders.
-   **Strengthen Public Health:** Enable better surveillance and prevention of infectious disease transmission.
-   **Ensure Healthcare Equity:** Promote fair and impartial healthcare access for everyone, regardless of origin or language.

## Key Features

-   **Unified Health Dashboard:** A single source of truth for vitals, conditions, and records.
-   **One-Tap Emergency View:** High-visibility critical data for first responders.
-   **AI Migrant Care Assistant:** Providing clinicians with cultural and epidemiological insights for migrant patients.
-   **Personalized AI Wellness:** Proactive health tips and daily audio briefings.
-   **Full Multilingual Support:** Localized in English, Malayalam, and Tamil.

## Technical Approach

Health Vault is built on a modern, high-performance stack:
-   **Framework:** Next.js 15 with React Server Components.
-   **UI/UX:** ShadCN UI & Tailwind CSS.
-   **AI Intelligence:** Powered by Google's Gemini Models via Genkit.
-   **Backend:** Serverless architecture with Firebase App Hosting.

---

## Local Development Setup

To run this project on your local machine, follow these steps:

### 1. Prerequisites
- **Node.js:** Ensure you have Node.js 18 or later installed.
- **Google AI API Key:** You will need an API key from [Google AI Studio](https://aistudio.google.com/) to power the Gemini AI features.

### 2. Installation
Extract the downloaded ZIP file, open your terminal in the project folder, and run:
```bash
npm install
```

### 3. Environment Variables
Create a file named `.env` in the root directory and add your API key:
```env
GEMINI_API_KEY=your_api_key_here
```

### 4. Running the App
Start the development server:
```bash
npm run dev
```
The app will be available at `http://localhost:9002`.

### 5. Running Genkit (AI Debugger)
To explore and test the AI flows directly:
```bash
npm run genkit:dev
```

---

This prototype demonstrates how technology can support Sustainable Development Goals (SDGs) by improving health outcomes and reducing inequality.
