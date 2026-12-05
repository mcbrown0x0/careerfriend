-- CareerFriend core schema
-- Designed for fast /jobs search: one jobs table (internal + external),
-- denormalized company fields on jobs for list cards, and targeted indexes.
-- Apply in Supabase SQL Editor or via: supabase db push

create extension if not exists unaccent;
create extension if not exists pg_trgm;

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------
do $$ begin
  create type public.user_role as enum ('seeker', 'employer', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.org_member_role as enum ('owner', 'recruiter', 'viewer');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.work_arrangement as enum ('remote', 'hybrid', 'onsite');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.employment_type as enum ('full-time', 'part-time', 'contract', 'internship');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.experience_level as enum ('entry', 'junior', 'mid', 'senior');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.job_source as enum ('internal', 'external');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.salary_period as enum ('hour', 'year');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.job_status as enum ('draft', 'active', 'paused', 'closed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.application_status as enum ('submitted', 'reviewed', 'interview', 'offer', 'rejected', 'withdrawn');
exception when duplicate_object then null; end $$;

-- ---------------------------------------------------------------------------
-- Profiles (1:1 with auth.users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.user_role not null default 'seeker',
  full_name text not null default '',
  email text not null default '',
  location text,
  desired_titles text[] not null default '{}',
  desired_pay_per_hour numeric(10,2),
  preferred_work_types public.work_arrangement[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_role_idx on public.profiles (role);

-- ---------------------------------------------------------------------------
-- Employer organizations + membership
-- ---------------------------------------------------------------------------
create table if not exists public.employer_orgs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  industry text,
  size_label text,
  headquarters text,
  about text,
  website text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.employer_members (
  org_id uuid not null references public.employer_orgs (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  role public.org_member_role not null default 'recruiter',
  created_at timestamptz not null default now(),
  primary key (org_id, user_id)
);

create index if not exists employer_members_user_idx on public.employer_members (user_id);

-- ---------------------------------------------------------------------------
-- Companies (public face for job cards; may map 1:1 to an org)
-- ---------------------------------------------------------------------------
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  org_id uuid unique references public.employer_orgs (id) on delete set null,
  name text not null,
  initials text not null,
  color text not null default '#2558AC',
  industry text,
  size_label text,
  headquarters text,
  about text,
  rating numeric(2,1) check (rating is null or (rating >= 0 and rating <= 5)),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists companies_name_trgm_idx on public.companies using gin (name gin_trgm_ops);

-- ---------------------------------------------------------------------------
-- Jobs (internal + external share one table for a single search path)
-- ---------------------------------------------------------------------------
create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies (id) on delete restrict,
  org_id uuid references public.employer_orgs (id) on delete set null,
  source public.job_source not null default 'internal',
  status public.job_status not null default 'draft',

  title text not null,
  summary text not null default '',
  description text[] not null default '{}',
  responsibilities text[] not null default '{}',
  required_qualifications text[] not null default '{}',
  preferred_qualifications text[] not null default '{}',
  benefits text[] not null default '{}',
  keywords text[] not null default '{}',

  work_arrangement public.work_arrangement not null,
  experience_level public.experience_level not null default 'mid',

  location_city text,
  location_state text,
  location_zip text,
  location_display text not null,
  is_remote boolean not null default false,

  salary_min numeric(12,2),
  salary_max numeric(12,2),
  salary_period public.salary_period,
  -- Precomputed for fast pay filters (hourly * 2080)
  salary_min_annual numeric(12,2),
  salary_max_annual numeric(12,2),

  -- Denormalized for card list queries (avoid joins on /jobs)
  company_name text not null,
  company_initials text not null,
  company_color text not null default '#2558AC',
  company_rating numeric(2,1),

  banner_headline text,
  banner_background text,
  banner_foreground text,

  posted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz,
  created_by uuid references public.profiles (id) on delete set null,

  search_vector tsvector,

  constraint jobs_salary_pair_chk check (
    (salary_min is null and salary_max is null and salary_period is null)
    or (salary_min is not null and salary_max is not null and salary_period is not null and salary_min <= salary_max)
  )
);

create index if not exists jobs_active_posted_idx
  on public.jobs (posted_at desc)
  where status = 'active';

create index if not exists jobs_active_arrangement_idx
  on public.jobs (work_arrangement)
  where status = 'active';

create index if not exists jobs_active_level_idx
  on public.jobs (experience_level)
  where status = 'active';

create index if not exists jobs_active_source_idx
  on public.jobs (source)
  where status = 'active';

create index if not exists jobs_active_location_idx
  on public.jobs (location_state, location_city)
  where status = 'active';

create index if not exists jobs_active_salary_idx
  on public.jobs (salary_min_annual, salary_max_annual)
  where status = 'active' and salary_min_annual is not null;

create index if not exists jobs_active_remote_idx
  on public.jobs (is_remote)
  where status = 'active';

create index if not exists jobs_search_vector_idx
  on public.jobs using gin (search_vector);

create index if not exists jobs_title_trgm_idx
  on public.jobs using gin (title gin_trgm_ops);

create index if not exists jobs_company_id_idx on public.jobs (company_id);
create index if not exists jobs_org_id_idx on public.jobs (org_id);

-- Employment types (jobs can have multiple)
create table if not exists public.job_employment_types (
  job_id uuid not null references public.jobs (id) on delete cascade,
  employment_type public.employment_type not null,
  primary key (job_id, employment_type)
);

create index if not exists job_employment_types_type_idx
  on public.job_employment_types (employment_type);

-- External source metadata
create table if not exists public.external_job_sources (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  website text,
  created_at timestamptz not null default now()
);

create table if not exists public.external_job_links (
  job_id uuid primary key references public.jobs (id) on delete cascade,
  source_id uuid not null references public.external_job_sources (id) on delete restrict,
  original_url text not null,
  apply_url text not null,
  last_seen_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Seeker activity
-- ---------------------------------------------------------------------------
create table if not exists public.saved_jobs (
  user_id uuid not null references public.profiles (id) on delete cascade,
  job_id uuid not null references public.jobs (id) on delete cascade,
  saved_at timestamptz not null default now(),
  primary key (user_id, job_id)
);

create index if not exists saved_jobs_job_idx on public.saved_jobs (job_id);

create table if not exists public.hidden_jobs (
  user_id uuid not null references public.profiles (id) on delete cascade,
  job_id uuid not null references public.jobs (id) on delete cascade,
  hidden_at timestamptz not null default now(),
  primary key (user_id, job_id)
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  status public.application_status not null default 'submitted',
  full_name text not null,
  email text not null,
  resume_path text,
  resume_name text,
  cover_letter text,
  submitted_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (job_id, user_id)
);

create index if not exists applications_user_idx on public.applications (user_id, submitted_at desc);
create index if not exists applications_job_idx on public.applications (job_id, submitted_at desc);

-- Opening an external apply link is NOT an application
create table if not exists public.external_apply_clicks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles (id) on delete set null,
  job_id uuid not null references public.jobs (id) on delete cascade,
  clicked_at timestamptz not null default now()
);

create index if not exists external_apply_clicks_job_idx
  on public.external_apply_clicks (job_id, clicked_at desc);

create index if not exists external_apply_clicks_user_idx
  on public.external_apply_clicks (user_id, clicked_at desc);

-- ---------------------------------------------------------------------------
-- Lightweight messaging / notifications
-- ---------------------------------------------------------------------------
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  job_id uuid references public.jobs (id) on delete set null,
  subject text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversation_participants (
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  user_id uuid not null references public.profiles (id) on delete cascade,
  last_read_at timestamptz,
  primary key (conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  sender_id uuid not null references public.profiles (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create index if not exists messages_conversation_idx
  on public.messages (conversation_id, created_at);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  payload jsonb not null default '{}'::jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists notifications_user_unread_idx
  on public.notifications (user_id, created_at desc)
  where read_at is null;

-- ---------------------------------------------------------------------------
-- Helpers: keep denormalized company fields + annual salary in sync
-- ---------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute function public.set_updated_at();

drop trigger if exists employer_orgs_set_updated_at on public.employer_orgs;
create trigger employer_orgs_set_updated_at
before update on public.employer_orgs
for each row execute function public.set_updated_at();

drop trigger if exists companies_set_updated_at on public.companies;
create trigger companies_set_updated_at
before update on public.companies
for each row execute function public.set_updated_at();

drop trigger if exists jobs_set_updated_at on public.jobs;
create trigger jobs_set_updated_at
before update on public.jobs
for each row execute function public.set_updated_at();

drop trigger if exists applications_set_updated_at on public.applications;
create trigger applications_set_updated_at
before update on public.applications
for each row execute function public.set_updated_at();

create or replace function public.jobs_before_write()
returns trigger
language plpgsql
as $$
declare
  c public.companies%rowtype;
begin
  select * into c from public.companies where id = new.company_id;
  if not found then
    raise exception 'company_id % not found', new.company_id;
  end if;

  new.company_name := c.name;
  new.company_initials := c.initials;
  new.company_color := c.color;
  new.company_rating := c.rating;
  new.is_remote := (new.work_arrangement = 'remote');

  if new.salary_min is not null and new.salary_period is not null then
    if new.salary_period = 'hour' then
      new.salary_min_annual := new.salary_min * 2080;
      new.salary_max_annual := new.salary_max * 2080;
    else
      new.salary_min_annual := new.salary_min;
      new.salary_max_annual := new.salary_max;
    end if;
  else
    new.salary_min_annual := null;
    new.salary_max_annual := null;
  end if;

  if new.status = 'active' and new.published_at is null then
    new.published_at := now();
  end if;

  new.search_vector :=
    setweight(to_tsvector('english', coalesce(new.title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.company_name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(new.summary, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(array_to_string(new.keywords, ' '), '')), 'B');

  return new;
end;
$$;

drop trigger if exists jobs_before_write on public.jobs;
create trigger jobs_before_write
before insert or update of
  company_id, work_arrangement, salary_min, salary_max, salary_period, status,
  title, summary, keywords, company_name
on public.jobs
for each row execute function public.jobs_before_write();

-- When a company changes, refresh denormalized fields on its jobs
create or replace function public.sync_jobs_company_fields()
returns trigger
language plpgsql
as $$
begin
  update public.jobs
  set
    company_name = new.name,
    company_initials = new.initials,
    company_color = new.color,
    company_rating = new.rating,
    updated_at = now()
  where company_id = new.id;
  return new;
end;
$$;

drop trigger if exists companies_sync_jobs on public.companies;
create trigger companies_sync_jobs
after update of name, initials, color, rating
on public.companies
for each row execute function public.sync_jobs_company_fields();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'seeker')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Card-friendly view (single query for /jobs list)
-- ---------------------------------------------------------------------------
create or replace view public.job_cards
with (security_invoker = true)
as
select
  j.id,
  j.title,
  j.summary,
  j.source,
  j.status,
  j.work_arrangement,
  j.experience_level,
  j.location_display,
  j.is_remote,
  j.salary_min,
  j.salary_max,
  j.salary_period,
  j.salary_min_annual,
  j.salary_max_annual,
  j.company_id,
  j.company_name,
  j.company_initials,
  j.company_color,
  j.company_rating,
  j.banner_headline,
  j.banner_background,
  j.banner_foreground,
  j.posted_at,
  j.updated_at,
  coalesce(
    (
      select array_agg(t.employment_type order by t.employment_type)
      from public.job_employment_types t
      where t.job_id = j.id
    ),
    '{}'::public.employment_type[]
  ) as employment_types
from public.jobs j
where j.status = 'active';

-- ---------------------------------------------------------------------------
-- Row Level Security helpers (security definer avoids employer_members recursion)
-- ---------------------------------------------------------------------------
create or replace function public.is_org_member(
  p_org_id uuid,
  p_roles public.org_member_role[] default null
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.employer_members m
    where m.org_id = p_org_id
      and m.user_id = auth.uid()
      and (p_roles is null or m.role = any (p_roles))
  );
$$;

revoke all on function public.is_org_member(uuid, public.org_member_role[]) from public;
grant execute on function public.is_org_member(uuid, public.org_member_role[]) to authenticated, anon;

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.employer_orgs enable row level security;
alter table public.employer_members enable row level security;
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.job_employment_types enable row level security;
alter table public.external_job_sources enable row level security;
alter table public.external_job_links enable row level security;
alter table public.saved_jobs enable row level security;
alter table public.hidden_jobs enable row level security;
alter table public.applications enable row level security;
alter table public.external_apply_clicks enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;
alter table public.notifications enable row level security;

-- Profiles
drop policy if exists "profiles_select_own_or_public" on public.profiles;
create policy "profiles_select_own_or_public"
on public.profiles for select
using (true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
on public.profiles for update
using (auth.uid() = id)
with check (auth.uid() = id);

-- Companies / jobs: public read of active listings
drop policy if exists "companies_public_read" on public.companies;
create policy "companies_public_read"
on public.companies for select
using (true);

drop policy if exists "jobs_public_read_active" on public.jobs;
create policy "jobs_public_read_active"
on public.jobs for select
using (
  status = 'active'
  or (org_id is not null and public.is_org_member(org_id))
);

drop policy if exists "job_employment_types_public_read" on public.job_employment_types;
create policy "job_employment_types_public_read"
on public.job_employment_types for select
using (
  exists (
    select 1 from public.jobs j
    where j.id = job_id
      and (
        j.status = 'active'
        or (j.org_id is not null and public.is_org_member(j.org_id))
      )
  )
);

drop policy if exists "external_sources_public_read" on public.external_job_sources;
create policy "external_sources_public_read"
on public.external_job_sources for select using (true);

drop policy if exists "external_links_public_read" on public.external_job_links;
create policy "external_links_public_read"
on public.external_job_links for select
using (
  exists (select 1 from public.jobs j where j.id = job_id and j.status = 'active')
);

-- Employer write access
drop policy if exists "employer_orgs_member_read" on public.employer_orgs;
create policy "employer_orgs_member_read"
on public.employer_orgs for select
using (public.is_org_member(id));

drop policy if exists "employer_members_self_read" on public.employer_members;
create policy "employer_members_self_read"
on public.employer_members for select
using (
  user_id = auth.uid()
  or public.is_org_member(
    org_id,
    array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
  )
);

drop policy if exists "jobs_employer_insert" on public.jobs;
create policy "jobs_employer_insert"
on public.jobs for insert
with check (
  org_id is not null
  and public.is_org_member(
    org_id,
    array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
  )
);

drop policy if exists "jobs_employer_update" on public.jobs;
create policy "jobs_employer_update"
on public.jobs for update
using (
  org_id is not null
  and public.is_org_member(
    org_id,
    array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
  )
)
with check (
  org_id is not null
  and public.is_org_member(
    org_id,
    array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
  )
);

drop policy if exists "job_employment_types_employer_write" on public.job_employment_types;
create policy "job_employment_types_employer_write"
on public.job_employment_types for all
using (
  exists (
    select 1 from public.jobs j
    where j.id = job_id
      and j.org_id is not null
      and public.is_org_member(
        j.org_id,
        array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
      )
  )
)
with check (
  exists (
    select 1 from public.jobs j
    where j.id = job_id
      and j.org_id is not null
      and public.is_org_member(
        j.org_id,
        array['owner'::public.org_member_role, 'recruiter'::public.org_member_role]
      )
  )
);

-- Seeker private tables
drop policy if exists "saved_jobs_own" on public.saved_jobs;
create policy "saved_jobs_own"
on public.saved_jobs for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "hidden_jobs_own" on public.hidden_jobs;
create policy "hidden_jobs_own"
on public.hidden_jobs for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "applications_own_read" on public.applications;
create policy "applications_own_read"
on public.applications for select
using (
  auth.uid() = user_id
  or exists (
    select 1 from public.jobs j
    where j.id = applications.job_id
      and j.org_id is not null
      and public.is_org_member(j.org_id)
  )
);

drop policy if exists "applications_own_insert" on public.applications;
create policy "applications_own_insert"
on public.applications for insert
with check (auth.uid() = user_id);

drop policy if exists "external_clicks_insert" on public.external_apply_clicks;
create policy "external_clicks_insert"
on public.external_apply_clicks for insert
with check (auth.uid() = user_id or user_id is null);

drop policy if exists "external_clicks_own_read" on public.external_apply_clicks;
create policy "external_clicks_own_read"
on public.external_apply_clicks for select
using (auth.uid() = user_id);

drop policy if exists "notifications_own" on public.notifications;
create policy "notifications_own"
on public.notifications for all
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "conversation_participants_own" on public.conversation_participants;
create policy "conversation_participants_own"
on public.conversation_participants for select
using (auth.uid() = user_id);

drop policy if exists "messages_participant_read" on public.messages;
create policy "messages_participant_read"
on public.messages for select
using (
  exists (
    select 1 from public.conversation_participants p
    where p.conversation_id = messages.conversation_id and p.user_id = auth.uid()
  )
);

drop policy if exists "messages_participant_insert" on public.messages;
create policy "messages_participant_insert"
on public.messages for insert
with check (
  auth.uid() = sender_id
  and exists (
    select 1 from public.conversation_participants p
    where p.conversation_id = conversation_id and p.user_id = auth.uid()
  )
);

drop policy if exists "conversations_participant_read" on public.conversations;
create policy "conversations_participant_read"
on public.conversations for select
using (
  exists (
    select 1 from public.conversation_participants p
    where p.conversation_id = id and p.user_id = auth.uid()
  )
);
