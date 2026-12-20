import React, { useState, useEffect, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  SafeAreaView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fccApi, Message } from '../services/api';

interface ChatScreenProps {
  onOpenSettings: () => void;
}

export default function ChatScreen({ onOpenSettings }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'أهلاً بك في Mix Free Code! أنا مساعدك الذكي الذي صممه وطوره ميكس (Mix). كيف يمكنني مساعدتك اليوم؟',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState<string[]>([
    'claude-3-5-sonnet-20241022',
    'claude-3-opus-20240229',
    'gpt-4o',
    'gemini-1.5-pro'
  ]);
  const [selectedModel, setSelectedModel] = useState('claude-3-5-sonnet-20241022');
  const [showModelPicker, setShowModelPicker] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    loadConfigAndModels();
  }, []);

  const loadConfigAndModels = async () => {
    const url = await AsyncStorage.getItem('fcc_server_url');
    const token = await AsyncStorage.getItem('fcc_token');
    if (url) {
      fccApi.setConfig(url, token || 'secret');
    }
    try {
      const fetchedModels = await fccApi.getModels();
      if (fetchedModels && fetchedModels.length > 0) {
        setModels(fetchedModels);
        setSelectedModel(fetchedModels[0]);
      }
    } catch (e) {
      console.error('Failed to load models:', e);
    }
  };

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userText,
      timestamp: Date.now()
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setLoading(true);

    const assistantMessageId = (Date.now() + 1).toString();
    const initialAssistantMessage: Message = {
      id: assistantMessageId,
      role: 'assistant',
      content: '...',
      timestamp: Date.now()
    };

    setMessages([...updatedMessages, initialAssistantMessage]);

    try {
      const apiMessages = updatedMessages.map(m => ({
        role: m.role,
        content: m.content
      }));

      let accumulated = '';
      await fccApi.sendMessage(apiMessages, selectedModel, (chunkText) => {
        accumulated = chunkText;
        setMessages(prev =>
          prev.map(msg =>
            msg.id === assistantMessageId
              ? { ...msg, content: accumulated }
              : msg
          )
        );
      });
    } catch (error: any) {
      setMessages(prev =>
        prev.map(msg =>
          msg.id === assistantMessageId
            ? { ...msg, content: `خطأ في الاتصال بالسيرفر: ${error.message}` }
            : msg
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Mix Free Code</Text>
        <TouchableOpacity
          style={styles.modelSelectorBtn}
          onPress={() => setShowModelPicker(!showModelPicker)}
        >
          <Text style={styles.modelSelectorText} numberOfLines={1}>
            🤖 {selectedModel} ▾
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.settingsButton} onPress={onOpenSettings}>
          <Text style={styles.settingsButtonText}>⚙️</Text>
        </TouchableOpacity>
      </View>

      {/* Model Picker Drawer */}
      {showModelPicker && (
        <View style={styles.modelPickerContainer}>
          <Text style={styles.modelPickerTitle}>اختر الموديل:</Text>
          <FlatList
            data={models}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.modelItem,
                  selectedModel === item && styles.selectedModelItem
                ]}
                onPress={() => {
                  setSelectedModel(item);
                  setShowModelPicker(false);
                }}
              >
                <Text style={styles.modelItemText}>{item}</Text>
              </TouchableOpacity>
            )}
            style={{ maxHeight: 150 }}
          />
        </View>
      )}

      {/* Messages List */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messageList}
        renderItem={({ item }) => {
          const isUser = item.role === 'user';
          return (
            <View
              style={[
                styles.messageBubble,
                isUser ? styles.userBubble : styles.assistantBubble
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  isUser ? styles.userText : styles.assistantText
                ]}
              >
                {item.content}
              </Text>
            </View>
          );
        }}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      {/* Input Bar */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={input}
            onChangeText={setInput}
            placeholder="اكتب رسالتك أو سؤالك البرمجي هنا..."
            placeholderTextColor="#666"
            multiline
          />
          <TouchableOpacity
            style={[styles.sendButton, loading && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" size="small" />
            ) : (
              <Text style={styles.sendButtonText}>إرسال</Text>
            )}
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222',
    backgroundColor: '#18181b',
  },
  headerTitle: {
    color: '#da7756',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modelSelectorBtn: {
    backgroundColor: '#27272a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    maxWidth: '70%',
  },
  modelSelectorText: {
    color: '#f4f4f5',
    fontSize: 14,
    fontWeight: '600',
  },
  settingsButton: {
    backgroundColor: '#27272a',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  settingsButtonText: {
    color: '#f4f4f5',
    fontSize: 14,
    fontWeight: '600',
  },
  modelPickerContainer: {
    backgroundColor: '#18181b',
    borderBottomWidth: 1,
    borderBottomColor: '#27272a',
    padding: 12,
  },
  modelPickerTitle: {
    color: '#a1a1aa',
    fontSize: 12,
    marginBottom: 8,
    textAlign: 'right',
  },
  modelItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginVertical: 2,
  },
  selectedModelItem: {
    backgroundColor: '#3f3f46',
  },
  modelItemText: {
    color: '#ffffff',
    fontSize: 14,
    textAlign: 'right',
  },
  messageList: {
    padding: 16,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 12,
    marginVertical: 6,
  },
  userBubble: {
    backgroundColor: '#2563eb',
    alignSelf: 'flex-end',
    borderBottomRightRadius: 2,
  },
  assistantBubble: {
    backgroundColor: '#27272a',
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 2,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
  },
  userText: {
    color: '#ffffff',
    textAlign: 'right',
  },
  assistantText: {
    color: '#f4f4f5',
    textAlign: 'right',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#18181b',
    borderTopWidth: 1,
    borderTopColor: '#27272a',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    backgroundColor: '#27272a',
    borderWidth: 1,
    borderColor: '#3f3f46',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#ffffff',
    maxHeight: 120,
    textAlign: 'right',
    fontSize: 15,
  },
  sendButton: {
    backgroundColor: '#2563eb',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 12,
    marginLeft: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#3f3f46',
  },
  sendButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 15,
  },
});
