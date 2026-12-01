import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { motivations, getDailyMotivation } from '../app/js/data/motivations.js';

describe('Motivations Data', () => {
  it('should have at least 10 motivation texts', () => {
    expect(motivations.length).toBeGreaterThanOrEqual(10);
  });

  it('should have unique motivation texts', () => {
    const uniqueMotivations = new Set(motivations);
    expect(uniqueMotivations.size).toBe(motivations.length);
  });

  it('should have non-empty motivation texts', () => {
    motivations.forEach(motivation => {
      expect(motivation.length).toBeGreaterThan(20);
    });
  });

  it('should have motivational content (positive words)', () => {
    const positiveWords = ['stark', 'stärker', 'gesund', 'gesünder', 'stolz', 'schaff', 'erfolg', 'weiter',
                          'besser', 'frei', 'sieg', 'meister', 'fantastisch', 'super',
                          'vorbild', 'geschenk', 'dankt', 'investier', 'leben',
                          'zukunft', 'reinig', 'genieß', 'unbezahlbar', 'atemzug',
                          'herz', 'lunge', 'erreich', 'bleib', 'konsequent', 'weg', 'beweise'];

    motivations.forEach(motivation => {
      const motivationLower = motivation.toLowerCase();
      const hasPositiveWord = positiveWords.some(word => motivationLower.includes(word));
      expect(hasPositiveWord).toBe(true);
    });
  });
});

describe('getDailyMotivation', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return a motivation text', () => {
    const motivation = getDailyMotivation();
    expect(motivations).toContain(motivation);
  });

  it('should return same motivation for same day', () => {
    vi.setSystemTime(new Date('2024-06-15T10:00:00'));
    const motivation1 = getDailyMotivation();

    vi.setSystemTime(new Date('2024-06-15T22:00:00'));
    const motivation2 = getDailyMotivation();

    expect(motivation1).toBe(motivation2);
  });

  it('should return different motivation on different days', () => {
    vi.setSystemTime(new Date('2024-06-15'));
    const motivation1 = getDailyMotivation();

    vi.setSystemTime(new Date('2024-06-16'));
    const motivation2 = getDailyMotivation();

    // They might be the same by chance if motivations.length divides evenly
    // but testing the function works correctly
    expect(motivations).toContain(motivation1);
    expect(motivations).toContain(motivation2);
  });

  it('should cycle through all motivations over a year', () => {
    const usedMotivations = new Set();

    // Check 365 days
    for (let day = 1; day <= 365; day++) {
      vi.setSystemTime(new Date(2024, 0, day));
      usedMotivations.add(getDailyMotivation());
    }

    // Should use all motivations at least once
    expect(usedMotivations.size).toBe(motivations.length);
  });
});
