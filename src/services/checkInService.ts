
import * as Location from 'expo-location';
import { supabase } from './supabase';
import { distanceM } from '../utils/distance';

const CHECK_IN_RADIUS_METERS = 200;

export interface CheckInResult {
  success: boolean;
  distance: number;
  message: string;
}

export async function checkInToSession(
  bookingId: string,
  roomLatitude: number,
  roomLongitude: number,
): Promise<CheckInResult> {
  const permission = await Location.requestForegroundPermissionsAsync();

  if (!permission.granted) {
    throw new Error(
      'Location permission is required to check in. Please enable location access in Settings.',
    );
  }

  const currentLocation = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.High,
  });

  const distance = distanceM(
    currentLocation.coords.latitude,
    currentLocation.coords.longitude,
    roomLatitude,
    roomLongitude,
  );

  if (distance > CHECK_IN_RADIUS_METERS) {
    return {
      success: false,
      distance: Math.round(distance),
      message: `You are ${Math.round(distance)} meters away. You must be within 200 meters of the tutoring room to check in.`,
    };
  }

  const { error } = await supabase
    .from('bookings')
    .update({ checked_in: true })
    .eq('id', bookingId)
    .eq('status', 'Confirmed');

  if (error) {
    throw error;
  }

  return {
    success: true,
    distance: Math.round(distance),
    message: 'Check-in successful! Enjoy your tutoring session.',
  };
}
