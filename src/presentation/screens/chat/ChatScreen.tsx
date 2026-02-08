/**
 * Chat Screen
 * One-to-one real-time chat between patient and doctor
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@data/store';
import { addMessage, ChatMessage } from '@data/store/slices/chatSlice';
import { Colors, Typography, Spacing, BorderRadius, FontSize } from '@core/theme';
import { ScreenHeader, Button } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList, 'ChatConversation'>;
type RouteProps = RouteProp<PatientStackParamList, 'ChatConversation'>;

// Mock messages for demo
const mockMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: 'doctor-1',
    senderRole: 'doctor',
    content: 'Hello! How are you feeling today?',
    timestamp: new Date(Date.now() - 3600000).toISOString(),
    status: 'read',
  },
  {
    id: '2',
    senderId: 'patient-1',
    senderRole: 'patient',
    content: 'I am feeling better after taking the new medication.',
    timestamp: new Date(Date.now() - 3500000).toISOString(),
    status: 'read',
  },
  {
    id: '3',
    senderId: 'doctor-1',
    senderRole: 'doctor',
    content: 'That\'s great to hear! Please continue with the current dosage for another week.',
    timestamp: new Date(Date.now() - 3400000).toISOString(),
    status: 'read',
  },
];

export const ChatScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { conversationId, doctorName } = route.params;
  const dispatch = useDispatch();
  const userRole = useSelector((state: RootState) => state.auth.role);
  const userId = useSelector((state: RootState) => state.auth.userId);

  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: userId || 'user',
      senderRole: userRole,
      content: inputText.trim(),
      timestamp: new Date().toISOString(),
      status: 'sending',
    };

    setMessages((prev) => [...prev, newMessage]);
    dispatch(addMessage({ conversationId, message: newMessage }));
    setInputText('');

    // Simulate message sent
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === newMessage.id ? { ...m, status: 'sent' } : m
        )
      );
    }, 500);
  };

  const handleVideoCall = () => {
    navigation.navigate('VideoCall', { conversationId, doctorName });
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isOwnMessage = item.senderRole === userRole;

    return (
      <View
        style={[
          styles.messageContainer,
          isOwnMessage ? styles.ownMessage : styles.otherMessage,
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            isOwnMessage ? styles.ownBubble : styles.otherBubble,
          ]}
        >
          {item.imageUri && (
            <Image source={{ uri: item.imageUri }} style={styles.messageImage} />
          )}
          {item.content && (
            <Text
              style={[
                styles.messageText,
                isOwnMessage && styles.ownMessageText,
              ]}
            >
              {item.content}
            </Text>
          )}
        </View>
        <View style={[styles.messageFooter, isOwnMessage && styles.ownFooter]}>
          <Text style={styles.messageTime}>
            {new Date(item.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </Text>
          {isOwnMessage && (
            <Text style={styles.messageStatus}>
              {item.status === 'read' ? '✓✓' : item.status === 'delivered' ? '✓✓' : '✓'}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScreenHeader
        title={doctorName}
        subtitle="Online"
        onBack={() => navigation.goBack()}
        rightAction={
          <TouchableOpacity
            onPress={handleVideoCall}
            style={styles.videoButton}
            accessibilityLabel="Start video call"
          >
            <Text style={styles.videoButtonText}>📹</Text>
          </TouchableOpacity>
        }
      />

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messageList}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        />

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TouchableOpacity
            style={styles.attachButton}
            accessibilityLabel="Attach image"
          >
            <Text style={styles.attachButtonText}>📎</Text>
          </TouchableOpacity>
          <TextInput
            style={styles.textInput}
            value={inputText}
            onChangeText={setInputText}
            placeholder="Type a message..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={1000}
          />
          <TouchableOpacity
            style={[styles.sendButton, !inputText.trim() && styles.sendButtonDisabled]}
            onPress={handleSend}
            disabled={!inputText.trim()}
            accessibilityLabel="Send message"
          >
            <Text style={styles.sendButtonText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      {/* Chat Disclaimer */}
      <Text style={styles.disclaimer}>
        Chat is not for emergencies. Call 112 for medical emergencies.
      </Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.surface,
  },
  content: {
    flex: 1,
  },
  messageList: {
    padding: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  messageContainer: {
    marginBottom: Spacing.md,
    maxWidth: '80%',
  },
  ownMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  messageBubble: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  ownBubble: {
    backgroundColor: Colors.primary,
    borderBottomRightRadius: BorderRadius.sm,
  },
  otherBubble: {
    backgroundColor: Colors.background,
    borderBottomLeftRadius: BorderRadius.sm,
  },
  messageText: {
    ...Typography.body,
    color: Colors.text,
  },
  ownMessageText: {
    color: Colors.textInverse,
  },
  messageImage: {
    width: 200,
    height: 150,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xs,
  },
  messageFooter: {
    flexDirection: 'row',
    marginTop: Spacing.xs,
    gap: Spacing.xs,
  },
  ownFooter: {
    justifyContent: 'flex-end',
  },
  messageTime: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  messageStatus: {
    ...Typography.caption,
    color: Colors.primary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Spacing.md,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    gap: Spacing.sm,
  },
  attachButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  attachButtonText: {
    fontSize: 24,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.body,
    color: Colors.text,
    maxHeight: 100,
    minHeight: 44,
  },
  sendButton: {
    width: 44,
    height: 44,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.disabledBackground,
  },
  sendButtonText: {
    fontSize: 20,
    color: Colors.textInverse,
  },
  videoButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoButtonText: {
    fontSize: 24,
  },
  disclaimer: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    padding: Spacing.sm,
    backgroundColor: Colors.surfaceAlt,
  },
});
