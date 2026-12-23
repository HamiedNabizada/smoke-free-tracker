/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, vi, beforeAll, beforeEach } from 'vitest';

// Module mit Firebase-Abhängigkeit für den DOM-Test ersetzen
vi.mock('../app/js/ui/notifications.js', () => ({ checkMilestoneNotifications: () => {} }));
vi.mock('../app/js/ui/progress-goals.js', () => ({ getCurrentGoals: () => ({ days: 30, money: 100, cigarettes: 100 }) }));

import { initializeI18n } from '../app/js/i18n/i18n.js';
import { healthMilestones } from '../app/js/data/milestones.js';
import { updateHealthMilestones } from '../app/js/ui/milestones.js';
import { updateHappeningNow } from '../app/js/ui/happening-now.js';
import { updateHealthAvatar } from '../app/js/ui/health-avatar.js';
import { updateAchievements } from '../app/js/ui/achievements.js';
import { updateSmokingPhaseCard, updateNextMilestoneProgress, updateComparisonStats } from '../app/js/ui/dashboard.js';
import { computeTimeline, toLocalInputValue } from '../app/js/utils/smoking-phases.js';

const DAY = 24 * 60 * 60 * 1000;
const T0 = new Date('2025-01-01T08:00:00').getTime();
const at = days => new Date(T0 + days * DAY);
const local = days => toLocalInputValue(at(days));

// stats wie calculateStats() sie liefert, aus einer Zeitleiste
function statsFor(phases, nowDays) {
    const tl = computeTimeline(local(0), phases, at(nowDays));
    const totalDays = tl.netMs / DAY;
    return {
        totalDays,
        days: Math.floor(totalDays),
        continuousDays: tl.continuousMs / DAY,
        hasSmokingPhases: tl.hasPhases,
        openSmokingPhase: tl.openPhase,
        milestoneAccounts: tl.accounts,
        milestonesEverReached: tl.everReached,
        milestonesReached: healthMilestones.filter(m => tl.accounts[m.id] >= m.days).length,
        milestonesReachedBest: tl.bestReached,
        milestonesTotal: healthMilestones.length,
        money: 0, cigarettes: 0, waterSaved: 0, co2Avoided: 0,
        lifeGained: { totalHours: 0 }, timeSaved: { totalHours: 0 }
    };
}

const reference = () => statsFor([{ start: local(365), end: local(395) }], 402);
const openPhase = () => statsFor([{ start: local(100), end: null }], 112);

function setupDOM() {
    document.body.innerHTML = `
        <div class="card smoking-phase-card phase-hidden" id="smokingPhaseCard">
            <p id="smokingPhaseText"></p><p id="smokingPhaseProgress"></p>
        </div>
        <h2 id="healthAvatarTitle">Was sich in deinem Körper tut</h2>
        ${['lung', 'heart', 'blood', 'skin'].map(o => `<div id="${o}RegenBar"></div><div id="${o}RegenValue"></div>`).join('')}
        <div class="card" id="nextCard"><div id="nextMilestoneProgress"></div></div>
        <div class="card" id="comparisonCard"><div id="comparisonStats"></div></div>
        <div class="card" id="happeningCard">
            <div id="happeningNowContent"></div>
            <span id="happeningIcon"></span><span id="happeningTitle"></span>
            <span id="happeningDescription"></span><div id="happeningBar"></div><span id="happeningNext"></span>
        </div>
        <div id="healthMilestones"></div>
        <div id="achievements"></div>
    `;
}

const item = id => document.querySelectorAll('#healthMilestones .milestone')[healthMilestones.findIndex(m => m.id === id)];
const hidden = id => document.getElementById(id).classList.contains('phase-hidden');

beforeAll(async () => {
    localStorage.setItem('locale', 'de');
    await initializeI18n();
});

beforeEach(setupDOM);

