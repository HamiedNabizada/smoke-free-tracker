import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Mock the config module
vi.mock('../app/js/config.js', () => ({
  userData: {
    quitDate: '2024-01-01T10:00:00',
    cigarettesPerDay: 20,
    pricePerPack: 10,
    cigarettesPerPack: 20,
    gender: 'unknown'
  }
}));

// Import after mocking
import {
    calculateStats,
    calculateTimeRemaining,
    countReachedMilestones
} from '../app/js/utils/calculations.js';
import { healthMilestones } from '../app/js/data/milestones.js';

// ============================================
// ZEIT-FORMATIERUNG
// ============================================

describe('calculateTimeRemaining', () => {
  it('should return hours for less than 1 day', () => {
    expect(calculateTimeRemaining(0.5)).toBe('12 Std.');
    expect(calculateTimeRemaining(0.1)).toBe('3 Std.');
  });

  it('should return days for 1-7 days', () => {
    expect(calculateTimeRemaining(1)).toBe('1 Tag');
    expect(calculateTimeRemaining(3)).toBe('3 Tagen');
    expect(calculateTimeRemaining(6.5)).toBe('7 Tagen');
  });

  it('should return weeks for 7-30 days', () => {
    expect(calculateTimeRemaining(7)).toBe('1 Woche');
    expect(calculateTimeRemaining(14)).toBe('2 Wochen');
    expect(calculateTimeRemaining(21)).toBe('3 Wochen');
  });

  it('should return months for 30-365 days', () => {
    expect(calculateTimeRemaining(30)).toBe('1 Monat');
    expect(calculateTimeRemaining(60)).toBe('2 Monaten');
    expect(calculateTimeRemaining(180)).toBe('6 Monaten');
  });

  it('should return years for 365+ days', () => {
    expect(calculateTimeRemaining(365)).toBe('1 Jahr');
    expect(calculateTimeRemaining(730)).toBe('2 Jahren');
    expect(calculateTimeRemaining(1095)).toBe('3 Jahren');
  });
});

// ============================================
// HAUPT-STATISTIKEN (calculateStats)
// ============================================

describe('calculateStats', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should calculate cigarettes not smoked correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 10 days * 20 cigarettes/day = 200 cigarettes
    expect(stats.cigarettes).toBe(200);
  });

  it('should calculate money saved correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * (10€/20 cigarettes) = 100€
    expect(stats.money).toBe(100);
  });

  it('should calculate life gained correctly (20 min/cigarette for unknown gender)', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * 20 minutes = 4000 minutes = 66.67 hours
    expect(stats.lifeGained.totalHours).toBe(66);
    expect(stats.lifeGained.minutesPerCigarette).toBe(20);
  });

  it('should calculate toxins avoided correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * (1mg nicotine + 10mg tar) = 2200mg = 2.2g
    expect(stats.toxins).toBe(2.2);
  });

  it('should calculate time saved correctly (5 min/cigarette)', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * 5 minutes = 1000 minutes = 16 hours
    expect(stats.timeSaved.totalMinutes).toBe(1000);
    expect(stats.timeSaved.totalHours).toBe(16);
  });

  it('should calculate CO2 avoided correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * 14g = 2800g = 2.8kg
    expect(stats.co2Avoided).toBe(2.8);
  });

  it('should calculate water saved correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes * 3.7L = 740L
    expect(stats.waterSaved).toBe(740);
  });

  it('should calculate trees saved correctly', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes / 300 = 0.667 trees
    expect(stats.treesSaved).toBeCloseTo(0.667, 2);
  });

  it('should return correct time breakdown', () => {
    vi.setSystemTime(new Date('2024-01-03T13:30:00'));
    const stats = calculateStats();
    expect(stats.days).toBe(2);
    expect(stats.hours).toBe(3);
    expect(stats.minutes).toBe(30);
  });

  it('should include milestone counts instead of health percentages', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();

    expect(stats.milestonesTotal).toBe(healthMilestones.length);
    expect(stats.milestonesReached).toBe(countReachedMilestones(10));
    expect(stats.milestonesReached).toBeGreaterThan(0);
    expect(stats.milestonesReached).toBeLessThanOrEqual(stats.milestonesTotal);
  });

  it('should not return invented percentage metrics', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();

    expect(stats.health).toBeUndefined();
    expect(stats.riskReduction).toBeUndefined();
    expect(stats.lungHealth).toBeUndefined();
    expect(stats.skinImprovement).toBeUndefined();
  });

  it('should calculate packs not bought', () => {
    vi.setSystemTime(new Date('2024-01-11T10:00:00'));
    const stats = calculateStats();
    // 200 cigarettes / 20 per pack = 10 packs
    expect(stats.packs).toBe(10);
  });
});

// ============================================
// GESUNDHEITS-MEILENSTEINE (Anzahl)
// ============================================

describe('countReachedMilestones', () => {
  it('should return 0 at day 0', () => {
    expect(countReachedMilestones(0)).toBe(0);
  });

  it('should return all 18 milestones after 20 years', () => {
    expect(healthMilestones.length).toBe(18);
    expect(countReachedMilestones(7300)).toBe(18);
  });

  it('should count milestones whose days are reached', () => {
    expect(countReachedMilestones(7)).toBe(healthMilestones.filter(m => m.days <= 7).length);
    expect(countReachedMilestones(365)).toBe(healthMilestones.filter(m => m.days <= 365).length);
  });

  it('should be monotonically increasing', () => {
    const testDays = [0, 0.05, 1, 3, 7, 30, 84, 90, 180, 365, 730, 1825, 3650, 5475, 7300, 10000];
    let prev = -1;
    testDays.forEach(days => {
      const count = countReachedMilestones(days);
      expect(count).toBeGreaterThanOrEqual(prev);
      prev = count;
    });
  });
});
