/**
 * Doctor API Service
 * Handles doctor-specific API calls
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';

export interface Patient {
  id: string;
  userId: string;
  name: string;
  phone: string;
  bloodGroup: string | null;
  conditions: string[];
}

export interface PatientDetail extends Patient {
  dateOfBirth: string | null;
  allergies: string[];
  emergency: {
    bloodGroup: string;
    allergies: string[];
    currentMeds: string[];
    emergencyContact: string;
  } | null;
  medications: Array<{
    id: string;
    name: string;
    dosage: string;
    frequency: string;
  }>;
  prescriptions: Array<{
    id: string;
    imageUrl: string;
    status: string;
    createdAt: string;
  }>;
}

export interface DoctorDashboard {
  doctor: {
    name: string;
    specialty: string;
  };
  stats: {
    totalPatients: number;
    todayMessages: number;
    pendingConsults: number;
  };
  recentActivity: any[];
}

export const doctorApi = {
  // Get doctor dashboard
  async getDashboard(): Promise<{ success: boolean; dashboard?: DoctorDashboard }> {
    return apiClient.get(ENDPOINTS.DOCTOR_DASHBOARD);
  },
  
  // Get all patients
  async getPatients(): Promise<{ success: boolean; patients: Patient[] }> {
    return apiClient.get(ENDPOINTS.DOCTOR_PATIENTS);
  },
  
  // Get patient details
  async getPatientDetail(id: string): Promise<{ success: boolean; patient?: PatientDetail }> {
    return apiClient.get(ENDPOINTS.DOCTOR_PATIENT_DETAIL(id));
  },
};
