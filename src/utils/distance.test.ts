import { describe, test, expect } from '@jest/globals';
import { distanceM, isWithinCheckInRange } from './distance';

describe('distanceM', () => {
  test('returns zero for identical coordinates', () => {
    expect(distanceM(8.4855, 124.6565, 8.4855, 124.6565)).toBe(0);
  });

  test('returns a positive distance for different coordinates', () => {
    expect(distanceM(8.4855, 124.6565, 8.4865, 124.6565)).toBeGreaterThan(0);
  });

  test('returns a greater distance for farther coordinates', () => {
    const near = distanceM(8.4855, 124.6565, 8.4860, 124.6565);
    const far = distanceM(8.4855, 124.6565, 8.4870, 124.6565);

    expect(far).toBeGreaterThan(near);
  });
});

describe('isWithinCheckInRange', () => {
  test('allows check-in within 200 meters', () => {
    expect(isWithinCheckInRange(150)).toBe(true);
  });

  test('allows check-in at exactly 200 meters', () => {
    expect(isWithinCheckInRange(200)).toBe(true);
  });

  test('rejects check-in beyond 200 meters', () => {
    expect(isWithinCheckInRange(250)).toBe(false);
  });
});