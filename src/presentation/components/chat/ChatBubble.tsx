/**
 * Chat Bubble Component
 * WhatsApp-style message bubble
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';

interface ChatBubbleProps {
  message: string;
  timestamp: string;
  isOutgoing: boolean;
  status?: 'sent' | 'delivered' | 'read';
  senderName?: string;
  attachment?: {
    type: string;
    name: string;
  };
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  timestamp,
  isOutgoing,
  status,
  senderName,
  attachment,
}) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'read':
        return '✓✓';
      case 'delivered':
        return '✓✓';
      case 'sent':
        return '✓';
      default:
        return '';
    }
  };

  return (
    <View style={[styles.container, isOutgoing && styles.containerOutgoing]}>
      <View
        style={[
          styles.bubble,
          isOutgoing ? styles.bubbleOutgoing : styles.bubbleIncoming,
        ]}
      >
        {senderName && !isOutgoing && (
          <Text style={styles.senderName}>{senderName}</Text>
        )}

        {attachment && (
          <View style={styles.attachment}>
            <Text style={styles.attachmentIcon}>📎</Text>
            <Text style={styles.attachmentName}>{attachment.name}</Text>
          </View>
        )}

        <Text
          style={[
            styles.message,
            isOutgoing ? styles.messageOutgoing : styles.messageIncoming,
          ]}
        >
          {message}
        </Text>

        <View style={styles.footer}>
          <Text
            style={[
              styles.timestamp,
              isOutgoing && styles.timestampOutgoing,
            ]}
          >
            {timestamp}
          </Text>
          {isOutgoing && status && (
            <Text
              style={[
                styles.status,
                status === 'read' && styles.statusRead,
              ]}
            >
              {getStatusIcon()}
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  containerOutgoing: {
    justifyContent: 'flex-end',
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  bubbleOutgoing: {
    backgroundColor: '#DCF8C6', // WhatsApp green
    borderBottomRightRadius: 4,
  },
  bubbleIncoming: {
    backgroundColor: Colors.background,
    borderBottomLeftRadius: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  senderName: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  message: {
    ...Typography.body,
    lineHeight: 22,
  },
  messageOutgoing: {
    color: Colors.text,
  },
  messageIncoming: {
    color: Colors.text,
  },
  attachment: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.05)',
    borderRadius: BorderRadius.sm,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  attachmentIcon: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  attachmentName: {
    ...Typography.caption,
    color: Colors.primary,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  timestamp: {
    ...Typography.caption,
    fontSize: 11,
    color: Colors.textMuted,
  },
  timestampOutgoing: {
    color: 'rgba(0,0,0,0.45)',
  },
  status: {
    fontSize: 12,
    marginLeft: 4,
    color: Colors.textMuted,
  },
  statusRead: {
    color: Colors.primary,
  },
});
