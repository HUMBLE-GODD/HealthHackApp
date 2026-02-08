/**
 * Chat Slice
 * Manages real-time chat between patient and doctor
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ChatMessage {
  id: string;
  senderId: string;
  senderRole: 'patient' | 'doctor';
  content?: string;
  imageUri?: string;
  videoUri?: string;
  voiceNoteUri?: string;
  timestamp: string;
  status: 'sending' | 'sent' | 'delivered' | 'read';
}

export interface ChatConversation {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
  isMuted: boolean;
  isActive: boolean;
}

export interface ChatState {
  conversations: ChatConversation[];
  activeConversationId: string | null;
  messages: Record<string, ChatMessage[]>; // conversationId -> messages
  isConnected: boolean;
  isTyping: boolean;
}

const initialState: ChatState = {
  conversations: [],
  activeConversationId: null,
  messages: {},
  isConnected: false,
  isTyping: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setConversations: (state, action: PayloadAction<ChatConversation[]>) => {
      state.conversations = action.payload;
    },
    setActiveConversation: (state, action: PayloadAction<string | null>) => {
      state.activeConversationId = action.payload;
    },
    addMessage: (state, action: PayloadAction<{ conversationId: string; message: ChatMessage }>) => {
      const { conversationId, message } = action.payload;
      if (!state.messages[conversationId]) {
        state.messages[conversationId] = [];
      }
      state.messages[conversationId].push(message);
    },
    updateMessageStatus: (state, action: PayloadAction<{
      conversationId: string;
      messageId: string;
      status: ChatMessage['status'];
    }>) => {
      const { conversationId, messageId, status } = action.payload;
      const messages = state.messages[conversationId];
      if (messages) {
        const message = messages.find(m => m.id === messageId);
        if (message) {
          message.status = status;
        }
      }
    },
    setMessages: (state, action: PayloadAction<{ conversationId: string; messages: ChatMessage[] }>) => {
      state.messages[action.payload.conversationId] = action.payload.messages;
    },
    setConnectionStatus: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    setTypingStatus: (state, action: PayloadAction<boolean>) => {
      state.isTyping = action.payload;
    },
    markConversationRead: (state, action: PayloadAction<string>) => {
      const conversation = state.conversations.find(c => c.id === action.payload);
      if (conversation) {
        conversation.unreadCount = 0;
      }
    },
    muteConversation: (state, action: PayloadAction<{ conversationId: string; muted: boolean }>) => {
      const conversation = state.conversations.find(c => c.id === action.payload.conversationId);
      if (conversation) {
        conversation.isMuted = action.payload.muted;
      }
    },
  },
});

export const {
  setConversations,
  setActiveConversation,
  addMessage,
  updateMessageStatus,
  setMessages,
  setConnectionStatus,
  setTypingStatus,
  markConversationRead,
  muteConversation,
} = chatSlice.actions;

export default chatSlice.reducer;
