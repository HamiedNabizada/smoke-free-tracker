import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

// Veränderbare Nutzerdaten für calculateStats
vi.mock('../app/js/config.js', () => ({
    userData: {
        quitDate: null,
        cigarettesPerDay: 20,
        pricePerPack: 10,
        cigarettesPerPack: 20,
        gender: 'unknown',
        smokingPhases: []
    }
}));

import { userData } from '../app/js/config.js';
import { calculateStats, countReachedMilestones } from '../app/js/utils/calculations.js';
import { healthMilestones } from '../app/js/data/milestones.js';
import {
    computeTimeline,
    netSmokeFreeMsAt,
    getMilestoneState,
    validatePhases,
    validateQuitDate,
    endOpenPhase,
    toLocalInputValue
} from '../app/js/utils/smoking-phases.js';

const DAY = 24 * 60 * 60 * 1000;
const T0 = new Date('2025-01-01T08:00:00').getTime();
const at = days => new Date(T0 + days * DAY);
const local = days => toLocalInputValue(at(days));

// Zustand wie vor den Raucherphasen (dashboard/milestones bis master 4b659c4)
function oldState(m, days) {
    if (days >= m.days) return 'achieved';
    if (days >= (m.from ?? m.days)) return 'running';
    return 'locked';
}

describe('resetOnSmoking', () => {
    it('gilt für alle Meilensteine bis 7 Tage sowie Entzug, Stimmung und Rezeptoren', () => {
        const reset = healthMilestones.filter(m => m.resetOnSmoking).map(m => m.id);
        expect(reset).toEqual(['20min', '12hours', '3days', '1week', 'withdrawal', 'mood', 'receptors']);
        healthMilestones.filter(m => m.days <= 7).forEach(m => expect(m.resetOnSmoking).toBe(true));
    });
});

describe('ohne Raucherphasen identisch zu vorher', () => {
    const dayCounts = [0.001, 0.015, 0.021, 0.5, 1, 2.9, 7, 20, 30, 42, 84, 300, 365, 400, 800, 2190, 4000, 5475, 8000];

    it.each(dayCounts)('Konten und Zustände nach %s Tagen', (days) => {
        const now = at(days);
        for (const phases of [undefined, [], null]) {
            const tl = computeTimeline(local(0), phases, now);
            expect(tl.hasPhases).toBe(false);
            expect(tl.openPhase).toBeNull();
            expect(tl.continuousMs).toBe(tl.netMs);
            expect(tl.bestReached).toBe(countReachedMilestones(tl.netMs / DAY));
            healthMilestones.forEach(m => {
                const totalDays = tl.netMs / DAY;
                expect(tl.accounts[m.id]).toBe(Math.min(m.days, totalDays));
                expect(getMilestoneState(m, tl.accounts[m.id], tl.everReached[m.id])).toBe(oldState(m, totalDays));
            });
        }
    });

    describe('calculateStats', () => {
        beforeEach(() => {
            vi.useFakeTimers();
            userData.quitDate = '2024-01-01T10:00:00';
            userData.smokingPhases = [];
        });
        afterEach(() => vi.useRealTimers());

        it.each([0.01, 0.7, 3, 45, 365, 1000])('gleiche Werte nach %s Tagen', (days) => {
            const quitMs = new Date(userData.quitDate).getTime();
            vi.setSystemTime(new Date(quitMs + days * DAY + 1234));

            const diff = Date.now() - quitMs;
            const totalDays = diff / DAY;
            const stats = calculateStats();

            expect(stats.totalDays).toBe(totalDays);
            expect(stats.days).toBe(Math.floor(totalDays));
            expect(stats.hours).toBe(Math.floor((diff / (1000 * 60 * 60)) % 24));
            expect(stats.minutes).toBe(Math.floor((diff / (1000 * 60)) % 60));
            expect(stats.cigarettes).toBe(Math.floor(totalDays * 20));
            expect(stats.milestonesReached).toBe(countReachedMilestones(totalDays));
            expect(stats.milestonesReachedBest).toBe(stats.milestonesReached);
            expect(stats.continuousDays).toBe(totalDays);
            expect(stats.hasSmokingPhases).toBe(false);
            expect(stats.openSmokingPhase).toBeNull();
        });
    });
});

