// Raucherphasen: Netto-rauchfreie Zeit, "am Stück" und ein Konto je Meilenstein.
//
// Konto-Regel (Näherung ohne direkten Beleg, siehe quellen.html):
//   rauchfreie Zeit s  -> konto = min(m.days, konto + s)
//   Raucherphase g     -> konto = max(0, konto - g), bei m.resetOnSmoking -> 0
// Ohne Phasen ist konto = min(m.days, totalDays), alle Zustände also wie bisher.
//
// Phasen-Format wie quit_date (datetime-local, lokale Zeit):
//   { start: "2026-03-12T18:00", end: "2026-04-14T09:30" } oder end: null (offen)

import { healthMilestones } from '../data/milestones.js';

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_PLAN_DAYS = 366;

function toMs(value) {
    if (!value) return NaN;
    return new Date(value).getTime();
}

// Gültige Phasen als Millisekunden, sortiert, auf [quit, now] begrenzt
function normalizePhases(phases, quitMs, nowMs) {
    if (!Array.isArray(phases)) return [];
    return phases
        .map(p => ({ startMs: toMs(p?.start), endMs: p?.end ? toMs(p.end) : nowMs, open: !p?.end }))
        .filter(p => !isNaN(p.startMs) && !isNaN(p.endMs))
        .map(p => ({ ...p, startMs: Math.max(p.startMs, quitMs), endMs: Math.min(p.endMs, nowMs) }))
        .filter(p => p.endMs > p.startMs)
        .sort((a, b) => a.startMs - b.startMs);
}

/**
 * Rechnet alle Werte, die von Raucherphasen abhängen.
 * @returns {{
 *   netMs: number, continuousMs: number, hasPhases: boolean,
 *   openPhase: null | { startMs: number, days: number },
 *   accounts: Object<string, number>, everReached: Object<string, boolean>, bestReached: number
 * }}
 */
export function computeTimeline(quitDate, phases, now = new Date(), milestones = healthMilestones) {
    const nowMs = now instanceof Date ? now.getTime() : now;
    const quitMs = Math.min(toMs(quitDate), nowMs); // geplanter Rauchstopp: alles bei 0
    const list = normalizePhases(phases, quitMs, nowMs);

    const accounts = {};
    const everReached = {};
    milestones.forEach(m => { accounts[m.id] = 0; everReached[m.id] = false; });

    let bestReached = 0;
    let netMs = 0;
    let cursor = quitMs;

    const deposit = (ms) => {
        const days = ms / DAY_MS;
        let reached = 0;
        milestones.forEach(m => {
            accounts[m.id] = Math.min(m.days, accounts[m.id] + days);
            if (accounts[m.id] >= m.days) {
                everReached[m.id] = true;
                reached++;
            }
        });
        bestReached = Math.max(bestReached, reached);
        netMs += ms;
    };

    const withdraw = (ms) => {
        const days = ms / DAY_MS;
        milestones.forEach(m => {
            accounts[m.id] = m.resetOnSmoking ? 0 : Math.max(0, accounts[m.id] - days);
        });
    };

    for (const phase of list) {
        if (phase.startMs < cursor) continue; // Überlappung: ignorieren (Validierung verhindert das)
        deposit(phase.startMs - cursor);
        withdraw(phase.endMs - phase.startMs);
        cursor = phase.endMs;
    }

    const last = list[list.length - 1];
    const openPhase = last && last.open && last.endMs === nowMs
        ? { startMs: last.startMs, days: (nowMs - last.startMs) / DAY_MS }
        : null;

    // Letzter rauchfreier Abschnitt (ohne Phasen: die ganze Zeit seit quit_date)
    let continuousMs = 0;
    if (!openPhase) {
        continuousMs = nowMs - cursor;
        deposit(continuousMs);
    }

    return {
        netMs,
        continuousMs,
        hasPhases: list.length > 0,
        openPhase,
        accounts,
        everReached,
        bestReached
    };
}

