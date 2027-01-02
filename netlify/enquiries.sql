create extension if not exists pg_cron;

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  phone text not null default '',
  contact_method text not null,
  service text not null,
  product text not null default '',
  message text not null,
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  lease_id uuid,
  lease_until timestamptz,
  sent_at timestamptz
);

alter table public.enquiries enable row level security;
revoke all on public.enquiries from public, anon, authenticated;
grant select, insert, update, delete on public.enquiries to service_role;
create index if not exists enquiries_pending_idx on public.enquiries (next_attempt_at) where sent_at is null;

create table if not exists public.enquiry_worker_status (
  id boolean primary key default true check (id),
  last_run timestamptz not null
);
alter table public.enquiry_worker_status enable row level security;
revoke all on public.enquiry_worker_status from public, anon, authenticated;

create or replace function public.claim_enquiry()
returns setof public.enquiries
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  insert into public.enquiry_worker_status (id, last_run) values (true, now())
  on conflict (id) do update set last_run = excluded.last_run;
  return query update public.enquiries
  set lease_id = gen_random_uuid(), lease_until = now() + interval '2 minutes', attempts = attempts + 1
  where id = (
    select id from public.enquiries
    where sent_at is null and next_attempt_at <= now()
      and (lease_until is null or lease_until < now())
    order by next_attempt_at, created_at
    for update skip locked
    limit 1
  )
  returning *;
end;
$$;

create or replace function public.finish_enquiry_attempt(enquiry_id uuid, lease_id uuid, sent boolean)
returns void
language sql
security definer
set search_path = public, pg_temp
as $$
  update public.enquiries e
  set sent_at = case when $3 then now() else null end,
      next_attempt_at = case when $3 then e.next_attempt_at else now() + interval '5 minutes' end,
      lease_id = null, lease_until = null
  where e.id = $1 and e.lease_id = $2 and e.sent_at is null;
$$;

create or replace function public.enquiry_health()
returns boolean
language sql
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1 from public.enquiry_worker_status where last_run > now() - interval '5 minutes'
  ) and not exists (
    select 1 from public.enquiries
    where sent_at is null and created_at < now() - interval '15 minutes'
  );
$$;

revoke all on function public.claim_enquiry() from public, anon, authenticated;
revoke all on function public.finish_enquiry_attempt(uuid, uuid, boolean) from public, anon, authenticated;
revoke all on function public.enquiry_health() from public, anon, authenticated;
grant execute on function public.claim_enquiry() to service_role;
grant execute on function public.finish_enquiry_attempt(uuid, uuid, boolean) to service_role;
grant execute on function public.enquiry_health() to service_role;

select cron.schedule('delete-expired-enquiries', '15 2 * * *',
  $$delete from public.enquiries where created_at < now() - interval '90 days'$$);
