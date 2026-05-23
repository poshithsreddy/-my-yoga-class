-- ============================================================
-- My Yoga Class – Initial Database Schema
-- Run this in Supabase Dashboard → SQL Editor
-- ============================================================

-- Profiles (one per auth.users row)
create table if not exists public.profiles (
  id          uuid references auth.users(id) on delete cascade primary key,
  email       text not null,
  full_name   text,
  avatar_url  text,
  role        text not null default 'student' check (role in ('student', 'teacher', 'admin')),
  phone       text,
  location    text,
  created_at  timestamptz default now(),
  updated_at  timestamptz default now()
);

-- Auto-create profile on new user signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data ->> 'full_name');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Teachers (extends profiles)
create table if not exists public.teachers (
  id                uuid references public.profiles(id) on delete cascade primary key,
  bio               text,
  specialties       text[]   default '{}',
  experience_years  integer,
  rating            decimal(3,2) default 0,
  review_count      integer      default 0,
  meet_link         text,                    -- Google Meet link for their sessions
  is_verified       boolean      default false,
  is_active         boolean      default true,
  stripe_account_id text,                    -- Stripe Connect account ID
  languages         text[]   default '{"English"}',
  certifications    text[],
  profile_photo_url text,
  timezone          text     default 'Australia/Sydney',
  created_at        timestamptz default now()
);

-- Bookings
create table if not exists public.bookings (
  id                        uuid default gen_random_uuid() primary key,
  student_id                uuid references public.profiles(id)  on delete cascade,
  teacher_id                uuid references public.teachers(id)  on delete cascade,
  session_type              text not null check (session_type in ('group','one_on_one','free_trial')),
  status                    text default 'pending' check (status in ('pending','confirmed','completed','cancelled','no_show')),
  scheduled_at              timestamptz not null,
  duration_minutes          integer default 60,
  meet_link                 text,
  notes                     text,
  price_aud                 decimal(10,2) default 0,
  stripe_payment_intent_id  text,
  created_at                timestamptz default now(),
  updated_at                timestamptz default now()
);

-- Subscriptions
create table if not exists public.subscriptions (
  id                        uuid default gen_random_uuid() primary key,
  student_id                uuid references public.profiles(id) on delete cascade,
  plan                      text not null check (plan in ('group_monthly','one_on_one_starter','one_on_one_regular')),
  status                    text default 'active' check (status in ('active','cancelled','past_due','trialing')),
  stripe_subscription_id    text unique,
  stripe_customer_id        text,
  current_period_start      timestamptz,
  current_period_end        timestamptz,
  sessions_remaining        integer,
  created_at                timestamptz default now(),
  updated_at                timestamptz default now()
);

-- Reviews
create table if not exists public.reviews (
  id          uuid default gen_random_uuid() primary key,
  student_id  uuid references public.profiles(id)  on delete cascade,
  teacher_id  uuid references public.teachers(id)  on delete cascade,
  booking_id  uuid references public.bookings(id)  on delete set null,
  rating      integer not null check (rating between 1 and 5),
  comment     text,
  is_public   boolean default true,
  created_at  timestamptz default now()
);

-- Free trial tracking (one per student)
create table if not exists public.free_trials (
  id          uuid default gen_random_uuid() primary key,
  student_id  uuid references public.profiles(id) on delete cascade unique,
  used_at     timestamptz,
  booking_id  uuid references public.bookings(id) on delete set null,
  created_at  timestamptz default now()
);

-- ============================================================
-- Row Level Security
-- ============================================================

alter table public.profiles      enable row level security;
alter table public.teachers      enable row level security;
alter table public.bookings      enable row level security;
alter table public.subscriptions enable row level security;
alter table public.reviews       enable row level security;
alter table public.free_trials   enable row level security;

-- profiles: users read their own; everyone reads teachers
create policy "Users can view their own profile"
  on public.profiles for select using (auth.uid() = id);

create policy "Teacher profiles are public"
  on public.profiles for select
  using (exists (select 1 from public.teachers t where t.id = id));

create policy "Users can update their own profile"
  on public.profiles for update using (auth.uid() = id);

-- teachers: public read
create policy "Teachers are publicly visible"
  on public.teachers for select using (is_active = true);

create policy "Teachers can update their own record"
  on public.teachers for update using (auth.uid() = id);

-- bookings: students see their own; teachers see sessions they're in
create policy "Students see their bookings"
  on public.bookings for select using (auth.uid() = student_id);

create policy "Teachers see their bookings"
  on public.bookings for select using (auth.uid() = teacher_id);

create policy "Students can create bookings"
  on public.bookings for insert with check (auth.uid() = student_id);

create policy "Students can cancel their bookings"
  on public.bookings for update using (auth.uid() = student_id);

-- subscriptions
create policy "Students see their subscriptions"
  on public.subscriptions for select using (auth.uid() = student_id);

-- reviews: public read
create policy "Reviews are public"
  on public.reviews for select using (is_public = true);

create policy "Students can write reviews for their bookings"
  on public.reviews for insert
  with check (
    auth.uid() = student_id
    and exists (
      select 1 from public.bookings b
      where b.id = booking_id
      and b.student_id = auth.uid()
      and b.status = 'completed'
    )
  );

-- free trials
create policy "Students see their own trial record"
  on public.free_trials for select using (auth.uid() = student_id);

-- ============================================================
-- Helpful view: teacher public profiles
-- ============================================================
create or replace view public.teacher_profiles as
select
  t.id,
  p.full_name,
  p.avatar_url,
  t.bio,
  t.specialties,
  t.experience_years,
  t.rating,
  t.review_count,
  t.languages,
  t.certifications,
  t.profile_photo_url,
  t.timezone,
  t.is_verified
from public.teachers t
join public.profiles p on p.id = t.id
where t.is_active = true;
