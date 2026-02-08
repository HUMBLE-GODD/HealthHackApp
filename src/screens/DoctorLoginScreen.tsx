/**
 * Doctor Login Screen
 * Phone + OTP login for doctors
 * Light blue medical theme - Professional variant
 * 
 * TODO: Add real OTP authentication
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const DoctorLoginScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const handleSendOtp = () => {
    if (phone.length >= 10) {
      setShowOtp(true);
    }
  };

  const handleVerify = () => {
    navigation.navigate('DoctorHome');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>👨‍⚕️</Text>
          </View>
          <Text style={styles.title}>Doctor Login</Text>
          <Text style={styles.subtitle}>Enter your registered phone number</Text>

          {/* Phone Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Phone Number</Text>
            <View style={styles.phoneRow}>
              <View style={styles.countryCode}>
                <Text style={styles.countryCodeText}>+91</Text>
              </View>
              <TextInput
                style={styles.phoneInput}
                placeholder="98765 43210"
                placeholderTextColor="#94A3B8"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                maxLength={10}
              />
            </View>
          </View>

          {/* OTP Input */}
          {showOtp && (
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Enter OTP</Text>
              <TextInput
                style={styles.otpInput}
                placeholder="• • • • • •"
                placeholderTextColor="#94A3B8"
                keyboardType="number-pad"
                value={otp}
                onChangeText={setOtp}
                maxLength={6}
              />
              <TouchableOpacity>
                <Text style={styles.resendText}>Resend OTP</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Button */}
          <TouchableOpacity 
            style={[styles.button, (!showOtp ? phone.length < 10 : otp.length < 4) && styles.buttonDisabled]}
            onPress={showOtp ? handleVerify : handleSendOtp}
            disabled={!showOtp ? phone.length < 10 : otp.length < 4}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>{showOtp ? 'Verify & Login' : 'Send OTP'}</Text>
          </TouchableOpacity>

          {/* Demo Hint */}
          <View style={styles.demoHint}>
            <Text style={styles.demoHintIcon}>💡</Text>
            <Text style={styles.demoHintText}>Demo: Enter any 10 digits and OTP to continue</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Secure login for verified doctors only</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EBF5FF' },
  keyboardView: { flex: 1 },
  header: { paddingHorizontal: 16, paddingTop: 12 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', shadowColor: '#1A365D', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6, elevation: 3 },
  backIcon: { fontSize: 24, color: '#1A365D' },
  content: { flex: 1, paddingHorizontal: 28, justifyContent: 'center', alignItems: 'center' },
  iconContainer: { width: 90, height: 90, borderRadius: 45, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', marginBottom: 24, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 5 },
  icon: { fontSize: 44 },
  title: { fontSize: 28, fontWeight: '800', color: '#1A365D', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#64748B', marginBottom: 36, textAlign: 'center' },
  inputContainer: { width: '100%', marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: '#1A365D', marginBottom: 10 },
  phoneRow: { flexDirection: 'row', gap: 10 },
  countryCode: { width: 70, height: 56, backgroundColor: '#FFFFFF', borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#E2EBF5' },
  countryCodeText: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  phoneInput: { flex: 1, height: 56, backgroundColor: '#FFFFFF', borderRadius: 14, paddingHorizontal: 18, fontSize: 18, fontWeight: '600', color: '#1A365D', letterSpacing: 1, borderWidth: 1, borderColor: '#E2EBF5' },
  otpInput: { width: '100%', height: 56, backgroundColor: '#FFFFFF', borderRadius: 14, paddingHorizontal: 18, fontSize: 24, fontWeight: '700', color: '#1A365D', textAlign: 'center', letterSpacing: 8, borderWidth: 1, borderColor: '#E2EBF5' },
  resendText: { fontSize: 14, fontWeight: '600', color: '#4A90D9', textAlign: 'right', marginTop: 10 },
  button: { width: '100%', height: 56, backgroundColor: '#4A90D9', borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginTop: 16, shadowColor: '#4A90D9', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 },
  buttonDisabled: { backgroundColor: '#94A3B8', shadowOpacity: 0 },
  buttonText: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  demoHint: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, marginTop: 24 },
  demoHintIcon: { fontSize: 16, marginRight: 8 },
  demoHintText: { fontSize: 13, color: '#64748B' },
  footer: { alignItems: 'center', paddingBottom: 24 },
  footerText: { fontSize: 13, color: '#64748B' },
});
