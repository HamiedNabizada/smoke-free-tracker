/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeAll, beforeEach } from 'vitest';
import { initializeI18n } from '../app/js/i18n/i18n.js';
import { healthMilestones } from '../app/js/data/milestones.js';
import { updateHealthMilestones } from '../app/js/ui/milestones.js';
import { updateHappeningNow, formatTimeRemaining } from '../app/js/ui/happening-now.js';
import { updateHealthAvatar, getAreaStatus } from '../app/js/ui/health-avatar.js';
import { updateHealthScore } from '../app/js/ui/statistics.js';
import { countReachedMilestones } from '../app/js/utils/calculations.js';

function setupDOM() {
    document.body.innerHTML = `
        <div id="healthMilestones"></div>
        <div id="happeningNowContent"></div>
        <span id="happeningIcon"></span><span id="happeningTitle"></span>
        <span id="happeningDescription"></span><div id="happeningBar"></div><span id="happeningNext"></span>
        ${['lung', 'heart', 'blood', 'skin'].map(o => `<div id="${o}RegenBar"></div><div id="${o}RegenValue"></div>`).join('')}
        <div id="lotusContainer"></div><span id="lotusScore"></span>
        <div id="lotusStageName"></div><div id="lotusStageProgress"></div><div id="lotusNextStage"></div>
        <div id="healthScoreDetails"></div>
    `;
}

function stats(days) {
    return { totalDays: days, milestonesReached: countReachedMilestones(days), milestonesTotal: healthMilestones.length };
}

beforeAll(async () => {
    localStorage.setItem('locale', 'de');
    await initializeI18n();
});

beforeEach(setupDOM);

describe('Meilensteinliste', () => {
    it('zeigt alle Meilensteine mit Quelle', () => {
        updateHealthMilestones(stats(10));
        const items = document.querySelectorAll('#healthMilestones .milestone');
        expect(items.length).toBe(healthMilestones.length);
        expect(items[0].querySelector('.milestone-source').textContent).toContain('Mahmud');
    });

    it('unterscheidet erreicht, läuft gerade und gesperrt', () => {
        // Tag 20: 1-3 Tage erreicht, 2-4 Wochen läuft, 1 Jahr gesperrt
        updateHealthMilestones(stats(20));
        const byId = id => document.querySelectorAll('#healthMilestones .milestone')[healthMilestones.findIndex(m => m.id === id)];
        expect(byId('3days').classList.contains('achieved')).toBe(true);
        expect(byId('withdrawal').classList.contains('running')).toBe(true);
        expect(byId('1year').classList.contains('locked')).toBe(true);
        expect(byId('withdrawal').querySelector('.milestone-time').textContent).toBe('Läuft gerade');
    });

    it('zeigt keine Prozentwerte', () => {
        updateHealthMilestones(stats(400));
        expect(document.getElementById('healthMilestones').textContent).not.toMatch(/\d+\s?%\s*(erholt|regeneriert)/);
    });
});

describe('Was passiert gerade', () => {
    it('zeigt eine laufende Phase mit voraussichtlichem Abschluss', () => {
        updateHappeningNow(stats(20));
        expect(document.getElementById('happeningTitle').textContent).toContain('läuft gerade');
        expect(document.getElementById('happeningNext').textContent).toMatch(/^Typischerweise abgeschlossen in/);
    });

    it('zeigt am Anfang die erste Phase', () => {
        updateHappeningNow(stats(0.001));
        expect(document.getElementById('happeningTitle').textContent).not.toContain('undefined');
    });

    it('meldet nach 20 Jahren alles erreicht', () => {
        updateHappeningNow(stats(8000));
        expect(document.getElementById('happeningNext').textContent).toBe('Alle Gesundheitsmeilensteine erreicht!');
        expect(document.getElementById('happeningBar').style.width).toBe('100%');
    });
});

describe('Restzeit-Text', () => {
    it('rundet Monate nicht auf 12 und nutzt die Einzahl', () => {
        expect(formatTimeRemaining(700)).toBe('1 Jahr und 11 Monate');
        expect(formatTimeRemaining(720)).toBe('2 Jahre');
        expect(formatTimeRemaining(335)).toBe('11 Monate');
        expect(formatTimeRemaining(360)).toBe('1 Jahr');
        expect(formatTimeRemaining(5445)).toBe('14 Jahre und 11 Monate');
        expect(formatTimeRemaining(3)).toBe('3 Tage');
        expect(formatTimeRemaining(1)).toBe('1 Tag');
        expect(formatTimeRemaining(7)).toBe('1 Woche');
    });
});

describe('Körper-Avatar', () => {
    it('zählt Veränderungen je Bereich statt Prozent', () => {
        updateHealthAvatar(stats(30));
        const lung = getAreaStatus(30, 'lung');
        expect(document.getElementById('lungRegenValue').textContent).toBe(`${lung.reached} von ${lung.total} Veränderungen eingetreten`);
        expect(document.getElementById('skinRegenValue').textContent).toMatch(/von \d+ Veränderungen/);
    });

    it('jeder Meilenstein gehört zu einem Avatar-Bereich', () => {
        const total = ['heart', 'blood', 'lung', 'mind'].reduce((n, a) => n + getAreaStatus(0, a).total, 0);
        expect(total).toBe(healthMilestones.length);
    });
});

describe('Lotus', () => {
    it('zeigt erreichte Meilensteine statt eines Scores', () => {
        updateHealthScore(stats(30));
        expect(document.getElementById('lotusScore').textContent).toBe(`${countReachedMilestones(30)}/${healthMilestones.length}`);
        expect(document.getElementById('lotusNextStage').textContent).not.toContain('Punkten');
        expect(document.getElementById('healthScoreDetails').textContent).toContain('keine medizinische Messung');
    });
});
