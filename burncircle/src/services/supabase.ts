/**
 * Supabase client + types
 *
 * SETUP:
 * 1. Create a free project at supabase.com
 * 2. Replace SUPABASE_URL and SUPABASE_ANON_KEY below
 * 3. Run the SQL schema in /schema.sql in the Supabase SQL editor
 */

import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SUPABASE_URL = 'https://YOUR_PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR_ANON_KEY';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Profile {
  id: string;
  username: string;
  display_name: string;
  avatar_url?: string;
  streak_current: number;
  streak_longest: number;
  total_posts: number;
  created_at: string;
}

export interface Group {
  id: string;
  name: string;
  invite_code: string;
  created_by: string;
  member_count: number;
  created_at: string;
}

export interface GroupMember {
  group_id: string;
  user_id: string;
  profile: Profile;
  streak_current: number;
  last_post_date: string | null;
}

export interface WorkoutPost {
  id: string;
  user_id: string;
  group_id: string;
  photo_url: string;
  caption: string;
  workout_type: string;
  created_at: string;
  profile: Profile;
  reaction_count: number;
  user_reacted: boolean;
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export const signUpWithEmail = async (email: string, password: string, username: string) => {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) throw error;

  if (data.user) {
    await supabase.from('profiles').insert({
      id: data.user.id,
      username,
      display_name: username,
      streak_current: 0,
      streak_longest: 0,
      total_posts: 0,
    });
  }
  return data;
};

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw error;
  return data;
};

export const signOut = () => supabase.auth.signOut();

export const getSession = () => supabase.auth.getSession();

// ─── Profile ──────────────────────────────────────────────────────────────────

export const getProfile = async (userId: string): Promise<Profile | null> => {
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).single();
  return data;
};

// ─── Groups ───────────────────────────────────────────────────────────────────

export const createGroup = async (name: string, userId: string): Promise<Group> => {
  const inviteCode = Math.random().toString(36).slice(2, 8).toUpperCase();
  const { data, error } = await supabase
    .from('groups')
    .insert({ name, created_by: userId, invite_code: inviteCode })
    .select()
    .single();
  if (error) throw error;

  await supabase.from('group_members').insert({ group_id: data.id, user_id: userId });
  return data;
};

export const joinGroupByCode = async (code: string, userId: string): Promise<Group> => {
  const { data: group, error } = await supabase
    .from('groups')
    .select('*')
    .eq('invite_code', code.toUpperCase())
    .single();
  if (error) throw new Error('Group not found. Check the invite code.');

  const { error: joinErr } = await supabase
    .from('group_members')
    .upsert({ group_id: group.id, user_id: userId });
  if (joinErr) throw joinErr;

  return group;
};

export const getUserGroups = async (userId: string): Promise<Group[]> => {
  const { data, error } = await supabase
    .from('group_members')
    .select('groups(*)')
    .eq('user_id', userId);
  if (error) return [];
  return (data?.map((d: any) => d.groups).filter(Boolean) ?? []) as Group[];
};

export const getGroupMembers = async (groupId: string): Promise<GroupMember[]> => {
  const { data, error } = await supabase
    .from('group_members')
    .select('*, profiles(*)')
    .eq('group_id', groupId);
  if (error) return [];
  return (data ?? []) as unknown as GroupMember[];
};

// ─── Posts ────────────────────────────────────────────────────────────────────

export const uploadWorkoutPhoto = async (
  userId: string,
  uri: string
): Promise<string> => {
  const fileName = `${userId}/${Date.now()}.jpg`;
  const response = await fetch(uri);
  const blob = await response.blob();

  const { error } = await supabase.storage.from('workout-photos').upload(fileName, blob, {
    contentType: 'image/jpeg',
    upsert: false,
  });
  if (error) throw error;

  const { data } = supabase.storage.from('workout-photos').getPublicUrl(fileName);
  return data.publicUrl;
};

export const createPost = async (
  userId: string,
  groupId: string,
  photoUrl: string,
  caption: string,
  workoutType: string
): Promise<WorkoutPost> => {
  const { data, error } = await supabase
    .from('posts')
    .insert({ user_id: userId, group_id: groupId, photo_url: photoUrl, caption, workout_type: workoutType })
    .select('*, profiles(*)')
    .single();
  if (error) throw error;

  // Update streak
  await supabase.rpc('update_user_streak', { p_user_id: userId });
  return data as unknown as WorkoutPost;
};

export const getGroupFeed = async (
  groupId: string,
  userId: string,
  page = 0
): Promise<WorkoutPost[]> => {
  const { data, error } = await supabase
    .from('posts')
    .select('*, profiles(*)')
    .eq('group_id', groupId)
    .order('created_at', { ascending: false })
    .range(page * 20, page * 20 + 19);
  if (error) return [];
  return (data ?? []) as unknown as WorkoutPost[];
};

export const reactToPost = async (postId: string, userId: string) => {
  await supabase.from('reactions').upsert({ post_id: postId, user_id: userId });
};
