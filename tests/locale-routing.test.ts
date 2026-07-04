import { describe, expect, it } from 'vitest';
import { detectPreferredLocale } from '@/lib/locale';

describe('detectPreferredLocale', () => {
  it('selects Turkish for a Turkish browser', () => {
    expect(detectPreferredLocale('tr-TR,tr;q=0.9,en;q=0.8')).toBe('tr');
  });

  it('selects English for an English browser', () => {
    expect(detectPreferredLocale('en-US,en;q=0.9,tr;q=0.7')).toBe('en');
  });

  it('respects quality weights', () => {
    expect(detectPreferredLocale('en;q=0.7,tr;q=0.9')).toBe('tr');
  });

  it('falls back to English for unsupported browser languages', () => {
    expect(detectPreferredLocale('de-DE,de;q=0.9')).toBe('en');
  });

  it('falls back to Turkish when the header is missing', () => {
    expect(detectPreferredLocale(null)).toBe('tr');
  });
});
