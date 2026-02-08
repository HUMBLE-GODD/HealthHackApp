/**
 * Video Call Screen
 * Telemedicine video consultation interface
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, Typography, Spacing, BorderRadius } from '@core/theme';
import { PatientStackParamList } from '@presentation/navigation/PatientNavigator';

type RouteProps = RouteProp<PatientStackParamList, 'VideoCall'>;

export const VideoCallScreen: React.FC = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProps>();
  const { doctorName } = route.params;

  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnecting, setIsConnecting] = useState(true);

  useEffect(() => {
    // Simulate connecting
    const connectTimer = setTimeout(() => {
      setIsConnecting(false);
    }, 2000);

    return () => clearTimeout(connectTimer);
  }, []);

  useEffect(() => {
    if (!isConnecting) {
      const timer = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isConnecting]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      {/* Remote Video (Doctor) - Simulated */}
      <View style={styles.remoteVideo}>
        <View style={styles.remoteAvatar}>
          <Text style={styles.remoteAvatarText}>
            {doctorName.charAt(0)}
          </Text>
        </View>
        <Text style={styles.remoteName}>{doctorName}</Text>
        {isConnecting ? (
          <Text style={styles.connectingText}>Connecting...</Text>
        ) : (
          <Text style={styles.durationText}>{formatDuration(callDuration)}</Text>
        )}
      </View>

      {/* Local Video (Self) - Simulated */}
      <View style={styles.localVideo}>
        {isVideoOff ? (
          <View style={styles.videoOffPlaceholder}>
            <Text style={styles.videoOffIcon}>📷</Text>
          </View>
        ) : (
          <View style={styles.selfAvatar}>
            <Text style={styles.selfAvatarText}>R</Text>
          </View>
        )}
      </View>

      {/* Status Bar */}
      <SafeAreaView style={styles.statusBar} edges={['top']}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.statusInfo}>
          <Text style={styles.statusName}>{doctorName}</Text>
          <View style={styles.statusBadge}>
            <View style={[styles.statusDot, { backgroundColor: isConnecting ? Colors.warning : Colors.success }]} />
            <Text style={styles.statusText}>
              {isConnecting ? 'Connecting' : 'Connected'}
            </Text>
          </View>
        </View>
      </SafeAreaView>

      {/* Call Controls */}
      <SafeAreaView style={styles.controls} edges={['bottom']}>
        {/* Secondary Controls */}
        <View style={styles.secondaryControls}>
          <TouchableOpacity 
            style={[styles.controlButton, isSpeakerOn && styles.controlButtonActive]}
            onPress={() => setIsSpeakerOn(!isSpeakerOn)}
          >
            <Text style={styles.controlIcon}>{isSpeakerOn ? '🔊' : '🔈'}</Text>
            <Text style={styles.controlLabel}>Speaker</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>💬</Text>
            <Text style={styles.controlLabel}>Chat</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.controlButton}>
            <Text style={styles.controlIcon}>📋</Text>
            <Text style={styles.controlLabel}>Reports</Text>
          </TouchableOpacity>
        </View>

        {/* Primary Controls */}
        <View style={styles.primaryControls}>
          <TouchableOpacity 
            style={[styles.roundButton, isMuted && styles.mutedButton]}
            onPress={() => setIsMuted(!isMuted)}
          >
            <Text style={styles.roundButtonIcon}>{isMuted ? '🔇' : '🎤'}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.roundButton, styles.endCallButton]}
            onPress={handleEndCall}
          >
            <Text style={styles.roundButtonIcon}>📞</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.roundButton, isVideoOff && styles.mutedButton]}
            onPress={() => setIsVideoOff(!isVideoOff)}
          >
            <Text style={styles.roundButtonIcon}>{isVideoOff ? '🚫' : '📹'}</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* Connection Quality Indicator */}
      <View style={styles.qualityIndicator}>
        <Text style={styles.qualityText}>📶 HD</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  remoteVideo: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#16213e',
  },
  remoteAvatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  remoteAvatarText: {
    fontSize: 48,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  remoteName: {
    ...Typography.h3,
    color: Colors.textInverse,
    marginBottom: Spacing.xs,
  },
  connectingText: {
    ...Typography.body,
    color: Colors.warning,
  },
  durationText: {
    ...Typography.body,
    color: 'rgba(255,255,255,0.7)',
  },
  localVideo: {
    position: 'absolute',
    top: 100,
    right: Spacing.lg,
    width: 100,
    height: 140,
    borderRadius: BorderRadius.md,
    backgroundColor: '#0f3460',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: Colors.textInverse,
  },
  videoOffPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoOffIcon: {
    fontSize: 32,
    opacity: 0.5,
  },
  selfAvatar: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.success,
  },
  selfAvatarText: {
    fontSize: 36,
    color: Colors.textInverse,
    fontWeight: '700',
  },
  statusBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backIcon: {
    fontSize: 24,
    color: Colors.textInverse,
  },
  statusInfo: {
    flex: 1,
  },
  statusName: {
    ...Typography.bodyLarge,
    color: Colors.textInverse,
    fontWeight: '600',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: Spacing.xs,
  },
  statusText: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  secondaryControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    gap: Spacing.xxl,
  },
  controlButton: {
    alignItems: 'center',
    padding: Spacing.sm,
    borderRadius: BorderRadius.md,
  },
  controlButtonActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  controlIcon: {
    fontSize: 24,
    marginBottom: Spacing.xs,
  },
  controlLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.8)',
  },
  primaryControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  roundButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mutedButton: {
    backgroundColor: Colors.critical,
  },
  endCallButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: Colors.critical,
    transform: [{ rotate: '135deg' }],
  },
  roundButtonIcon: {
    fontSize: 28,
  },
  qualityIndicator: {
    position: 'absolute',
    top: 100,
    left: Spacing.lg,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  qualityText: {
    ...Typography.caption,
    color: Colors.success,
  },
});
