# Aesthetic Clinic Booking Platform

A booking platform for an aesthetic clinic: a public marketing site, a customer booking flow, and a role-protected admin dashboard — backed by Supabase with row-level security.

Built with **React + TypeScript + Vite**, **Supabase** (Postgres, Auth, Storage, RLS), and **shadcn/ui**.

## What is inside

### Public site
- Hero, services, promotions, video gallery, contact section with map.
- Service pages with descriptions, benefits, and pricing.
- Booking form: choose a service, a date, and an available time slot.

### Customer area
- Email/password authentication.
- Profile page with personal data.
- Booking history with status (pending, confirmed, completed, cancelled) and payment status (paid, unpaid, refunded).

### Admin dashboard
- **Bookings manager** — review, confirm, complete, or cancel bookings.
- **Services manager** — create, edit, and archive services.
- **Promotions manager** — publish time-limited offers.
- **Time slots manager** — open and close bookable slots.
- **Site media manager** — upload and order gallery media.
- Role-based access through a `user_roles` table, enforced in Postgres policies.

### Database
SQL migrations in `supabase/migrations/` create:

| Table | Purpose |
| --- | --- |
| `profiles` | customer data linked to `auth.users` |
| `services` | service catalogue |
| `bookings` | appointments and payment status |
| `promotions` | marketing offers |
| `available_time_slots` | bookable inventory |
| `user_roles` | admin/customer role assignment |

Every table ships with **row-level security policies**: customers can read and write only their own bookings, while admins are granted explicit policies for each table. Storage policies restrict service-image uploads to admins.

## Tech stack

| Layer | Technology |
| --- | --- |
| UI | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix) |
| Forms | react-hook-form + Zod |
| Data | TanStack Query |
| Backend | Supabase: Postgres, Auth, Storage, RLS |
| Routing | React Router |

## Getting started

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-anon-key
```

Then apply the migrations:

```bash
supabase link --project-ref your-project-ref
supabase db push
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the build |
| `npm run lint` | Lint |

## Project structure

```
src/
  pages/            Index, Services, Auth, Profile, AdminDashboard
  components/
    admin/          bookings, services, promotions, time slots, media managers
    ui/             shadcn/ui primitives
    BookingForm.tsx, Hero.tsx, Services.tsx, VideoGallery.tsx, Contact.tsx, Footer.tsx
  integrations/     Supabase client
supabase/
  migrations/       schema + RLS policies
  config.toml
```

## Notes

- Contact details, the map location, and the brand in this repository are placeholders. Replace them before deploying for a real clinic.
- The UI copy is in Georgian because the product targets the Georgian market; code and documentation are in English.
