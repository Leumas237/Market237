-- Market237 MVP schema
-- Run this in the Supabase SQL editor (Project > SQL Editor > New query)

create table if not exists public.ads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  description text not null,
  price numeric not null check (price >= 0),
  category text not null,
  city text not null,
  contact_phone text not null,
  photo_url text,
  created_at timestamptz not null default now()
);

create index if not exists ads_category_idx on public.ads (category);
create index if not exists ads_created_at_idx on public.ads (created_at desc);
create index if not exists ads_user_id_idx on public.ads (user_id);

alter table public.ads enable row level security;

-- Anyone (including anonymous visitors) can browse ads
create policy "Ads are viewable by everyone"
  on public.ads for select
  using (true);

-- Only authenticated users can create ads, and only as themselves
create policy "Users can insert their own ads"
  on public.ads for insert
  with check (auth.uid() = user_id);

-- Users can only edit their own ads
create policy "Users can update their own ads"
  on public.ads for update
  using (auth.uid() = user_id);

-- Users can only delete their own ads
create policy "Users can delete their own ads"
  on public.ads for delete
  using (auth.uid() = user_id);

-- Storage bucket for ad photos (run once)
insert into storage.buckets (id, name, public)
values ('ad-photos', 'ad-photos', true)
on conflict (id) do nothing;

create policy "Ad photos are publicly readable"
  on storage.objects for select
  using (bucket_id = 'ad-photos');

create policy "Authenticated users can upload ad photos"
  on storage.objects for insert
  with check (bucket_id = 'ad-photos' and auth.role() = 'authenticated');

create policy "Users can delete their own ad photos"
  on storage.objects for delete
  using (bucket_id = 'ad-photos' and auth.uid()::text = (storage.foldername(name))[1]);
