import React, { useState, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ChatScreen from './src/screens/ChatScreen';
import SettingsScreen from './src/screens/SettingsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'chat' | 'settings'>('chat');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('fcc_server_url').then(url => {
      if (!url) {
        AsyncStorage.setItem('fcc_server_url', 'http://127.0.0.1:8082');
        AsyncStorage.setItem('fcc_token', 'secret');
      }
      setIsReady(true);
    });
  }, []);

  if (!isReady) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      {currentScreen === 'chat' ? (
        <ChatScreen onOpenSettings={() => setCurrentScreen('settings')} />
      ) : (
        <SettingsScreen onSaved={() => setCurrentScreen('chat')} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
});
