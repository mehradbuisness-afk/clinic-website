import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Client is created lazily so the route doesn't crash if Supabase env vars
// haven't been added to .env.local yet. Add them when ready:
//   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
//   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) return null;

  if (!_client) {
    _client = createClient(url, key);
  }

  return _client;
}

// SQL to create the appointments table (run once in Supabase SQL editor):
//
// create table public.appointments (
//   id               uuid primary key default gen_random_uuid(),
//   created_at       timestamptz not null default now(),
//   customer_name    text not null,
//   phone            text not null,
//   service          text not null,
//   preferred_date   text not null,
//   appointment_date date,          -- YYYY-MM-DD structured date for availability queries
//   appointment_time text,          -- HH:mm start time (e.g. 14:00)
//   appointment_end_time text,      -- HH:mm end time = start + 1 hour (e.g. 15:00)
//   notes            text,
//   status           text not null default 'pending'
// );
//
// alter table public.appointments enable row level security;
//
// create policy "anon can insert"
//   on public.appointments for insert to anon with check (true);
//
// create policy "anon can select own date/time"
//   on public.appointments for select to anon using (true);
//
// create policy "anon can update"
//   on public.appointments for update to anon using (true) with check (true);
//
// create policy "anon can delete"
//   on public.appointments for delete to anon using (true);
//
// -- If the table already exists, add the new columns:
// alter table public.appointments
//   add column if not exists appointment_date date,
//   add column if not exists appointment_time text,
//   add column if not exists appointment_end_time text;
