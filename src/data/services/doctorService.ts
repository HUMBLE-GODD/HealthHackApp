/**
 * Doctor Service Stub
 * TODO: Implement actual doctor operations when backend is ready
 */

// TODO: Import API client when backend is ready
// import { apiClient } from '../api/client';

/**
 * Get doctor profile
 * TODO: Implement actual API call
 */
export const getDoctorProfile = async (doctorId: string): Promise<any> => {
  console.log('TODO: Implement getDoctorProfile API call', { doctorId });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Get doctor's patient list
 * TODO: Implement actual API call
 */
export const getPatientList = async (doctorId: string): Promise<any[]> => {
  console.log('TODO: Implement getPatientList API call', { doctorId });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Get patient details (from doctor perspective)
 * TODO: Implement actual API call
 */
export const getPatientDetails = async (doctorId: string, patientId: string): Promise<any> => {
  console.log('TODO: Implement getPatientDetails API call', { doctorId, patientId });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Create prescription
 * TODO: Implement actual API call
 */
export const createPrescription = async (doctorId: string, patientId: string, prescriptionData: any): Promise<any> => {
  console.log('TODO: Implement createPrescription API call', { doctorId, patientId, prescriptionData });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Update prescription
 * TODO: Implement actual API call
 */
export const updatePrescription = async (prescriptionId: string, prescriptionData: any): Promise<any> => {
  console.log('TODO: Implement updatePrescription API call', { prescriptionId, prescriptionData });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Add clinical notes
 * TODO: Implement actual API call
 */
export const addClinicalNotes = async (doctorId: string, patientId: string, notes: string): Promise<any> => {
  console.log('TODO: Implement addClinicalNotes API call', { doctorId, patientId, notes });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Scan QR and get patient access
 * TODO: Implement actual API call
 */
export const scanPatientQR = async (doctorId: string, qrToken: string): Promise<any> => {
  console.log('TODO: Implement scanPatientQR API call', { doctorId, qrToken });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Get doctor dashboard stats
 * TODO: Implement actual API call
 */
export const getDashboardStats = async (doctorId: string): Promise<any> => {
  console.log('TODO: Implement getDashboardStats API call', { doctorId });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Get today's appointments
 * TODO: Implement actual API call
 */
export const getTodayAppointments = async (doctorId: string): Promise<any[]> => {
  console.log('TODO: Implement getTodayAppointments API call', { doctorId });
  throw new Error('Doctor service not implemented - UI only mode');
};

/**
 * Start video call with patient
 * TODO: Implement actual API call
 */
export const startVideoCall = async (doctorId: string, patientId: string): Promise<any> => {
  console.log('TODO: Implement startVideoCall API call', { doctorId, patientId });
  throw new Error('Doctor service not implemented - UI only mode');
};
