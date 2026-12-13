-- Paste this whole file into Supabase > SQL Editor, then press Run (once).

create table public.applications (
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

create policy "anyone can apply" on public.applications
  for insert to anon, authenticated
  with check (status = 'Waiting' and reason is null);

create policy "staff can read" on public.applications
  for select to authenticated using (true);

create policy "staff can update" on public.applications
  for update to authenticated using (true) with check (true);

-- A citizen can see only the one application that matches their tracking code.
create function public.track(p_code text)
returns table (service text, slot timestamptz, status text, reason text)
language sql security definer set search_path = ''
as $$
  select a.service, a.slot, a.status, a.reason
  from public.applications a
  where a.code = upper(p_code);
$$;

grant execute on function public.track(text) to anon, authenticated;

-- Private folder for SAMPLE documents.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('documents', 'documents', false, 5242880,
        array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']);

create policy "anyone can upload sample" on storage.objects
  for insert to anon, authenticated with check (bucket_id = 'documents');

create policy "staff can view sample" on storage.objects
  for select to authenticated using (bucket_id = 'documents');

-- Visit log for the dashboard. Staff only.
create table public.visit_logs (
  id         bigint generated always as identity primary key,
  service    text not null,
  reason     text not null default '',   -- empty means finished in one visit
  wait_hours numeric not null check (wait_hours between 0 and 12),
  visited_at timestamptz not null default now()
);
alter table public.visit_logs enable row level security;
grant select, insert on public.visit_logs to authenticated;
create policy "staff can read visits" on public.visit_logs
  for select to authenticated using (true);
create policy "staff can add visits" on public.visit_logs
  for insert to authenticated with check (true);
