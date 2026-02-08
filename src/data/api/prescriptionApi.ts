/**
 * Prescription API Service
 * Handles prescription upload and AI analysis
 */

import { apiClient } from './client';
import { ENDPOINTS } from './config';

export interface PrescriptionAnalysis {
  success: boolean;
  confidence: number;
  medicines: Array<{
    name: string;
    dosage: string;
    frequency: string;
    duration: string;
  }>;
  dietAdvice: string[];
  warnings: string[];
  rawText?: string;
}

export const prescriptionApi = {
  // Upload prescription image
  async upload(file: { uri: string; type: string; name: string }) {
    return apiClient.uploadFile(ENDPOINTS.PRESCRIPTION_UPLOAD, file);
  },
  
  // Get prescription list
  async getList() {
    return apiClient.get(ENDPOINTS.PRESCRIPTION_LIST);
  },
  
  // Get prescription detail
  async getDetail(id: string) {
    return apiClient.get(ENDPOINTS.PRESCRIPTION_DETAIL(id));
  },
  
  // Get AI analysis
  async getAnalysis(id: string): Promise<{
    success: boolean;
    status: string;
    analysis?: PrescriptionAnalysis;
  }> {
    return apiClient.get(ENDPOINTS.PRESCRIPTION_ANALYSIS(id));
  },
};
