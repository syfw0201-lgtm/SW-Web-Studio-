# SW Web Studio — Complete package

Static HTML/CSS/JavaScript website designed for GitHub Pages.

## Included
- Responsive 3D-inspired landing page
- Portfolio and services sections
- Supabase-connected admin dashboard
- Supabase project URL and browser-safe Publishable key configured
- Database tables, Row Level Security, and portfolio storage already provisioned in the linked Supabase project
- PWA manifest, service worker, and app icons

## Before admin login
Create the manager user in Supabase Authentication, then add the manager email to `public.sw_admin_allowlist` using the SQL in `SETUP-AR.md`.

Never put a service-role or secret key in browser code. See `SETUP-AR.md` for steps.
