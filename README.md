# SagotKita Reconstruction (starter)

This project replaces the monolithic HTML page with a modular React + Vite structure.

## Local setup
1. Install Node.js (LTS).
2. Copy `.env.example` to `.env` and add your Supabase project URL and publishable/anon key.
3. Run `npm install`.
4. Run `npm run dev`.
5. Run `npm run build` to create the Cloudflare Pages build in `dist`.

## Cloudflare Pages
Build command: `npm run build`
Build output directory: `dist`

## Notes
This is the initial UI/architecture reconstruction. Practice-question workflows, admin content management, timed mock exams, progress analytics, and full security verification remain staged work. Do not commit `.env`.

## SagotKita interface expansion
The existing homepage styling and original visual identity are retained. The expanded frontend includes student dashboard, reviewer library, question bank, practice interface, mock-exam introduction, progress/readiness screens, flashcard preview, study-plan preview, and an admin interface preview.

Important: these are frontend interface previews with sample content. They are not a completed production learning system. Supabase tables, row-level security, administrator authorization, real content CRUD, CSV parsing/validation/import, persistent student progress, timed exam engine, and verified official content must be implemented and tested before launch. The admin preview is deliberately labeled as not yet secured.
