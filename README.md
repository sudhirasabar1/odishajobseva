# Odisha Job Seva — starter website

A responsive job portal with public job listings, a Supabase-authenticated admin dashboard, manual posting, and a pending-approval workflow. Scanner findings can be inserted with `source='scanner'` and `status='pending'`; the admin approves them before public display.

## 1. Create Supabase project
1. Create a new project at https://supabase.com/dashboard.
2. Open SQL Editor → New query, paste `supabase/schema.sql`, and run it.
3. Open Project Settings → API. Copy the Project URL and publishable key (or legacy anon key).
4. Paste both into `config.js`. Never use the `service_role` secret in browser code.

## 2. Create admin login
1. In Supabase Authentication → Users, add a user with your email and a strong password (or sign up through a controlled process).
2. Copy that user's UUID.
3. In SQL Editor, run:
   `insert into public.admin_users(user_id) values ('PASTE-USER-UUID-HERE');`
4. Open `admin.html` and sign in.

Do not make public sign-up available for admin accounts. Only add trusted user UUIDs to `admin_users`.

## 3. Run locally
Use VS Code Live Server or any static server. Opening the HTML with `file://` may cause browser issues. The site works as static files.

## 4. Deploy
Upload the files (keeping the `supabase` folder optional for runtime) to GitHub, then import the repository into Netlify. Set the publish directory to the project root. Add a custom domain later if desired.

## 5. Add scanner workflow
Scanner code should only collect public notification metadata from official sources, store it as `pending`, and deduplicate by `source_url`. Do not bypass CAPTCHAs, logins, paywalls, or access restrictions. Review every item before publishing. Keep any Supabase service-role key only in GitHub Actions Secrets, never in frontend files.

## Current starter limitations
- Scanner automation is a separate next step; this bundle includes the database fields and approval dashboard to receive scanner findings.
- The browser uses the Supabase publishable/anon key with Row Level Security. Keep RLS enabled.
- Add privacy, contact, about, terms and correction policy pages before public launch.
