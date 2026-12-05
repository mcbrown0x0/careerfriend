-- Fix infinite recursion in employer_members RLS by using a security-definer helper.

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