describe('Meilensteinliste nach einer Raucherphase', () => {
    it('zeigt "Kommt in X Tagen zurück" für verlorene Meilensteine', () => {
        updateHealthMilestones(reference());
        expect(item('taste').classList.contains('returning')).toBe(true);
        expect(item('taste').querySelector('.milestone-time').textContent).toBe('Kommt in 23 Tagen zurück');
        expect(item('withdrawal').querySelector('.milestone-time').textContent).toBe('Kommt in 21 Tagen zurück');
        expect(item('receptors').querySelector('.milestone-time').textContent).toBe('Kommt in 77 Tagen zurück');
    });

    it('zeigt erreichte und nie erreichte Meilensteine wie bisher', () => {
        updateHealthMilestones(reference());
        expect(item('1week').classList.contains('achieved')).toBe(true);
        expect(item('2years').classList.contains('locked')).toBe(true);
        expect(document.querySelectorAll('#healthMilestones .milestone.achieved').length).toBe(4);
    });

    it('während einer offenen Phase ohne Zahl', () => {
        updateHealthMilestones(openPhase());
        expect(item('taste').classList.contains('returning')).toBe(true);
        expect(item('taste').querySelector('.milestone-time').textContent).toBe('Kommt zurück, sobald du wieder rauchfrei bist');
        expect(document.getElementById('healthMilestones').textContent).not.toMatch(/Kommt in \d+/);
    });

    it('verwendet keine wertenden Begriffe', () => {
        updateHealthMilestones(openPhase());
        expect(document.body.textContent).not.toMatch(/Versagen|rückfällig/i);
    });
});

describe('Hinweis-Karte bei offener Raucherphase', () => {
    it('zeigt Dauer der Phase und gespeicherten Fortschritt', () => {
        updateSmokingPhaseCard(openPhase());
        expect(hidden('smokingPhaseCard')).toBe(false);
        expect(document.getElementById('smokingPhaseText').textContent).toBe('Du rauchst seit 12 Tagen wieder.');
        expect(document.getElementById('smokingPhaseProgress').textContent).toBe('Dein Fortschritt bleibt gespeichert: 100 Tage rauchfrei.');
    });

    it('bleibt ohne offene Phase verborgen', () => {
        updateSmokingPhaseCard(reference());
        expect(hidden('smokingPhaseCard')).toBe(true);
        updateSmokingPhaseCard(statsFor([], 30));
        expect(hidden('smokingPhaseCard')).toBe(true);
    });

    it('blendet Vorausschau und Rückfall-Wissen aus, Avatar-Überschrift wird neutral', () => {
        const stats = openPhase();
        updateNextMilestoneProgress(stats);
        updateComparisonStats(stats);
        updateHappeningNow(stats);
        updateHealthAvatar(stats);
        expect(hidden('nextCard')).toBe(true);
        expect(hidden('comparisonCard')).toBe(true);
        expect(hidden('happeningCard')).toBe(true);
        expect(document.getElementById('healthAvatarTitle').textContent).toBe('Stand deiner Erholung');
    });

    it('zeigt alles wieder, wenn keine Phase offen ist', () => {
        const stats = reference();
        updateNextMilestoneProgress(stats);
        updateComparisonStats(stats);
        updateHappeningNow(stats);
        expect(hidden('nextCard')).toBe(false);
        expect(hidden('comparisonCard')).toBe(false);
        expect(hidden('happeningCard')).toBe(false);
        // Rückfall-Wissen nach Tagen am Stück (7 Tage -> zweite Stufe), nicht nach 372 Tagen netto
        expect(document.getElementById('comparisonStats').textContent).toContain('Die erste Woche liegt hinter dir');
        // Nächstes Ziel ist der erste nicht volle Meilenstein (Entzug, 7 von 28 Tagen)
        expect(document.getElementById('nextMilestoneProgress').textContent).toContain('2 bis 4 Wochen');
    });
});

describe('Erfolge nach Bestwert', () => {
    it('Gesundheits-Erfolge bleiben nach einer Phase freigeschaltet', () => {
        updateAchievements(reference());
        const unlocked = [...document.querySelectorAll('#achievements .achievement.unlocked .achievement-title')].map(e => e.textContent);
        // 12 Meilensteine waren erreicht: health_11 bleibt, health_14 nicht
        expect(unlocked).toContain('Langer Atem');
        expect(unlocked).not.toContain('Bergluft');
    });
});
