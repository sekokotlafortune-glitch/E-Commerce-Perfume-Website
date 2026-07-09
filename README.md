# PERFUM - Luxury Fragrance E-commerce

A production-quality modern e-commerce platform for a luxury fragrance business.

## Tech Stack
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Backend/Database/Auth**: Supabase
- **Icons**: Lucide React
- **State Management**: Zustand
- **Routing**: React Router
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast

## Features
- **Customer Site**:
  - Premium luxury aesthetic with smooth animations.
  - Full product catalog with filtering and search.
  - Detailed product pages with fragrance notes and longevity info.
  - Persisted shopping cart.
  - Seamless WhatsApp-integrated checkout flow.
- **Admin Dashboard**:
  - Secure login.
  - Order management with status updates.
  - WhatsApp integration to contact customers directly.
  - Product inventory overview.
  - Sales analytics dashboard.

## Setup Instructions

### 1. Supabase Setup
- Create a new project on [Supabase](https://supabase.com).
- Run the SQL provided in `supabase_schema.sql` in the Supabase SQL Editor to create the tables.
- Enable Email/Password Auth in the Authentication settings.

### 2. Environment Variables
- Rename `.env.example` to `.env`.
- Fill in your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- Set `VITE_WHATSAPP_NUMBER` to the business WhatsApp number (include country code, e.g., `27123456789`).

### 3. Installation
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```

## Business Model (v1)
This MVP focuses on lead generation and order placement. Payments are handled offline via WhatsApp communication once availability is confirmed by the business owner.
