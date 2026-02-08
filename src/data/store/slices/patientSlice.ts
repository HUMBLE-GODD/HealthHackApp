/**
 * Patient Slice
 * Manages patient dashboard data, prescriptions, and health records
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Medicine {
  id: string;
  name: string;
  saltComposition: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
  reminderEnabled: boolean;
}

export interface HealthAlert {
  id: string;
  type: 'warning' | 'critical' | 'info';
  title: string;
  message: string;
  timestamp: string;
}

export interface PatientState {
  medicines: Medicine[];
  healthAlerts: HealthAlert[];
  currentTreatments: string[];
  isLoading: boolean;
  lastSyncTime: string | null;
}

const initialState: PatientState = {
  medicines: [],
  healthAlerts: [],
  currentTreatments: [],
  isLoading: false,
  lastSyncTime: null,
};

const patientSlice = createSlice({
  name: 'patient',
  initialState,
  reducers: {
    setMedicines: (state, action: PayloadAction<Medicine[]>) => {
      state.medicines = action.payload;
    },
    addMedicine: (state, action: PayloadAction<Medicine>) => {
      state.medicines.push(action.payload);
    },
    updateMedicine: (state, action: PayloadAction<Medicine>) => {
      const index = state.medicines.findIndex(m => m.id === action.payload.id);
      if (index !== -1) {
        state.medicines[index] = action.payload;
      }
    },
    removeMedicine: (state, action: PayloadAction<string>) => {
      state.medicines = state.medicines.filter(m => m.id !== action.payload);
    },
    setHealthAlerts: (state, action: PayloadAction<HealthAlert[]>) => {
      state.healthAlerts = action.payload;
    },
    addHealthAlert: (state, action: PayloadAction<HealthAlert>) => {
      state.healthAlerts.unshift(action.payload);
    },
    dismissHealthAlert: (state, action: PayloadAction<string>) => {
      state.healthAlerts = state.healthAlerts.filter(a => a.id !== action.payload);
    },
    setCurrentTreatments: (state, action: PayloadAction<string[]>) => {
      state.currentTreatments = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setSyncTime: (state) => {
      state.lastSyncTime = new Date().toISOString();
    },
  },
});

export const {
  setMedicines,
  addMedicine,
  updateMedicine,
  removeMedicine,
  setHealthAlerts,
  addHealthAlert,
  dismissHealthAlert,
  setCurrentTreatments,
  setLoading,
  setSyncTime,
} = patientSlice.actions;

export default patientSlice.reducer;
