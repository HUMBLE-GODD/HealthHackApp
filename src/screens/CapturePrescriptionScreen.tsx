/**
 * Capture Prescription Screen
 * Camera UI for capturing prescriptions
 * Light blue medical theme
 * 
 * TODO: Add real camera integration
 * TODO: Add OCR processing
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const CapturePrescriptionScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [captured, setCaptured] = useState(false);

  const handleCapture = () => {
    setCaptured(true);
    setTimeout(() => {
      navigation.navigate('OCRResultPreview');
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Capture Prescription</Text>
        <TouchableOpacity style={styles.flashButton}>
          <Text style={styles.flashIcon}>⚡</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cameraContainer}>
        <View style={styles.cameraPlaceholder}>
          {!captured ? (
            <>
              <Text style={styles.cameraIcon}>📷</Text>
              <Text style={styles.cameraText}>Camera Preview</Text>
              <Text style={styles.cameraHint}>Position prescription within frame</Text>
            </>
          ) : (
            <>
              <Text style={styles.processingIcon}>⏳</Text>
              <Text style={styles.processingText}>Processing...</Text>
              <Text style={styles.processingHint}>Extracting medicine details</Text>
            </>
          )}
        </View>

        <View style={styles.guideFrame}>
          <View style={[styles.corner, styles.topLeft]} />
          <View style={[styles.corner, styles.topRight]} />
          <View style={[styles.corner, styles.bottomLeft]} />
          <View style={[styles.corner, styles.bottomRight]} />
        </View>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>Tips for best results:</Text>
        <View style={styles.tipRow}><Text style={styles.tipIcon}>💡</Text><Text style={styles.tipText}>Ensure good lighting</Text></View>
        <View style={styles.tipRow}><Text style={styles.tipIcon}>📐</Text><Text style={styles.tipText}>Keep prescription flat and in focus</Text></View>
        <View style={styles.tipRow}><Text style={styles.tipIcon}>✍️</Text><Text style={styles.tipText}>Make sure all text is visible</Text></View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.galleryButton}><Text style={styles.galleryIcon}>🖼️</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.captureButton, captured && styles.captureButtonActive]} onPress={handleCapture} disabled={captured}>
          <View style={styles.captureInner} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.skipButton} onPress={() => navigation.navigate('OCRResultPreview')}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1A365D' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12 },
  backButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 24, color: '#FFFFFF' },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#FFFFFF' },
  flashButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  flashIcon: { fontSize: 20 },
  cameraContainer: { flex: 1, marginHorizontal: 20, marginVertical: 10, position: 'relative' },
  cameraPlaceholder: { flex: 1, backgroundColor: '#2D4A6F', borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  cameraIcon: { fontSize: 64, marginBottom: 16 },
  cameraText: { fontSize: 20, fontWeight: '600', color: '#FFFFFF' },
  cameraHint: { fontSize: 14, color: '#94A3B8', marginTop: 8 },
  processingIcon: { fontSize: 64, marginBottom: 16 },
  processingText: { fontSize: 20, fontWeight: '600', color: '#4CAF7D' },
  processingHint: { fontSize: 14, color: '#94A3B8', marginTop: 8 },
  guideFrame: { position: 'absolute', top: 40, left: 20, right: 20, bottom: 40 },
  corner: { position: 'absolute', width: 40, height: 40, borderColor: '#4A90D9', borderWidth: 3 },
  topLeft: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  topRight: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  bottomLeft: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  bottomRight: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  instructions: { backgroundColor: '#2D4A6F', marginHorizontal: 20, borderRadius: 14, padding: 16 },
  instructionTitle: { fontSize: 14, fontWeight: '600', color: '#FFFFFF', marginBottom: 12 },
  tipRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  tipIcon: { fontSize: 16, marginRight: 10 },
  tipText: { fontSize: 13, color: '#94A3B8' },
  controls: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around', paddingVertical: 24, paddingHorizontal: 40 },
  galleryButton: { width: 50, height: 50, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center' },
  galleryIcon: { fontSize: 24 },
  captureButton: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center', borderWidth: 4, borderColor: 'rgba(255,255,255,0.3)' },
  captureButtonActive: { backgroundColor: '#4CAF7D' },
  captureInner: { width: 64, height: 64, borderRadius: 32, backgroundColor: '#FFFFFF' },
  skipButton: { width: 50, height: 50, justifyContent: 'center', alignItems: 'center' },
  skipText: { fontSize: 14, fontWeight: '600', color: '#FFFFFF' },
});
