
import React from 'react';
import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

type StatusViewProps = {
  type: 'loading' | 'error' | 'empty';
  message: string;
};

export default function StatusView({
  type,
  message,
}: StatusViewProps) {
  return (
    <View style={styles.container}>
      {type === 'loading' && (
        <ActivityIndicator size="large" color="#789477" />
      )}

      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  message: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginTop: 12,
  },
});