/**
 * Netto-rauchfreie Millisekunden bis zu einem Zeitpunkt (für Verläufe).
 */
export function netSmokeFreeMsAt(quitDate, phases, atMs) {
    return computeTimeline(quitDate, phases, atMs, []).netMs;
}

/**
 * Konten und Zustandsdaten aus stats. Fehlen sie (Tests, alte Aufrufer),
 * gilt der Fall ohne Phasen: konto = min(m.days, totalDays).
 */
export function getMilestoneAccounts(stats) {
    if (stats && stats.milestoneAccounts) {
        return {
            accounts: stats.milestoneAccounts,
            everReached: stats.milestonesEverReached || {},
            openPhase: stats.openSmokingPhase || null
        };
    }
    return { ...accountsForDays(stats?.totalDays ?? 0), openPhase: null };
}

export function accountsForDays(days) {
    const accounts = {};
    const everReached = {};
    healthMilestones.forEach(m => {
        accounts[m.id] = Math.min(m.days, days);
        everReached[m.id] = days >= m.days;
    });
    return { accounts, everReached };
}

/**
 * Zustand eines Meilensteins: 'achieved' | 'returning' | 'running' | 'locked'
 */
export function getMilestoneState(milestone, account, everReached) {
    if (account >= milestone.days) return 'achieved';
    if (everReached) return 'returning';
    if (account >= (milestone.from ?? milestone.days)) return 'running';
    return 'locked';
}

// ============================================
// Validierung (Client)
// ============================================

/**
 * Prüft die Phasenliste gegen die Regeln aus der Spezifikation.
 * @returns {string|null} Fehlerschlüssel (smokingPhases.errors.<key>) oder null
 */
export function validatePhases(phases, quitDate, now = new Date()) {
    const nowMs = now instanceof Date ? now.getTime() : now;
    const quitMs = toMs(quitDate);
    const sorted = sortPhases(phases);

    for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        const startMs = toMs(p.start);
        const endMs = p.end ? toMs(p.end) : null;

        if (isNaN(startMs) || (p.end && isNaN(endMs))) return 'invalidDate';
        if (!isNaN(quitMs) && startMs < quitMs) return 'startBeforeQuit';
        if (startMs > nowMs) return 'startInFuture';
        if (endMs !== null && endMs <= startMs) return 'endBeforeStart';
        if (endMs !== null && endMs > nowMs) return 'endInFuture';

        if (endMs === null && i < sorted.length - 1) return 'openNotLast';

        const next = sorted[i + 1];
        if (next && endMs !== null && toMs(next.start) < endMs) return 'overlap';
    }
    return null;
}

/**
 * Rauchstopp-Datum darf höchstens ein Jahr in der Zukunft und nicht nach dem Beginn einer Phase liegen.
 * @returns {string|null} Fehlerschlüssel oder null
 */
export function validateQuitDate(quitDate, phases, now = new Date()) {
    const nowMs = now instanceof Date ? now.getTime() : now;
    const quitMs = toMs(quitDate);
    if (isNaN(quitMs)) return 'quitDateInvalid';
    if (quitMs > nowMs + MAX_PLAN_DAYS * DAY_MS) return 'quitDateTooFar';
    if (Array.isArray(phases) && phases.some(p => toMs(p.start) < quitMs)) return 'quitDateAfterPhase';
    return null;
}

export function sortPhases(phases) {
    return (Array.isArray(phases) ? [...phases] : []).sort((a, b) => toMs(a.start) - toMs(b.start));
}

// Lokaler datetime-local-String (wie quit_date), minutengenau
export function toLocalInputValue(date) {
    const pad = n => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/**
 * Beendet die offene Phase jetzt. Begann sie in derselben Minute, wird sie entfernt.
 */
export function endOpenPhase(phases, now = new Date()) {
    const end = toLocalInputValue(now);
    return sortPhases(phases)
        .map(p => (p.end ? p : { start: p.start, end }))
        .filter(p => toMs(p.end) > toMs(p.start));
}
