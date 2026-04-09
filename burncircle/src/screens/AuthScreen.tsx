import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { theme } from '../theme/theme';
import { signUpWithEmail, signInWithEmail } from '../services/supabase';

interface AuthScreenProps {
  onAuth: () => void;
}

export default function AuthScreen({ onAuth }: AuthScreenProps) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email || !password) return;
    if (mode === 'signup' && !username) return;

    setLoading(true);
    try {
      if (mode === 'signup') {
        await signUpWithEmail(email, password, username);
      } else {
        await signInWithEmail(email, password);
      }
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onAuth();
    } catch (e: any) {
      Alert.alert('Error', e.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">

          {/* Hero */}
          <View style={styles.hero}>
            <Text style={styles.heroEmoji}>💦</Text>
            <Text style={styles.heroTitle}>Burn Circle</Text>
            <Text style={styles.heroSub}>
              Post your sweaty proof.{'\n'}Your crew keeps you honest.
            </Text>
          </View>

          {/* Mode toggle */}
          <View style={styles.modeRow}>
            {(['signin', 'signup'] as const).map((m) => (
              <TouchableOpacity
                key={m}
                onPress={() => setMode(m)}
                style={[styles.modeBtn, mode === m && styles.modeBtnActive]}
              >
                <Text style={[styles.modeBtnText, mode === m && styles.modeBtnTextActive]}>
                  {m === 'signin' ? 'Sign In' : 'Sign Up'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Fields */}
          {mode === 'signup' && (
            <TextInput
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              placeholder="Username (e.g. iron_mike)"
              placeholderTextColor={theme.colors.textDim}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={20}
            />
          )}
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            placeholderTextColor={theme.colors.textDim}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Password"
            placeholderTextColor={theme.colors.textDim}
            secureTextEntry
          />

          <TouchableOpacity
            style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            <Text style={styles.submitBtnText}>
              {loading ? 'Loading...' : mode === 'signin' ? 'Sign In →' : 'Join Burn Circle →'}
            </Text>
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
  hero: { alignItems: 'center', paddingVertical: theme.spacing['2xl'], marginBottom: theme.spacing.xl },
  heroEmoji: { fontSize: 64, marginBottom: theme.spacing.md },
  heroTitle: { color: theme.colors.textPrimary, fontSize: theme.typography['3xl'], fontWeight: '900', marginBottom: theme.spacing.sm },
  heroSub: { color: theme.colors.textSecondary, fontSize: theme.typography.base, textAlign: 'center', lineHeight: 24 },
  modeRow: { flexDirection: 'row', backgroundColor: theme.colors.surface, borderRadius: theme.radius.full, padding: 4, marginBottom: theme.spacing.xl, borderWidth: 1, borderColor: theme.colors.border },
  modeBtn: { flex: 1, paddingVertical: theme.spacing.sm, borderRadius: theme.radius.full, alignItems: 'center' },
  modeBtnActive: { backgroundColor: theme.colors.primary },
  modeBtnText: { color: theme.colors.textDim, fontSize: theme.typography.sm, fontWeight: '700' },
  modeBtnTextActive: { color: '#fff' },
  input: {
    backgroundColor: theme.colors.surface, borderRadius: theme.radius.lg,
    borderWidth: 1, borderColor: theme.colors.border,
    color: theme.colors.textPrimary, fontSize: theme.typography.base,
    padding: theme.spacing.md, marginBottom: theme.spacing.md, fontWeight: '500',
  },
  submitBtn: { backgroundColor: theme.colors.primary, borderRadius: theme.radius.full, padding: theme.spacing.md, alignItems: 'center', marginTop: theme.spacing.sm },
  submitBtnDisabled: { opacity: 0.5 },
  submitBtnText: { color: '#fff', fontSize: theme.typography.lg, fontWeight: '800' },
});
