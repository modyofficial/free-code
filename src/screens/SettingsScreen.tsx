import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fccApi } from '../services/api';

interface SettingsScreenProps {
  onSaved: () => void;
}

export default function SettingsScreen({ onSaved }: SettingsScreenProps) {
  const [serverUrl, setServerUrl] = useState('http://127.0.0.1:8082');
  const [token, setToken] = useState('secret-token');
  const [testing, setTesting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    AsyncStorage.getItem('fcc_server_url').then(val => {
      if (val) setServerUrl(val);
    });
    AsyncStorage.getItem('fcc_token').then(val => {
      if (val) setToken(val);
    });
  }, []);

  const handleTestConnection = async () => {
    setTesting(true);
    setStatusMessage(null);
    fccApi.setConfig(serverUrl, token);
    const ok = await fccApi.checkHealth();
    setTesting(false);
    if (ok) {
      setStatusMessage('✅ تم الاتصال بنجاح بخادم المطورين!');
    } else {
      setStatusMessage('❌ تعذر الاتصال بالسيرفر. تأكد من العنوان والاتصال.');
    }
  };

  const handleSave = async () => {
    await AsyncStorage.setItem('fcc_server_url', serverUrl);
    await AsyncStorage.setItem('fcc_token', token);
    fccApi.setConfig(serverUrl, token);
    Alert.alert('تم الحفظ', 'تم تحديث إعدادات الخادم بنجاح');
    onSaved();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mix Free Code</Text>
      <Text style={styles.subtitle}>بواسطة المطور ميكس (Mix)</Text>
      <Text style={styles.description}>تطبيق جوال احترافي للدردشة البرمجية عبر خادم FCC</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>عنوان السيرفر (Server URL)</Text>
        <TextInput
          style={styles.input}
          value={serverUrl}
          onChangeText={setServerUrl}
          placeholder="http://192.168.1.100:8082"
          placeholderTextColor="#666"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>مفتاح المصادقة (Bearer Token / API Key)</Text>
        <TextInput
          style={styles.input}
          value={token}
          onChangeText={setToken}
          placeholder="secret"
          placeholderTextColor="#666"
          secureTextEntry
          autoCapitalize="none"
        />
      </View>

      {statusMessage && (
        <Text style={styles.statusText}>{statusMessage}</Text>
      )}

      <TouchableOpacity
        style={[styles.button, styles.testButton]}
        onPress={handleTestConnection}
        disabled={testing}
      >
        {testing ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>اختبار الاتصال بالسيرفر</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.saveButton]}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>حفظ والدخول للشات</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#121212',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#da7756',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  description: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    marginBottom: 32,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    color: '#dddddd',
    marginBottom: 8,
    textAlign: 'right',
  },
  input: {
    backgroundColor: '#1e1e1e',
    borderWidth: 1,
    borderColor: '#333333',
    borderRadius: 8,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
    textAlign: 'right',
  },
  statusText: {
    textAlign: 'center',
    marginVertical: 12,
    fontSize: 14,
    color: '#4ade80',
  },
  button: {
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  testButton: {
    backgroundColor: '#3b82f6',
  },
  saveButton: {
    backgroundColor: '#10b981',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
