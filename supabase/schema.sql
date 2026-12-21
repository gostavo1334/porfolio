-- Portfolio Admin Dashboard — Supabase Postgres & Storage Setup
-- Run this once in the Supabase SQL Editor before enabling SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY.

create table if not exists public.portfolio_content (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- Keep direct public/anon access locked down; server routes use SUPABASE_SERVICE_ROLE_KEY.
alter table public.portfolio_content enable row level security;

-- Create public bucket for uploaded project screenshots (PNG, JPEG, WebP up to 5 MB).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- Allow anyone to view uploaded screenshots while writes remain restricted to service_role.
do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'Public read access for project-images'
  ) then
    create policy "Public read access for project-images"
      on storage.objects
      for select
      using (bucket_id = 'project-images');
  end if;
end $$;
