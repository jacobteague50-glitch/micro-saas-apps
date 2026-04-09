import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, StyleSheet, TouchableOpacity,
  RefreshControl, Image, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { formatDistanceToNow } from 'date-fns';
import { theme } from '../theme/theme';
import { supabase, WorkoutPost, Group, getGroupFeed, getUserGroups, reactToPost, getSession } from '../services/supabase';

const WORKOUT_EMOJIS: Record<string, string> = {
  'Run': '🏃', 'Gym': '💪', 'Cycling': '🚴', 'Swim': '🏊',
  'HIIT': '🔥', 'Yoga': '🧘', 'Walk': '🚶', 'Workout': '⚡',
};

export default function FeedScreen() {
  const [posts, setPosts] = useState<WorkoutPost[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [activeGroup, setActiveGroup] = useState<Group | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const nav = useNavigation<any>();

  useFocusEffect(useCallback(() => { loadData(); }, []));

  const loadData = async () => {
    const { data: { session } } = await getSession();
    if (!session) return;
    setUserId(session.user.id);

    const userGroups = await getUserGroups(session.user.id);
    setGroups(userGroups);

    const group = activeGroup ?? userGroups[0] ?? null;
    setActiveGroup(group);

    if (group) {
      const feed = await getGroupFeed(group.id, session.user.id);
      setPosts(feed);
    }
    setLoading(false);
    setRefreshing(false);
  };

  const handleGroupChange = async (group: Group) => {
    setActiveGroup(group);
    if (userId) {
      const feed = await getGroupFeed(group.id, userId);
      setPosts(feed);
    }
  };

  const handleReact = async (postId: string) => {
    if (!userId) return;
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    await reactToPost(postId, userId);
    setPosts((prev) => prev.map((p) =>
      p.id === postId ? { ...p, reaction_count: p.reaction_count + 1, user_reacted: true } : p
    ));
  };

  const renderPost = ({ item }: { item: WorkoutPost }) => (
    <View style={styles.postCard}>
      {/* Header */}
      <View style={styles.postHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.profile?.display_name?.[0]?.toUpperCase() ?? '?'}
          </Text>
        </View>
        <View style={styles.postHeaderText}>
          <Text style={styles.postUsername}>{item.profile?.display_name}</Text>
          <Text style={styles.postTime}>
            {WORKOUT_EMOJIS[item.workout_type] ?? '⚡'} {item.workout_type} ·{' '}
            {formatDistanceToNow(new Date(item.created_at), { addSuffix: true })}
          </Text>
        </View>
        <View style={styles.streakBadge}>
          <Text style={styles.streakBadgeText}>
            🔥 {item.profile?.streak_current ?? 0}
          </Text>
        </View>
      </View>

      {/* Photo */}
      <Image
        source={{ uri: item.photo_url }}
        style={styles.photo}
        resizeMode="cover"
      />

      {/* Caption */}
      {item.caption ? (
        <Text style={styles.caption}>{item.caption}</Text>
      ) : null}

      {/* Reactions */}
      <View style={styles.reactRow}>
        <TouchableOpacity
          onPress={() => handleReact(item.id)}
          style={[styles.reactBtn, item.user_reacted && styles.reactBtnActive]}
          disabled={item.user_reacted}
        >
          <Text style={styles.reactEmoji}>🔥</Text>
          <Text style={[styles.reactCount, item.user_reacted && styles.reactCountActive]}>
            {item.reaction_count}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Text style={styles.title}>Burn Circle</Text>
        <TouchableOpacity
          style={styles.addGroupBtn}
          onPress={() => nav.navigate('Groups')}
        >
          <Text style={styles.addGroupText}>Groups</Text>
        </TouchableOpacity>
      </View>

      {/* Group tabs */}
      {groups.length > 0 && (
        <View style={styles.groupTabsWrap}>
          <FlatList
            horizontal
            data={groups}
            keyExtractor={(g) => g.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.groupTabs}
            renderItem={({ item }) => (
              <TouchableOpacity
                onPress={() => handleGroupChange(item)}
                style={[styles.groupTab, activeGroup?.id === item.id && styles.groupTabActive]}
              >
                <Text style={[styles.groupTabText, activeGroup?.id === item.id && styles.groupTabTextActive]}>
                  {item.name}
                </Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Feed */}
      {groups.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyEmoji}>👥</Text>
          <Text style={styles.emptyTitle}>No crews yet</Text>
          <Text style={styles.emptySub}>Create or join a group to see everyone's sweaty proof.</Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={() => nav.navigate('Groups')}>
            <Text style={styles.emptyBtnText}>Find Your Crew</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={posts}
          keyExtractor={(p) => p.id}
          renderItem={renderPost}
          contentContainerStyle={styles.feed}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => { setRefreshing(true); loadData(); }}
              tintColor={theme.colors.primary}
            />
          }
          ListEmptyComponent={
            !loading ? (
              <View style={styles.emptyFeed}>
                <Text style={styles.emptyFeedText}>
                  No posts yet.{'\n'}Be the first to prove your workout! 💪
                </Text>
              </View>
            ) : null
          }
        />
      )}

      {/* Post FAB */}
      <TouchableOpacity style={styles.fab} onPress={() => nav.navigate('PostWorkout')}>
        <Text style={styles.fabText}>+ Post Workout</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: theme.spacing.lg, paddingBottom: theme.spacing.sm },
  title: { color: theme.colors.textPrimary, fontSize: theme.typography.xl, fontWeight: '900' },
  addGroupBtn: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.full, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderWidth: 1, borderColor: theme.colors.border },
  addGroupText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  groupTabsWrap: { paddingBottom: theme.spacing.sm },
  groupTabs: { paddingHorizontal: theme.spacing.lg, gap: theme.spacing.sm },
  groupTab: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
  groupTabActive: { backgroundColor: theme.colors.primary, borderColor: theme.colors.primary },
  groupTabText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  groupTabTextActive: { color: '#fff' },
  feed: { paddingBottom: 100 },
  postCard: { marginBottom: theme.spacing.sm, borderTopWidth: 1, borderBottomWidth: 1, borderColor: theme.colors.border },
  postHeader: { flexDirection: 'row', alignItems: 'center', padding: theme.spacing.md, gap: theme.spacing.sm },
  avatar: { width: 40, height: 40, borderRadius: 20, backgroundColor: theme.colors.primaryDim, alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: theme.colors.primary, fontSize: theme.typography.base, fontWeight: '800' },
  postHeaderText: { flex: 1 },
  postUsername: { color: theme.colors.textPrimary, fontSize: theme.typography.sm, fontWeight: '700' },
  postTime: { color: theme.colors.textDim, fontSize: theme.typography.xs },
  streakBadge: { backgroundColor: theme.colors.fireDim, borderRadius: theme.radius.sm, paddingHorizontal: theme.spacing.sm, paddingVertical: 2 },
  streakBadgeText: { color: theme.colors.fire, fontSize: theme.typography.xs, fontWeight: '700' },
  photo: { width: '100%', aspectRatio: 1 },
  caption: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, padding: theme.spacing.md, paddingBottom: theme.spacing.sm },
  reactRow: { flexDirection: 'row', padding: theme.spacing.md },
  reactBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border },
  reactBtnActive: { backgroundColor: theme.colors.fireDim, borderColor: theme.colors.fire },
  reactEmoji: { fontSize: 18 },
  reactCount: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  reactCountActive: { color: theme.colors.fire },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: theme.spacing.xl },
  emptyEmoji: { fontSize: 56, marginBottom: theme.spacing.md },
  emptyTitle: { color: theme.colors.textPrimary, fontSize: theme.typography.xl, fontWeight: '900', marginBottom: theme.spacing.sm },
  emptySub: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, textAlign: 'center', marginBottom: theme.spacing.xl, lineHeight: 22 },
  emptyBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.full, paddingHorizontal: theme.spacing.xl, paddingVertical: theme.spacing.md },
  emptyBtnText: { color: '#fff', fontSize: theme.typography.base, fontWeight: '800' },
  emptyFeed: { padding: theme.spacing.xl, alignItems: 'center' },
  emptyFeedText: { color: theme.colors.textDim, fontSize: theme.typography.base, textAlign: 'center', lineHeight: 24 },
  fab: { position: 'absolute', bottom: 24, left: theme.spacing.lg, right: theme.spacing.lg, backgroundColor: theme.colors.primary, borderRadius: theme.radius.full, paddingVertical: theme.spacing.md, alignItems: 'center', shadowColor: theme.colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.5, shadowRadius: 12, elevation: 8 },
  fabText: { color: '#fff', fontSize: theme.typography.base, fontWeight: '800' },
});
