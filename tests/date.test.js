import { describe, it, expect } from 'vitest';
import { localDateKey, parseDateKey } from '../app/js/utils/date.js';

describe('local date keys', () => {
    it('uses the local day shortly after midnight and before it', () => {
        expect(localDateKey(new Date(2026, 0, 5, 0, 30))).toBe('2026-01-05');
        expect(localDateKey(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
    });

    it('parses a key back to the same local day and weekday', () => {
        const date = parseDateKey('2026-03-01');
        expect(localDateKey(date)).toBe('2026-03-01');
        expect(date.getDay()).toBe(0);
        expect(date.getHours()).toBe(0);
    });
});
