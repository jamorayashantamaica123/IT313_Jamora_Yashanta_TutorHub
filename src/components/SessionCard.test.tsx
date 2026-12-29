
import React from 'react';
import {
  fireEvent,
  render,
} from '@testing-library/react-native';
import {
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';

import SessionCard from './SessionCard';
import type { TutorSession } from '../types/tutoring';

const mockSession: TutorSession = {
  id: 1,
  subject: 'Basic Algebra',
  tutor: 'Maria Santos',
  category: 'Math',
  description: 'Learn basic algebra equations.',
  day: 'Mon',
  start_time: '09:00 AM',
  end_time: '10:00 AM',
  room: 'Library Room 1',
  lat: 8.4855,
  lng: 124.6565,
  seats: 10,
  color: '#789078',
};

describe('SessionCard', () => {
  test('displays the session information correctly', async () => {
    const { getByText } = await render(
      <SessionCard
        session={mockSession}
        booked={false}
        onPress={() => {}}
      />,
    );

    expect(getByText('Basic Algebra')).toBeTruthy();
    expect(getByText('Math · Maria Santos')).toBeTruthy();
    expect(getByText('Learn basic algebra equations.')).toBeTruthy();
    expect(getByText('Mon · 09:00 AM - 10:00 AM')).toBeTruthy();
    expect(getByText('Library Room 1')).toBeTruthy();
    expect(getByText('10 available seats')).toBeTruthy();
  });

  test('displays the Booked badge when the session is booked', async () => {
    const { getByText } = await render(
      <SessionCard
        session={mockSession}
        booked={true}
        onPress={() => {}}
      />,
    );

    expect(getByText('Booked')).toBeTruthy();
  });

  test('calls onPress when the card is pressed', async () => {
    const mockOnPress = jest.fn();

    const { getByText } = await render(
      <SessionCard
        session={mockSession}
        booked={false}
        onPress={mockOnPress}
      />,
    );

    fireEvent.press(getByText('Basic Algebra'));

    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });
});
