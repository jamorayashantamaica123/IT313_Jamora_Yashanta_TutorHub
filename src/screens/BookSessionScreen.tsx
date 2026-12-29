
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';

import FormField from '../components/FormField';
import PrimaryButton from '../components/PrimaryButton';
import { useBookings } from '../hooks/useBookings';
import { useSessions } from '../hooks/useSessions';
import { hasConflict } from '../utils/hasConflict';
import type { RootStackParamList } from '../navigation/types';

type BookingRoute = RouteProp<RootStackParamList, 'BookSession'>;
type BookingNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'BookSession'
>;

export default function BookSessionScreen() {
  const route = useRoute<BookingRoute>();
  const navigation = useNavigation<BookingNavigation>();
  const { sessionId } = route.params;

  const { bookings, createBooking, bookingPending } = useBookings();
  const { allSessions } = useSessions();

  const [studentNumber, setStudentNumber] = useState('');
  const [topic, setTopic] = useState('');
  const [studentNumberError, setStudentNumberError] = useState('');
  const [topicError, setTopicError] = useState('');
  const [conflictWarning, setConflictWarning] = useState(false);

  const selectedSession = allSessions.find(
    (session) => session.id === sessionId,
  );

  const bookedSessions = bookings
    .filter((booking) => booking.status === 'Confirmed')
    .map((booking) =>
      allSessions.find((session) => session.id === booking.session_id),
    )
    .filter((session) => session !== undefined);

  const conflictExists = selectedSession
    ? hasConflict(selectedSession, bookedSessions)
    : false;

  const handleBooking = async (allowConflict = false) => {
    let isValid = true;

    if (!/^[0-9]{10}$/.test(studentNumber)) {
      setStudentNumberError('Student ID must contain exactly 10 digits.');
      isValid = false;
    } else {
      setStudentNumberError('');
    }

    if (topic.trim().length < 5) {
      setTopicError('Please enter a topic with at least 5 characters.');
      isValid = false;
    } else {
      setTopicError('');
    }

    if (!isValid) return;

    if (!selectedSession) {
      Alert.alert(
        'Session unavailable',
        'Unable to find this tutoring session.',
      );
      return;
    }

    if (conflictExists && !allowConflict) {
      setConflictWarning(true);

      Alert.alert(
        'Schedule Conflict',
        'You already have a confirmed booking that overlaps with this session. Do you still want to book?',
        [
          {
            text: 'Go Back',
            style: 'cancel',
          },
          {
            text: 'Book Anyway',
            onPress: () => handleBooking(true),
          },
        ],
      );
      return;
    }

    try {
      await createBooking({
  sessionId,
  studentNumber,
  topic: topic.trim(),
  allowConflict,
});

      setConflictWarning(false);

      Alert.alert(
        'Booking successful',
        'Your tutoring session has been booked.',
        [
          {
            text: 'View My Bookings',
            onPress: () =>
              navigation.navigate('AppTabs', {
                screen: 'MyBookings',
              }),
          },
        ],
      );
    } catch (error) {
      console.error('BOOKING ERROR:', error);

      const message =
        error instanceof Error ? error.message : String(error);

      if (
        message.toLowerCase().includes('duplicate') ||
        message.toLowerCase().includes('unique') ||
        message.toLowerCase().includes('23505')
      ) {
        Alert.alert(
          'Already booked',
          'You already have an active booking for this session.',
        );
      } else {
        Alert.alert(
          'Booking Error',
          message || 'Unable to complete your booking. Please try again.',
        );
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Book a Session</Text>

        <Text style={styles.subtitle}>
          Complete the details below to reserve your tutoring session.
        </Text>

        <View style={styles.sessionCard}>
          <Text style={styles.label}>Session ID</Text>
          <Text style={styles.sessionId}>#{sessionId}</Text>

          {selectedSession ? (
            <>
              <Text style={styles.sessionDetail}>
                {selectedSession.subject}
              </Text>

              <Text style={styles.sessionDetail}>
                {selectedSession.day} · {selectedSession.start_time} –{' '}
                {selectedSession.end_time}
              </Text>

              <Text style={styles.sessionDetail}>
                {selectedSession.room}
              </Text>
            </>
          ) : null}
        </View>

        {conflictExists ? (
          <View style={styles.conflictCard}>
            <Text style={styles.conflictTitle}>Schedule Conflict</Text>

            <Text style={styles.conflictMessage}>
              This session overlaps with one of your confirmed bookings.
              You may go back and choose another session, or continue booking
              anyway.
            </Text>
          </View>
        ) : null}

        <FormField
          label="Student ID"
          value={studentNumber}
          onChangeText={(value) => {
            setStudentNumber(
              value.replace(/[^0-9]/g, '').slice(0, 10),
            );
            setStudentNumberError('');
          }}
          placeholder="Enter your 10-digit student ID"
          keyboardType="number-pad"
        />

        {studentNumberError ? (
          <Text style={styles.errorText}>{studentNumberError}</Text>
        ) : null}

        <FormField
          label="Tutoring Topic"
          value={topic}
          onChangeText={(value) => {
            setTopic(value);
            setTopicError('');
          }}
          placeholder="What topic do you need help with?"
          multiline
        />

        {topicError ? (
          <Text style={styles.errorText}>{topicError}</Text>
        ) : null}

        <PrimaryButton
          title={bookingPending ? 'Booking...' : 'Confirm Booking'}
          onPress={() => handleBooking()}
          disabled={bookingPending}
        />

        <Text style={styles.note}>
          Please check your information before confirming your booking.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F2',
  },
  content: {
    padding: 24,
    flexGrow: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B756D',
    marginBottom: 24,
    lineHeight: 21,
  },
  sessionCard: {
    backgroundColor: '#E8EDE5',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  label: {
    fontSize: 13,
    color: '#6B756D',
    marginBottom: 5,
  },
  sessionId: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#344E41',
  },
  sessionDetail: {
    fontSize: 13,
    color: '#52645A',
    marginTop: 6,
  },
  conflictCard: {
    backgroundColor: '#FFF1E8',
    borderColor: '#E6A47C',
    borderWidth: 1,
    padding: 14,
    borderRadius: 10,
    marginBottom: 20,
  },
  conflictTitle: {
    color: '#A34822',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  conflictMessage: {
    color: '#75452F',
    fontSize: 13,
    lineHeight: 19,
  },
  errorText: {
    color: '#C0392B',
    fontSize: 12,
    marginTop: -12,
    marginBottom: 14,
  },
  note: {
    color: '#6B756D',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 16,
  },
});
