# Lumina Auto

Lumina Auto is a high-conversion, ultra-fast headless E-commerce storefront designed for premium automotive detailing chemistry. Built with Next.js App Router, Tailwind CSS v4, Zustand, Prisma, and Stripe, this platform focuses on absolute minimalism, deep contrast aesthetic, and seamless guest checkouts.

## 🚀 Tech Stack
- **Framework**: Next.js (App Router, React Server Components)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **Database**: PostgreSQL (via Neon)
- **ORM**: Prisma
- **Payments**: Stripe Checkout & Webhooks

## ✨ Features
- **Zero Visual Clutter**: UI designed with a "Tech/Utility Premium" aesthetic, utilizing crisp typography and exact contrast.
- **Dark/Light Mode**: System-aware, flicker-free theme toggling avoiding hydration mismatches.
- **Slide-out Cart Drawer**: Zustand-managed global cart state with responsive animations.
- **Automotive Detailing Focus**: Built specifically to showcase the flagship Lumina Ceramic Spray Coating and Interior Cleaning Kit.
- **Dynamic Before/After Slider**: Interactive visual proof mechanism to demonstrate product effectiveness.
- **Guest Checkout Flow**: Minimized friction with direct-to-Stripe processing (no account creation required).
- **Secure Webhooks**: Fully configured backend to listen to Stripe events, parse shipping addresses, and write securely to a PostgreSQL database via Prisma transactions.

## 📦 Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Create a `.env.local` file in the root directory:
   ```env
   # PostgreSQL Connection
   DATABASE_URL="postgresql://user:password@neon.tech/neondb?sslmode=require"

   # Stripe Keys
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
   STRIPE_SECRET_KEY="sk_test_..."
   STRIPE_WEBHOOK_SECRET="whsec_..."
   ```

3. **Initialize Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```

## 📄 License & Copyright

© 2026 Lumina Auto. All Rights Reserved.

**Авторские права (Copyright)**
Все права защищены. Любое использование, копирование или распространение материалов данного проекта (включая исходный код, дизайн и контент) без предварительного согласия владельца строго запрещено.
