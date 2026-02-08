/**
 * Auth API Service
 * Handles authentication-related API calls
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';

export interface SendOtpResponse {
  success: boolean;
  message?: string;
  demoOtp?: string;
}

export interface VerifyOtpResponse {
  success: boolean;
  message?: string;
  user?: {
    id: string;
    phone: string;
    role: string;
    name: string | null;
    isNewUser: boolean;
  };
  accessToken?: string;
  refreshToken?: string;
}

export interface SetRoleResponse {
  success: boolean;
  message?: string;
  role?: string;
}

export const authApi = {
  // Send OTP to phone number
  async sendOtp(phone: string): Promise<SendOtpResponse> {
    const response = await apiClient.post(ENDPOINTS.SEND_OTP, { phone }, false);
    return response as SendOtpResponse;
  },
  
  // Verify OTP and get tokens
  async verifyOtp(phone: string, otp: string): Promise<VerifyOtpResponse> {
    const response = await apiClient.post(ENDPOINTS.VERIFY_OTP, { phone, otp }, false);
    return response as VerifyOtpResponse;
  },
  
  // Refresh access token
  async refreshToken(refreshToken: string) {
    return apiClient.post(ENDPOINTS.REFRESH_TOKEN, { refreshToken }, false);
  },
  
  // Logout
  async logout(refreshToken: string) {
    return apiClient.post(ENDPOINTS.LOGOUT, { refreshToken });
  },
  
  // Set user role (first time)
  async setRole(role: 'PATIENT' | 'DOCTOR', doctorInfo?: {
    specialty?: string;
    licenseNumber?: string;
    hospital?: string;
  }): Promise<SetRoleResponse> {
    const response = await apiClient.put(ENDPOINTS.SET_ROLE, { role, ...doctorInfo });
    return response as SetRoleResponse;
  },
  
  // Get user profile
  async getProfile() {
    return apiClient.get(ENDPOINTS.USER_PROFILE);
  },
  
  // Update user profile
  async updateProfile(data: { name?: string; dateOfBirth?: string; bloodGroup?: string }) {
    return apiClient.put(ENDPOINTS.USER_PROFILE, data);
  },
};
