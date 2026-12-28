
import { supabase } from './supabase';
import type { TutorSession } from '../types/tutoring';

/**
 * Retrieves all tutoring sessions from Supabase.
 */
export async function getSessions(): Promise<TutorSession[]> {
  const { data, error } = await supabase
    .from('sessions')
    .select('*')
    .order('id', { ascending: true });

  if (error) {
    console.error('Error fetching sessions:', error.message);
    throw new Error(error.message);
  }

  return (data ?? []).map((session) => ({
    ...session,
    start_time: formatDatabaseTime(session.start_time),
    end_time: formatDatabaseTime(session.end_time),
  })) as TutorSession[];
}

/**
 * Converts PostgreSQL TIME values (HH:mm:ss)
 * into the AM/PM format used by TutorHub.
 */
function formatDatabaseTime(time: string): string {
  const [hoursString, minutesString] = time.split(':');

  const hours = Number(hoursString);
  const minutes = Number(minutesString);

  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  return `${String(displayHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')} ${period}`;
}
