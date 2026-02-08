/**
 * API Configuration
 * Central configuration for backend API connectivity
 */

// Backend server URL
export const API_BASE_URL = __DEV__ 
  ? 'http://10.0.2.2:3000/api'  // Android emulator localhost
  : 'https://your-production-api.com/api';

// WebSocket URL for chat
export const WS_BASE_URL = __DEV__
  ? 'http://10.0.2.2:3000'
  : 'https://your-production-api.com';

// For iOS simulator, use localhost
// export const API_BASE_URL = 'http://localhost:3000/api';

// API timeout in milliseconds
export const API_TIMEOUT = 30000;

// Endpoints
export const ENDPOINTS = {
  // Auth
  SEND_OTP: '/auth/send-otp',
  VERIFY_OTP: '/auth/verify-otp',
  REFRESH_TOKEN: '/auth/refresh',
  LOGOUT: '/auth/logout',
  
  // User
  USER_PROFILE: '/user/profile',
  SET_ROLE: '/user/role',
  
  // Emergency
  EMERGENCY_DATA: '/emergency/data',
  EMERGENCY_QR: '/emergency/qr',
  
  // Prescription
  PRESCRIPTION_UPLOAD: '/prescription/upload',
  PRESCRIPTION_LIST: '/prescription',
  PRESCRIPTION_DETAIL: (id: string) => `/prescription/${id}`,
  PRESCRIPTION_ANALYSIS: (id: string) => `/prescription/${id}/analysis`,
  
  // Patient
  PATIENT_DASHBOARD: '/patient/dashboard',
  PATIENT_MEDICATIONS: '/patient/medications',
  
  // Doctor
  DOCTOR_DASHBOARD: '/doctor/dashboard',
  DOCTOR_PATIENTS: '/doctor/patients',
  DOCTOR_PATIENT_DETAIL: (id: string) => `/doctor/patient/${id}`,
  
  // Chat
  CHAT_CONVERSATIONS: '/chat/conversations',
  CHAT_MESSAGES: (partnerId: string) => `/chat/messages/${partnerId}`,
  
  // Video
  VIDEO_CREATE_ROOM: '/video/room',
  VIDEO_TOKEN: (roomCode: string) => `/video/token/${roomCode}`,
  VIDEO_JOIN_ROOM: (roomCode: string) => `/video/room/${roomCode}/join`,
  VIDEO_END_ROOM: (roomCode: string) => `/video/room/${roomCode}/end`,
};
