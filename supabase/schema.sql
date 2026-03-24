-- Run this in your Supabase SQL editor (Dashboard > SQL Editor > New query)

-- ── Profiles ──────────────────────────────────────────────────────────────────
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text,
  display_name text,
  plan text default 'free',
  mcp_token text unique default gen_random_uuid()::text,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, split_part(new.email, '@', 1));
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── Context Data ──────────────────────────────────────────────────────────────
create table if not exists public.context_data (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  section text not null, -- 'identity', 'goals', 'active', 'stack', 'style'
  content jsonb not null default '{}',
  updated_at timestamptz default now(),
  unique(user_id, section)
);

alter table public.context_data enable row level security;

create policy "Users can manage own context"
  on public.context_data for all
  using (auth.uid() = user_id);

-- ── Goals ─────────────────────────────────────────────────────────────────────
create table if not exists public.goals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  goal text not null,
  priority text default 'P2',
  deadline text,
  progress integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.goals enable row level security;

create policy "Users can manage own goals"
  on public.goals for all
  using (auth.uid() = user_id);

-- ── Connections ───────────────────────────────────────────────────────────────
create table if not exists public.connections (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  service text not null, -- 'calendar', 'github', 'notion', etc.
  enabled boolean default false,
  scope text,
  config jsonb default '{}',
  created_at timestamptz default now(),
  unique(user_id, service)
);

alter table public.connections enable row level security;

create policy "Users can manage own connections"
  on public.connections for all
  using (auth.uid() = user_id);

-- ── Sync Suggestions ─────────────────────────────────────────────────────────
create table if not exists public.sync_suggestions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  title text not null,
  description text,
  section text,
  proposed_content jsonb,
  source_model text,
  approved boolean default false,
  dismissed boolean default false,
  created_at timestamptz default now()
);

alter table public.sync_suggestions enable row level security;

create policy "Users can manage own sync suggestions"
  on public.sync_suggestions for all
  using (auth.uid() = user_id);

create policy "Service can insert sync suggestions"
  on public.sync_suggestions for insert
  with check (true);

-- ── Audit Log ─────────────────────────────────────────────────────────────────
create table if not exists public.audit_log (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users on delete cascade not null,
  model text not null,
  scope text,
  action text not null,
  created_at timestamptz default now()
);

alter table public.audit_log enable row level security;

create policy "Users can view own audit log"
  on public.audit_log for select
  using (auth.uid() = user_id);

-- Service role can insert audit entries (from MCP endpoint)
create policy "Service can insert audit entries"
  on public.audit_log for insert
  with check (true);
