-- ============================================================
-- SweatProof Supabase Schema
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Profiles
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  streak_current int default 0,
  streak_longest int default 0,
  total_posts int default 0,
  last_post_date date,
  created_at timestamptz default now()
);

-- Groups
create table groups (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  invite_code text unique not null,
  created_by uuid references profiles(id),
  created_at timestamptz default now()
);

-- Group members
create table group_members (
  group_id uuid references groups(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  joined_at timestamptz default now(),
  primary key (group_id, user_id)
);

-- Posts
create table posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id) on delete cascade,
  group_id uuid references groups(id) on delete cascade,
  photo_url text not null,
  caption text default '',
  workout_type text default 'Workout',
  created_at timestamptz default now()
);

-- Reactions (fire emoji reactions)
create table reactions (
  post_id uuid references posts(id) on delete cascade,
  user_id uuid references profiles(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (post_id, user_id)
);

-- Storage bucket
insert into storage.buckets (id, name, public) values ('workout-photos', 'workout-photos', true);

-- RLS Policies
alter table profiles enable row level security;
alter table groups enable row level security;
alter table group_members enable row level security;
alter table posts enable row level security;
alter table reactions enable row level security;

create policy "Public profiles" on profiles for select using (true);
create policy "Own profile update" on profiles for update using (auth.uid() = id);
create policy "Own profile insert" on profiles for insert with check (auth.uid() = id);

create policy "View groups" on groups for select using (true);
create policy "Create group" on groups for insert with check (auth.uid() = created_by);

create policy "View members" on group_members for select using (true);
create policy "Join group" on group_members for insert with check (auth.uid() = user_id);
create policy "Leave group" on group_members for delete using (auth.uid() = user_id);

create policy "View posts" on posts for select using (
  exists (select 1 from group_members where group_id = posts.group_id and user_id = auth.uid())
);
create policy "Create post" on posts for insert with check (auth.uid() = user_id);
create policy "Delete own post" on posts for delete using (auth.uid() = user_id);

create policy "View reactions" on reactions for select using (true);
create policy "React to post" on reactions for insert with check (auth.uid() = user_id);
create policy "Remove reaction" on reactions for delete using (auth.uid() = user_id);

-- Streak update function
create or replace function update_user_streak(p_user_id uuid)
returns void language plpgsql security definer as $$
declare
  v_last_date date;
  v_current int;
  v_longest int;
begin
  select last_post_date, streak_current, streak_longest
  into v_last_date, v_current, v_longest
  from profiles where id = p_user_id;

  if v_last_date = current_date then
    -- Already posted today, no change
    return;
  elsif v_last_date = current_date - 1 then
    -- Consecutive day
    v_current := v_current + 1;
  else
    -- Streak broken
    v_current := 1;
  end if;

  v_longest := greatest(v_current, v_longest);

  update profiles set
    streak_current = v_current,
    streak_longest = v_longest,
    last_post_date = current_date,
    total_posts = total_posts + 1
  where id = p_user_id;
end;
$$;
