
import React, { memo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Platform,
} from 'react-native';

import type { TutorSession } from '../types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

function SessionCard({
  session,
  booked,
  onPress,
}: SessionCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.avatar,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.avatarText}>
            {session.subject.charAt(0)}
          </Text>
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            {session.subject}
          </Text>

          <Text style={styles.category}>
            {session.category} · {session.tutor}
          </Text>
        </View>

        {booked && (
          <Text style={styles.bookedBadge}>
            Booked
          </Text>
        )}
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {session.description}
      </Text>

      <Text style={styles.schedule}>
        {session.day} · {session.start_time} - {session.end_time}
      </Text>

      <Text style={styles.slots}>
        {session.seats} available seats
      </Text>

      <Text style={styles.location}>
        {session.room}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E1E9E0',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 3 },
      },
      android: {
        elevation: 3,
      },
    }),
  },

  pressed: {
    opacity: 0.75,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#456B50',
  },

  titleContainer: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#263C30',
  },

  category: {
    fontSize: 12,
    color: '#718477',
    marginTop: 4,
  },

  bookedBadge: {
    color: '#456B50',
    backgroundColor: '#E3EFE3',
    padding: 6,
    borderRadius: 8,
    fontSize: 11,
    overflow: 'hidden',
  },

  description: {
    color: '#65756A',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },

  schedule: {
    color: '#456B50',
    fontSize: 12,
    fontWeight: '600',
  },

  slots: {
    color: '#829085',
    fontSize: 11,
    marginTop: 8,
  },

  location: {
    color: '#718477',
    fontSize: 11,
    marginTop: 5,
  },
});

export default memo(SessionCard);
