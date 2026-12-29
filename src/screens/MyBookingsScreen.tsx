
import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { useBookings } from '../hooks/useBookings';
import { useSessions } from '../hooks/useSessions';

import { checkInToSession } from '../services/checkInService';
import { getSessionById } from '../services/sessionService';

import {
  scheduleSessionReminder,
  cancelSessionReminder,
  hasSessionReminder,
} from '../services/reminderService';

import type { Booking, Day } from '../types/tutoring';

type BookingSection = {
  title: string;
  data: Booking[];
};

const dayOrder: Day[] = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
];

const dayNames: Record<Day, string> = {
  Mon: 'Monday',
  Tue: 'Tuesday',
  Wed: 'Wednesday',
  Thu: 'Thursday',
  Fri: 'Friday',
  Sat: 'Saturday',
};

export default function MyBookingsScreen() {
  const {
    bookings,
    loading,
    error,
    refreshing,
    refreshBookings,
    cancelBooking,
    cancelPending,
  } = useBookings();

  const { allSessions } = useSessions();

  const [checkingInId, setCheckingInId] = useState<string | null>(null);
  const [reminders, setReminders] = useState<Record<string, boolean>>({});
  const [reminderLoadingId, setReminderLoadingId] = useState<string | null>(null);

  // Load saved reminder states.
  useEffect(() => {
    let active = true;

    const loadReminders = async () => {
      const results = await Promise.all(
        bookings.map(async (booking) => ({
          id: booking.id,
          enabled: await hasSessionReminder(booking.id),
        })),
      );

      if (active) {
        const reminderState: Record<string, boolean> = {};

        results.forEach((item) => {
          reminderState[item.id] = item.enabled;
        });

        setReminders(reminderState);
      }
    };

    loadReminders().catch(() => {
      if (active) setReminders({});
    });

    return () => {
      active = false;
    };
  }, [bookings]);

  // Group bookings by their scheduled day.
  const sections = useMemo<BookingSection[]>(() => {
    const grouped: Record<string, Booking[]> = {};

    bookings.forEach((booking) => {
      const session = allSessions.find(
        (item) => item.id === booking.session_id,
      );

      const day = session?.day ?? 'Other';

      if (!grouped[day]) {
        grouped[day] = [];
      }

      grouped[day].push(booking);
    });

    const orderedSections = dayOrder
      .filter((day) => grouped[day]?.length)
      .map((day) => ({
        title: dayNames[day],
        data: grouped[day],
      }));

    if (grouped.Other?.length) {
      orderedSections.push({
        title: 'Other Sessions',
        data: grouped.Other,
      });
    }

    return orderedSections;
  }, [bookings, allSessions]);

  const handleCancel = (bookingId: string) => {
    Alert.alert(
      'Cancel Booking',
      'Are you sure you want to cancel this booking?',
      [
        {
          text: 'Keep Booking',
          style: 'cancel',
        },
        {
          text: 'Cancel Booking',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelBooking(bookingId);
              await cancelSessionReminder(bookingId);

              setReminders((previous) => ({
                ...previous,
                [bookingId]: false,
              }));

              Alert.alert(
                'Success',
                'Your booking has been cancelled.',
              );
            } catch {
              Alert.alert(
                'Cancellation failed',
                'Please try again.',
              );
            }
          },
        },
      ],
    );
  };

  const handleCheckIn = async (
    bookingId: string,
    sessionId: number,
  ) => {
    try {
      setCheckingInId(bookingId);

      const session = await getSessionById(sessionId);

      if (session.lat == null || session.lng == null) {
        Alert.alert(
          'Location unavailable',
          'The session coordinates have not been configured.',
        );
        return;
      }

      const result = await checkInToSession(
        bookingId,
        session.lat,
        session.lng,
      );

      if (result.success) {
        await refreshBookings();
        Alert.alert('Check-in successful', result.message);
      } else {
        Alert.alert('Outside check-in area', result.message);
      }
    } catch (error) {
      Alert.alert(
        'Check-in failed',
        error instanceof Error
          ? error.message
          : 'Unable to complete check-in.',
      );
    } finally {
      setCheckingInId(null);
    }
  };

  const handleReminder = async (
    bookingId: string,
    sessionId: number,
  ) => {
    try {
      setReminderLoadingId(bookingId);

      if (reminders[bookingId]) {
        await cancelSessionReminder(bookingId);

        setReminders((previous) => ({
          ...previous,
          [bookingId]: false,
        }));

        Alert.alert(
          'Reminder Cancelled',
          'Your session reminder has been cancelled.',
        );

        return;
      }

      const session = await getSessionById(sessionId);

      await scheduleSessionReminder(
        bookingId,
        session.subject,
        session.room,
        session.day,
        session.start_time,
      );

      setReminders((previous) => ({
        ...previous,
        [bookingId]: true,
      }));

      Alert.alert(
        'Reminder Set',
        `You will receive a reminder 15 minutes before ${session.subject}.`,
      );
    } catch (error) {
      Alert.alert(
        'Reminder Error',
        error instanceof Error
          ? error.message
          : 'Unable to set reminder.',
      );
    } finally {
      setReminderLoadingId(null);
    }
  };

  const renderBooking = ({ item }: { item: Booking }) => {
    const session = allSessions.find(
      (currentSession) => currentSession.id === item.session_id,
    );

    return (
      <View style={styles.bookingCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.sessionTitle}>
            {session?.subject ?? `Tutoring Session #${item.session_id}`}
          </Text>

          <Text
            style={[
              styles.status,
              item.status === 'Cancelled'
                ? styles.cancelled
                : styles.confirmed,
            ]}
          >
            {item.status}
          </Text>
        </View>

        {session && (
          <>
            <Text style={styles.detail}>
              {session.day} · {session.start_time} – {session.end_time}
            </Text>

            <Text style={styles.detail}>
              Room: {session.room}
            </Text>
          </>
        )}

        <Text style={styles.detail}>
          Student ID: {item.student_number ?? 'Not provided'}
        </Text>

        <Text style={styles.detail}>
          Topic: {item.topic}
        </Text>

        <Text style={styles.date}>
          Booked: {new Date(item.created_at).toLocaleDateString()}
        </Text>

        {item.checked_in && (
          <Text style={styles.checkedInLabel}>
            ✓ Checked In
          </Text>
        )}

        {item.status === 'Confirmed' && !item.checked_in && (
          <Pressable
            style={styles.checkInButton}
            disabled={checkingInId === item.id}
            onPress={() => handleCheckIn(item.id, item.session_id)}
          >
            <Text style={styles.checkInButtonText}>
              {checkingInId === item.id
                ? 'Checking in...'
                : 'Check In'}
            </Text>
          </Pressable>
        )}

        {item.status === 'Confirmed' && (
          <>
            <Pressable
              style={styles.reminderButton}
              disabled={reminderLoadingId === item.id}
              onPress={() => handleReminder(item.id, item.session_id)}
            >
              <Text style={styles.reminderButtonText}>
                {reminderLoadingId === item.id
                  ? 'Please wait...'
                  : reminders[item.id]
                    ? 'Cancel Reminder'
                    : 'Set Reminder'}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              disabled={
                cancelPending ||
                checkingInId === item.id ||
                reminderLoadingId === item.id
              }
              onPress={() => handleCancel(item.id)}
            >
              <Text style={styles.cancelButtonText}>
                {cancelPending ? 'Please wait...' : 'Cancel Booking'}
              </Text>
            </Pressable>
          </>
        )}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#344E41" />
        <Text style={styles.message}>Loading your bookings...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          Unable to load your bookings.
        </Text>

        <Pressable onPress={() => refreshBookings()}>
          <Text style={styles.retryText}>Try Again</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Bookings</Text>

      <Text style={styles.subtitle}>
        View and manage your tutoring reservations.
      </Text>

      <SectionList
        sections={sections}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderBooking}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {section.title}
            </Text>

            <Text style={styles.sectionCount}>
              {section.data.length}{' '}
              {section.data.length === 1 ? 'booking' : 'bookings'}
            </Text>
          </View>
        )}
        refreshing={refreshing}
        onRefresh={() => refreshBookings()}
        showsVerticalScrollIndicator={false}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={
          bookings.length === 0
            ? styles.emptyContainer
            : styles.listContent
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            You haven't booked any tutoring sessions yet.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7F2',
    padding: 20,
  },

  center: {
    flex: 1,
    backgroundColor: '#F6F7F2',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#344E41',
    marginBottom: 6,
  },

  subtitle: {
    fontSize: 14,
    color: '#6B756D',
    marginBottom: 20,
  },

  listContent: {
    paddingBottom: 20,
  },

  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    color: '#6B756D',
    textAlign: 'center',
    fontSize: 15,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#E8EDE5',
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    marginTop: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#344E41',
  },

  sectionCount: {
    fontSize: 12,
    color: '#718477',
  },

  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
    gap: 8,
  },

  sessionTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#344E41',
  },

  status: {
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },

  confirmed: {
    backgroundColor: '#E3EEE4',
    color: '#344E41',
  },

  cancelled: {
    backgroundColor: '#FCE8E6',
    color: '#B42318',
  },

  detail: {
    fontSize: 14,
    color: '#59665D',
    marginBottom: 7,
  },

  date: {
    fontSize: 12,
    color: '#89928B',
    marginTop: 5,
  },

  checkedInLabel: {
    color: '#344E41',
    fontWeight: 'bold',
    marginTop: 12,
  },

  checkInButton: {
    marginTop: 16,
    backgroundColor: '#344E41',
    borderRadius: 9,
    padding: 12,
    alignItems: 'center',
  },

  checkInButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },

  reminderButton: {
    marginTop: 12,
    backgroundColor: '#E8EDE5',
    borderRadius: 9,
    padding: 12,
    alignItems: 'center',
  },

  reminderButtonText: {
    color: '#344E41',
    fontWeight: '600',
  },

  cancelButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#B42318',
    borderRadius: 9,
    padding: 11,
    alignItems: 'center',
  },

  cancelButtonText: {
    color: '#B42318',
    fontWeight: '600',
  },

  message: {
    marginTop: 12,
    color: '#6B756D',
  },

  errorText: {
    color: '#B42318',
    marginBottom: 12,
  },

  retryText: {
    color: '#344E41',
    fontWeight: 'bold',
  },
});
