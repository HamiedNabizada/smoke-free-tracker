/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initializeI18n } from '../app/js/i18n/i18n.js';
import { setUserData } from '../app/js/config.js';
import { calculateStats } from '../app/js/utils/calculations.js';
import { isPreparing, getCountdown } from '../app/js/utils/preparation.js';
import { updatePreparation, initializePreparation } from '../app/js/ui/preparation.js';

const now = new Date(2026, 5, 1, 12, 0);
const setQuit = (quit_date) => setUserData({ quit_date, cigarettes_per_day: 20, price_per_pack: 8, cigarettes_per_pack: 20 });

beforeEach(async () => {
    localStorage.setItem('locale', 'de');
    await initializeI18n();
    document.body.className = '';
    document.body.innerHTML = '<p id="preparationCountdown"></p><p id="preparationDate"></p><button id="quitNowBtn"></button>';
});

describe('Sprache per Link', () => {
    it('übernimmt ?lang= und entfernt es aus der Adresse', async () => {
        window.history.replaceState(null, '', '/?lang=en');
        await initializeI18n();
        expect(localStorage.getItem('locale')).toBe('en');
        expect(window.location.search).toBe('');
    });
});

describe('Vorbereitung', () => {
    it('gilt nur für ein Datum in der Zukunft', () => {
        expect(isPreparing('2026-06-01T12:01', now)).toBe(true);
        expect(isPreparing('2026-06-01T12:00', now)).toBe(false);
        expect(isPreparing(null, now)).toBe(false);
    });

    it('zählt Tage, Stunden und Minuten', () => {
        expect(getCountdown('2026-06-03T15:30', now)).toEqual({ days: 2, hours: 3, minutes: 30 });
    });

    it('zeigt den Countdown und schaltet am Stichtag zurück', () => {
        setQuit('2026-06-02T13:00');
        expect(updatePreparation(now)).toBe(true);
        expect(document.body.classList.contains('prep-mode')).toBe(true);
        expect(document.getElementById('preparationCountdown').textContent).toBe('1 Tag, 1 Stunde');
        expect(document.getElementById('preparationDate').textContent).toContain('2. Juni 2026');

        expect(updatePreparation(new Date(2026, 5, 2, 13, 0))).toBe(false);
        expect(document.body.classList.contains('prep-mode')).toBe(false);
    });

    it('rechnet vor dem Rauchstopp keine negativen Werte', () => {
        const future = new Date(Date.now() + 5 * 86400000).toISOString();
        setQuit(future);
        const stats = calculateStats();
        expect([stats.totalDays, stats.money, stats.cigarettes, stats.milestonesReached]).toEqual([0, 0, 0, 0]);
    });

    it('"Ich höre jetzt schon auf" zählt nicht gegen das Tageslimit', async () => {
        window.confirm = () => true;
        const updateUserData = vi.fn(async () => ({ success: false }));
        initializePreparation({ updateUserData });
        document.getElementById('quitNowBtn').click();
        await Promise.resolve();
        const [updates, options] = updateUserData.mock.calls[0];
        expect(Math.abs(new Date(updates.quit_date) - Date.now())).toBeLessThan(61000);
        expect(options).toEqual({ countsTowardLimit: false });
    });
});
