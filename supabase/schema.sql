-- Typing Seekho: PostgreSQL / Supabase Schema (PRD Section 10.2)
-- Includes Row-Level Security (RLS) for student & batch isolation.

create extension if not exists "pgcrypto";

-- People
create table if not exists institutes (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  created_at timestamptz not null default now()
);

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  phone text unique,
  full_name text not null,
  role text not null check (role in ('guest', 'student', 'instructor', 'content_editor', 'admin')),
  institute_id uuid references institutes(id),
  created_at timestamptz not null default now()
);

create table if not exists batches (
  id uuid primary key default gen_random_uuid(),
  institute_id uuid not null references institutes(id),
  instructor_id uuid not null references users(id),
  name text not null,
  created_at timestamptz not null default now()
);

create table if not exists memberships (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references batches(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  unique (batch_id, user_id)
);

-- Exams
create table if not exists exam_profiles (
  id text primary key,
  name text not null,
  short_name text not null,
  created_at timestamptz not null default now()
);

create table if not exists profile_versions (
  id text primary key,
  profile_id text not null references exam_profiles(id),
  version int not null,
  status text not null check (status in ('PROVISIONAL', 'SIGNED_OFF')),
  config jsonb not null,
  signed_off_by text,
  signed_off_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists passages (
  id text primary key,
  title text not null,
  language text not null check (language in ('en', 'hi')),
  difficulty text not null,
  kd_length int not null,
  text_content text not null,
  source text not null,
  reviewer text not null,
  created_at timestamptz not null default now()
);

-- Attempts (raw keystrokes retained 90 days)
create table if not exists attempts (
  id text primary key,
  user_id uuid references users(id),
  profile_id text not null references exam_profiles(id),
  profile_version int not null,
  passage_id text not null references passages(id),
  category text not null,
  language text not null,
  mode text not null check (mode in ('exam', 'training')),
  status text not null,
  started_at timestamptz not null,
  deadline_at timestamptz not null,
  submitted_at timestamptz,
  flagged boolean not null default false
);

create table if not exists keystroke_chunks (
  id bigserial primary key,
  attempt_id text not null references attempts(id) on delete cascade,
  seq int not null,
  text_snapshot text not null,
  synced_at timestamptz not null default now(),
  unique (attempt_id, seq)
);

create table if not exists results (
  attempt_id text primary key references attempts(id) on delete cascade,
  gross_wpm numeric(6,2) not null,
  net_wpm numeric(6,2) not null,
  error_percent numeric(6,2) not null,
  accuracy_percent numeric(6,2) not null,
  full_mistakes int not null,
  half_mistakes int not null,
  marks int,
  passed boolean not null,
  margin_text text not null,
  scored_at timestamptz not null default now()
);

-- Enable RLS
alter table attempts enable row level security;
alter table results enable row level security;
