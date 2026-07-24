import { todayKey } from '../dateKey';

describe('todayKey', () => {
  it('formats as YYYY-MM-DD using local time, zero-padded', () => {
    const date = new Date(2026, 0, 5); // Jan 5 2026, local time — month is 0-indexed
    expect(todayKey(date)).toBe('2026-01-05');
  });

  it('zero-pads double-digit months and days correctly (no leading zero issue)', () => {
    const date = new Date(2026, 10, 23); // Nov 23 2026
    expect(todayKey(date)).toBe('2026-11-23');
  });
});
