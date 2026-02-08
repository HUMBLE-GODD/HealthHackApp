/**
 * Auth Service Stub
 * TODO: Implement actual authentication when backend is ready
 */

// TODO: Import API client when backend is ready
// import { apiClient } from '../api/client';

/**
 * Login with phone and OTP
 * TODO: Implement actual API call
 */
export const login = async (phone: string, otp: string): Promise<{ token: string; user: any }> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement login API call', { phone, otp });
  throw new Error('Auth service not implemented - UI only mode');
};

/**
 * Send OTP to phone number
 * TODO: Implement actual API call
 */
export const sendOTP = async (phone: string): Promise<{ success: boolean }> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement sendOTP API call', { phone });
  throw new Error('Auth service not implemented - UI only mode');
};

/**
 * Verify OTP
 * TODO: Implement actual API call
 */
export const verifyOTP = async (phone: string, otp: string): Promise<{ valid: boolean }> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement verifyOTP API call', { phone, otp });
  throw new Error('Auth service not implemented - UI only mode');
};

/**
 * Logout current user
 * TODO: Implement actual API call
 */
export const logout = async (): Promise<void> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement logout API call');
};

/**
 * Get current user profile
 * TODO: Implement actual API call
 */
export const getCurrentUser = async (): Promise<any> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement getCurrentUser API call');
  throw new Error('Auth service not implemented - UI only mode');
};

/**
 * Refresh authentication token
 * TODO: Implement actual API call
 */
export const refreshToken = async (): Promise<string> => {
  // TODO: Replace with actual API call
  console.log('TODO: Implement refreshToken API call');
  throw new Error('Auth service not implemented - UI only mode');
};
