/**
 * Chat List Screen
 * Shows all conversations with doctors/patients
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '@data/store';
import { ChatConversation } from '@data/store/slices/chatSlice';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { ScreenHeader, Card } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

// Mock conversations for demo
const mockConversations: ChatConversation[] = [
  {
    id: 'conv-1',
    patientId: 'patient-1',
    patientName: 'Rajesh Kumar',
    doctorId: 'doctor-1',
    doctorName: 'Dr. Anil Sharma',
    lastMessage: 'Please continue with the current dosage',
    lastMessageTime: new Date(Date.now() - 3600000).toISOString(),
    unreadCount: 0,
    isMuted: false,
    isActive: true,
  },
  {
    id: 'conv-2',
    patientId: 'patient-1',
    patientName: 'Rajesh Kumar',
    doctorId: 'doctor-2',
    doctorName: 'Dr. Priya Mehta',
    lastMessage: 'Your lab reports look normal',
    lastMessageTime: new Date(Date.now() - 86400000).toISOString(),
    unreadCount: 2,
    isMuted: false,
    isActive: true,
  },
];

export const ChatListScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const userRole = useSelector((state: RootState) => state.auth.role);

  const handleOpenChat = (conversation: ChatConversation) => {
    navigation.navigate('ChatConversation', {
      conversationId: conversation.id,
      doctorName: userRole === 'patient' ? conversation.doctorName : conversation.patientName,
    });
  };

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const renderConversation = ({ item }: { item: ChatConversation }) => (
    <TouchableOpacity
      style={styles.conversationItem}
      onPress={() => handleOpenChat(item)}
      accessibilityRole="button"
      accessibilityLabel={`Chat with ${userRole === 'patient' ? item.doctorName : item.patientName}`}
    >
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>
          {(userRole === 'patient' ? item.doctorName : item.patientName).charAt(0)}
        </Text>
      </View>
      <View style={styles.conversationContent}>
        <View style={styles.conversationHeader}>
          <Text style={styles.conversationName} numberOfLines={1}>
            {userRole === 'patient' ? item.doctorName : item.patientName}
          </Text>
          <Text style={styles.conversationTime}>
            {item.lastMessageTime && formatTime(item.lastMessageTime)}
          </Text>
        </View>
        <View style={styles.conversationFooter}>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage || 'No messages yet'}
          </Text>
          {item.unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadText}>{item.unreadCount}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Messages" />
      
      <FlatList
        data={mockConversations}
        keyExtractor={(item) => item.id}
        renderItem={renderConversation}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No conversations yet</Text>
            <Text style={styles.emptyHint}>
              {userRole === 'patient'
                ? 'Your doctor will start a conversation with you'
                : 'Scan a patient QR to start a conversation'}
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingVertical: Spacing.sm,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    ...Typography.h4,
    color: Colors.textInverse,
  },
  conversationContent: {
    flex: 1,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  conversationName: {
    ...Typography.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
    flex: 1,
    marginRight: Spacing.sm,
  },
  conversationTime: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  conversationFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  lastMessage: {
    ...Typography.body,
    color: Colors.textSecondary,
    flex: 1,
    marginRight: Spacing.sm,
  },
  unreadBadge: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    minWidth: 22,
    height: 22,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xs,
  },
  unreadText: {
    ...Typography.caption,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    ...Typography.h4,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  emptyHint: {
    ...Typography.body,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
