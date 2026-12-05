# Authentication setup

## Flow
Sign in / sign up (email + password) → confirmation email → app. "Forgot password" sends a reset link to `/reset-password`. Google sign-in is hidden until `VITE_GOOGLE_AUTH_ENABLED=true`.

## 1. Supabase URLs and email templates
```
export SUPABASE_ACCESS_TOKEN=...   # https://supabase.com/dashboard/account/tokens
export SUPABASE_PROJECT_REF=uaptmpewtbrfpkyqdurk
export SITE_URL=https://mondressing-seven.vercel.app
python3 scripts/configure-supabase-auth.py
```
This sets Site URL / redirect URLs and the branded templates in `supabase/email-templates/`.

## 2. Sender `noreply@<your-domain>`
Supabase's built-in mailer cannot change the sender and is heavily rate-limited. Use a custom SMTP:
1. Own a domain (note: underscores are invalid in domain names, so `mon_dressing.fr` cannot exist; use e.g. `mon-dressing.fr`, about 8 EUR/year at the registrar).
2. Create a free Resend account (3,000 emails/month), add the domain, add the DNS records (SPF, DKIM) it gives you.
3. Re-run the script with `SMTP_HOST=smtp.resend.com SMTP_PORT=465 SMTP_USER=resend SMTP_PASS=<api key> SMTP_FROM_EMAIL=noreply@mon-dressing.fr`.

## 3. Google sign-in (free)
1. Google Cloud Console → APIs & Services → OAuth consent screen, then Credentials → OAuth client ID (Web).
2. Authorized redirect URI: `https://uaptmpewtbrfpkyqdurk.supabase.co/auth/v1/callback`.
3. Run the script with `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`, then set `VITE_GOOGLE_AUTH_ENABLED=true` in Vercel and redeploy.
