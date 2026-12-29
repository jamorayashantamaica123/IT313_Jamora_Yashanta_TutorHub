
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { useAuth } from '../context/AuthContext';
import {
  getMyBookings,
  createBooking,
  cancelBooking,
  type CreateBookingInput,
} from '../services/bookingService';

export const BOOKINGS_QUERY_KEY = ['bookings'] as const;

export function useBookings() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  const bookingsQuery = useQuery({
    queryKey: BOOKINGS_QUERY_KEY,
    queryFn: getMyBookings,
    enabled: !!user,
  });

  const createBookingMutation = useMutation({
    mutationFn: (input: Omit<CreateBookingInput, 'userId'>) => {
      if (!user) {
        throw new Error('You must be logged in to book a session.');
      }

      return createBooking({
        ...input,
        userId: user.id,
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: BOOKINGS_QUERY_KEY,
      });
    },
  });

  const cancelBookingMutation = useMutation({
    mutationFn: cancelBooking,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: BOOKINGS_QUERY_KEY,
      });
    },
  });

  return {
    bookings: bookingsQuery.data ?? [],
    loading: bookingsQuery.isPending,
    error: bookingsQuery.error,
    refreshing: bookingsQuery.isRefetching,
    refreshBookings: bookingsQuery.refetch,
    createBooking: createBookingMutation.mutateAsync,
    cancelBooking: cancelBookingMutation.mutateAsync,
    bookingPending: createBookingMutation.isPending,
    cancelPending: cancelBookingMutation.isPending,
  };
}
