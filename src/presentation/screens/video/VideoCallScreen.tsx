/**
 * Video Call Screen
 * One-to-one video consultation
 */

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';

type RouteProps = RouteProp<PatientStackParamList, 'VideoCall'>;

export const VideoCallScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProps>();
  const { doctorName } = route.params;

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'reconnecting'>('connecting');

  useEffect(() => {
    // Simulate connection
    const connectTimer = setTimeout(() => {
      setConnectionStatus('connected');
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    if (connectionStatus !== 'connected') return;

    const timer = setInterval(() => {
      setCallDuration((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [connectionStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    navigation.goBack();
  };

  const ControlButton = ({
    icon,
    label,
    onPress,
    variant = 'default',
    isActive = false,
  }: {
    icon: string;
    label: string;
    onPress: () => void;
    variant?: 'default' | 'danger';
    isActive?: boolean;
  }) => (
    <TouchableOpacity
      style={[
        styles.controlButton,
        variant === 'danger' && styles.controlButtonDanger,
        isActive && styles.controlButtonActive,
      ]}
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
    >
      <Text style={styles.controlButtonIcon}>{icon}</Text>
      <Text style={[styles.controlButtonLabel, variant === 'danger' && styles.controlLabelDanger]}>
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#000" />

      {/* Video Area (Placeholder) */}
      <View style={styles.videoArea}>
        <View style={styles.remoteVideo}>
          {connectionStatus === 'connecting' ? (
            <Text style={styles.connectingText}>Connecting to {doctorName}...</Text>
          ) : (
            <>
              <Text style={styles.callerName}>{doctorName}</Text>
              <View style={styles.videoPlaceholder}>
                <Text style={styles.videoPlaceholderIcon}>👨‍⚕️</Text>
              </View>
            </>
          )}
        </View>

        {/* Local Video Preview */}
        <View style={styles.localVideo}>
          {isVideoOff ? (
            <Text style={styles.videoOffText}>📷</Text>
          ) : (
            <Text style={styles.localVideoPlaceholder}>You</Text>
          )}
        </View>
      </View>

      {/* Call Info Bar */}
      <View style={styles.infoBar}>
        <View style={styles.connectionIndicator}>
          <View
            style={[
              styles.connectionDot,
              connectionStatus === 'connected' && styles.connectionDotActive,
            ]}
          />
          <Text style={styles.connectionText}>
            {connectionStatus === 'connected' ? 'Connected' : 'Connecting...'}
          </Text>
        </View>
        {connectionStatus === 'connected' && (
          <Text style={styles.duration}>{formatDuration(callDuration)}</Text>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <ControlButton
          icon={isMuted ? '🔇' : '🎤'}
          label={isMuted ? 'Unmute' : 'Mute'}
          onPress={() => setIsMuted(!isMuted)}
          isActive={isMuted}
        />
        <ControlButton
          icon={isVideoOff ? '📷' : '📹'}
          label={isVideoOff ? 'Camera On' : 'Camera Off'}
          onPress={() => setIsVideoOff(!isVideoOff)}
          isActive={isVideoOff}
        />
        <ControlButton
          icon="📞"
          label="End Call"
          onPress={handleEndCall}
          variant="danger"
        />
      </View>

      {/* Disclaimer */}
      <Text style={styles.disclaimer}>
        This call is not being recorded. Consent is required for recording.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoArea: {
    flex: 1,
    position: 'relative',
  },
  remoteVideo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  connectingText: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
  },
  callerName: {
    ...Typography.h3,
    color: Colors.textInverse,
    marginBottom: Spacing.lg,
  },
  videoPlaceholder: {
    width: 150,
    height: 150,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholderIcon: {
    fontSize: 64,
  },
  localVideo: {
    position: 'absolute',
    top: Spacing.xxl,
    right: Spacing.md,
    width: 100,
    height: 140,
    backgroundColor: Colors.textSecondary,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  localVideoPlaceholder: {
    ...Typography.caption,
    color: Colors.textInverse,
  },
  videoOffText: {
    fontSize: 32,
  },
  infoBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.8)',
  },
  connectionIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  connectionDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.warning,
  },
  connectionDotActive: {
    backgroundColor: Colors.success,
  },
  connectionText: {
    ...Typography.caption,
    color: Colors.textInverse,
  },
  duration: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xl,
    paddingVertical: Spacing.xl,
    backgroundColor: 'rgba(0,0,0,0.9)',
  },
  controlButton: {
    alignItems: 'center',
    width: 70,
  },
  controlButtonDanger: {},
  controlButtonActive: {},
  controlButtonIcon: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  controlButtonLabel: {
    ...Typography.caption,
    color: Colors.textInverse,
  },
  controlLabelDanger: {
    color: Colors.critical,
  },
  disclaimer: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: '#000',
  },
});
