# SagotKita

SagotKita is a React + Vite educational platform interface for Philippine LET preparation.

## Local setup
1. Install Node.js (LTS).
2. Copy `.env.example` to `.env` and add the Supabase project URL and publishable/anon key.
3. Run `npm install`.
4. Run `npm run dev`.
5. Run `npm run build` to create the Cloudflare Pages build in `dist`.

## Cloudflare Pages
- Build command: `npm run build`
- Build output directory: `dist`

## Unified student interface
Guests and logged-in students use the same learning interface and navigation:
- Dashboard
- Reviewer Library
- Question Bank
- Practice Tests
- Mock Examination
- Flashcards
- Study Plan
- My Progress

The top bar contains the SagotKita brand and account actions only. The dashboard provides a learning overview, subject shortcuts, recommended reviewer lessons, quick practice, a study tip, and recent activity. Repeated homepage navigation menus and public-facing admin links have been removed.

## Important implementation status
This package finalizes the frontend navigation and dashboard layout. Some content is still sample/preview content. Guest progress storage, Supabase progress synchronization, guest-to-account migration/merge prompts, full reviewer content, real question management, CSV import, secure administrator authorization, and the full timed examination engine still require implementation and testing. The admin preview is not exposed in the student navigation and must not be used for real administration until role checks and Row Level Security are configured.

Do not commit `.env` or expose Supabase service-role keys in the browser.
