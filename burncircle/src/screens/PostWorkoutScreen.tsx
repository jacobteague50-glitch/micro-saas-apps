import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ScrollView, Image, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme/theme';
import { supabase, getSession, getUserGroups, uploadWorkoutPhoto, createPost, Group } from '../services/supabase';

const WORKOUT_TYPES = ['Run', 'Gym', 'Cycling', 'Swim', 'HIIT', 'Yoga', 'Walk', 'Workout'];
const WORKOUT_EMOJIS: Record<string, string> = {
  'Run': '🏃', 'Gym': '💪', 'Cycling': '🚴', 'Swim': '🏊',
  'HIIT': '🔥', 'Yoga': '🧘', 'Walk': '🚶', 'Workout': '⚡',
};

export default function PostWorkoutScreen() {
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [workoutType, setWorkoutType] = useState('Workout');
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const nav = useNavigation<any>();

  React.useEffect(() => {
    loadGroups();
  }, []);

  const loadGroups = async () => {
    const { data: { session } } = await getSession();
    if (session) {
      const g = await getUserGroups(session.user.id);
      setGroups(g);
      if (g.length > 0) setSelectedGroupId(g[0].id);
    }
  };

  const pickPhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const pickFromLibrary = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      allowsEditing: true,
      aspect: [1, 1],
    });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  };

  const handlePost = async () => {
    if (!photoUri || !selectedGroupId) {
      Alert.alert('Missing info', 'Add a photo and select a group.');
      return;
    }

    setLoading(true);
    try {
      const { data: { session } } = await getSession();
      if (!session) throw new Error('Not signed in');

      const photoUrl = await uploadWorkoutPhoto(session.user.id, photoUri);
      await createPost(session.user.id, selectedGroupId, photoUrl, caption, workoutType);

      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      nav.goBack();
    } catch (e: any) {
      Alert.alert('Post failed', e.message ?? 'Try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

          <Text style={styles.title}>Post Your Proof 💦</Text>

          {/* Photo */}
          {photoUri ? (
            <TouchableOpacity onPress={pickPhoto} style={styles.photoPreview}>
              <Image source={{ uri: photoUri }} style={styles.photo} />
              <View style={styles.changePhotoOverlay}>
                <Text style={styles.changePhotoText}>Tap to retake</Text>
              </View>
            </TouchableOpacity>
          ) : (
            <View style={styles.photoPickerRow}>
              <TouchableOpacity style={[styles.photoBtn, styles.photoBtnPrimary]} onPress={pickPhoto}>
                <Text style={styles.photoBtnEmoji}>📷</Text>
                <Text style={styles.photoBtnText}>Camera</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.photoBtn} onPress={pickFromLibrary}>
                <Text style={styles.photoBtnEmoji}>🖼️</Text>
                <Text style={styles.photoBtnText}>Library</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Workout type */}
          <Text style={styles.label}>Workout Type</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeScroll}>
            <View style={styles.typeRow}>
              {WORKOUT_TYPES.map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => setWorkoutType(t)}
                  style={[styles.typeChip, workoutType === t && styles.typeChipActive]}
                >
                  <Text style={styles.typeEmoji}>{WORKOUT_EMOJIS[t]}</Text>
                  <Text style={[styles.typeText, workoutType === t && styles.typeTextActive]}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Caption */}
          <Text style={styles.label}>Caption (optional)</Text>
          <TextInput
            style={styles.captionInput}
            value={caption}
            onChangeText={setCaption}
            placeholder="What did you crush today?"
            placeholderTextColor={theme.colors.textDim}
            multiline
            maxLength={200}
          />

          {/* Group selector */}
          {groups.length > 1 && (
            <>
              <Text style={styles.label}>Post to</Text>
              <View style={styles.groupRow}>
                {groups.map((g) => (
                  <TouchableOpacity
                    key={g.id}
                    onPress={() => setSelectedGroupId(g.id)}
                    style={[styles.groupChip, selectedGroupId === g.id && styles.groupChipActive]}
                  >
                    <Text style={[styles.groupChipText, selectedGroupId === g.id && styles.groupChipTextActive]}>
                      {g.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          {/* Post button */}
          <TouchableOpacity
            style={[styles.postBtn, (!photoUri || loading) && styles.postBtnDisabled]}
            onPress={handlePost}
            disabled={!photoUri || loading}
          >
            <Text style={styles.postBtnText}>
              {loading ? 'Posting...' : 'Post My Proof 🔥'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => nav.goBack()} style={styles.cancelBtn}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  flex: { flex: 1 },
  content: { padding: theme.spacing.lg, paddingBottom: theme.spacing['3xl'] },
  title: { color: theme.colors.textPrimary, fontSize: theme.typography['2xl'], fontWeight: '900', marginBottom: theme.spacing.xl, paddingTop: theme.spacing.sm },
  photoPickerRow: { flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.xl },
  photoBtn: { flex: 1, backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, padding: theme.spacing.xl, alignItems: 'center', borderWidth: 1, borderColor: theme.colors.border },
  photoBtnPrimary: { borderColor: theme.colors.primary, borderStyle: 'dashed' },
  photoBtnEmoji: { fontSize: 32, marginBottom: theme.spacing.sm },
  photoBtnText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '600' },
  photoPreview: { position: 'relative', marginBottom: theme.spacing.xl, borderRadius: theme.radius.lg, overflow: 'hidden' },
  photo: { width: '100%', aspectRatio: 1, borderRadius: theme.radius.lg },
  changePhotoOverlay: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.5)', padding: theme.spacing.sm, alignItems: 'center' },
  changePhotoText: { color: '#fff', fontSize: theme.typography.xs, fontWeight: '700' },
  label: { color: theme.colors.textDim, fontSize: theme.typography.xs, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase', marginBottom: theme.spacing.sm, marginTop: theme.spacing.lg },
  typeScroll: { marginBottom: theme.spacing.sm },
  typeRow: { flexDirection: 'row', gap: theme.spacing.sm },
  typeChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
  typeChipActive: { backgroundColor: theme.colors.primaryDim, borderColor: theme.colors.primary },
  typeEmoji: { fontSize: 16 },
  typeText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  typeTextActive: { color: theme.colors.primary },
  captionInput: { backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg, borderWidth: 1, borderColor: theme.colors.border, color: theme.colors.textPrimary, fontSize: theme.typography.base, padding: theme.spacing.md, minHeight: 80, textAlignVertical: 'top' },
  groupRow: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  groupChip: { paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.full, borderWidth: 1, borderColor: theme.colors.border, backgroundColor: theme.colors.surface },
  groupChipActive: { backgroundColor: theme.colors.primaryDim, borderColor: theme.colors.primary },
  groupChipText: { color: theme.colors.textSecondary, fontSize: theme.typography.sm, fontWeight: '700' },
  groupChipTextActive: { color: theme.colors.primary },
  postBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.full, paddingVertical: theme.spacing.md, alignItems: 'center', marginTop: theme.spacing.xl },
  postBtnDisabled: { opacity: 0.4 },
  postBtnText: { color: '#fff', fontSize: theme.typography.lg, fontWeight: '800' },
  cancelBtn: { alignItems: 'center', paddingVertical: theme.spacing.md, marginTop: theme.spacing.sm },
  cancelText: { color: theme.colors.textDim, fontSize: theme.typography.sm },
});
