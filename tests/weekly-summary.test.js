import { describe, it, expect } from 'vitest';
import { calculateWeekStats, hasFullWeek } from '../app/js/ui/weekly-summary.js';

describe('weekly summary', () => {
    it('only appears after seven smoke-free days in a row', () => {
        expect(hasFullWeek({ totalDays: 0, continuousDays: 0 })).toBe(false);
        expect(hasFullWeek({ totalDays: 200, continuousDays: 2 })).toBe(false);
        expect(hasFullWeek({ totalDays: 7, continuousDays: 7 })).toBe(true);
    });
});

describe('weekly summary numbers', () => {
    it('shows whole days and the share of the last 7 days', () => {
        expect(calculateWeekStats({ totalDays: 14.56, money: 29.12, cigarettes: 291 }))
            .toEqual({ daysSmokeFree: 14, weekMoney: '14.00', weekCigarettes: 140 });
    });

    it('has no NaN on day 0', () => {
        expect(calculateWeekStats({ totalDays: 0, money: 0, cigarettes: 0 }))
            .toEqual({ daysSmokeFree: 0, weekMoney: '0.00', weekCigarettes: 0 });
    });
});
