
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AppTabs from './AppTabs';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';
import BookSessionScreen from '../screens/BookSessionScreen';

import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="AppTabs"
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: '#F8FAF6',
        },
      }}
    >
      <Stack.Screen
        name="AppTabs"
        component={AppTabs}
      />

      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
        options={{
          headerShown: true,
          title: 'Session Details',
          headerTintColor: '#344E41',
          headerStyle: {
            backgroundColor: '#F8FAF6',
          },
        }}
      />

      <Stack.Screen
        name="BookSession"
        component={BookSessionScreen}
        options={{
          presentation: 'modal',
          headerShown: true,
          title: 'Book Session',
          headerTintColor: '#344E41',
          headerStyle: {
            backgroundColor: '#F8FAF6',
          },
        }}
      />
    </Stack.Navigator>
  );
}
