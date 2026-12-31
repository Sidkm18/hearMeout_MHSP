# hearMeOut

A student wellbeing app built with Next.js and TypeScript. The public demo lets you try a mood check-in, a short conversation, a journal entry and a counselling calendar without an account.

**[Try the student demo](https://hear-meout-mhsp.vercel.app/demo)** · [Project home](https://hear-meout-mhsp.vercel.app/) · [How the demo works](https://hear-meout-mhsp.vercel.app/about) · [Demo source](src/app/demo/page.tsx)

![Student demo with mood choices and conversation starters](docs/student-demo.jpg)

## Try a day on campus

1. Choose **Tired** and open the journal. The prompt changes with your selection.
2. Save a fictional note, switch to **Booking** and pick a time. Cancel it or switch slots.
3. Open a **Community** thread, then select **Reset demo** to clear your session.

The demo keeps choices in memory. Messages are scripted, bookings never reach a counsellor and refreshing clears your note. Use fictional information. This project does not provide clinical care.

## Run locally

Use Node.js 22 or newer and npm in the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:9002/demo](http://localhost:9002/demo). Run `npm run typecheck` and `npm run build` to check the production app.

## Account features

The demo works without credentials. The separate role dashboards use Firebase Auth and Firestore. Configure the following client settings in an ignored `.env.local` file to enable sign-in.

```dotenv
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Use a dedicated development project with email/password authentication and appropriate access rules. Genkit flows in [src/ai](src/ai) require separate server-side model credentials. Keep secrets out of client variables.

## Team
<p align="center">
  <a href="https://github.com/sudoDreamer"><img src="https://github.com/sudoDreamer.png?size=100" width="100" style="border-radius:50%;" alt="Shounak Dutta"/></a>
  <a href="https://github.com/AryannnG"><img src="https://github.com/AryannnG.png?size=100" width="100" style="border-radius:50%;" alt="Aryan Gaikwad"/></a>
  <a href="https://github.com/swanandi22"><img src="https://github.com/swanandi22.png?size=100" width="100" style="border-radius:50%;" alt="Swanandi Nikam"/></a>
  <a href="https://github.com/samikshaphirangi"><img src="https://github.com/samikshaphirangi.png?size=100" width="100" style="border-radius:50%;" alt="Samiksha Phirangi"/></a>
  <a href="https://github.com/NirvedGhose"><img src="https://github.com/NirvedGhose.png?size=100" width="100" style="border-radius:50%;" alt="Nirved Ghose"/></a>
  <a href="https://github.com/sidkm18"><img src="https://github.com/sidkm18.png?size=100" width="100" style="border-radius:50%;" alt="Sidharth Kamath"/></a>
</p>
