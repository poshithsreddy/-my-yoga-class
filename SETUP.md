# My Yoga Class – Setup Guide

## Step 1: Install Node.js

Download and install **Node.js LTS (v20)** from https://nodejs.org/
- Choose the "LTS" version
- Run the installer, accept all defaults
- Restart your computer after installing

Verify: open a new terminal and run `node --version` (should show v20.x.x)

---

## Step 2: Install project dependencies

Open a terminal in `C:\Users\Shopdeck\Yogawebsite` and run:

```bash
npm install
```

This installs Next.js, Supabase, Stripe, and all other packages (~2 minutes).

---

## Step 3: Set up Supabase (free)

1. Go to https://supabase.com and create a free account
2. Click **New Project** → name it "my-yoga-class" → set a DB password → choose region **Australia East**
3. Wait ~2 min for setup, then go to **Settings → API**
4. Copy **Project URL** and **anon/public key** → save for Step 5
5. Go to **SQL Editor** → paste contents of `supabase/migrations/001_initial.sql` → click **Run**

---

## Step 4: Set up Stripe (free)

1. Go to https://stripe.com/au and create an account (Australian business)
2. In Stripe Dashboard, go to **Products → Add product**:
   - **Group Classes**: AUD $49.00/month recurring → copy Price ID
   - **1-on-1 Starter**: AUD $99.00/month recurring → copy Price ID
   - **1-on-1 Regular**: AUD $179.00/month recurring → copy Price ID
3. Go to **Developers → API Keys** → copy Publishable Key and Secret Key
4. For teacher payouts later: enable **Stripe Connect** (Express accounts)

---

## Step 5: Create .env.local

Copy `.env.local.example` to `.env.local` and fill in your keys:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...   # Set this up after deploying

STRIPE_PRICE_GROUP_MONTHLY=price_...
STRIPE_PRICE_1ON1_STARTER=price_...
STRIPE_PRICE_1ON1_REGULAR=price_...

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## Step 6: Run locally

```bash
npm run dev
```

Visit http://localhost:3000 — your site is running!

---

## Step 7: Deploy to Netlify

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/my-yoga-class.git
   git push -u origin main
   ```

2. In Netlify Dashboard → **Add new site → Import from Git** → connect GitHub repo

3. Build settings (auto-detected from netlify.toml):
   - Build command: `npm run build`
   - Publish directory: `.next`

4. Go to **Site settings → Environment variables** → add all variables from `.env.local`
   (change `NEXT_PUBLIC_APP_URL` to your Netlify URL, e.g. `https://my-yoga-class.netlify.app`)

5. **Install Netlify Next.js plugin**: it's already in netlify.toml — Netlify installs it automatically

6. Click **Deploy site** → done!

---

## Step 8: Set up Stripe Webhook (after deploying)

1. In Stripe Dashboard → **Developers → Webhooks → Add endpoint**
2. URL: `https://YOUR-NETLIFY-URL.netlify.app/api/stripe/webhook`
3. Select events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
4. Copy the **Webhook signing secret** → add to Netlify env as `STRIPE_WEBHOOK_SECRET`
5. Redeploy

---

## Step 9: Register your domain

1. Register `myyogaclass.com.au` at https://www.ventraip.com.au (~AUD $20/year)
   - .com.au requires an Australian ABN
2. In Netlify → **Domain settings → Add custom domain** → enter `myyogaclass.com.au`
3. Follow Netlify's DNS instructions to point the domain

---

## Monthly cost summary at launch

| Service | Cost |
|---------|------|
| Supabase Free | $0/month |
| Netlify Free | $0/month |
| Stripe | 1.75% + $0.30 AUD per transaction |
| Domain | ~$20 AUD/year |
| Google Meet (teacher's own) | $0 |
| **Total** | **~$0/month** |

Upgrade Supabase to Pro ($25/month) when you reach 50,000 users or 500MB DB.

---

## What to do after launch

1. **Onboard real teachers** — create their profiles in Supabase dashboard
2. **Set up Stripe Connect** — so teachers receive payouts automatically
3. **Enable Supabase email auth** — configure email templates in Supabase Dashboard → Auth → Email Templates
4. **Add real teacher photos** — upload to Supabase Storage, update `profile_photo_url`
5. **Google Analytics** — add GA4 to layout.tsx for traffic tracking
6. **Privacy Policy & Terms** — required for Australian businesses (create in `/app/privacy/page.tsx`)
