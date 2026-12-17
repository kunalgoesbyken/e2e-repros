import { describe, expect } from 'e2e';
import { test } from '@e2e-dev/web';

describe('flow', { serial: true }, () => {
  test('first', async () => {
    expect(1).toBe(2);
  });
  test('second', async () => {});
});

describe('flow', { serial: true }, () => {
  test('third', async () => {});
  test('fourth', async () => {});
});
