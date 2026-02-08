/**
 * App Navigator
 * Main navigation structure with Auth, Patient, and Doctor flows
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import { RootState } from '@data/store';

// Navigators
import { AuthNavigator } from './AuthNavigator';
import { PatientNavigator } from './PatientNavigator';
import { DoctorNavigator } from './DoctorNavigator';

// Screens
import { EmergencyScreen } from '../screens/emergency/EmergencyScreen';

export type RootStackParamList = {
  Auth: undefined;
  Patient: undefined;
  Doctor: undefined;
  Emergency: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);
  const { isEmergencyModeActive } = useSelector((state: RootState) => state.emergency);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {/* Emergency Mode takes highest priority - accessible even when not authenticated */}
        {isEmergencyModeActive && (
          <Stack.Screen 
            name="Emergency" 
            component={EmergencyScreen}
            options={{ gestureEnabled: false }}
          />
        )}

        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : role === 'doctor' ? (
          <Stack.Screen name="Doctor" component={DoctorNavigator} />
        ) : (
          <Stack.Screen name="Patient" component={PatientNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
