import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { MetricConfig, loadMetric, clearAll } from './src/storage/storage';
import SetupScreen from './src/screens/SetupScreen';
import HomeScreen from './src/screens/HomeScreen';

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [metric, setMetric] = useState<MetricConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bootstrap();
  }, []);

  const bootstrap = async () => {
    const saved = await loadMetric();
    setMetric(saved);
    setLoading(false);
    await SplashScreen.hideAsync();
  };

  const handleSetupComplete = (config: MetricConfig) => {
    setMetric(config);
  };

  const handleReset = async () => {
    await clearAll();
    setMetric(null);
  };

  if (loading) return null;

  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      {metric ? (
        <HomeScreen metric={metric} onReset={handleReset} />
      ) : (
        <SetupScreen onComplete={handleSetupComplete} />
      )}
    </SafeAreaProvider>
  );
}
