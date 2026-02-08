/**
 * Comprehensive Mock Data for HealthApp
 * All data structures match future API response formats
 * TODO: Replace with real API calls when backend is ready
 */

// ==================== PATIENT DATA ====================

export const mockPatientProfile = {
  id: 'patient_001',
  name: 'Rajesh Kumar',
  age: 58,
  gender: 'Male',
  bloodGroup: 'B+',
  phone: '+91 98765 43210',
  email: 'rajesh.kumar@email.com',
  address: '42, Shanti Nagar, Mumbai - 400001',
  profileImage: null, // TODO: Add image URL when storage is ready
  emergencyMode: false,
  lastUpdated: new Date().toISOString(),
};

export const mockEmergencyData = {
  patientName: 'Rajesh Kumar',
  age: 58,
  bloodGroup: 'B+',
  allergies: ['Penicillin', 'Sulfa Drugs', 'Aspirin'],
  currentMedications: [
    { id: 'med_1', name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', timing: 'After meals' },
    { id: 'med_2', name: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', timing: 'Morning' },
    { id: 'med_3', name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', timing: 'At night' },
    { id: 'med_4', name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', timing: 'Morning' },
  ],
  chronicConditions: ['Type 2 Diabetes', 'Hypertension', 'High Cholesterol'],
  pastSurgeries: [
    { name: 'Appendectomy', year: 2015, hospital: 'Apollo Hospital, Mumbai' },
    { name: 'Cataract Surgery (Left Eye)', year: 2020, hospital: 'Lilavati Hospital' },
  ],
  emergencyContacts: [
    { id: '1', name: 'Priya Kumar', phone: '+91 98765 43210', relationship: 'Spouse' },
    { id: '2', name: 'Arun Kumar', phone: '+91 98765 67890', relationship: 'Son' },
    { id: '3', name: 'Dr. Anil Sharma', phone: '+91 98765 12345', relationship: 'Primary Doctor' },
  ],
  doctorName: 'Dr. Anil Sharma',
  doctorPhone: '+91 98765 12345',
  doctorSpecialty: 'General Medicine',
  hospitalName: 'Apollo Hospital',
  insuranceProvider: 'Star Health Insurance',
  policyNumber: 'SH-2024-78901234',
  lastUpdated: new Date().toISOString(),
};

// ==================== MEDICINES & REMINDERS ====================

export const mockMedicines = [
  {
    id: 'med_1',
    name: 'Metformin 500mg',
    genericName: 'Metformin Hydrochloride',
    category: 'Antidiabetic',
    dosage: '500mg',
    frequency: 'Twice daily',
    timing: ['08:00 AM', '08:00 PM'],
    duration: '30 days',
    instructions: 'Take after meals with water',
    sideEffects: ['Nausea', 'Stomach upset'],
    prescribedBy: 'Dr. Anil Sharma',
    prescribedDate: '2024-01-15',
    refillDate: '2024-02-15',
    remainingDays: 18,
    compliance: 92,
  },
  {
    id: 'med_2',
    name: 'Amlodipine 5mg',
    genericName: 'Amlodipine Besylate',
    category: 'Antihypertensive',
    dosage: '5mg',
    frequency: 'Once daily',
    timing: ['08:00 AM'],
    duration: '30 days',
    instructions: 'Take in the morning with or without food',
    sideEffects: ['Swelling in ankles', 'Dizziness'],
    prescribedBy: 'Dr. Anil Sharma',
    prescribedDate: '2024-01-15',
    refillDate: '2024-02-15',
    remainingDays: 18,
    compliance: 88,
  },
  {
    id: 'med_3',
    name: 'Atorvastatin 20mg',
    genericName: 'Atorvastatin Calcium',
    category: 'Cholesterol Lowering',
    dosage: '20mg',
    frequency: 'Once daily',
    timing: ['10:00 PM'],
    duration: '30 days',
    instructions: 'Take at bedtime for best results',
    sideEffects: ['Muscle pain', 'Headache'],
    prescribedBy: 'Dr. Anil Sharma',
    prescribedDate: '2024-01-15',
    refillDate: '2024-02-15',
    remainingDays: 18,
    compliance: 95,
  },
];

export const mockReminders = [
  { id: 'rem_1', medicineId: 'med_1', time: '08:00 AM', taken: true, date: new Date().toISOString() },
  { id: 'rem_2', medicineId: 'med_2', time: '08:00 AM', taken: true, date: new Date().toISOString() },
  { id: 'rem_3', medicineId: 'med_3', time: '10:00 PM', taken: false, date: new Date().toISOString() },
  { id: 'rem_4', medicineId: 'med_1', time: '08:00 PM', taken: false, date: new Date().toISOString() },
];

// ==================== HEALTH REPORTS ====================

export const mockReports = [
  {
    id: 'rep_1',
    type: 'Blood Test',
    name: 'Complete Blood Count (CBC)',
    date: '2024-01-20',
    lab: 'SRL Diagnostics',
    status: 'completed',
    hasAbnormal: true,
    abnormalCount: 2,
    results: [
      { test: 'Hemoglobin', value: '12.5', unit: 'g/dL', normalRange: '13.0-17.0', status: 'low' },
      { test: 'WBC', value: '7500', unit: '/μL', normalRange: '4000-11000', status: 'normal' },
      { test: 'Platelets', value: '250000', unit: '/μL', normalRange: '150000-400000', status: 'normal' },
      { test: 'RBC', value: '4.2', unit: 'million/μL', normalRange: '4.5-5.5', status: 'low' },
    ],
  },
  {
    id: 'rep_2',
    type: 'Blood Sugar',
    name: 'HbA1c Test',
    date: '2024-01-18',
    lab: 'Thyrocare',
    status: 'completed',
    hasAbnormal: true,
    abnormalCount: 1,
    results: [
      { test: 'HbA1c', value: '7.2', unit: '%', normalRange: '< 5.7', status: 'high' },
      { test: 'Fasting Blood Sugar', value: '126', unit: 'mg/dL', normalRange: '70-100', status: 'high' },
    ],
  },
  {
    id: 'rep_3',
    type: 'Lipid Profile',
    name: 'Lipid Panel',
    date: '2024-01-10',
    lab: 'SRL Diagnostics',
    status: 'completed',
    hasAbnormal: false,
    abnormalCount: 0,
    results: [
      { test: 'Total Cholesterol', value: '185', unit: 'mg/dL', normalRange: '< 200', status: 'normal' },
      { test: 'LDL', value: '98', unit: 'mg/dL', normalRange: '< 100', status: 'normal' },
      { test: 'HDL', value: '52', unit: 'mg/dL', normalRange: '> 40', status: 'normal' },
      { test: 'Triglycerides', value: '145', unit: 'mg/dL', normalRange: '< 150', status: 'normal' },
    ],
  },
  {
    id: 'rep_4',
    type: 'Scan',
    name: 'Chest X-Ray',
    date: '2024-01-05',
    lab: 'Apollo Radiology',
    status: 'completed',
    hasAbnormal: false,
    abnormalCount: 0,
    results: [{ test: 'Findings', value: 'Normal study', unit: '', normalRange: '', status: 'normal' }],
  },
];

export const mockPrescriptions = [
  {
    id: 'presc_1',
    date: '2024-01-15',
    doctorName: 'Dr. Anil Sharma',
    hospital: 'Apollo Hospital',
    diagnosis: 'Type 2 Diabetes, Hypertension',
    medicines: mockMedicines.slice(0, 3),
    notes: 'Continue current medications. Review after 1 month.',
    followUpDate: '2024-02-15',
    imageUrl: null, // TODO: Add prescription image URL
  },
  {
    id: 'presc_2',
    date: '2023-12-01',
    doctorName: 'Dr. Priya Mehta',
    hospital: 'Fortis Hospital',
    diagnosis: 'Seasonal Flu',
    medicines: [
      { id: 'temp_1', name: 'Paracetamol', dosage: '500mg', frequency: 'Thrice daily', duration: '5 days' },
      { id: 'temp_2', name: 'Cetrizine', dosage: '10mg', frequency: 'Once daily', duration: '5 days' },
    ],
    notes: 'Rest and drink plenty of fluids.',
    followUpDate: null,
    imageUrl: null,
  },
];

// ==================== HEALTH TIMELINE ====================

export const mockTimelineEvents = [
  {
    id: 'evt_1',
    type: 'prescription',
    title: 'New Prescription',
    description: 'Dr. Anil Sharma prescribed medications for diabetes and hypertension',
    date: '2024-01-15',
    icon: '💊',
    severity: 'info',
  },
  {
    id: 'evt_2',
    type: 'lab_report',
    title: 'Blood Test Results',
    description: 'HbA1c: 7.2% - Slightly elevated. Discuss with doctor.',
    date: '2024-01-18',
    icon: '🔬',
    severity: 'warning',
  },
  {
    id: 'evt_3',
    type: 'lab_report',
    title: 'CBC Test',
    description: 'Hemoglobin slightly low at 12.5 g/dL',
    date: '2024-01-20',
    icon: '🩸',
    severity: 'warning',
  },
  {
    id: 'evt_4',
    type: 'scan',
    title: 'Chest X-Ray',
    description: 'Normal study - No abnormalities detected',
    date: '2024-01-05',
    icon: '📷',
    severity: 'success',
  },
  {
    id: 'evt_5',
    type: 'appointment',
    title: 'Doctor Consultation',
    description: 'Follow-up with Dr. Anil Sharma',
    date: '2024-02-15',
    icon: '👨‍⚕️',
    severity: 'info',
  },
  {
    id: 'evt_6',
    type: 'surgery',
    title: 'Cataract Surgery',
    description: 'Left eye cataract surgery completed at Lilavati Hospital',
    date: '2020-08-15',
    icon: '🏥',
    severity: 'info',
  },
  {
    id: 'evt_7',
    type: 'diagnosis',
    title: 'Diabetes Diagnosis',
    description: 'Diagnosed with Type 2 Diabetes',
    date: '2019-03-10',
    icon: '📋',
    severity: 'critical',
  },
];

// ==================== AI HEALTH INSIGHTS ====================

export const mockAIInsights = {
  overallHealth: 'Good',
  riskLevel: 'Moderate',
  lastAnalyzed: new Date().toISOString(),
  summary: 'Your health is generally stable. Blood sugar levels need attention. Continue medications as prescribed.',
  insights: [
    {
      id: 'insight_1',
      type: 'warning',
      title: 'Blood Sugar Control',
      description: 'Your HbA1c is 7.2%, slightly above target. Consider dietary modifications.',
      recommendations: [
        'Reduce refined carbohydrate intake',
        'Increase fiber-rich foods (dal, vegetables)',
        'Walk for 30 minutes daily after meals',
      ],
    },
    {
      id: 'insight_2',
      type: 'info',
      title: 'Cholesterol Well Managed',
      description: 'Your lipid profile is within normal range. Continue current medications.',
      recommendations: ['Continue Atorvastatin as prescribed', 'Maintain heart-healthy diet'],
    },
    {
      id: 'insight_3',
      type: 'warning',
      title: 'Hemoglobin Low',
      description: 'Hemoglobin at 12.5 g/dL is slightly below normal for men.',
      recommendations: [
        'Include iron-rich foods (spinach, dates, jaggery)',
        'Vitamin C helps iron absorption',
        'Discuss with doctor if fatigue persists',
      ],
    },
  ],
  dietSuggestions: {
    breakfast: ['Oats upma with vegetables', 'Moong dal chilla', 'Vegetable poha (limited rice)'],
    lunch: ['2 rotis with dal and sabzi', 'Brown rice pulao with raita', 'Khichdi with vegetables'],
    dinner: ['1 roti with sabzi', 'Grilled fish with salad', 'Vegetable soup with multigrain bread'],
    snacks: ['Roasted chana', 'Handful of almonds', 'Buttermilk', 'Sprouts salad'],
    avoid: ['White rice in large quantities', 'Sugary drinks', 'Fried foods', 'Refined flour products'],
  },
  disclaimer: 'This AI analysis is for informational purposes only. Always consult your doctor for medical decisions.',
};

// ==================== CHAT MESSAGES ====================

export const mockChatConversations = [
  {
    id: 'conv_1',
    doctorId: 'doc_1',
    doctorName: 'Dr. Anil Sharma',
    doctorSpecialty: 'General Medicine',
    doctorImage: null,
    lastMessage: 'Your reports look fine. Continue medications.',
    lastMessageTime: '2024-01-20T10:30:00',
    unreadCount: 0,
    isOnline: true,
  },
  {
    id: 'conv_2',
    doctorId: 'doc_2',
    doctorName: 'Dr. Priya Mehta',
    doctorSpecialty: 'Diabetologist',
    doctorImage: null,
    lastMessage: 'Please share your latest HbA1c report.',
    lastMessageTime: '2024-01-18T15:45:00',
    unreadCount: 1,
    isOnline: false,
  },
];

export const mockChatMessages = [
  {
    id: 'msg_1',
    conversationId: 'conv_1',
    senderId: 'patient_001',
    senderType: 'patient',
    message: 'Good morning Doctor. I wanted to share my recent blood test results.',
    timestamp: '2024-01-20T09:00:00',
    status: 'read',
  },
  {
    id: 'msg_2',
    conversationId: 'conv_1',
    senderId: 'doc_1',
    senderType: 'doctor',
    message: 'Good morning Rajesh. Please share the reports.',
    timestamp: '2024-01-20T09:15:00',
    status: 'read',
  },
  {
    id: 'msg_3',
    conversationId: 'conv_1',
    senderId: 'patient_001',
    senderType: 'patient',
    message: 'I have attached the CBC and HbA1c reports.',
    timestamp: '2024-01-20T09:20:00',
    status: 'read',
    attachment: { type: 'report', name: 'Blood_Test_Jan2024.pdf' },
  },
  {
    id: 'msg_4',
    conversationId: 'conv_1',
    senderId: 'doc_1',
    senderType: 'doctor',
    message: 'Your reports look fine. HbA1c is slightly elevated but manageable. Continue medications. We can review again next month.',
    timestamp: '2024-01-20T10:30:00',
    status: 'read',
  },
  {
    id: 'msg_5',
    conversationId: 'conv_1',
    senderId: 'patient_001',
    senderType: 'patient',
    message: 'Thank you Doctor. Should I modify my diet?',
    timestamp: '2024-01-20T10:35:00',
    status: 'read',
  },
  {
    id: 'msg_6',
    conversationId: 'conv_1',
    senderId: 'doc_1',
    senderType: 'doctor',
    message: 'Yes, try to reduce rice intake and increase vegetables. Walk for 30 mins after dinner.',
    timestamp: '2024-01-20T10:40:00',
    status: 'delivered',
  },
];

// ==================== FAMILY ACCESS ====================

export const mockFamilyMembers = [
  {
    id: 'fam_1',
    name: 'Priya Kumar',
    relationship: 'Spouse',
    phone: '+91 98765 43210',
    email: 'priya.kumar@email.com',
    hasAccess: true,
    accessLevel: 'full',
    permissions: ['view_records', 'view_medications', 'emergency_access', 'receive_alerts'],
    linkedDate: '2023-06-15',
  },
  {
    id: 'fam_2',
    name: 'Arun Kumar',
    relationship: 'Son',
    phone: '+91 98765 67890',
    email: 'arun.kumar@email.com',
    hasAccess: true,
    accessLevel: 'limited',
    permissions: ['view_records', 'emergency_access'],
    linkedDate: '2023-08-20',
  },
];

// ==================== DOCTOR DATA ====================

export const mockDoctors = [
  {
    id: 'doc_1',
    name: 'Dr. Anil Sharma',
    specialty: 'General Medicine',
    hospital: 'Apollo Hospital',
    experience: '20 years',
    rating: 4.8,
    consultationFee: 800,
    availableSlots: ['10:00 AM', '11:00 AM', '3:00 PM', '4:00 PM'],
    isOnline: true,
  },
  {
    id: 'doc_2',
    name: 'Dr. Priya Mehta',
    specialty: 'Diabetologist',
    hospital: 'Fortis Hospital',
    experience: '15 years',
    rating: 4.9,
    consultationFee: 1000,
    availableSlots: ['9:00 AM', '2:00 PM', '5:00 PM'],
    isOnline: false,
  },
  {
    id: 'doc_3',
    name: 'Dr. Vikram Singh',
    specialty: 'Cardiologist',
    hospital: 'Lilavati Hospital',
    experience: '18 years',
    rating: 4.7,
    consultationFee: 1200,
    availableSlots: ['11:00 AM', '4:00 PM'],
    isOnline: true,
  },
];

// ==================== DOCTOR DASHBOARD DATA ====================

export const mockDoctorPatients = [
  {
    id: 'patient_001',
    name: 'Rajesh Kumar',
    age: 58,
    gender: 'Male',
    condition: 'Type 2 Diabetes, Hypertension',
    lastVisit: '2024-01-15',
    nextAppointment: '2024-02-15',
    status: 'stable',
    riskLevel: 'moderate',
  },
  {
    id: 'patient_002',
    name: 'Sunita Devi',
    age: 52,
    gender: 'Female',
    condition: 'Hypothyroidism',
    lastVisit: '2024-01-18',
    nextAppointment: '2024-02-18',
    status: 'improving',
    riskLevel: 'low',
  },
  {
    id: 'patient_003',
    name: 'Amit Patel',
    age: 65,
    gender: 'Male',
    condition: 'COPD, Heart Disease',
    lastVisit: '2024-01-10',
    nextAppointment: '2024-01-25',
    status: 'needs_attention',
    riskLevel: 'high',
  },
  {
    id: 'patient_004',
    name: 'Meera Iyer',
    age: 45,
    gender: 'Female',
    condition: 'Migraine, Anxiety',
    lastVisit: '2024-01-12',
    nextAppointment: '2024-02-12',
    status: 'stable',
    riskLevel: 'low',
  },
];

export const mockDoctorStats = {
  totalPatients: 156,
  appointmentsToday: 8,
  pendingReports: 3,
  messagesUnread: 5,
  upcomingAppointments: [
    { patientName: 'Amit Patel', time: '10:00 AM', type: 'Follow-up' },
    { patientName: 'New Patient', time: '11:00 AM', type: 'Consultation' },
    { patientName: 'Sunita Devi', time: '3:00 PM', type: 'Report Review' },
  ],
};

// ==================== TYPE DEFINITIONS ====================

export type PatientProfile = typeof mockPatientProfile;
export type EmergencyData = typeof mockEmergencyData;
export type Medicine = typeof mockMedicines[0];
export type Report = typeof mockReports[0];
export type TimelineEvent = typeof mockTimelineEvents[0];
export type ChatConversation = typeof mockChatConversations[0];
export type ChatMessage = typeof mockChatMessages[0];
export type FamilyMember = typeof mockFamilyMembers[0];
export type Doctor = typeof mockDoctors[0];
export type DoctorPatient = typeof mockDoctorPatients[0];
