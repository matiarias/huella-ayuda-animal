create type public.app_role as enum ('publisher', 'moderator', 'admin');
create type public.case_status as enum ('draft', 'pending', 'published', 'rejected', 'closed', 'suspended');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 80),
  city text not null default 'San Juan',
  province text not null default 'San Juan',
  role public.app_role not null default 'publisher',
  phone_verified_at timestamptz,
  first_case_approved_at timestamptz,
  blocked_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.aid_cases (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id),
  slug text not null unique,
  title text not null check (char_length(title) between 10 and 120),
  animal_name text,
  species text not null,
  category text not null,
  urgency text not null,
  story text not null check (char_length(story) between 30 and 3000),
  location_label text not null,
  goal_amount integer not null check (goal_amount > 0),
  currency text not null default 'ARS',
  status public.case_status not null default 'draft',
  published_at timestamptz,
  closed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.case_media (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.aid_cases(id) on delete cascade,
  storage_path text not null,
  media_type text not null default 'image',
  visibility text not null default 'public' check (visibility in ('public', 'private')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.funding_destinations (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null unique references public.aid_cases(id) on delete cascade,
  kind text not null default 'alias' check (kind = 'alias'),
  alias text not null,
  account_holder text not null,
  display_consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.case_updates (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.aid_cases(id) on delete cascade,
  author_id uuid not null references public.profiles(id),
  body text not null check (char_length(body) between 5 and 1500),
  update_type text not null default 'progress',
  created_at timestamptz not null default now()
);

create table public.case_reviews (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.aid_cases(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id),
  decision text not null check (decision in ('approved', 'changes_requested', 'rejected', 'suspended', 'restored')),
  notes text,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  case_id uuid not null references public.aid_cases(id),
  reporter_id uuid references public.profiles(id),
  reason text not null,
  details text,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references public.profiles(id),
  action text not null,
  entity_type text not null,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.aid_cases enable row level security;
alter table public.case_media enable row level security;
alter table public.funding_destinations enable row level security;
alter table public.case_updates enable row level security;
alter table public.case_reviews enable row level security;
alter table public.reports enable row level security;
alter table public.audit_logs enable row level security;

create function public.is_moderator() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role in ('moderator', 'admin') and blocked_at is null);
$$;

create policy "published cases are public" on public.aid_cases for select using (status in ('published', 'closed') or author_id = auth.uid() or public.is_moderator());
create policy "authors create cases" on public.aid_cases for insert to authenticated with check (author_id = auth.uid());
create policy "authors update own cases" on public.aid_cases for update to authenticated using (author_id = auth.uid() or public.is_moderator()) with check (author_id = auth.uid() or public.is_moderator());
create policy "media follows case visibility" on public.case_media for select using (visibility = 'public' and exists (select 1 from public.aid_cases c where c.id = case_id and c.status in ('published', 'closed')) or exists (select 1 from public.aid_cases c where c.id = case_id and (c.author_id = auth.uid() or public.is_moderator())));
create policy "authors manage media" on public.case_media for all to authenticated using (exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid())) with check (exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid()));
create policy "public destinations follow case visibility" on public.funding_destinations for select using (exists (select 1 from public.aid_cases c where c.id = case_id and (c.status in ('published', 'closed') or c.author_id = auth.uid() or public.is_moderator())));
create policy "authors manage destinations" on public.funding_destinations for all to authenticated using (exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid())) with check (exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid()));
create policy "updates follow case visibility" on public.case_updates for select using (exists (select 1 from public.aid_cases c where c.id = case_id and (c.status in ('published', 'closed') or c.author_id = auth.uid() or public.is_moderator())));
create policy "authors create updates" on public.case_updates for insert to authenticated with check (author_id = auth.uid() and exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid()));
create policy "profiles expose only safe columns through server views" on public.profiles for select to authenticated using (id = auth.uid() or public.is_moderator());
create policy "users update own profile" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "anyone can report" on public.reports for insert to anon, authenticated with check (true);
create policy "moderators read reports" on public.reports for select to authenticated using (public.is_moderator());
create policy "moderators resolve reports" on public.reports for update to authenticated using (public.is_moderator()) with check (public.is_moderator());
create policy "moderators manage reviews" on public.case_reviews for all to authenticated using (public.is_moderator()) with check (public.is_moderator());
create policy "authors read own reviews" on public.case_reviews for select to authenticated using (public.is_moderator() or exists (select 1 from public.aid_cases c where c.id = case_id and c.author_id = auth.uid()));
create policy "moderators read audit logs" on public.audit_logs for select to authenticated using (public.is_moderator());
create policy "moderators append audit logs" on public.audit_logs for insert to authenticated with check (public.is_moderator() and actor_id = auth.uid());

create index aid_cases_public_feed_idx on public.aid_cases(status, published_at desc);
create index aid_cases_author_idx on public.aid_cases(author_id, created_at desc);
create index reports_queue_idx on public.reports(status, created_at);
