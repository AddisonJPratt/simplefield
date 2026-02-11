# SimpleField Deployment (HTTPS)

## Goal
Deploy SimpleField web app to production with HTTPS so demos are secure and externally shareable.

## 1) Prerequisites
- Vercel account connected to GitHub
- Supabase project created with `database/schema.sql` applied
- Stripe + Twilio keys ready

## 2) Configure Environment Variables in Vercel
Set these in Project Settings → Environment Variables:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN`
- `TWILIO_FROM_NUMBER`
- `NEXT_PUBLIC_APP_URL` (set to your production domain)

## 3) Deploy
From `agents/projects/simplefield/web`:
```bash
npm install
npm run build
# then deploy via Vercel Git integration (recommended)
```

## 4) Post-deploy checks
- Landing page loads over HTTPS
- `/demo` works
- `/auth/login` and `/auth/signup` render
- API routes return expected auth errors (401 without session)

## 5) Secure-domain outcome
Once deployed on Vercel/custom domain, browser "Not Secure" warning is resolved via valid TLS certificate.
