import { expect } from 'e2e';
import { test } from '@e2e-dev/web';

test('app.logs prints a date, a map, a set and a regexp by what they are', async ({ app, screen }) => {
  await screen.navigate('/');
  const logs = app.logs.watch();
  await screen.evaluate(() => {
    console.log('values', new Date(NaN), new Map([[1, 2]]), new Set([1, 2, 3]), /a+b/gi);
    return null;
  });
  await expect.poll(async () => (await logs.snapshot()).map((entry) => entry.text)).toEqual(['values Invalid Date Map(1) Set(3) /a+b/gi']);
});
