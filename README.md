# SimpleField

**The field service management tool built specifically for solo contractors and small crews.**

Built for contractors with 1-10 technicians who find ServiceTitan overkill and expensive.

## 🎯 The Problem

Small contractors (1-10 techs) are massively underserved:
- **ServiceTitan:** $250-500/tech/month + $5K-50K setup
- **Small contractor reality:** $50-150/month max budget
- **2.3M+ contractors** in the US with 1-10 employees

### Real User Quote
> "Paying over $1k a month just for software feels absolutely insane when I'm trying to keep overhead low. That's more than my insurance costs."  
> — Solo electrical contractor making $185k/year

## ✅ The Solution

Simple, transparent, mobile-first field service software:
- **Setup in hours, not months** - Self-serve onboarding
- **$49-99/month** - No hidden fees, no contracts
- **Mobile-first** - Built for techs in the field
- **Just the essentials** - No bloat

## 🚀 Features

### Core
- ✅ **Mobile Dispatch** - Text-based job assignment
- ✅ **Customer CRM** - Basic contact/location history
- ✅ **Quick Invoicing** - On-site payment collection
- ✅ **Simple Scheduling** - Drag-and-drop calendar
- ✅ **Text Reminders** - Automated customer notifications

### Mobile App (React Native)
- View assigned jobs
- Update job status (Start → Complete)
- Add job photos
- Collect customer signatures
- Navigate to job site

## 🏗️ Tech Stack

**Frontend:**
- Next.js 14 (App Router)
- Tailwind CSS + shadcn/ui
- React Query + Zustand

**Backend:**
- Next.js API routes (serverless)
- Supabase (PostgreSQL + Auth + Realtime)

**Mobile:**
- React Native (Expo)

**Integrations:**
- Stripe (payments)
- Twilio (SMS)
- Resend (email)
- Google Maps API

## 📁 Project Structure

```
simplefield/
├── web/                    # Next.js web app
│   ├── app/
│   │   ├── api/           # API routes
│   │   ├── auth/          # Login/signup
│   │   ├── customers/     # Customer management
│   │   ├── jobs/          # Job scheduling
│   │   ├── calendar/      # Calendar view
│   │   └── page.tsx       # Landing page
│   ├── lib/
│   │   └── supabase.ts    # Supabase client + types
│   └── package.json
├── mobile/                # React Native app (TBD)
├── database/
│   └── schema.sql         # Supabase schema
└── README.md
```

## 🛠️ Setup

### 1. Clone and Install
```bash
cd simplefield/web
npm install
```

### 2. Environment Variables
Create `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Database Setup
Run `database/schema.sql` in Supabase SQL Editor.

### 4. Run Dev Server
```bash
npm run dev
```

## 💰 Pricing

| Plan | Price | Features |
|------|-------|----------|
| **Solo** | $49/mo | 1 user, unlimited customers/jobs, 500 SMS |
| **Crew** | $79/mo | 5 techs, unlimited customers/jobs, 1000 SMS |

- No setup fees
- No annual contracts
- All features included

## 📊 Validation Score: 52/60

| Criteria | Score |
|----------|-------|
| Clear Pain Point | 10/10 |
| Large Market | 9/10 |
| Willing to Pay | 9/10 |
| Competitor Weakness | 9/10 |
| Accessible | 8/10 |
| Buildable | 7/10 |
| **TOTAL** | **52/60** |

## 🗺️ Roadmap

### MVP (Week 1-2)
- [x] Auth (Supabase magic links)
- [x] Customer CRUD
- [ ] Job CRUD
- [ ] Basic calendar
- [ ] Mobile app (view jobs, start/complete)
- [ ] SMS notifications

### Phase 2 (Week 3-4)
- [ ] Photo upload
- [ ] Signature capture
- [ ] Invoice generation
- [ ] Stripe payment links
- [ ] Technician management

### Post-MVP
- [ ] Route optimization
- [ ] Recurring jobs
- [ ] Basic reporting
- [ ] QuickBooks integration

## 🤝 Contributing

This is an MVP built for the RMAS (Research-Model-Architect-Build) pipeline.

## 📄 License

MIT

---

*Built with ❤️ for contractors who just want software that works.*