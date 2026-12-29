
import React from 'react';
import { fireEvent, render } from '@testing-library/react-native';
import { jest, describe, beforeEach, test, expect } from '@jest/globals';

import SessionsScreen from './SessionsScreen';
import { useSessions } from '../hooks/useSessions';
import { useFilterStore } from '../store/filterStore';

const mockNavigate = jest.fn();
const mockSetSearchQuery = jest.fn();
const mockSetSelectedCategory = jest.fn();
const mockFetchSessions = jest.fn();
const mockRefreshSessions = jest.fn();

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

jest.mock('../hooks/useSessions', () => ({
  useSessions: jest.fn(),
}));

jest.mock('../store/filterStore', () => ({
  useFilterStore: jest.fn(),
}));

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));

jest.mock('../components/FilterChip', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');

  return function MockFilterChip({ label, onPress }: any) {
    return (
      <Pressable onPress={onPress}>
        <Text>{label}</Text>
      </Pressable>
    );
  };
});

jest.mock('../components/SessionCard', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');

  return function MockSessionCard({ session, onPress }: any) {
    return (
      <Pressable onPress={onPress}>
        <Text>{session.subject}</Text>
      </Pressable>
    );
  };
});

const mockSession = {
  id: 1,
  subject: 'Basic Algebra',
  tutor: 'John Cruz',
  category: 'Math',
  description: 'Learn basic algebra concepts.',
  day: 'Mon',
  start_time: '09:00 AM',
  end_time: '10:00 AM',
  room: 'Library Room 1',
  seats: 5,
  color: '#789477',
  lat: 8.4855,
  lng: 124.6565,
};

describe('SessionsScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    const mockFilterState = {
      setSearchQuery: mockSetSearchQuery,
      setSelectedCategory: mockSetSelectedCategory,
    };

    (useFilterStore as unknown as jest.Mock).mockImplementation(
      (...args: unknown[]) => {
        const selector = args[0] as (
          state: typeof mockFilterState
        ) => unknown;

        return selector(mockFilterState);
      },
    );

    (useSessions as jest.Mock).mockReturnValue({
      sessions: [mockSession],
      searchQuery: '',
      selectedCategory: 'All',
      loading: false,
      error: null,
      refreshing: false,
      refreshSessions: mockRefreshSessions,
      fetchSessions: mockFetchSessions,
    });
  });

  test('displays available tutoring sessions', async () => {
    const { getByText } = await render(<SessionsScreen />);

    expect(getByText('Find Your Tutor')).toBeTruthy();
    expect(getByText('Basic Algebra')).toBeTruthy();
    expect(getByText('Available Sessions')).toBeTruthy();
  });

  test('shows an error and retries loading sessions', async () => {
    (useSessions as jest.Mock).mockReturnValue({
      sessions: [],
      searchQuery: '',
      selectedCategory: 'All',
      loading: false,
      error: 'Unable to connect to the server.',
      refreshing: false,
      refreshSessions: mockRefreshSessions,
      fetchSessions: mockFetchSessions,
    });

    const { getByText } = await render(<SessionsScreen />);

    expect(getByText('Unable to Load Sessions')).toBeTruthy();
    expect(getByText('Unable to connect to the server.')).toBeTruthy();

    fireEvent.press(getByText('Try Again'));

    expect(mockFetchSessions).toHaveBeenCalledTimes(1);
  });
});
