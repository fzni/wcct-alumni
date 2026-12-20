# WCCT Alumni Association

Mobile-first, manageable alumni portal for WCCT Cadet College built with React, Vite, Tailwind CSS, Lucide Icons, SheetJS (`xlsx`), and Supabase.

## Instant Preview (Demo Mode)
Run locally without Supabase credentials—the app automatically loads realistic seed data persisted in `localStorage`:

```bash
npm install
npm run dev
```

In Demo Mode, visit `/admin` and choose **Super Admin**, **Data Manager**, or **Editor** to test role-based approvals, Excel import/export, and content management.

## Connect to Supabase
1. Create a Supabase project and run [`supabase_schema.sql`](./supabase_schema.sql) in the SQL Editor.
2. Copy `.env.example` to `.env` and set:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
3. Create an admin user in Supabase Authentication and insert their `user_id` into `public.admin_roles` (`super_admin`, `editor`, or `data_manager`).
4. Restart `npm run dev` — the app auto-connects to Supabase Auth, PostgreSQL, and Storage.
