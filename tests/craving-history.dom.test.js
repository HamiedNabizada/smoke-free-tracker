/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi } from 'vitest';

const fb = vi.hoisted(() => ({ cache: new Map(), events: [] }));

vi.mock('../app/js/firebase-init.js', () => ({
    collection: vi.fn(),
    query: vi.fn(),
    where: vi.fn(),
    getDocs: async () => fb.events.map(e => ({ data: () => e }))
}));
vi.mock('../app/js/firebase-auth.js', () => ({
    getCurrentUser: () => ({ uid: 'u1' }),
    db: {},
    isDemoMode: () => false,
    getDemoCravingEvents: () => [],
    getCached: (key) => fb.cache.get(key),
    setCache: (key, value) => fb.cache.set(key, value),
    getCravingCount: async () => ({ count: 7 }),
    CACHE_TTL: {}
}));

const { updateCompactCravingStats } = await import('../app/js/ui/craving-stats.js');
const { localDateKey } = await import('../app/js/utils/date.js');

const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return localDateKey(d);
};

describe('weekly craving average', () => {
    it('divides the last 7 days by 7, not by days with data', async () => {
        fb.events = [{ date: daysAgo(0), count: 7 }, { date: daysAgo(6), count: 7 }, { date: daysAgo(7), count: 50 }];
        document.body.innerHTML = '<div id="compactCravingStats"></div>';

        await updateCompactCravingStats();

        const numbers = [...document.querySelectorAll('.compact-stat-number')].map(el => el.textContent);
        expect(numbers).toEqual(['7', '2,0', '64']);
    });
});
