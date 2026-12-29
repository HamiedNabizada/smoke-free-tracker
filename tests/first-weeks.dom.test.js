/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';

vi.mock('../app/js/firebase-auth.js', () => ({ getCurrentUser: () => ({ uid: 'u1' }) }));

import { initializeI18n } from '../app/js/i18n/i18n.js';
import de from '../app/js/i18n/locales/de.js';
import { setUserData } from '../app/js/config.js';
import { firstWeekSources, getFirstWeeksDay } from '../app/js/data/first-weeks.js';
import { updateFirstWeeks } from '../app/js/ui/first-weeks.js';
import { daysUntil, initializeNicotinePlan, updateNicotinePlan } from '../app/js/ui/nicotine-plan.js';

const DAY = 86400000;
const el = (id) => document.getElementById(id);

beforeEach(async () => {
    localStorage.clear();
    localStorage.setItem('locale', 'de');
    await initializeI18n();
});

describe('Karte der ersten zwei Wochen', () => {
    const now = new Date(2027, 0, 20, 12, 0);
    const setQuit = (quit_date, smoking_phases = []) => setUserData({ quit_date, smoking_phases, cigarettes_per_day: 20, price_per_pack: 8, cigarettes_per_pack: 20 });

    beforeEach(() => {
        document.body.innerHTML = '<div id="firstWeeksCard"><p id="firstWeeksDay"></p><p id="firstWeeksTitle"></p><p id="firstWeeksText"></p><p id="firstWeeksTip"></p><p id="firstWeeksSource"></p></div>';
    });

    it('zählt Tag 1 bis 14 und endet danach', () => {
        expect(getFirstWeeksDay(0)).toBeNull();
        expect(getFirstWeeksDay(1000)).toBe(1);
        expect(getFirstWeeksDay(14 * DAY - 1)).toBe(14);
        expect(getFirstWeeksDay(14 * DAY)).toBeNull();
    });

    it('hat für jeden Tag Text und Quelle', () => {
        firstWeekSources.forEach((source, i) => {
            const day = de.firstWeeks[`day${i + 1}`];
            expect(source && day.title && day.text && day.tip).toBeTruthy();
        });
        expect(de.firstWeeks.day15).toBeUndefined();
    });

    it('zeigt den passenden Tag', () => {
        setQuit('2027-01-18T10:00');
        updateFirstWeeks(now);
        expect(el('firstWeeksDay').textContent).toBe('Tag 3');
        expect(el('firstWeeksTitle').textContent).toBe(de.firstWeeks.day3.title);
        expect(el('firstWeeksSource').textContent).toBe('Quelle: Singh et al. 2026');
    });

    it('ist später ausgeblendet und beginnt nach einer Raucherphase neu', () => {
        setQuit('2026-06-01T10:00');
        updateFirstWeeks(now);
        expect(el('firstWeeksCard').classList.contains('phase-hidden')).toBe(true);

        setQuit('2026-06-01T10:00', [{ start: '2027-01-01T10:00', end: '2027-01-19T10:00' }]);
        updateFirstWeeks(now);
        expect(el('firstWeeksDay').textContent).toBe('Tag 2');
    });

    it('ist während einer offenen Raucherphase ausgeblendet', () => {
        setQuit('2027-01-10T10:00', [{ start: '2027-01-15T10:00', end: null }]);
        updateFirstWeeks(now);
        expect(el('firstWeeksCard').classList.contains('phase-hidden')).toBe(true);
    });
});

describe('Nikotinersatz-Plan', () => {
    const key = (offset) => {
        const d = new Date(Date.now() + offset * DAY);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    };
    const submit = (product, next) => {
        el('nicotineProduct').value = product;
        el('nicotineNext').value = next;
        el('nicotinePlanForm').dispatchEvent(new Event('submit', { cancelable: true }));
    };

    beforeEach(() => {
        document.body.innerHTML = `
            <button id="tab-help"></button>
            <div id="nicotineDueCard" class="phase-hidden"><p id="nicotineDueText"></p><button id="nicotineDueBtn"></button></div>
            <div id="nicotinePlanCard"><p id="nicotinePlanStatus" class="phase-hidden"></p>
            <form id="nicotinePlanForm"><input id="nicotineProduct"><input type="date" id="nicotineNext"></form>
            <button id="nicotinePlanDelete"></button><p id="nicotinePlanMessage"></p></div>`;
        initializeNicotinePlan();
    });

    it('zählt Kalendertage, auch über die Zeitumstellung', () => {
        expect(daysUntil('2027-03-29', new Date(2027, 2, 27, 23, 30))).toBe(2);
        expect(daysUntil('2027-03-27', new Date(2027, 2, 27, 0, 5))).toBe(0);
    });

    it('speichert je Konto auf dem Gerät und zeigt den Termin', () => {
        submit(' Pflaster 21 mg ', key(10));
        expect(JSON.parse(localStorage.getItem('nicotine_plan_u1'))).toEqual({ product: 'Pflaster 21 mg', next: key(10) });
        expect(el('nicotinePlanStatus').textContent).toMatch(/^Pflaster 21 mg: nächste Stufe am .*, noch 10 Tage\.$/);
        expect(el('nicotineDueCard').classList.contains('phase-hidden')).toBe(true);
    });

    it('nimmt keinen leeren Eintrag und keinen vergangenen Tag an', () => {
        submit('', key(5));
        submit('Pflaster', key(0));
        expect(localStorage.getItem('nicotine_plan_u1')).toBeNull();
        expect(el('nicotinePlanMessage').textContent).toBe(de.nicotinePlan.invalid);
    });

    it('erinnert auf der Übersicht, sobald der Termin da ist', () => {
        submit('Pflaster <b>', key(3));
        updateNicotinePlan(new Date(Date.now() + 3 * DAY));
        expect(el('nicotineDueCard').classList.contains('phase-hidden')).toBe(false);
        expect(el('nicotineDueText').textContent).toContain('Pflaster <b>');
    });

    it('löscht den Eintrag', () => {
        submit('Pflaster', key(3));
        el('nicotinePlanDelete').click();
        expect(localStorage.getItem('nicotine_plan_u1')).toBeNull();
        expect(el('nicotinePlanStatus').classList.contains('phase-hidden')).toBe(true);
    });
});
