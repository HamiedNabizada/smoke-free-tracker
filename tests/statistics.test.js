import { describe, it, expect } from 'vitest';

/**
 * Tests for statistics.js
 *
 * Testing the timeline status logic.
 */

// Timeline status logic (extracted from statistics.js)
function getTimelineStatus(currentDays, milestoneDays, previousMilestoneDays) {
    if (currentDays >= milestoneDays) return 'achieved';
    if (currentDays >= previousMilestoneDays) return 'current';
    return 'future';
}

describe('Milestone Timeline - Status Logic', () => {
    it('should mark as achieved when current days >= milestone days', () => {
        expect(getTimelineStatus(10, 7, 3)).toBe('achieved');
        expect(getTimelineStatus(7, 7, 3)).toBe('achieved');
    });

    it('should mark as current when between previous and current milestone', () => {
        expect(getTimelineStatus(5, 7, 3)).toBe('current');
        expect(getTimelineStatus(6, 7, 3)).toBe('current');
    });

    it('should mark as future when not yet reached previous milestone', () => {
        expect(getTimelineStatus(2, 7, 3)).toBe('future');
        expect(getTimelineStatus(0, 7, 3)).toBe('future');
    });

    it('should handle edge case at exactly previous milestone', () => {
        expect(getTimelineStatus(3, 7, 3)).toBe('current');
    });

    it('should handle first milestone (no previous)', () => {
        expect(getTimelineStatus(0, 1, 0)).toBe('current');
        expect(getTimelineStatus(1, 1, 0)).toBe('achieved');
    });
});
