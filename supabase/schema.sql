-- Young Star Soccer — Supabase Schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL Editor → New Query)

-- Enable Row Level Security
alter default privileges in schema public grant all on tables to postgres, anon, authenticated, service_role;

-- Users (extends Supabase auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  display_name text not null,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

-- Child Profiles
create table public.child_profiles (
  id uuid default gen_random_uuid() primary key,
  parent_user_id uuid references public.profiles(id) on delete cascade not null,
  name text not null,
  age int not null check (age between 5 and 15),
  avatar_name text default 'avatar_default',
  team_name text default '',
  team_practice_days int[] default '{2,4}',
  preferred_position text default 'Forward',
  current_streak int default 0,
  longest_streak int default 0,
  total_sessions_completed int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.child_profiles enable row level security;
create policy "Parents manage own children" on public.child_profiles for all using (auth.uid() = parent_user_id);

-- Training Plans
create table public.training_plans (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  week_start_date date not null,
  days jsonb not null default '[]',
  created_at timestamptz default now()
);
alter table public.training_plans enable row level security;
create policy "Parents manage training plans" on public.training_plans for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Progress Records
create table public.progress_records (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  drill_id text not null,
  drill_name text not null,
  measurable_type text not null,
  value double precision not null,
  is_personal_record boolean default false,
  date timestamptz default now()
);
alter table public.progress_records enable row level security;
create policy "Parents manage progress" on public.progress_records for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Session Logs
create table public.session_logs (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  training_plan_id uuid references public.training_plans(id),
  day_of_week int not null,
  drills_completed int default 0,
  total_drills int default 0,
  duration_minutes int default 0,
  date timestamptz default now(),
  drill_results jsonb default '[]'
);
alter table public.session_logs enable row level security;
create policy "Parents manage session logs" on public.session_logs for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Earned Badges
create table public.earned_badges (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  badge_id text not null,
  earned_at timestamptz default now()
);
alter table public.earned_badges enable row level security;
create policy "Parents manage badges" on public.earned_badges for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Wellness Logs
create table public.wellness_logs (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  date date default current_date,
  sleep_hours double precision default 8,
  water_glasses int default 4,
  energy_level int default 3 check (energy_level between 1 and 5),
  soreness_areas jsonb default '[]',
  notes text,
  unique(child_profile_id, date)
);
alter table public.wellness_logs enable row level security;
create policy "Parents manage wellness" on public.wellness_logs for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Weekly Reviews
create table public.weekly_reviews (
  id uuid default gen_random_uuid() primary key,
  child_profile_id uuid references public.child_profiles(id) on delete cascade not null,
  week_start_date date not null,
  sessions_completed int default 0,
  total_sessions int default 6,
  total_drills_completed int default 0,
  total_minutes_trained int default 0,
  biggest_improvement text,
  personal_records_set int default 0,
  reflection_hard text,
  goals_for_next_week text[] default '{}',
  created_at timestamptz default now()
);
alter table public.weekly_reviews enable row level security;
create policy "Parents manage reviews" on public.weekly_reviews for all
  using (child_profile_id in (select id from public.child_profiles where parent_user_id = auth.uid()));

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, display_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)));
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
