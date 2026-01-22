import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { initDatabase } from './src/services/database';
import { SplashScreen } from './src/screens/SplashScreen';
import { SurveyScreen } from './src/screens/SurveyScreen';
import { AdminScreen } from './src/screens/AdminScreen';
import { AnimatedButton } from './src/components/AnimatedButton';

export default function App() {
  const [isReady, setIsReady] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [showAdmin, setShowAdmin] = useState(false);

  useEffect(() => {
    const prepare = async () => {
      await initDatabase();
      setIsReady(true);
    };
    prepare();
  }, []);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (!isReady) {
    return null; 
  }

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  if (showAdmin) {
    return <AdminScreen onBack={() => setShowAdmin(false)} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <SurveyScreen />
      
      <AnimatedButton onPress={() => setShowAdmin(true)} style={styles.adminButton}>
          <FontAwesome name="cog" size={24} color="#ccc" />
      </AnimatedButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  adminButton: {
      position: 'absolute',
      bottom: 50,
      right: 20,
      zIndex: 999,
      padding: 10,
  }
});
