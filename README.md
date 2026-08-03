# CA Fashion & Academy — Luxury Costume Rental & Beauty Academy

A premium full-stack web application for **CA Fashion & Academy** — a luxury costume rental house and professional beauty academy. Customers can browse a curated costume collection, book rentals online with Razorpay payment, and explore makeup, nail-art, and fashion courses. Includes a full admin dashboard for managing costumes and bookings.

## ✨ Features

- **Luxury Costume Collection** — browse curated couture with categories, pricing, and imagery.
- **Online Booking & Payment** — secure rental booking flow powered by **Razorpay** (order creation + payment verification).
- **Admin Dashboard** — manage costumes (add/edit/delete), view and manage bookings, and track payment status.
- **Authentication** — admin login via **NextAuth.js** (Credentials provider, bcrypt-hashed passwords).
- **Cloudinary Integration** — image upload and management.
- **AI Assistant (ChatBot)** — a floating luxury chatbot widget on every page that answers FAQs (pricing, booking, courses, contact, hours, location) and recommends real costumes from the database.
- **Luxury Design** — black & gold cinematic theme, 3D hero (React Three Fiber), framer-motion animations, and a fully responsive layout.

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, framer-motion
- **Database:** SQLite with Prisma ORM
- **Payments:** Razorpay
- **Auth:** NextAuth.js
- **3D Graphics:** React Three Fiber / drei / three
- **Media:** Cloudinary
- **Fonts:** Cinzel (luxury) + Inter

## 📁 Project Structure

```
app/
  api/            # API routes (auth, booking, bookings, costumes, payment, upload)
  admin/          # Admin dashboard pages
  booking/        # Booking page with Razorpay integration
  collection/     # Costume collection page
  costumes/       # Costume detail pages
  services/       # Makeup / nail art class pages
components/
  home/           # Homepage sections (Hero, Collection, Gallery, Footer, etc.)
  admin/          # Admin components
lib/              # Prisma, auth, Razorpay, Cloudinary helpers
prisma/
  schema.prisma   # Database schema
  migrations/     # SQL migrations
public/           # Static assets
scripts/          # Seed & utility scripts
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.18+ (or 20+ recommended)
- npm / yarn / pnpm / bun
- A `.env` file with the required environment variables (see below)

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables (see .env.example or below)
cp .env.example .env   # then fill in values

# 3. Generate Prisma client & run migrations
npx prisma generate
npx prisma migrate dev

# 4. (Optional) Seed the database with costumes & admin user
npm run seed

# 5. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Environment Variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | SQLite database URL (e.g. `file:./dev.db`) |
| `NEXTAUTH_URL` | Base URL of the app (e.g. `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | Secret used to sign NextAuth session tokens |
| `RAZORPAY_KEY_ID` | Razorpay public key |
| `RAZORPAY_KEY_SECRET` | Razorpay secret key |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

## 📜 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
npm run seed      # Seed database (see scripts/seed-costumes.js)
```

## 🤖 Chat Assistant

The built-in chatbot (`components/ChatBot.tsx`) is mounted globally in the root layout and appears as a floating button on every page. It understands questions about:

- Booking & reservations
- Pricing
- Costume categories (bridal, party, traditional, etc.)
- Makeup / nail art / fashion courses
- Contact details, business hours, and location
- Recommends real costumes fetched from `GET /api/costumes`

## 📄 License

© CA Fashion & Academy. All Rights Reserved.
</content>

