/**
 * Phone Input Screen
 * First step of OTP authentication flow
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useDispatch, useSelector } from 'react-redux';
import { Colors, Typography, Spacing } from '@core/theme';
import { Button, Input } from '@presentation/components/common';
import { AuthStackParamList } from '@presentation/navigation/AuthNavigator';
import { sendOtp, clearError } from '@data/store/slices/authSlice';
import { AppDispatch, RootState } from '@data/store';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'PhoneInput'>;

export const PhoneInputScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (error) {
      setLocalError(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const validatePhone = (phone: string): boolean => {
    // Indian phone number validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  const handleContinue = async () => {
    setLocalError('');

    if (!validatePhone(phoneNumber)) {
      setLocalError('Please enter a valid 10-digit mobile number');
      return;
    }

    try {
      const result = await dispatch(sendOtp(phoneNumber)).unwrap();
      // Show demo OTP hint if available
      if (result.demoOtp) {
        Alert.alert('Demo Mode', `Use OTP: ${result.demoOtp} to verify`);
      }
      navigation.navigate('OTPVerify', { phoneNumber });
    } catch (err) {
      setLocalError(err as string);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Welcome to HealthApp</Text>
          <Text style={styles.subtitle}>
            Enter your mobile number to continue
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Mobile Number"
            placeholder="Enter 10-digit number"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="phone-pad"
            maxLength={10}
            error={localError || undefined}
            hint="We will send you an OTP to verify"
          />

          <Button
            title="Continue"
            onPress={handleContinue}
            loading={isLoading}
            disabled={phoneNumber.length < 10}
            fullWidth
            size="large"
          />
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            By continuing, you agree to our Terms of Service and Privacy Policy
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  header: {
    marginTop: Spacing.xxl,
    marginBottom: Spacing.xl,
  },
  title: {
    ...Typography.h1,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.bodyLarge,
    color: Colors.textSecondary,
  },
  form: {
    flex: 1,
  },
  footer: {
    paddingVertical: Spacing.lg,
  },
  footerText: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
