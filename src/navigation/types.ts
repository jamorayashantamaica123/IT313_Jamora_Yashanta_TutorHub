
import type { NavigatorScreenParams } from '@react-navigation/native';

export type TabParamList = {
  Sessions: undefined;
  MyBookings: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  AppTabs: NavigatorScreenParams<TabParamList> | undefined;
  SessionDetails: {
    sessionId: number;
  };
  BookSession: {
    sessionId: number;
  };
};