describe('Referenzbeispiel: 365 Tage rauchfrei, 30 Tage Raucherphase, 7 Tage rauchfrei', () => {
    const tl = computeTimeline(local(0), [{ start: local(365), end: local(395) }], at(402));
    const state = id => {
        const m = healthMilestones.find(x => x.id === id);
        return getMilestoneState(m, tl.accounts[id], tl.everReached[id]);
    };
    const remaining = id => healthMilestones.find(x => x.id === id).days - tl.accounts[id];

    it('Bilanz: 372 Tage netto, 7 Tage am Stück', () => {
        expect(tl.netMs / DAY).toBeCloseTo(372, 9);
        expect(tl.continuousMs / DAY).toBeCloseTo(7, 9);
        expect(tl.openPhase).toBeNull();
    });

    it('erreicht sind nur die vier kurzen Meilensteine', () => {
        const reached = healthMilestones.filter(m => state(m.id) === 'achieved').map(m => m.id);
        expect(reached).toEqual(['20min', '12hours', '3days', '1week']);
    });

    it('kommt in 23 Tagen zurück (Tag gegen Tag)', () => {
        const expected = { taste: 37, circulation: 61, cough: 247, '1year': 342, '1yearVessels': 342 };
        for (const [id, account] of Object.entries(expected)) {
            expect(state(id)).toBe('returning');
            expect(tl.accounts[id]).toBeCloseTo(account, 9);
            expect(remaining(id)).toBeCloseTo(23, 9);
        }
    });

    it('Entzug, Stimmung und Rezeptoren beginnen bei null', () => {
        expect(tl.accounts.withdrawal).toBeCloseTo(7, 9);
        expect(tl.accounts.mood).toBeCloseTo(7, 9);
        expect(tl.accounts.receptors).toBeCloseTo(7, 9);
        expect(remaining('withdrawal')).toBeCloseTo(21, 9);
        expect(remaining('mood')).toBeCloseTo(35, 9);
        expect(remaining('receptors')).toBeCloseTo(77, 9);
        ['withdrawal', 'mood', 'receptors'].forEach(id => expect(state(id)).toBe('returning'));
    });

    it('2 Jahre ist gesperrt, weil nie erreicht', () => {
        expect(tl.accounts['2years']).toBeCloseTo(342, 9);
        expect(state('2years')).toBe('locked');
    });

    it('Bestwert für Erfolge bleibt beim Stand vor der Phase (12 von 18)', () => {
        expect(tl.bestReached).toBe(12);
        expect(tl.bestReached).toBe(countReachedMilestones(365));
    });
});

describe('Konto-Regeln', () => {
    it('eine Stunde Raucherphase setzt kurze Meilensteine und Entzug auf null, andere verlieren eine Stunde', () => {
        const start = at(100);
        const end = new Date(start.getTime() + 60 * 60 * 1000);
        const tl = computeTimeline(local(0), [{ start: toLocalInputValue(start), end: toLocalInputValue(end) }], end);
        ['20min', '12hours', '3days', '1week', 'withdrawal', 'mood', 'receptors'].forEach(id => expect(tl.accounts[id]).toBe(0));
        expect(tl.accounts.taste).toBeCloseTo(60 - 1 / 24, 9);
        expect(tl.accounts.cough).toBeCloseTo(100 - 1 / 24, 9);
    });

    it('Konto sinkt nicht unter null', () => {
        const tl = computeTimeline(local(0), [{ start: local(10), end: local(400) }], at(400));
        healthMilestones.forEach(m => expect(tl.accounts[m.id]).toBe(0));
    });

    it('offene Phase: Bilanz steht still, Konten sinken bis jetzt', () => {
        const tl = computeTimeline(local(0), [{ start: local(100), end: null }], at(110));
        expect(tl.netMs / DAY).toBeCloseTo(100, 9);
        expect(tl.continuousMs).toBe(0);
        expect(tl.openPhase.days).toBeCloseTo(10, 9);
        expect(tl.accounts.taste).toBeCloseTo(50, 9);
        expect(tl.everReached.taste).toBe(true);
        expect(tl.accounts['1week']).toBe(0);
        expect(tl.bestReached).toBe(countReachedMilestones(100));
    });

    it('Verlauf bleibt während einer Phase flach', () => {
        const phases = [{ start: local(10), end: local(20) }];
        expect(netSmokeFreeMsAt(local(0), phases, at(10).getTime()) / DAY).toBeCloseTo(10, 9);
        expect(netSmokeFreeMsAt(local(0), phases, at(15).getTime()) / DAY).toBeCloseTo(10, 9);
        expect(netSmokeFreeMsAt(local(0), phases, at(25).getTime()) / DAY).toBeCloseTo(15, 9);
        expect(netSmokeFreeMsAt(local(0), [], at(25).getTime()) / DAY).toBeCloseTo(25, 9);
    });

    it('mehrere Phasen werden chronologisch verrechnet, auch unsortiert gespeichert', () => {
        const phases = [{ start: local(50), end: local(60) }, { start: local(10), end: local(20) }];
        const tl = computeTimeline(local(0), phases, at(100));
        expect(tl.netMs / DAY).toBeCloseTo(80, 9);
        expect(tl.continuousMs / DAY).toBeCloseTo(40, 9);
        // Geschmack: +10 -10 +30 -10 +40 = 60 (voll)
        expect(tl.accounts.taste).toBeCloseTo(60, 9);
    });
});

