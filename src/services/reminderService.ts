
import * as Notifications from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';

const REMINDER_STORAGE_KEY = 'tutorhub-session-reminders';

type ReminderMap = Record<string, string>;

const DAY_INDEX: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

async function getReminderMap(): Promise<ReminderMap> {
  const stored = await AsyncStorage.getItem(REMINDER_STORAGE_KEY);
  return stored ? JSON.parse(stored) as ReminderMap : {};
}

async function saveReminderMap(reminders: ReminderMap) {
  await AsyncStorage.setItem(
    REMINDER_STORAGE_KEY,
    JSON.stringify(reminders),
  );
}

function getNextReminderDate(day: string, startTime: string): Date {
  const match = startTime.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);

  if (!match || DAY_INDEX[day] === undefined) {
    throw new Error('Invalid session day or start time.');
  }

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hours !== 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;

  const now = new Date();
  const reminderDate = new Date(now);

  reminderDate.setHours(hours, minutes, 0, 0);

  let daysUntilSession =
    (DAY_INDEX[day] - now.getDay() + 7) % 7;

  reminderDate.setDate(now.getDate() + daysUntilSession);

  // Schedule 15 minutes before the session.
  reminderDate.setMinutes(reminderDate.getMinutes() - 15);

  // If the reminder time has already passed, schedule next week.
  if (reminderDate.getTime() <= now.getTime()) {
    reminderDate.setDate(reminderDate.getDate() + 7);
  }

  return reminderDate;
}

export async function scheduleSessionReminder(
  bookingId: string,
  subject: string,
  room: string,
  day: string,
  startTime: string,
): Promise<string> {
  const permission =
    await Notifications.requestPermissionsAsync();

  if (!permission.granted) {
    throw new Error(
      'Notification permission is required to set a reminder.',
    );
  }

  const reminders = await getReminderMap();

  // Avoid scheduling duplicate reminders.
  if (reminders[bookingId]) {
    return reminders[bookingId];
  }

  const reminderDate = getNextReminderDate(day, startTime);

  const notificationId =
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'TutorHub Session Reminder',
        body: `${subject} starts in 15 minutes. Room: ${room}`,
        sound: true,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminderDate,
      },
    });

  reminders[bookingId] = notificationId;
  await saveReminderMap(reminders);

  return notificationId;
}

export async function cancelSessionReminder(
  bookingId: string,
): Promise<void> {
  const reminders = await getReminderMap();
  const notificationId = reminders[bookingId];

  if (!notificationId) return;

  await Notifications.cancelScheduledNotificationAsync(
    notificationId,
  );

  delete reminders[bookingId];
  await saveReminderMap(reminders);
}

export async function hasSessionReminder(
  bookingId: string,
): Promise<boolean> {
  const reminders = await getReminderMap();
  return Boolean(reminders[bookingId]);
}
