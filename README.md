# UNBOXED — Next.js App Router Website

**Tagline:** *Question the box. Step beyond it.*

Youth-led platform and podcast exploring the gender stereotypes and expectations placed on girls and boys.

## Tech Stack
- **Next.js (App Router)** + **React 19** + **TypeScript**
- **Tailwind CSS v4** + custom warm editorial design tokens (`app/globals.css`)
- **Next.js Google Fonts** (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono` in `app/layout.tsx`)
- **App Router API Routes** (`app/api/teen-voices/route.ts`, `app/api/get-involved/route.ts`)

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
- **Printable PDFs:** Replace the 4 placeholder PDFs in `public/downloads/`
- **Form submissions:** Connect `app/api/teen-voices/route.ts` and `app/api/get-involved/route.ts` to your database or email service (e.g., Resend, Formspree, Supabase)
