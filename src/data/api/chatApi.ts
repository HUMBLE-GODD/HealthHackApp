/**
 * Chat API & Socket Service
 * Handles chat REST endpoints and Socket.IO real-time messaging
 */

import { io, Socket } from 'socket.io-client';
import { apiClient } from './client';
import { ENDPOINTS, WS_BASE_URL } from './config';
import { store } from '../store';

export interface Message {
  id: string;
  senderId: string;
  content: string;
  type: 'TEXT' | 'IMAGE' | 'DOCUMENT';
  status: 'SENT' | 'DELIVERED' | 'READ';
  createdAt: string;
  isMine: boolean;
}

export interface Conversation {
  partnerId: string;
  partnerName: string;
  partnerRole: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
}

// Socket singleton
let socket: Socket | null = null;

export const chatApi = {
  // REST Endpoints
  
  // Get all conversations
  async getConversations(): Promise<{ success: boolean; conversations: Conversation[] }> {
    return apiClient.get(ENDPOINTS.CHAT_CONVERSATIONS);
  },
  
  // Get messages with a partner
  async getMessages(partnerId: string, limit = 50, before?: string): Promise<{
    success: boolean;
    messages: Message[];
  }> {
    let url = ENDPOINTS.CHAT_MESSAGES(partnerId) + `?limit=${limit}`;
    if (before) {
      url += `&before=${before}`;
    }
    return apiClient.get(url);
  },
  
  // Socket.IO Methods
  
  // Connect to chat socket
  connect(onMessageReceived: (message: Message) => void) {
    const token = store.getState().auth.accessToken;
    
    if (!token) {
      console.error('No auth token for chat connection');
      return;
    }
    
    if (socket?.connected) {
      return;
    }
    
    socket = io(WS_BASE_URL, {
      auth: { token },
      transports: ['websocket'],
    });
    
    socket.on('connect', () => {
      console.log('Chat connected');
    });
    
    socket.on('new_message', (message: Message) => {
      onMessageReceived({ ...message, isMine: false });
    });
    
    socket.on('message_sent', (data: { id: string; status: string }) => {
      console.log('Message sent:', data.id);
    });
    
    socket.on('messages_read', (data: { messageIds: string[]; readBy: string }) => {
      console.log('Messages read:', data.messageIds);
    });
    
    socket.on('user_typing', (data: { userId: string; isTyping: boolean }) => {
      console.log('User typing:', data);
    });
    
    socket.on('error', (error: { message: string }) => {
      console.error('Chat error:', error.message);
    });
    
    socket.on('disconnect', () => {
      console.log('Chat disconnected');
    });
  },
  
  // Send message via socket
  sendMessage(receiverId: string, content: string, type: 'TEXT' | 'IMAGE' | 'DOCUMENT' = 'TEXT') {
    if (!socket?.connected) {
      console.error('Socket not connected');
      return;
    }
    
    socket.emit('send_message', { receiverId, content, type });
  },
  
  // Mark messages as read
  markRead(messageIds: string[]) {
    if (!socket?.connected) return;
    socket.emit('mark_read', { messageIds });
  },
  
  // Send typing indicator
  sendTyping(receiverId: string, isTyping: boolean) {
    if (!socket?.connected) return;
    socket.emit('typing', { receiverId, isTyping });
  },
  
  // Disconnect socket
  disconnect() {
    if (socket) {
      socket.disconnect();
      socket = null;
    }
  },
};
