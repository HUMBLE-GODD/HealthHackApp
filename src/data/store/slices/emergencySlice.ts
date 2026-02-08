/**
 * Emergency Slice
 * Stores critical emergency data OFFLINE for instant access
 * Must load in under 1 second
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface EmergencyData {
  patientName: string;
  age: number;
  bloodGroup: string;
  allergies: string[];
  currentMedications: {
    name: string;
    dosage: string;
    frequency: string;
  }[];
  chronicConditions: string[];
  pastSurgeries: {
    name: string;
    year: number;
  }[];
  emergencyContacts: EmergencyContact[];
  doctorName?: string;
  doctorPhone?: string;
  lastUpdated: string;
}

export interface EmergencyState {
  data: EmergencyData | null;
  isEmergencyModeActive: boolean;
  lastCacheTime: string | null;
}

const initialState: EmergencyState = {
  data: null,
  isEmergencyModeActive: false,
  lastCacheTime: null,
};

const emergencySlice = createSlice({
  name: 'emergency',
  initialState,
  reducers: {
    cacheEmergencyData: (state, action: PayloadAction<EmergencyData>) => {
      state.data = action.payload;
      state.lastCacheTime = new Date().toISOString();
    },
    activateEmergencyMode: (state) => {
      state.isEmergencyModeActive = true;
    },
    deactivateEmergencyMode: (state) => {
      state.isEmergencyModeActive = false;
    },
    clearEmergencyData: (state) => {
      state.data = null;
      state.lastCacheTime = null;
    },
  },
});

export const {
  cacheEmergencyData,
  activateEmergencyMode,
  deactivateEmergencyMode,
  clearEmergencyData,
} = emergencySlice.actions;

export default emergencySlice.reducer;
