# hearMeout - Your Mental Wellness Companion

<p align="center">
  <strong>A safe and supportive space for students to prioritize their mental well-being.</strong>
</p>

---

## ✨ About The Project

**hearMeout** is a comprehensive web application designed to provide students with accessible and confidential mental health resources. From an AI-powered companion for daily check-ins to a secure journaling platform and counsellor booking system, hearMeout aims to destigmatize mental health and make support readily available.

This application is built with a modern, robust, and scalable tech stack, making it a great starting point for further development and customization.

---

## 🚀 Core Features

The application features a multi-role system to cater to the needs of different user groups.

### For Students:
*   **AI Companion**: Engage in supportive conversations with an AI chatbot that tailors its responses to your mood.
*   **Private Journal**: A secure space to write journal entries, track your mood over time, and get AI-generated prompts for self-reflection.
*   **Counsellor Booking**: View counsellor profiles, check their availability, and book one-on-one sessions.
*   **Self-Assessments**: Take confidential medical questionnaires (like PHQ-9 for depression and GAD-7 for anxiety) to gain insight into your mental state.
*   **Anonymous Forums**: Connect with peers and volunteers in a safe, anonymous space to share experiences and find support.
*   **Resource Library**: Access a curated collection of articles, videos, and books to support your mental wellness journey.
*   **Emergency Support**: Quick access to crisis hotlines and calming exercises.

### For Counsellors:
*   **Dashboard**: Manage your schedule, view upcoming appointments, and set your weekly availability.
*   **Student Insights**: With student consent, view their self-assessment results to better prepare for sessions.
*   **Resource Management**: Contribute to the self-help resource library.
*   **Forum Moderation**: Engage with and moderate the community forums.

### For Admins:
*   **User Approval System**: Review and approve/reject registrations for counsellors and volunteers.
*   **Platform-Wide Management**: Manage all resources in the library and oversee all appointments.
*   **Feedback Review**: View and act on feedback submitted by students about counsellors.

---

## 🛠️ Tech Stack

*   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components**: [ShadCN UI](https://ui.shadcn.com/)
*   **Database & Auth**: [Firebase (Firestore & Authentication)](https://firebase.google.com/)
*   **Generative AI**: [Google's Genkit](https://firebase.google.com/docs/genkit) with the Gemini models.

---

## 🏁 Getting Started

Follow these steps to get a local copy up and running.

### Prerequisites

*   **Node.js**: Version 18.x or higher.
*   **Firebase Account**: You will need a Google account to create a Firebase project.
*   **Google AI API Key**: To use the Genkit features, you'll need a Gemini API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

### Installation Steps

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/sidkm18/hearMeout.git
    cd hearMeout
    ```

2.  **Install NPM packages:**
    ```sh
    npm install
    ```

3.  **Set up your Firebase project:**
    *   Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
    *   In your project, create a new **Web App**.
    *   Copy the `firebaseConfig` object. You will need this for your environment variables.
    *   In the Firebase console, go to **Build > Authentication** and enable the **Email/Password** sign-in method.
    *   Go to **Build > Firestore Database**, create a database, and start in **test mode** (you can configure security rules later).

4.  **Set up environment variables (recommended):**
    *   Copy `.env.example` to `.env.local`.
    *   Fill in your Firebase values and Gemini key.
    *   Keep `.env.local` private. It is ignored by git.

    Example:
    ```
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
    NEXT_PUBLIC_FIREBASE_DATABASE_URL=...
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
    NEXT_PUBLIC_FIREBASE_APP_ID=...
    GEMINI_API_KEY=...
    ```

5.  **Run the development server:**
    ```sh
    npm run dev
    ```
    The application should now be running on `http://localhost:9002`.

---

## Deployment (Vercel)

1. Push this repository to GitHub.
2. In Vercel, import the repo.
3. Framework preset: `Next.js` (auto-detected).
4. Choose one of these deployment modes:

    Frontend-only demo mode:
    - Do not add Firebase environment variables.
    - Deploy as-is.
    - Use `/` for the landing page and `/demo` for the feature preview.

    Full app mode:
    - Add environment variables from `.env.example` in Vercel Project Settings > Environment Variables.
    - Use `/auth` for sign-in and the role-based dashboards.

5. Deploy.

### Exact Vercel Settings

- Project Framework Preset: `Next.js`
- Root Directory: `.`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: leave empty
- Node.js Version: `22.x`
- Environment Variables for frontend-only demo: none required
- Production Branch: `main` (or the branch you push)

Recommended toggles:
- Do not set any Firebase variables if you want the public demo-only deployment.
- Leave `/` as the landing page and `/demo` as the live demo route.
- If you later enable Firebase, add the variables from `.env.example` and use `/auth` for the real app entry.

Notes:
- The public landing page is available at `/` and a non-auth feature preview is available at `/demo`.
- The full authenticated app is at `/auth` and requires Firebase env variables.
- If Firebase vars are missing, Firebase is not initialized at all, and the deployment stays in frontend-only demo mode.

---

## Security Hygiene

- Do not commit `.env`, `.env.local`, or credential files.
- Never hardcode API keys in source files.
- Rotate any key immediately if it was ever committed publicly.
- Local workspace metadata (`.idx/`, `.modified`) is excluded from version control.

---
## 👨‍💻 Teammates 

Thanks to all these amazing people who made **hearMeout** possible! 💙  

<p align="center">
  <a href="https://github.com/sudoDreamer"><img src="https://github.com/sudoDreamer.png?size=100" width="100" style="border-radius:50%;" alt="Shounak Dutta"/></a>
  <a href="https://github.com/AryannnG"><img src="https://github.com/AryannnG.png?size=100" width="100" style="border-radius:50%;" alt="Aryan Gaikwad"/></a>
  <a href="https://github.com/swanandi22"><img src="https://github.com/swanandi22.png?size=100" width="100" style="border-radius:50%;" alt="Swanandi Nikam"/></a>
  <a href="https://github.com/samikshaphirangi"><img src="https://github.com/samikshaphirangi.png?size=100" width="100" style="border-radius:50%;" alt="Samiksha Phirangi"/></a>
  <a href="https://github.com/NirvedGhose"><img src="https://github.com/NirvedGhose.png?size=100" width="100" style="border-radius:50%;" alt="Nirved Ghose"/></a>
  <a href="https://github.com/sidkm18"><img src="https://github.com/sidkm18.png?size=100" width="100" style="border-radius:50%;" alt="Sidharth Kamath"/></a>
</p>
