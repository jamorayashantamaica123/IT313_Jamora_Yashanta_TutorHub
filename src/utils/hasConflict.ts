
import type { TutorSession } from '../types/tutoring';

type SessionSchedule = Pick<
  TutorSession,
  'day' | 'start_time' | 'end_time'
>;

function timeToMinutes(time: string): number {
  const normalizedTime = time.trim();
  const match = normalizedTime.match(
    /^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i
  );

  if (!match) {
    throw new Error(`Invalid time format: ${time}`);
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3]?.toUpperCase();

  if (minutes > 59 || hours > 23) {
    throw new Error(`Invalid time value: ${time}`);
  }

  if (period) {
    if (hours < 1 || hours > 12) {
      throw new Error(`Invalid 12-hour time: ${time}`);
    }

    hours = hours % 12;

    if (period === 'PM') {
      hours += 12;
    }
  }

  return hours * 60 + minutes;
}

export function hasConflict(
  candidate: SessionSchedule,
  bookedSessions: SessionSchedule[]
): boolean {
  return bookedSessions.some((bookedSession) => {
    if (candidate.day !== bookedSession.day) {
      return false;
    }

    const candidateStart = timeToMinutes(candidate.start_time);
    const candidateEnd = timeToMinutes(candidate.end_time);

    const bookedStart = timeToMinutes(bookedSession.start_time);
    const bookedEnd = timeToMinutes(bookedSession.end_time);

    return (
      candidateStart < bookedEnd &&
      candidateEnd > bookedStart
    );
  });
}
