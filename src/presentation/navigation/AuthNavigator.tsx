/**
 * Auth Navigator
 * Handles OTP login and role selection
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth Screens
import { PhoneInputScreen } from '../screens/auth/PhoneInputScreen';
import { OTPVerifyScreen } from '../screens/auth/OTPVerifyScreen';
import { RoleSelectScreen } from '../screens/auth/RoleSelectScreen';

export type AuthStackParamList = {
  PhoneInput: undefined;
  OTPVerify: { phoneNumber: string };
  RoleSelect: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="PhoneInput" component={PhoneInputScreen} />
      <Stack.Screen name="OTPVerify" component={OTPVerifyScreen} />
      <Stack.Screen name="RoleSelect" component={RoleSelectScreen} />
    </Stack.Navigator>
  );
};
