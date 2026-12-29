
import { supabase } from './supabase';
import type { Booking } from '../types/tutoring';

export interface CreateBookingInput {
  sessionId: number;
  studentNumber: string;
  topic: string;
  userId: string;
  allowConflict?: boolean;
}

export async function getMyBookings(): Promise<Booking[]> {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    throw error;
  }

  return data as Booking[];
}

export async function createBooking(
  input: CreateBookingInput,
): Promise<Booking> {
  const { data, error } = await supabase
    .from('bookings')
    .insert({
      user_id: input.userId,
      student_id: input.userId,
      session_id: input.sessionId,
      student_number: input.studentNumber,
      topic: input.topic.trim(),
      conflict_override: input.allowConflict ?? false,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return data as Booking;
}

export async function cancelBooking(bookingId: string): Promise<void> {
  const { error } = await supabase
    .from('bookings')
    .update({ status: 'Cancelled' })
    .eq('id', bookingId);

  if (error) {
    throw error;
  }
}
