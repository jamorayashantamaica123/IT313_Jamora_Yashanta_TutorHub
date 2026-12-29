
import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('TutorHub Error:', error);
    console.error('Component Stack:', info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.icon}>!</Text>

          <Text style={styles.title}>
            Something Went Wrong
          </Text>

          <Text style={styles.message}>
            TutorHub encountered an unexpected error.
            Please try again.
          </Text>

          <Pressable
            style={styles.button}
            onPress={this.handleRetry}
          >
            <Text style={styles.buttonText}>
              Try Again
            </Text>
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF6',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
  icon: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#FFFFFF',
    backgroundColor: '#789477',
    width: 70,
    height: 70,
    borderRadius: 35,
    textAlign: 'center',
    textAlignVertical: 'center',
    overflow: 'hidden',
  },
  title: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#344E41',
    marginTop: 20,
    textAlign: 'center',
  },
  message: {
    fontSize: 14,
    color: '#7D887A',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 21,
  },
  button: {
    backgroundColor: '#789477',
    paddingHorizontal: 28,
    paddingVertical: 13,
    borderRadius: 10,
    marginTop: 22,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
 