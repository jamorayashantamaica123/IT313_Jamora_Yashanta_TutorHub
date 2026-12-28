
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import { sampleSessions } from '../data/sessions';
import PrimaryButton from '../components/PrimaryButton';
import type { RootStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const session = sampleSessions.find(
    (item) => item.id === sessionId
  );

  if (!session) {
    return (
      <View style={styles.container}>
        <Text>Session not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <View
          style={[
            styles.banner,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.bannerText}>
            {session.subject.charAt(0).toUpperCase()}
          </Text>
        </View>

        <Text style={styles.title}>{session.subject}</Text>
        <Text style={styles.category}>
          {session.category}
        </Text>

        <Text style={styles.description}>
          {session.description}
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Tutor</Text>
          <Text style={styles.infoValue}>{session.tutor}</Text>

          <Text style={styles.infoLabel}>Schedule</Text>
          <Text style={styles.infoValue}>
            {session.day}, {session.start_time} - {session.end_time}
          </Text>

          <Text style={styles.infoLabel}>Location</Text>
          <Text style={styles.infoValue}>{session.room}</Text>

          <Text style={styles.infoLabel}>Available Seats</Text>
          <Text style={styles.infoValue}>{session.seats}</Text>
        </View>

        <PrimaryButton
          title="Book This Session"
          onPress={() =>
            navigation.navigate('BookSession', {
              sessionId: session.id,
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
  },
  content: {
    padding: 20,
  },
  banner: {
    height: 150,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  bannerText: {
    color: '#FFFFFF',
    fontSize: 65,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#344E41',
  },
  category: {
    color: '#71816A',
    marginTop: 5,
  },
  description: {
    fontSize: 15,
    color: '#555',
    lineHeight: 23,
    marginVertical: 20,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 25,
  },
  infoLabel: {
    fontSize: 12,
    color: '#71816A',
    marginTop: 12,
  },
  infoValue: {
    fontSize: 15,
    color: '#344E41',
    fontWeight: '600',
    marginTop: 4,
  },
});