/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';

const fb = vi.hoisted(() => ({ getDoc: vi.fn(), updateDoc: vi.fn(async () => {}) }));

vi.mock('../app/js/firebase-init.js', () => ({ doc: vi.fn(), getDoc: fb.getDoc, updateDoc: fb.updateDoc }));
vi.mock('../app/js/firebase-auth.js', () => ({
    getCurrentUser: () => ({ uid: 'u1' }),
    db: {},
    isDemoMode: () => false,
    blockDemoWrite: () => false,
    checkWriteLimit: () => true,
    incrementWriteCount: vi.fn()
}));

const { initializeNotifications, checkMilestoneNotifications } = await import('../app/js/ui/notifications.js');

const showNotification = vi.fn(async () => {});

beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 4, 3, 9, 30));
    window.Notification = vi.fn(() => { throw new TypeError('Illegal constructor'); });
    window.Notification.permission = 'granted';
    Object.defineProperty(navigator, 'serviceWorker', {
        configurable: true,
        value: { getRegistration: async () => ({ active: {}, showNotification }) }
    });
    document.body.innerHTML = ['notificationsEnabled', 'milestonesEnabled', 'dailyMotivationEnabled']
        .map(id => `<input type="checkbox" id="${id}">`).join('')
        + '<div id="milestoneNotificationOption"></div><div id="dailyMotivationOption"></div>';
    fb.getDoc.mockResolvedValue({
        exists: () => true,
        data: () => ({
            notifications_enabled: true,
            milestones_enabled: true,
            daily_motivation_enabled: true,
            health_milestones_notified: 2
        })
    });
});

describe('notifications', () => {
    it('schedules the daily motivation again after a reload', async () => {
        await initializeNotifications();
        expect(showNotification).not.toHaveBeenCalled();

        await vi.advanceTimersByTimeAsync(45 * 60 * 1000);
        expect(showNotification).toHaveBeenCalledTimes(1);

        await vi.advanceTimersByTimeAsync(60 * 60 * 1000);
        expect(showNotification).toHaveBeenCalledTimes(1);
    });

    it('does not read the user document again while no new milestone is reached', async () => {
        await checkMilestoneNotifications({ index: 1, id: 'a' });
        fb.getDoc.mockClear();

        await checkMilestoneNotifications({ index: 1, id: 'a' });

        expect(fb.getDoc).not.toHaveBeenCalled();
    });
});
