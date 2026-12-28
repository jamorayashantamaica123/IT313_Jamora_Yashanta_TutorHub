
import { create } from 'zustand';

export type BookingRecord = {
  id: string;
  session_id: number;
  student_name: string;
  student_email: string;
  topic: string;
  created_at: string;
  status: 'Confirmed' | 'Cancelled';
};

type BookingState = {
  bookings: BookingRecord[];
  addBooking: (
    booking: Omit<BookingRecord, 'id' | 'created_at' | 'status'>
  ) => void;
  cancelBooking: (bookingId: string) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  bookings: [],

  addBooking: (booking) =>
    set((state) => ({
      bookings: [
        ...state.bookings,
        {
          ...booking,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          created_at: new Date().toISOString(),
          status: 'Confirmed',
        },
      ],
    })),

  cancelBooking: (bookingId) =>
    set((state) => ({
      bookings: state.bookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: 'Cancelled' }
          : booking
      ),
    })),
}));
