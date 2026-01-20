# Noteworthy - Note Selling Platform

A modern platform for selling digital study notes, built with Next.js, Supabase, and Stripe.

## Features

- **Public Store**: Beautiful homepage with note listings
- **Note Details**: Individual pages with descriptions and purchase buttons
- **Admin Dashboard**: Manage notes, view orders, and track sales
- **Secure Payments**: Stripe Checkout integration
- **Instant Downloads**: Signed URLs for secure PDF delivery
- **Responsive Design**: Works on all devices

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **Payments**: Stripe

## Getting Started

### 1. Clone and Install

```bash
cd noteworthy
npm install
```

### 2. Set Up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to the SQL Editor and run the migrations:
   - Run `supabase/migrations/001_initial_schema.sql`
   - Run `supabase/migrations/002_storage_setup.sql`
3. Create an admin user in Authentication > Users
4. Get your project credentials from Settings > API

### 3. Set Up Stripe

1. Create an account at [stripe.com](https://stripe.com)
2. Get your API keys from Developers > API keys
3. Set up webhooks:
   - Endpoint URL: `https://your-domain.com/api/webhooks/stripe`
   - Events to listen: `checkout.session.completed`

### 4. Configure Environment Variables

Create a `.env.local` file:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the store and [http://localhost:3000/admin](http://localhost:3000/admin) for the admin dashboard.

## Project Structure

```
noteworthy/
├── app/
│   ├── page.tsx                    # Home - note listings
│   ├── notes/[id]/page.tsx         # Note detail page
│   ├── checkout/success/page.tsx   # Post-payment download
│   ├── admin/
│   │   ├── page.tsx                # Admin dashboard
│   │   ├── login/page.tsx          # Admin login
│   │   ├── notes/page.tsx          # Notes management
│   │   └── orders/page.tsx         # Orders management
│   └── api/
│       ├── checkout/route.ts       # Create Stripe session
│       ├── webhooks/stripe/route.ts # Handle payment events
│       └── download/[orderId]/route.ts # Secure download
├── components/
│   ├── ui/                         # shadcn components
│   ├── NoteCard.tsx
│   ├── NoteForm.tsx
│   ├── AdminNav.tsx
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts               # Browser client
│   │   └── server.ts               # Server client
│   ├── stripe.ts                   # Stripe config
│   └── types/database.ts           # TypeScript types
└── supabase/
    └── migrations/                 # SQL migrations
```

## Testing Stripe Locally

Use the Stripe CLI to forward webhooks to your local server:

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Use test card numbers:
- Success: `4242 4242 4242 4242`
- Decline: `4000 0000 0000 0002`

## Deployment

1. Deploy to Vercel or similar platform
2. Update `NEXT_PUBLIC_APP_URL` to your production domain
3. Update Stripe webhook endpoint to production URL
4. Ensure all environment variables are set in production

## License

MIT
