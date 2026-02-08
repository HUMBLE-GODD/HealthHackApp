/**
 * Doctor Navigator
 * Navigation for doctor mode features
 */

import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors } from '@core/theme';

// Screens
import { DoctorDashboardScreen, PatientListScreen, PatientDetailScreen, PrescriptionEditScreen, ClinicalNotesScreen } from '../screens/doctor';
import { QRScanScreen } from '../screens/qr';
import { ChatListScreen, ChatScreen } from '../screens/chat';
import { VideoCallScreen } from '../screens/video';
import { SettingsScreen } from '../screens/settings';

export type DoctorTabParamList = {
  Dashboard: undefined;
  Patients: undefined;
  Chat: undefined;
  Settings: undefined;
};

export type DoctorStackParamList = {
  MainTabs: undefined;
  QRScan: undefined;
  PatientDetail: { patientId: string; patientName: string };
  PrescriptionEdit: { patientId: string; prescriptionId?: string };
  ClinicalNotes: { patientId: string };
  ChatConversation: { conversationId: string; patientName: string };
  VideoCall: { conversationId: string; patientName: string };
};

const Tab = createBottomTabNavigator<DoctorTabParamList>();
const Stack = createNativeStackNavigator<DoctorStackParamList>();

const DoctorTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DoctorDashboardScreen}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <Tab.Screen 
        name="Patients" 
        component={PatientListScreen}
        options={{ tabBarLabel: 'Patients' }}
      />
      <Tab.Screen 
        name="Chat" 
        component={ChatListScreen}
        options={{ tabBarLabel: 'Chat' }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ tabBarLabel: 'Settings' }}
      />
    </Tab.Navigator>
  );
};

export const DoctorNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={DoctorTabs} />
      <Stack.Screen name="QRScan" component={QRScanScreen} />
      <Stack.Screen name="PatientDetail" component={PatientDetailScreen} />
      <Stack.Screen name="PrescriptionEdit" component={PrescriptionEditScreen} />
      <Stack.Screen name="ClinicalNotes" component={ClinicalNotesScreen} />
      <Stack.Screen name="ChatConversation" component={ChatScreen} />
      <Stack.Screen 
        name="VideoCall" 
        component={VideoCallScreen}
        options={{ gestureEnabled: false }}
      />
    </Stack.Navigator>
  );
};
