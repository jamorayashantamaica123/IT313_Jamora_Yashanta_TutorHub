# TutorHub – Campus Peer Tutoring App

## 1. Project Overview

TutorHub is a mobile application developed using React Native and Expo. It connects students with available peer tutors on campus, allowing students to explore tutoring sessions, view schedules, book sessions, and manage their bookings.

The application aims to make peer tutoring more accessible, organized, and convenient for students.

## 2. Objectives

- Provide students with an easy way to find available tutoring sessions.
- Allow students to search and filter sessions by subject and category.
- Enable students to book and manage tutoring sessions.
- Provide location-based check-in for confirmed bookings.
- Send session reminders through local notifications.
- Maintain secure authentication and user-specific booking records.

## 3. Features

### Authentication
- Student registration and login.
- Supabase authentication.
- Persistent user sessions.
- Logout functionality.

### Tutoring Sessions
- Browse available tutoring sessions.
- Search by subject, tutor, and description.
- Filter sessions by category.
- View session details, schedules, and room locations.

### Booking Management
- Book tutoring sessions.
- View personal bookings.
- Cancel confirmed bookings.
- Display booking count through the navigation badge.

### Additional Features
- Profile photo selection using the camera or gallery.
- Location-based session check-in within a 200-meter radius of the configured campus reference point.
- Local session reminders.
- Persistent search and profile preferences.
- Error handling through an Error Boundary.
- Session schedule conflict detection.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and application tooling |
| TypeScript | Type-safe development |
| Supabase | Authentication, database, and backend |
| PostgreSQL | Database management |
| Zustand | State management |
| TanStack Query | Server-state management |
| React Navigation | Application navigation |
| AsyncStorage | Local data persistence |
| Expo Location | Location-based check-in |
| Expo Image Picker | Profile photo selection |
| Expo Notifications | Local notifications |
| Jest | Unit and component testing |
| React Native Testing Library | Component testing |

## 5. Project Structure

```text
TutorHub/
├── assets/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── navigation/
│   ├── screens/
│   ├── services/
│   ├── store/
│   ├── types/
│   └── utils/
├── supabase/
│   ├── schema.sql
│   └── seed.sql
├── App.tsx
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- Visual Studio Code
- Expo Go or an Android emulator
- A Supabase account

### Step 1: Clone the Repository

```bash
git clone https://github.com/jamorayashantamaica123/IT313_Jamora_Yashanta_TutorHub.git
```

### Step 2: Open the Project

```bash
cd IT313_Jamora_Yashanta_TutorHub
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the project root directory.

Add your own Supabase project credentials:

```env
EXPO_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_PROJECT_URL
EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

Use the appropriate public client key provided by your Supabase project. Never commit private credentials or secret keys.

### Step 5: Configure Supabase

1. Create a Supabase project.
2. Open the SQL Editor.
3. Execute the contents of `supabase/schema.sql`.
4. Execute the contents of `supabase/seed.sql`.
5. Verify that the required tables and policies are configured.

### Step 6: Start the Application

```bash
npx expo start
```

Open the application using Expo Go or an available emulator.

## 7. Running Tests

Run the automated test suite:

```bash
npm test
```

Run the TypeScript compiler check:

```bash
npx tsc --noEmit
```

The tests cover session filtering, schedule conflict detection, SessionCard rendering, SessionsScreen behavior, and ErrorBoundary behavior.

## 8. Debugging and Troubleshooting

### Problem 1: Supabase Connection Error

**Issue:** The application could not retrieve tutoring sessions from Supabase.

**Solution:** Checked the Supabase project URL and public key in the `.env` file, verified the database connection, and reviewed the session service error handling.

### Problem 2: TypeScript Errors

**Issue:** TypeScript reported errors involving component props, navigation parameters, and test definitions.

**Solution:** Updated the relevant type definitions, corrected imports, and verified the project using:

```bash
npx tsc --noEmit
```

### Problem 3: Session Check-in Location Error

**Issue:** The check-in feature rejected a location because it was too far from the original session coordinates.

**Solution:** Updated the session coordinates to use the approximate campus reference point and retained the 200-meter check-in validation.

### Problem 4: Component Testing Errors

**Issue:** Some tests initially failed because of incorrect mock implementations and asynchronous rendering.

**Solution:** Corrected the Zustand mock, used asynchronous rendering where necessary, and updated the component tests.

### Problem 5: Unexpected Application Errors

**Issue:** Unexpected component errors could interrupt the application interface.

**Solution:** Implemented an Error Boundary that displays a fallback screen and provides a retry option.

## 9. Running the Application

After completing the installation and Supabase configuration:

```bash
npx expo start
```

Scan the QR code using Expo Go or run the application on an emulator.

## 10. Developers

**Project:** TutorHub – Campus Peer Tutoring App

**Course:** IT313 – Mobile Programming

**Repository:** [TutorHub on GitHub](https://github.com/jamorayashantamaica123/IT313_Jamora_Yashanta_TutorHub.git)
