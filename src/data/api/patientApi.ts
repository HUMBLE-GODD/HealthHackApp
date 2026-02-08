/**
 * Patient API Service
 * Handles patient-specific API calls
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';

export interface DashboardData {
  user: {
    name: string;
    phone: string;
    bloodGroup: string | null;
  };
  emergency: {
    bloodGroup: string;
    allergies: string[];
    emergencyContact: string;
    emergencyPhone: string;
  } | null;
  medications: Array<{
    id: string;
    name: string;
    dosage: string;
    frequency: string;
  }>;
  recentPrescriptions: Array<{
    id: string;
    status: string;
    createdAt: string;
  }>;
  alerts: Array<{
    id: string;
    type: string;
    title: string;
    message: string;
  }>;
}

export interface EmergencyData {
  bloodGroup: string;
  allergies: string[];
  currentMeds: string[];
  conditions: string[];
  emergencyContact: string;
  emergencyPhone: string;
}

export const patientApi = {
  // Get patient dashboard
  async getDashboard(): Promise<{ success: boolean; dashboard?: DashboardData }> {
    return apiClient.get(ENDPOINTS.PATIENT_DASHBOARD);
  },
  
  // Get medications
  async getMedications() {
    return apiClient.get(ENDPOINTS.PATIENT_MEDICATIONS);
  },
  
  // Add medication
  async addMedication(data: {
    name: string;
    dosage: string;
    frequency: string;
    startDate: string;
    endDate?: string;
  }) {
    return apiClient.post(ENDPOINTS.PATIENT_MEDICATIONS, data);
  },
  
  // Get emergency data
  async getEmergencyData(): Promise<{ success: boolean; data?: EmergencyData }> {
    return apiClient.get(ENDPOINTS.EMERGENCY_DATA);
  },
  
  // Update emergency data
  async updateEmergencyData(data: EmergencyData) {
    return apiClient.put(ENDPOINTS.EMERGENCY_DATA, data);
  },
  
  // Get QR code data
  async getQrData() {
    return apiClient.get(ENDPOINTS.EMERGENCY_QR);
  },
};