describe('Validierung', () => {
    const now = at(200);
    const quit = local(0);

    it('akzeptiert gültige Phasen inkl. offener letzter Phase', () => {
        expect(validatePhases([{ start: local(10), end: local(20) }, { start: local(30), end: null }], quit, now)).toBeNull();
        expect(validatePhases([], quit, now)).toBeNull();
    });

    it('Beginn vor dem Rauchstopp', () => {
        expect(validatePhases([{ start: local(-1), end: local(5) }], quit, now)).toBe('startBeforeQuit');
    });

    it('Ende nicht nach Beginn', () => {
        expect(validatePhases([{ start: local(10), end: local(10) }], quit, now)).toBe('endBeforeStart');
        expect(validatePhases([{ start: local(10), end: local(9) }], quit, now)).toBe('endBeforeStart');
    });

    it('Ende oder Beginn in der Zukunft', () => {
        expect(validatePhases([{ start: local(190), end: local(201) }], quit, now)).toBe('endInFuture');
        expect(validatePhases([{ start: local(201), end: null }], quit, now)).toBe('startInFuture');
    });

    it('Überlappung', () => {
        expect(validatePhases([{ start: local(10), end: local(20) }, { start: local(15), end: local(30) }], quit, now)).toBe('overlap');
    });

    it('höchstens eine offene Phase, nur als letzte', () => {
        expect(validatePhases([{ start: local(10), end: null }, { start: local(30), end: local(40) }], quit, now)).toBe('openNotLast');
        expect(validatePhases([{ start: local(10), end: null }, { start: local(30), end: null }], quit, now)).toBe('openNotLast');
    });

    it('ungültiges Datum', () => {
        expect(validatePhases([{ start: 'kaputt', end: null }], quit, now)).toBe('invalidDate');
    });

    it('Rauchstopp-Datum: höchstens ein Jahr voraus, nicht nach einer Phase', () => {
        const phases = [{ start: local(10), end: local(20) }];
        expect(validateQuitDate(local(5), phases, now)).toBeNull();
        expect(validateQuitDate(local(201), [], now)).toBeNull();
        expect(validateQuitDate(local(201), phases, now)).toBe('quitDateAfterPhase');
        expect(validateQuitDate(local(600), [], now)).toBe('quitDateTooFar');
        expect(validateQuitDate(local(11), phases, now)).toBe('quitDateAfterPhase');
        expect(validateQuitDate('', [], now)).toBe('quitDateInvalid');
    });
});

describe('endOpenPhase', () => {
    it('setzt das Ende der offenen Phase auf jetzt', () => {
        const now = at(50);
        const result = endOpenPhase([{ start: local(40), end: null }, { start: local(10), end: local(20) }], now);
        expect(result).toEqual([{ start: local(10), end: local(20) }, { start: local(40), end: toLocalInputValue(now) }]);
    });

    it('entfernt eine Phase, die in derselben Minute begann', () => {
        const now = at(50);
        expect(endOpenPhase([{ start: toLocalInputValue(now), end: null }], now)).toEqual([]);
    });
});
