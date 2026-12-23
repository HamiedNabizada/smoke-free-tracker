// What's Happening NOW - Shows current regeneration phase
import { healthMilestones } from '../data/milestones.js';
import { t, isInitialized } from '../i18n/i18n.js';
import { getMilestoneAccounts } from '../utils/smoking-phases.js';

// Get milestone text with i18n fallback
function getMilestoneText(milestone, field) {
    if (isInitialized()) {
        const translated = t(`milestonesData.${milestone.id}.${field}`);
        if (translated !== `milestonesData.${milestone.id}.${field}`) {
            return translated;
        }
    }
    return milestone[field] || '';
}

export function updateHappeningNow(stats) {
    const container = document.getElementById('happeningNowContent');
    if (!container) return;

    // Während einer offenen Raucherphase ausgeblendet (Konten sinken, keine Vorausschau)
    const { accounts, openPhase } = getMilestoneAccounts(stats);
    const card = container.closest('.card');
    if (card) card.classList.toggle('phase-hidden', Boolean(openPhase));
    if (openPhase) return;

    // Konto je Meilenstein (ohne Raucherphasen = min(m.days, totalDays))
    const acc = m => accounts[m.id];

    // Läuft gerade: Zeitspanne hat begonnen, ist aber noch nicht vorbei
    const running = healthMilestones.find(m => acc(m) >= (m.from ?? m.days) && acc(m) < m.days);
    const reached = healthMilestones.filter(m => acc(m) >= m.days);
    const next = healthMilestones.find(m => acc(m) < m.days) || null;

    const current = running || reached[reached.length - 1] || healthMilestones[0];
    const isRunning = Boolean(running);

    document.getElementById('happeningIcon').textContent = current.icon;

    const stateText = isRunning ? t('happeningNow.activePhase') : t('happeningNow.justReached');
    document.getElementById('happeningTitle').textContent = `${getMilestoneText(current, 'title')} - ${stateText}`;
    document.getElementById('happeningDescription').textContent = extractCurrentProcess(current);

    const bar = document.getElementById('happeningBar');
    const nextEl = document.getElementById('happeningNext');

    if (isRunning) {
        const start = current.from ?? 0;
        const progress = ((acc(current) - start) / (current.days - start)) * 100;
        bar.style.width = Math.max(0, Math.min(progress, 100)) + '%';
        nextEl.textContent = t('happeningNow.typicallyDone', { time: formatTimeRemaining(current.days - acc(current)) });
    } else if (next) {
        const start = current === next ? 0 : current.days;
        const progress = ((acc(next) - start) / (next.days - start)) * 100;
        bar.style.width = Math.max(0, Math.min(progress, 100)) + '%';
        nextEl.textContent = t('happeningNow.nextPhase', {
            title: getMilestoneText(next, 'title'),
            time: formatTimeRemaining(next.days - acc(next))
        });
    } else {
        bar.style.width = '100%';
        nextEl.textContent = t('happeningNow.allAchieved');
    }
}

function extractCurrentProcess(milestone) {
    return getMilestoneText(milestone, 'description');
}

export function formatTimeRemaining(days) {
    if (days < 0.042) { // < 1 hour
        const minutes = Math.ceil(days * 24 * 60);
        return `${minutes} ${t('time.minutes')}`;
    } else if (days < 0.5) { // < 12 hours
        const hours = Math.ceil(days * 24);
        return `${hours} ${t('time.hours')}`;
    } else if (days < 1) { // < 1 day
        return t('happeningNow.lessThanOneDay');
    } else if (days < 7) {
        return countUnit(Math.ceil(days), 'day', 'days');
    } else if (days < 30) {
        return countUnit(Math.ceil(days / 7), 'week', 'weeks');
    }
    // Ab einem Monat in ganzen Monaten runden, damit nie "12 Monate" stehen bleibt
    const totalMonths = Math.max(1, Math.round(days / 30.44));
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    if (years === 0) return countUnit(months, 'month', 'months');
    if (months === 0) return countUnit(years, 'year', 'years');
    return t('happeningNow.yearsAndMonths', {
        years: countUnit(years, 'year', 'years'),
        months: countUnit(months, 'month', 'months')
    });
}

function countUnit(count, singular, plural) {
    return count === 1 ? `1 ${t(`time.${singular}`)}` : t(`time.${plural}`, { count });
}
