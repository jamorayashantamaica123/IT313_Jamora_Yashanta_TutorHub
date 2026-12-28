
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { sampleSessions } from '../data/sessions';
import type { RootStackParamList } from '../navigation/types';
import { useBookingStore } from '../store/bookingStore';
import PrimaryButton from '../components/PrimaryButton';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'BookSession'
>;

export default function BookSessionScreen({ route, navigation }: Props) {
  const { sessionId } = route.params;

  const session = sampleSessions.find(
    (item) => item.id === sessionId
  );

  const bookings = useBookingStore((state) => state.bookings);
  const addBooking = useBookingStore((state) => state.addBooking);

  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [topic, setTopic] = useState('');

  if (!session) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Session not found.</Text>
      </View>
    );
  }

  const handleBooking = () => {
    const name = studentName.trim();
    const email = studentEmail.trim().toLowerCase();
    const selectedTopic = topic.trim();

    if (!name || !email || !selectedTopic) {
      Alert.alert(
        'Missing Information',
        'Please complete all required fields.'
      );
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      Alert.alert(
        'Invalid Email',
        'Please enter a valid email address.'
      );
      return;
    }

    const alreadyBooked = bookings.some(
      (booking) =>
        booking.session_id === session.id &&
        booking.student_email.toLowerCase() === email &&
        booking.status === 'Confirmed'
    );

    if (alreadyBooked) {
      Alert.alert(
        'Already Booked',
        'This email already has a confirmed booking for this session.'
      );
      return;
    }

    const confirmedBookings = bookings.filter(
      (booking) =>
        booking.session_id === session.id &&
        booking.status === 'Confirmed'
    ).length;

    if (confirmedBookings >= session.seats) {
      Alert.alert(
        'Session Full',
        'Sorry, there are no available seats for this session.'
      );
      return;
    }

    Alert.alert(
      'Confirm Booking',
      `Book ${session.subject} with ${session.tutor}?`,
      [
        {
          text: 'Go Back',
          style: 'cancel',
        },
        {
          text: 'Confirm',
          onPress: () => {
            addBooking({
              session_id: session.id,
              student_name: name,
              student_email: email,
              topic: selectedTopic,
            });

            Alert.alert(
              'Booking Confirmed!',
              'Your tutoring session has been booked successfully.',
              [
                {
                  text: 'View My Bookings',
                  onPress: () => {
                    navigation.navigate('AppTabs', {
                      screen: 'MyBookings',
                    });
                  },
                },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Book a Tutoring Session</Text>

        <View style={styles.sessionCard}>
          <Text style={styles.subject}>{session.subject}</Text>
          <Text style={styles.details}>Tutor: {session.tutor}</Text>
          <Text style={styles.details}>
            Schedule: {session.day}, {session.start_time} - {session.end_time}
          </Text>
          <Text style={styles.details}>Location: {session.room}</Text>
          <Text style={styles.details}>
            Available seats: {Math.max(
              0,
              session.seats - bookings.filter(
                (booking) =>
                  booking.session_id === session.id &&
                  booking.status === 'Confirmed'
              ).length
            )}
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Student Information</Text>

        <Text style={styles.label}>Full Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your full name"
          placeholderTextColor="#9AA797"
          value={studentName}
          onChangeText={setStudentName}
          autoCapitalize="words"
        />

        <Text style={styles.label}>Email Address *</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email address"
          placeholderTextColor="#9AA797"
          value={studentEmail}
          onChangeText={setStudentEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <Text style={styles.label}>Learning Topic *</Text>
        <TextInput
          style={[styles.input, styles.topicInput]}
          placeholder="What topic would you like to learn?"
          placeholderTextColor="#9AA797"
          value={topic}
          onChangeText={setTopic}
          multiline
          textAlignVertical="top"
        />

        <PrimaryButton
          title="Confirm Booking"
          onPress={handleBooking}
        />

        <Text style={styles.note}>
          * Please check your information before confirming your booking.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
  },
  content: {
    padding: 24,
    paddingBottom: 40,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAF6',
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 22,
  },
  sessionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#DCE5D6',
    marginBottom: 28,
  },
  subject: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 12,
  },
  details: {
    fontSize: 15,
    color: '#71816A',
    marginBottom: 9,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#344E41',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5D6',
    borderRadius: 12,
    padding: 15,
    fontSize: 15,
    color: '#344E41',
    marginBottom: 18,
  },
  topicInput: {
    minHeight: 105,
  },
  note: {
    fontSize: 12,
    color: '#71816A',
    textAlign: 'center',
    marginTop: 18,
  },
});
