/**
 * Prescription Upload Screen
 * Camera + gallery upload with progress indicator
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Typography, Spacing, BorderRadius, Shadow } from '@core/theme';
import { Button, Card, ScreenHeader } from '@presentation/components/common';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';

type NavigationProp = NativeStackNavigationProp<PatientStackParamList>;

export const PrescriptionUploadScreen: React.FC = () => {
  const navigation = useNavigation<NavigationProp>();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleCamera = () => {
    // Would integrate with react-native-image-picker
    setSelectedImage('https://via.placeholder.com/400x600?text=Prescription');
  };

  const handleGallery = () => {
    // Would integrate with react-native-image-picker
    setSelectedImage('https://via.placeholder.com/400x600?text=Prescription');
  };

  const handleUpload = () => {
    setIsProcessing(true);
    setProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          navigation.navigate('AISummary', { prescriptionId: 'new-prescription' });
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScreenHeader
        title="Upload Prescription"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        {/* Upload Options */}
        {!selectedImage && (
          <View style={styles.uploadOptions}>
            <TouchableOpacity style={styles.uploadOption} onPress={handleCamera}>
              <Text style={styles.uploadIcon}>📷</Text>
              <Text style={styles.uploadLabel}>Take Photo</Text>
              <Text style={styles.uploadHint}>Use camera to capture prescription</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.uploadOption} onPress={handleGallery}>
              <Text style={styles.uploadIcon}>🖼️</Text>
              <Text style={styles.uploadLabel}>Choose from Gallery</Text>
              <Text style={styles.uploadHint}>Select existing image</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Selected Image Preview */}
        {selectedImage && (
          <View style={styles.previewContainer}>
            <Card variant="elevated" style={styles.previewCard}>
              <Image source={{ uri: selectedImage }} style={styles.previewImage} />
              {!isProcessing && (
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => setSelectedImage(null)}
                >
                  <Text style={styles.removeButtonText}>✕</Text>
                </TouchableOpacity>
              )}
            </Card>

            {/* Progress Indicator */}
            {isProcessing && (
              <View style={styles.progressContainer}>
                <View style={styles.progressBar}>
                  <View style={[styles.progressFill, { width: `${progress}%` }]} />
                </View>
                <Text style={styles.progressText}>
                  {progress < 50 ? 'Uploading...' : 'Analyzing prescription...'}
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Tips */}
        <Card style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>Tips for best results:</Text>
          <Text style={styles.tipItem}>• Ensure good lighting</Text>
          <Text style={styles.tipItem}>• Keep prescription flat and steady</Text>
          <Text style={styles.tipItem}>• Include all text in frame</Text>
        </Card>

        {/* Action Buttons */}
        {selectedImage && !isProcessing && (
          <View style={styles.actions}>
            <Button
              title="Analyze Prescription"
              onPress={handleUpload}
              fullWidth
              size="large"
            />
          </View>
        )}

        {/* Disclaimer */}
        <Text style={styles.disclaimer}>
          AI analysis is assistive only. Doctor approval required.
        </Text>
      </View>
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
    padding: Spacing.lg,
  },
  uploadOptions: {
    gap: Spacing.md,
  },
  uploadOption: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  uploadIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  uploadLabel: {
    ...Typography.h4,
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  uploadHint: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  previewContainer: {
    flex: 1,
  },
  previewCard: {
    padding: 0,
    overflow: 'hidden',
    position: 'relative',
  },
  previewImage: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
    backgroundColor: Colors.surface,
  },
  removeButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.critical,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: Colors.textInverse,
    fontSize: 16,
    fontWeight: '700',
  },
  progressContainer: {
    marginTop: Spacing.lg,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  progressText: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
  tipsCard: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.surfaceAlt,
  },
  tipsTitle: {
    ...Typography.label,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  tipItem: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  actions: {
    marginTop: Spacing.lg,
  },
  disclaimer: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.md,
  },
});
