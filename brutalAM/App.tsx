import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import * as SplashScreen from 'expo-splash-screen';
import * as Notifications from 'expo-notifications';
import AlarmListScreen from './src/screens/AlarmListScreen';
import EditAlarmScreen from './src/screens/EditAlarmScreen';
import DismissScreen from './src/screens/DismissScreen';
import { theme } from './src/theme/theme';

SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createStackNavigator();

export default function App() {
  useEffect(() => {
    SplashScreen.hideAsync();

    // Listen for alarm notifications — deep link to DismissScreen
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      const data = response.notification.request.content.data as any;
      if (data?.alarmId) {
        // Navigation will be handled via navigationRef in production
        // For now, alarm ring is triggered by the notification itself
      }
    });

    return () => sub.remove();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <StatusBar style="light" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.background },
            headerTintColor: theme.colors.textPrimary,
            headerShadowVisible: false,
            headerBackTitle: '',
            cardStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen
            name="AlarmList"
            component={AlarmListScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="EditAlarm"
            component={EditAlarmScreen}
            options={{ title: 'Set Alarm', headerTitleStyle: { fontWeight: '700' } }}
          />
          <Stack.Screen
            name="Dismiss"
            component={DismissScreen}
            options={{ headerShown: false, gestureEnabled: false }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
