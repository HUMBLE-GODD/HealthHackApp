/**
 * Video API Service
 * Handles video calling room management
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';

export interface VideoRoom {
  id: string;
  roomCode: string;
  status: 'WAITING' | 'ACTIVE' | 'ENDED';
}

export interface VideoToken {
  token: string;
  roomCode: string;
  provider: 'mock' | 'twilio' | 'agora';
}

export const videoApi = {
  // Create a video room
  async createRoom(participantId?: string): Promise<{ success: boolean; room?: VideoRoom }> {
    return apiClient.post(ENDPOINTS.VIDEO_CREATE_ROOM, { participantId });
  },
  
  // Get video access token
  async getToken(roomCode: string): Promise<{ success: boolean } & VideoToken> {
    return apiClient.get(ENDPOINTS.VIDEO_TOKEN(roomCode));
  },
  
  // Join a room
  async joinRoom(roomCode: string): Promise<{ success: boolean; room?: VideoRoom }> {
    return apiClient.post(ENDPOINTS.VIDEO_JOIN_ROOM(roomCode));
  },
  
  // End a room
  async endRoom(roomCode: string): Promise<{ success: boolean; message?: string }> {
    return apiClient.post(ENDPOINTS.VIDEO_END_ROOM(roomCode));
  },
};
