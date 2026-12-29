import { describe, expect, test } from '@jest/globals';
import { hasConflict } from './hasConflict';

describe('hasConflict', () => {
  const candidate = {
    day: 'Mon' as const,
    start_time: '09:00 AM',
    end_time: '10:00 AM',
  };

  test('detects overlapping schedules', () => {
    const bookedSessions = [
      {
        day: 'Mon' as const,
        start_time: '09:30 AM',
        end_time: '10:30 AM',
      },
    ];

    expect(hasConflict(candidate, bookedSessions)).toBe(true);
  });

  test('detects a session that starts before an existing session ends', () => {
    const bookedSessions = [
      {
        day: 'Mon' as const,
        start_time: '08:30 AM',
        end_time: '09:30 AM',
      },
    ];

    expect(hasConflict(candidate, bookedSessions)).toBe(true);
  });

  test('allows sessions that only touch at the boundary', () => {
    const bookedSessions = [
      {
        day: 'Mon' as const,
        start_time: '10:00 AM',
        end_time: '11:00 AM',
      },
    ];

    expect(hasConflict(candidate, bookedSessions)).toBe(false);
  });

  test('does not detect conflicts on different days', () => {
    const bookedSessions = [
      {
        day: 'Tue' as const,
        start_time: '09:30 AM',
        end_time: '10:30 AM',
      },
    ];

    expect(hasConflict(candidate, bookedSessions)).toBe(false);
  });

  test('returns false when there are no booked sessions', () => {
    expect(hasConflict(candidate, [])).toBe(false);
  });
});
