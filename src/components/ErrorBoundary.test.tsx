
import React from 'react';
import { Text } from 'react-native';
import { render } from '@testing-library/react-native';
import {
  describe,
  test,
  expect,
  jest,
  afterEach,
} from '@jest/globals';

import ErrorBoundary from './ErrorBoundary';

function ProblemComponent(): React.JSX.Element {
  throw new Error('Test rendering error');
}

describe('ErrorBoundary', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('renders children when there is no error', async () => {
    const { getByText } = await render(
      <ErrorBoundary>
        <Text>TutorHub is working normally.</Text>
      </ErrorBoundary>
    );

    expect(
      getByText('TutorHub is working normally.')
    ).toBeTruthy();
  });

  test('displays fallback screen when a child throws an error', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => {});

    const { getByText } = await render(
      <ErrorBoundary>
        <ProblemComponent />
      </ErrorBoundary>
    );

    expect(
      getByText('Something Went Wrong')
    ).toBeTruthy();

    expect(
      getByText(
        'TutorHub encountered an unexpected error. Please try again.'
      )
    ).toBeTruthy();

    expect(
      getByText('Try Again')
    ).toBeTruthy();
  });
});
