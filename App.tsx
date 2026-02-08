/**
 * App Entry Point
 * Stack Navigator with Role-Based Login Flow
 * 
 * Navigation Structure:
 * - RoleSelection (entry point)
 *   - Patient → PatientDashboard → [Patient Screens]
 *   - Doctor → DoctorLogin → DoctorHome → [Doctor Screens]
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import {
  RoleSelectionScreen,
  PatientDashboardScreen,
  HealthHubScreen,
  EmergencyCardScreen,
  PrescriptionUploadScreen,
  ChatScreen,
  ReportsScreen,
  MedicinesScreen,
  DoctorDashboardScreen,
  SettingsScreen,
  DoctorLoginScreen,
  DoctorHomeScreen,
  PatientSearchOrQRScreen,
  PatientTimelinePreviewScreen,
  CapturePrescriptionScreen,
  OCRResultPreviewScreen,
  MedicineEnrichmentScreen,
  DecisionToggleScreen,
  DoctorPatientListScreen,
} from './src/screens';

export type RootStackParamList = {
  // Entry
  RoleSelection: undefined;
  
  // Patient Mode
  PatientDashboard: undefined;
  HealthHub: undefined;
  EmergencyCard: undefined;
  PrescriptionUpload: undefined;
  Chat: undefined;
  Reports: undefined;
  Medicines: undefined;
  DoctorDashboard: undefined; // Old patient-view doctor dashboard
  Settings: undefined;
  
  // Doctor Mode
  DoctorLogin: undefined;
  DoctorHome: undefined;
  PatientSearchOrQR: undefined;
  PatientTimelinePreview: undefined;
  CapturePrescription: undefined;
  OCRResultPreview: undefined;
  MedicineEnrichment: undefined;
  DecisionToggle: undefined;
  DoctorPatientList: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = (): React.JSX.Element => {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="RoleSelection"
          screenOptions={{
            headerShown: false,
            animation: 'slide_from_right',
          }}
        >
          {/* Entry Point */}
          <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
          
          {/* Patient Mode Screens */}
          <Stack.Screen name="PatientDashboard" component={PatientDashboardScreen} />
          <Stack.Screen name="HealthHub" component={HealthHubScreen} />
          <Stack.Screen name="EmergencyCard" component={EmergencyCardScreen} />
          <Stack.Screen name="PrescriptionUpload" component={PrescriptionUploadScreen} />
          <Stack.Screen name="Chat" component={ChatScreen} />
          <Stack.Screen name="Reports" component={ReportsScreen} />
          <Stack.Screen name="Medicines" component={MedicinesScreen} />
          <Stack.Screen name="DoctorDashboard" component={DoctorDashboardScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          
          {/* Doctor Mode Screens */}
          <Stack.Screen name="DoctorLogin" component={DoctorLoginScreen} />
          <Stack.Screen name="DoctorHome" component={DoctorHomeScreen} />
          <Stack.Screen name="PatientSearchOrQR" component={PatientSearchOrQRScreen} />
          <Stack.Screen name="PatientTimelinePreview" component={PatientTimelinePreviewScreen} />
          <Stack.Screen name="CapturePrescription" component={CapturePrescriptionScreen} />
          <Stack.Screen name="OCRResultPreview" component={OCRResultPreviewScreen} />
          <Stack.Screen name="MedicineEnrichment" component={MedicineEnrichmentScreen} />
          <Stack.Screen name="DecisionToggle" component={DecisionToggleScreen} />
          <Stack.Screen name="DoctorPatientList" component={DoctorPatientListScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default App;
