/**
 * Chat Screen
 * Doctor-patient messaging
 * Light blue medical theme
 * 
 * TODO: Add real-time messaging
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

const messages = [
  { id: '1', sender: 'doctor', text: 'Good morning! How are you feeling today?', time: '10:00 AM' },
  { id: '2', sender: 'patient', text: 'Good morning doctor. I\'m feeling better, but still have mild headache.', time: '10:02 AM' },
  { id: '3', sender: 'doctor', text: 'That\'s good to hear. Continue the medication as prescribed. The headache should subside in a day or two.', time: '10:05 AM' },
  { id: '4', sender: 'patient', text: 'Thank you doctor. Should I come for follow-up?', time: '10:07 AM' },
  { id: '5', sender: 'doctor', text: 'Yes, please visit next week. I\'ll schedule an appointment for you.', time: '10:10 AM' },
];

export const ChatScreen: React.FC = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <View style={styles.doctorAvatar}>
            <Text style={styles.avatarText}>AS</Text>
          </View>
          <View>
            <Text style={styles.doctorName}>Dr. Anil Sharma</Text>
            <Text style={styles.doctorStatus}>Online</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.callIcon}>📞</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.messagesContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.dateHeader}>
          <Text style={styles.dateText}>Today</Text>
        </View>

        {messages.map((msg) => (
          <View key={msg.id} style={[
            styles.messageRow,
            msg.sender === 'patient' && styles.patientRow,
          ]}>
            <View style={[
              styles.messageBubble,
              msg.sender === 'doctor' && styles.doctorBubble,
              msg.sender === 'patient' && styles.patientBubble,
            ]}>
              <Text style={[
                styles.messageText,
                msg.sender === 'patient' && styles.patientText,
              ]}>{msg.text}</Text>
              <Text style={[
                styles.messageTime,
                msg.sender === 'patient' && styles.patientTime,
              ]}>{msg.time}</Text>
            </View>
          </View>
        ))}

        <View style={styles.bottomPadding} />
      </ScrollView>

      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.attachButton}>
          <Text style={styles.attachIcon}>📎</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.textInput}
          placeholder="Type your message..."
          placeholderTextColor="#94A3B8"
        />
        <TouchableOpacity style={styles.sendButton}>
          <Text style={styles.sendIcon}>➤</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F7FF' },
  header: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#FFFFFF',
    borderBottomWidth: 1, borderBottomColor: '#E2EBF5',
  },
  backButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  backIcon: { fontSize: 24, color: '#1A365D' },
  headerInfo: { flex: 1, flexDirection: 'row', alignItems: 'center', marginLeft: 12 },
  doctorAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#FFFFFF' },
  doctorName: { fontSize: 16, fontWeight: '600', color: '#1A365D' },
  doctorStatus: { fontSize: 12, color: '#4CAF7D', marginTop: 2 },
  callButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  callIcon: { fontSize: 18 },
  messagesContainer: { flex: 1, paddingHorizontal: 16 },
  dateHeader: { alignItems: 'center', paddingVertical: 16 },
  dateText: { fontSize: 13, color: '#64748B', backgroundColor: '#E3F0FF', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 12 },
  messageRow: { marginBottom: 12 },
  patientRow: { alignItems: 'flex-end' },
  messageBubble: { maxWidth: '80%', padding: 14, borderRadius: 16 },
  doctorBubble: { backgroundColor: '#FFFFFF', borderBottomLeftRadius: 4, shadowColor: '#1A365D', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  patientBubble: { backgroundColor: '#4A90D9', borderBottomRightRadius: 4 },
  messageText: { fontSize: 15, color: '#1A365D', lineHeight: 22 },
  patientText: { color: '#FFFFFF' },
  messageTime: { fontSize: 11, color: '#64748B', marginTop: 6, alignSelf: 'flex-end' },
  patientTime: { color: 'rgba(255,255,255,0.8)' },
  bottomPadding: { height: 16 },
  inputContainer: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF',
    paddingHorizontal: 16, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#E2EBF5',
  },
  attachButton: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#E3F0FF', justifyContent: 'center', alignItems: 'center' },
  attachIcon: { fontSize: 18 },
  textInput: { flex: 1, height: 44, backgroundColor: '#F0F7FF', borderRadius: 22, paddingHorizontal: 18, marginHorizontal: 10, fontSize: 15, color: '#1A365D' },
  sendButton: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#4A90D9', justifyContent: 'center', alignItems: 'center' },
  sendIcon: { fontSize: 18, color: '#FFFFFF' },
});
