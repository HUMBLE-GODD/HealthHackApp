/**
 * OTP Verification Screen
 * Second step of authentication flow
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, BorderRadius, FontSize } from '@core/theme';
import { Button, ScreenHeader } from '@presentation/components/common';
import { AuthStackParamList } from '@presentation/navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'OTPVerify'>;
type RouteProps = RouteProp<AuthStackParamList, 'OTPVerify'>;

const OTP_LENGTH = 6;

export const OTPVerifyScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProps>();
  const { phoneNumber } = route.params;

  const [otp, setOtp] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);

  const inputRefs = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setResendTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOtpChange = (value: string, index: number) => {
    if (value.length > 1) {
      // Handle paste
      const pastedOtp = value.slice(0, OTP_LENGTH).split('');
      const newOtp = [...otp];
      pastedOtp.forEach((char, i) => {
        if (index + i < OTP_LENGTH) {
          newOtp[index + i] = char;
        }
      });
      setOtp(newOtp);
      inputRefs.current[Math.min(index + pastedOtp.length, OTP_LENGTH - 1)]?.focus();
    } else {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < OTP_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
    setError('');
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== OTP_LENGTH) {
      setError('Please enter the complete OTP');
      return;
    }

    setIsLoading(true);
    setError('');

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      // For demo, accept any OTP
      navigation.navigate('RoleSelect');
    }, 1500);
  };

  const handleResend = () => {
    if (resendTimer === 0) {
      setResendTimer(30);
      // Trigger resend OTP logic
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScreenHeader
        title="Verify OTP"
        onBack={() => navigation.goBack()}
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.content}
      >
        {/* Info */}
        <View style={styles.info}>
          <Text style={styles.infoText}>
            We sent a 6-digit code to
          </Text>
          <Text style={styles.phoneText}>+91 {phoneNumber}</Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => { inputRefs.current[index] = ref; }}
              style={[
                styles.otpInput,
                digit ? styles.otpInputFilled : undefined,
                error ? styles.otpInputError : undefined,
              ]}
              value={digit}
              onChangeText={(value) => handleOtpChange(value, index)}
              onKeyPress={({ nativeEvent }) => handleKeyPress(nativeEvent.key, index)}
              keyboardType="number-pad"
              maxLength={OTP_LENGTH}
              selectTextOnFocus
              accessibilityLabel={`OTP digit ${index + 1}`}
            />
          ))}
        </View>

        {error && <Text style={styles.error}>{error}</Text>}

        {/* Actions */}
        <View style={styles.actions}>
          <Button
            title="Verify"
            onPress={handleVerify}
            loading={isLoading}
            disabled={otp.some((d) => !d)}
            fullWidth
            size="large"
          />

          <Button
            title={resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
            onPress={handleResend}
            variant="ghost"
            disabled={resendTimer > 0}
            fullWidth
          />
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
    paddingTop: Spacing.xl,
  },
  info: {
    marginBottom: Spacing.xl,
  },
  infoText: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  phoneText: {
    ...Typography.h4,
    color: Colors.text,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderWidth: 2,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    fontSize: FontSize.h3,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.text,
    backgroundColor: Colors.surface,
  },
  otpInputFilled: {
    borderColor: Colors.primary,
    backgroundColor: Colors.background,
  },
  otpInputError: {
    borderColor: Colors.critical,
  },
  error: {
    ...Typography.caption,
    color: Colors.critical,
    textAlign: 'center',
    marginBottom: Spacing.md,
  },
  actions: {
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
});
