/**
 * Auth Slice
 * Manages authentication state, user role, and session
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { authApi } from '../../api';

export type UserRole = 'patient' | 'doctor';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  userId: string | null;
  phoneNumber: string | null;
  name: string | null;
  role: UserRole;
  accessToken: string | null;
  refreshToken: string | null;
  isNewUser: boolean;
  error: string | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
  userId: null,
  phoneNumber: null,
  name: null,
  role: 'patient',
  accessToken: null,
  refreshToken: null,
  isNewUser: false,
  error: null,
};

// Async thunks
export const sendOtp = createAsyncThunk(
  'auth/sendOtp',
  async (phone: string, { rejectWithValue }) => {
    try {
      const response = await authApi.sendOtp(phone);
      if (!response.success) {
        return rejectWithValue(response.message || 'Failed to send OTP');
      }
      return { phone, demoOtp: response.demoOtp };
    } catch (error) {
      return rejectWithValue('Network error');
    }
  }
);

export const verifyOtp = createAsyncThunk(
  'auth/verifyOtp',
  async ({ phone, otp }: { phone: string; otp: string }, { rejectWithValue }) => {
    try {
      const response = await authApi.verifyOtp(phone, otp);
      if (!response.success) {
        return rejectWithValue(response.message || 'Invalid OTP');
      }
      return {
        userId: response.user!.id,
        phoneNumber: response.user!.phone,
        name: response.user!.name,
        role: response.user!.role.toLowerCase() as UserRole,
        accessToken: response.accessToken!,
        refreshToken: response.refreshToken!,
        isNewUser: response.user!.isNewUser,
      };
    } catch (error) {
      return rejectWithValue('Network error');
    }
  }
);

export const setUserRole = createAsyncThunk(
  'auth/setRole',
  async (role: 'PATIENT' | 'DOCTOR', { rejectWithValue }) => {
    try {
      const response = await authApi.setRole(role);
      if (!response.success) {
        return rejectWithValue(response.message || 'Failed to set role');
      }
      return { role: role.toLowerCase() as UserRole };
    } catch (error) {
      return rejectWithValue('Network error');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    loginSuccess: (state, action: PayloadAction<{
      userId: string;
      phoneNumber: string;
      role: UserRole;
      accessToken: string;
      refreshToken: string;
    }>) => {
      state.isAuthenticated = true;
      state.isLoading = false;
      state.userId = action.payload.userId;
      state.phoneNumber = action.payload.phoneNumber;
      state.role = action.payload.role;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.error = null;
    },
    logout: (state) => {
      state.isAuthenticated = false;
      state.isLoading = false;
      state.userId = null;
      state.phoneNumber = null;
      state.name = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.error = null;
    },
    switchRole: (state, action: PayloadAction<UserRole>) => {
      state.role = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Send OTP
    builder.addCase(sendOtp.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(sendOtp.fulfilled, (state, action) => {
      state.isLoading = false;
      state.phoneNumber = action.payload.phone;
    });
    builder.addCase(sendOtp.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    
    // Verify OTP
    builder.addCase(verifyOtp.pending, (state) => {
      state.isLoading = true;
      state.error = null;
    });
    builder.addCase(verifyOtp.fulfilled, (state, action) => {
      state.isAuthenticated = true;
      state.isLoading = false;
      state.userId = action.payload.userId;
      state.phoneNumber = action.payload.phoneNumber;
      state.name = action.payload.name;
      state.role = action.payload.role;
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.isNewUser = action.payload.isNewUser;
      state.error = null;
    });
    builder.addCase(verifyOtp.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.payload as string;
    });
    
    // Set Role
    builder.addCase(setUserRole.fulfilled, (state, action) => {
      state.role = action.payload.role;
      state.isNewUser = false;
    });
  },
});

export const { setLoading, loginSuccess, logout, switchRole, clearError } = authSlice.actions;
export default authSlice.reducer;
