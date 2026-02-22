# Health Vault: Technical Stack Reference

This document provides a detailed breakdown of the programming languages, frameworks, and tools used to build the Health Vault application.

## 1. Programming Languages
- **TypeScript:** The primary language, providing type safety and modern JavaScript features.
- **CSS (Tailwind):** Used via utility classes for all styling and layout.

## 2. Core Frameworks
- **Next.js 15:** The React framework for the App Router, providing server-side rendering, routing, and server actions.
- **React:** The foundation for the component-based user interface.

## 3. UI & Design System
- **ShadCN UI:** A collection of re-usable components built with Radix UI and Tailwind CSS.
- **Tailwind CSS:** Utility-first CSS framework for rapid UI development.
- **Lucide React:** The icon library used for consistent iconography throughout the app.
- **Embla Carousel:** Powering the responsive carousels on the dashboard.

## 4. Artificial Intelligence (GenAI)
- **Genkit:** The orchestration framework for managing AI prompts and flows.
- **Gemini 1.5 Flash:** Used for text analysis and personalized health tip generation.
- **Gemini 2.5 Flash TTS:** Used for converting text scripts into audio health briefings.
- **Zod:** Used for schema validation, ensuring AI responses are structured and reliable.

## 5. Backend & Infrastructure
- **Firebase App Hosting:** Providing a secure and scalable serverless environment for the Next.js app.
- **Next-PWA:** Enabling Progressive Web App features like offline support and "Add to Home Screen" functionality.

## 6. Development Tools
- **ESLint & Prettier:** For code quality and consistent formatting.
- **PostCSS:** For processing CSS with Tailwind.
