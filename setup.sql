-- Paste this WHOLE file into Supabase > SQL Editor, then press Run.
-- It is safe to run again if something went wrong the first time.

-- ========== 1. Applications ==========
create table if not exists public.applications (
  id        bigint generated always as identity primary key,
  code      text unique not null,
  service   text not null,
  slot      timestamptz not null,
  file_path text,
  status    text not null default 'Waiting'
            check (status in ('Waiting', 'Confirmed', 'Fix this first')),
  reason    text
);

-- Row-level security: nobody can do anything unless a rule below allows it.
alter table public.applications enable row level security;

grant insert on public.applications to anon, authenticated;
grant select, update on public.applications to authenticated;

drop policy if exists "anyone can apply" on public.applications;
create policy "anyone can apply" on public.applications
  for insert to anon, authenticated
  with check (status = 'Waiting' and reason is null);

drop policy if exists "staff can read" on public.applications;
create policy "staff can read" on public.applications
  for select to authenticated using (true);

drop policy if exists "staff can update" on public.applications;
create policy "staff can update" on public.applications
  for update to authenticated using (true) with check (true);

-- A citizen can see only the one application that matches their tracking code.
create or replace function public.track(p_code text)
returns table (service text, slot timestamptz, status text, reason text)
language sql security definer set search_path = ''
as $$
  select a.service, a.slot, a.status, a.reason
  from public.applications a
  where a.code = upper(p_code);
$$;

grant execute on function public.track(text) to anon, authenticated;

-- ========== 2. Private folder for SAMPLE documents ==========
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documents', 'documents', false, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

drop policy if exists "anyone can upload sample" on storage.objects;
create policy "anyone can upload sample" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'documents');

drop policy if exists "staff can view sample" on storage.objects;
create policy "staff can view sample" on storage.objects
  for select to authenticated using (bucket_id = 'documents');

-- ========== 3. Visit log (staff) and "I was turned away" reports ==========
create table if not exists public.visit_logs (
  id         bigint generated always as identity primary key,
  service    text not null,
  reason     text not null default '',   -- empty means finished in one visit
  wait_hours numeric not null check (wait_hours between 0 and 12),
  visited_at timestamptz not null default now()
);
alter table public.visit_logs add column if not exists source text not null default 'staff';
alter table public.visit_logs enable row level security;
grant select, insert on public.visit_logs to authenticated;
grant insert on public.visit_logs to anon;

drop policy if exists "staff can read visits" on public.visit_logs;
create policy "staff can read visits" on public.visit_logs
  for select to authenticated using (true);

drop policy if exists "staff can add visits" on public.visit_logs;
create policy "staff can add visits" on public.visit_logs
  for insert to authenticated with check (true);

-- The public may only ADD a citizen report with a reason from our list.
-- They cannot read, change or delete anything, and cannot type free text.
drop policy if exists "citizens can report" on public.visit_logs;
create policy "citizens can report" on public.visit_logs
  for insert to anon
  with check (
    source = 'citizen'
    and service in ('new', 'renewal', 'modification')
    and reason in ('Missing document', 'Wrong or old document',
                   'System down', 'Staff unavailable', 'Other')
  );

-- ========== 4. Centre status notice (one row only) ==========
create table if not exists public.centre_status (
  id         int primary key check (id = 1),
  status     text not null default 'Open as normal'
             check (status in ('Open as normal', 'System down', 'Closed today', 'Long waiting time')),
  message    text not null default '' check (char_length(message) <= 120),
  updated_at timestamptz not null default now()
);
insert into public.centre_status (id) values (1) on conflict (id) do nothing;
alter table public.centre_status enable row level security;
grant select on public.centre_status to anon, authenticated;
grant update on public.centre_status to authenticated;

drop policy if exists "anyone can read status" on public.centre_status;
create policy "anyone can read status" on public.centre_status
  for select to anon, authenticated using (true);

drop policy if exists "staff can set status" on public.centre_status;
create policy "staff can set status" on public.centre_status
  for update to authenticated using (true) with check (true);
