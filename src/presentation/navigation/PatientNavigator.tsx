/**
 * Patient Navigator
 * Updated navigation structure: Home | Reports | Chat | Emergency | Profile
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';
import { Colors, Typography } from '@core/theme';

// Patient Screens
import {
  PatientDashboardScreen,
  MyHealthHubScreen,
  MedicineListScreen,
  MedicineReminderScreen,
  TimelineScreen,
  ReportsScreen,
  ChatListScreen,
  ChatDetailScreen,
  VideoCallScreen,
  FamilyAccessScreen,
  ProfileScreen,
} from '@presentation/screens/patient';

// Other screens
import { PrescriptionUploadScreen } from '@presentation/screens/patient/PrescriptionUploadScreen';
import { AISummaryScreen } from '@presentation/screens/patient/AISummaryScreen';
import { EmergencyScreen } from '@presentation/screens/emergency/EmergencyScreen';
import { QRGenerateScreen } from '@presentation/screens/qr/QRScreens';

// Tab Icon Component
const TabIcon: React.FC<{ icon: string; focused: boolean }> = ({ icon, focused }) => (
  <View style={[styles.tabIcon, focused && styles.tabIconActive]}>
    <Text style={styles.tabIconText}>{icon}</Text>
  </View>
);

// Navigator types
export type PatientTabParamList = {
  Home: undefined;
  Medicines: undefined;
  Timeline: undefined;
  Chat: undefined;
  Profile: undefined;
};

export type PatientStackParamList = {
  MainTabs: { screen?: keyof PatientTabParamList };
  MyHealthHub: undefined;
  PrescriptionUpload: undefined;
  AISummary: { prescriptionId: string };
  Emergency: undefined;
  QRGenerate: undefined;
  Reports: undefined;
  MedicineReminder: undefined;
  FamilyAccess: undefined;
  ChatDetail: { conversationId: string; doctorName: string };
  VideoCall: { conversationId: string; doctorName: string };
};

const Tab = createBottomTabNavigator<PatientTabParamList>();
const Stack = createNativeStackNavigator<PatientStackParamList>();

// Bottom Tab Navigator
const PatientTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: true,
        tabBarLabelStyle: styles.tabLabel,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        headerShown: false,
      }}
    >
      <Tab.Screen
        name="Home"
        component={PatientDashboardScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="🏠" focused={focused} />,
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Medicines"
        component={MedicineListScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="💊" focused={focused} />,
          tabBarLabel: 'Medicines',
        }}
      />
      <Tab.Screen
        name="Timeline"
        component={TimelineScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="📅" focused={focused} />,
          tabBarLabel: 'Timeline',
        }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatListScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="💬" focused={focused} />,
          tabBarLabel: 'Chat',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => <TabIcon icon="👤" focused={focused} />,
          tabBarLabel: 'Profile',
        }}
      />
    </Tab.Navigator>
  );
};

// Main Stack Navigator
export const PatientNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MainTabs" component={PatientTabNavigator} />
      <Stack.Screen name="MyHealthHub" component={MyHealthHubScreen} />
      <Stack.Screen name="PrescriptionUpload" component={PrescriptionUploadScreen} />
      <Stack.Screen name="AISummary" component={AISummaryScreen} />
      <Stack.Screen 
        name="Emergency" 
        component={EmergencyScreen}
        options={{ animation: 'fade' }}
      />
      <Stack.Screen name="QRGenerate" component={QRGenerateScreen} />
      <Stack.Screen name="Reports" component={ReportsScreen} />
      <Stack.Screen name="MedicineReminder" component={MedicineReminderScreen} />
      <Stack.Screen name="FamilyAccess" component={FamilyAccessScreen} />
      <Stack.Screen name="ChatDetail" component={ChatDetailScreen} />
      <Stack.Screen 
        name="VideoCall" 
        component={VideoCallScreen}
        options={{ 
          animation: 'fade',
          presentation: 'fullScreenModal',
        }}
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    height: 65,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabLabel: {
    ...Typography.caption,
    fontSize: 11,
  },
  tabIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabIconActive: {
    backgroundColor: Colors.primaryLight,
  },
  tabIconText: {
    fontSize: 20,
  },
});
