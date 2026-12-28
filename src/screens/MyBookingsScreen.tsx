
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Alert,
} from 'react-native';

import { sampleSessions } from '../data/sessions';
import { useBookingStore } from '../store/bookingStore';
import StatusView from '../components/StatusView';

export default function MyBookingsScreen() {
  const bookings = useBookingStore((state) => state.bookings);
  const cancelBooking = useBookingStore(
    (state) => state.cancelBooking
  );

  const activeBookings = bookings.filter(
    (booking) => booking.status === 'Confirmed'
  );

  const handleCancel = (bookingId: string, subject: string) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel your booking for ${subject}?`,
      [
        {
          text: 'Keep Booking',
          style: 'cancel',
        },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: () => {
            cancelBooking(bookingId);
            Alert.alert(
              'Booking Cancelled',
              'Your booking has been cancelled.'
            );
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>
      <Text style={styles.subtitle}>
        Manage your confirmed tutoring sessions.
      </Text>

      {activeBookings.length === 0 ? (
        <StatusView
          type="empty"
          message="You don't have any confirmed bookings yet."
        />
      ) : (
        <FlatList
          data={activeBookings}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => {
            const session = sampleSessions.find(
              (sessionItem) => sessionItem.id === item.session_id
            );

            if (!session) return null;

            return (
              <View style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.subject}>
                    {session.subject}
                  </Text>
                  <Text style={styles.status}>Confirmed</Text>
                </View>

                <Text style={styles.detail}>
                  Tutor: {session.tutor}
                </Text>
                <Text style={styles.detail}>
                  Student: {item.student_name}
                </Text>
                <Text style={styles.detail}>
                  Schedule: {session.day}, {session.start_time} - {session.end_time}
                </Text>
                <Text style={styles.detail}>
                  Location: {session.room}
                </Text>
                <Text style={styles.detail}>
                  Learning Topic: {item.topic}
                </Text>

                <Text style={styles.date}>
                  Booked on: {new Date(item.created_at).toLocaleDateString()}
                </Text>

                <Text
                  style={styles.cancelButton}
                  onPress={() => handleCancel(item.id, session.subject)}
                >
                  Cancel Booking
                </Text>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#344E41',
  },
  subtitle: {
    color: '#71816A',
    marginTop: 8,
    marginBottom: 22,
  },
  list: {
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE5D6',
    borderRadius: 16,
    padding: 18,
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
    gap: 8,
  },
  subject: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#344E41',
    flex: 1,
  },
  status: {
    color: '#52765A',
    backgroundColor: '#E7F0E3',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    fontSize: 12,
    fontWeight: '600',
  },
  detail: {
    fontSize: 14,
    color: '#71816A',
    marginBottom: 8,
  },
  date: {
    fontSize: 12,
    color: '#999999',
    marginTop: 8,
    marginBottom: 15,
  },
  cancelButton: {
    color: '#B34E4E',
    fontWeight: '600',
    textAlign: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#E8CACA',
    borderRadius: 10,
  },
});
