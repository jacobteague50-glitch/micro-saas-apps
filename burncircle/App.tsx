import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import { Text } from 'react-native';
import { supabase, getSession } from './src/services/supabase';
import AuthScreen from './src/screens/AuthScreen';
import FeedScreen from './src/screens/FeedScreen';
import PostWorkoutScreen from './src/screens/PostWorkoutScreen';
import { theme } from './src/theme/theme';

SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true, shouldPlaySound: true, shouldSetBadge: true,
  }),
});

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const FeedStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { backgroundColor: theme.colors.background } }}>
    <Stack.Screen name="Feed" component={FeedScreen} />
    <Stack.Screen name="PostWorkout" component={PostWorkoutScreen} options={{ presentation: 'modal' }} />
    <Stack.Screen name="Groups" component={GroupsPlaceholder} options={{ presentation: 'modal' }} />
  </Stack.Navigator>
);

// Simple groups placeholder — full implementation would be its own screen
const GroupsPlaceholder = () => {
  const React = require('react');
  const { View, Text, StyleSheet } = require('react-native');
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.background, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: theme.colors.textPrimary, fontSize: 24, fontWeight: '900' }}>Groups</Text>
      <Text style={{ color: theme.colors.textSecondary, marginTop: 8 }}>Create or join a crew</Text>
    </View>
  );
};

export default function App() {
  const [authed, setAuthed] = useState<boolean | null>(null);

  useEffect(() => {
    bootstrap();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthed(!!session);
    });
    return () => subscription.unsubscribe();
  }, []);

  const bootstrap = async () => {
    const { data: { session } } = await getSession();
    setAuthed(!!session);
    await SplashScreen.hideAsync();
  };

  if (authed === null) return null;

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        {authed ? (
          <Tab.Navigator
            screenOptions={({ route }) => ({
              headerShown: false,
              tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.border, height: 64, paddingBottom: 8, paddingTop: 8 },
              tabBarActiveTintColor: theme.colors.primary,
              tabBarInactiveTintColor: theme.colors.textDim,
              tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
              tabBarIcon: ({ focused }) => {
                const icons: Record<string, string> = { Feed: '🏠', Crew: '👥', Profile: '👤' };
                return <Text style={{ fontSize: 20 }}>{icons[route.name] ?? '?'}</Text>;
              },
            })}
          >
            <Tab.Screen name="Feed" component={FeedStack} />
          </Tab.Navigator>
        ) : (
          <AuthScreen onAuth={() => setAuthed(true)} />
        )}
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
