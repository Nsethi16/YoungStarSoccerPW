# ⚽ Young Star Soccer (PWA)

A Progressive Web App built with **Next.js + Supabase** — works on any iPad, no Mac or App Store needed.

## Quick Start (From Your iPad)

### Step 1: Create a GitHub Repository
1. Go to [github.com/new](https://github.com/new) and create a repo named `young-star-soccer`
2. Upload all files from the `YoungStarSoccerPWA` folder

### Step 2: Set Up Supabase (Free Database + Auth)
1. Go to [supabase.com](https://supabase.com) → **Start your project** (free)
2. Create a new project — name it `young-star-soccer`
3. Wait for it to spin up (~2 min)
4. Go to **SQL Editor** → click **New Query**
5. Paste the contents of `supabase/schema.sql` → click **Run**
6. Go to **Authentication** → **Providers** → make sure **Email** is enabled
7. Go to **Settings** → **API** → copy your:
   - **Project URL** (e.g., `https://abcdefg.supabase.co`)
   - **anon public key**

### Step 3: Deploy to Vercel (Free Hosting)
1. Go to [vercel.com](https://vercel.com) → sign in with GitHub
2. Click **Import Project** → select your `young-star-soccer` repo
3. In **Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key
4. Click **Deploy** — wait ~2 minutes
5. You'll get a URL like `young-star-soccer.vercel.app`

### Step 4: Install on Your iPad
1. Open Safari on your iPad
2. Go to your Vercel URL
3. Tap the **Share** button (box with arrow)
4. Tap **"Add to Home Screen"**
5. Name it "Young Star Soccer" → tap **Add**
6. Done! It now lives on your home screen like a native app 🎉

---

## Features
- ✅ Parent account setup → child profile creation
- ✅ Structured weekly training plan (practice days / off days / rest)
- ✅ **Guided training mode** with countdown timers & audio coaching
- ✅ Progress tracking with personal record detection & charts
- ✅ Full plan customization (swap drills, reorder, create custom drills)
- ✅ **Dual dashboards** — child (gamified) / parent (analytics)
- ✅ Badges & daily micro-challenges
- ✅ Context-aware motivation quotes
- ✅ Weather awareness with indoor plan auto-swap
- ✅ Wellness tracking (sleep, water, energy, soreness body map)
- ✅ Weekly review with **PDF export**

## Tech Stack
| Tech | Purpose |
|------|---------|
| **Next.js 14** | React framework with App Router |
| **Supabase** | Auth + Postgres database (free tier) |
| **Tailwind CSS** | Styling |
| **Recharts** | Progress & wellness charts |
| **jsPDF** | Weekly report PDF generation |
| **Web Speech API** | Audio coaching cues |
| **Service Worker** | PWA offline support |

## Project Structure
```
src/
├── app/                    # Next.js pages
│   ├── login/             # Parent sign in
│   ├── signup/            # Create account
│   ├── onboarding/        # Child profile setup
│   ├── dashboard/         # Child + Parent dashboards
│   ├── train/             # Weekly plan view + drill swap
│   ├── guided/            # Guided training session
│   ├── progress/          # Charts + personal records
│   ├── badges/            # Trophy shelf + daily challenge
│   ├── wellness/          # Daily check-in + trends
│   ├── review/            # Weekly review + PDF export
│   └── settings/          # Practice schedule + sign out
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks (auth, training, progress, wellness, badges)
├── lib/                   # Services (supabase, drills, audio, weather, pdf, constants)
supabase/
└── schema.sql             # Database schema — run in Supabase SQL Editor
```

## Optional: Weather API
1. Get a free key from [openweathermap.org](https://openweathermap.org/api)
2. Add `NEXT_PUBLIC_WEATHER_API_KEY` in Vercel environment variables
3. Without it, weather features default to "safe for outdoor"

## Development (Optional)
If you want to develop locally (e.g., using GitHub Codespaces):
```bash
npm install
cp .env.local.example .env.local
# Fill in your Supabase credentials in .env.local
npm run dev
```

---
Built with ❤️ for young soccer stars ⚽
