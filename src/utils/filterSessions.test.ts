import { describe, expect, test } from '@jest/globals';
import { filterSessions } from './filterSessions';
import type { TutorSession } from '../types/tutoring';

const sessions: TutorSession[] = [
  {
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
  },
  {
    id: 2,
    subject: 'Introduction to Python',
    tutor: 'John Cruz',
    category: 'Programming',
    description: 'Learn Python programming basics.',
    day: 'Tue',
    start_time: '10:00 AM',
    end_time: '11:00 AM',
    room: 'Computer Laboratory',
    lat: 8.4855,
    lng: 124.6565,
    seats: 10,
    color: '#789078',
  },
];

describe('filterSessions', () => {
  test('returns all sessions when search is empty and category is All', () => {
    expect(filterSessions(sessions, '', 'All')).toHaveLength(2);
  });

  test('searches sessions by subject without case sensitivity', () => {
    const result = filterSessions(sessions, 'basic algebra', 'All');

    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe('Basic Algebra');
  });

  test('searches sessions by tutor name', () => {
    const result = filterSessions(sessions, 'john cruz', 'All');

    expect(result).toHaveLength(1);
    expect(result[0].tutor).toBe('John Cruz');
  });

  test('filters sessions by category', () => {
    const result = filterSessions(sessions, '', 'Programming');

    expect(result).toHaveLength(1);
    expect(result[0].category).toBe('Programming');
  });

  test('combines search and category filters', () => {
    const result = filterSessions(sessions, 'python', 'Programming');

    expect(result).toHaveLength(1);
    expect(result[0].subject).toBe('Introduction to Python');
  });
});
