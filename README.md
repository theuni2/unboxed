# UNBOXED — Next.js App Router Website

**Tagline:** *Question the box. Step beyond it.*

Youth-led platform and podcast exploring the gender stereotypes and expectations placed on girls and boys.

## Tech Stack
- **Next.js (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** + custom warm editorial design tokens (`app/globals.css`)
- **Next.js Google Fonts** (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono` in `app/layout.tsx`)
- **App Router API Route** (`app/api/teen-voices/route.ts`)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Where to Customize Content
- **Profiles, episodes, handles & copy config:** Edit `data/unboxed.ts`
- **Founder photo:** Add `public/images/grisha.jpg` and replace the portrait placeholder in `components/IntroSection.tsx`
- **Podcast audio:** Add audio files to `public/audio/` and set `audioUrl` in `data/unboxed.ts`
- **New podcast episode:** In `data/unboxed.ts`, copy the existing block in `PODCAST_EPISODES`, paste it **above** the others (newest first), and change the details. Give it a new `number`; `youtubeId` is the part after `watch?v=` in the YouTube link
- **Printable PDFs:** Replace the 4 placeholder PDFs in `public/downloads/`, then set `WORKBOOK_READY` to `true` in `data/unboxed.ts` (until then the section shows "Coming soon")
- **Teen Voices:** set `TEEN_VOICES_READY` to `true` in `data/unboxed.ts` to replace "Coming soon" with the "Share yours" button
- **Anonymous teen voices:** Connect `app/api/teen-voices/route.ts` to your database or moderation queue
