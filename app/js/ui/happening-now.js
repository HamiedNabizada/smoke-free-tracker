// What's Happening NOW - Shows current regeneration phase
import { healthMilestones } from '../data/milestones.js';
import { t, isInitialized } from '../i18n/i18n.js';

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

    const totalDays = stats.totalDays;

    // Läuft gerade: Zeitspanne hat begonnen, ist aber noch nicht vorbei
    const running = healthMilestones.find(m => totalDays >= (m.from ?? m.days) && totalDays < m.days);
    const reached = healthMilestones.filter(m => totalDays >= m.days);
    const next = healthMilestones.find(m => totalDays < m.days) || null;

    const current = running || reached[reached.length - 1] || healthMilestones[0];
    const isRunning = Boolean(running);

    document.getElementById('happeningIcon').textContent = current.icon;

    const stateText = isRunning ? t('happeningNow.activePhase') : t('happeningNow.justReached');
    document.getElementById('happeningTitle').textContent = `${getMilestoneText(current, 'title')} - ${stateText}`;
    document.getElementById('happeningDescription').textContent = extractCurrentProcess(current, totalDays);

    const bar = document.getElementById('happeningBar');
    const nextEl = document.getElementById('happeningNext');

    if (isRunning) {
        const start = current.from ?? 0;
        const progress = ((totalDays - start) / (current.days - start)) * 100;
        bar.style.width = Math.max(0, Math.min(progress, 100)) + '%';
        nextEl.textContent = t('happeningNow.typicallyDone', { time: formatTimeRemaining(current.days - totalDays) });
    } else if (next) {
        const start = current === next ? 0 : current.days;
        const progress = ((totalDays - start) / (next.days - start)) * 100;
        bar.style.width = Math.max(0, Math.min(progress, 100)) + '%';
        nextEl.textContent = t('happeningNow.nextPhase', {
            title: getMilestoneText(next, 'title'),
            time: formatTimeRemaining(next.days - totalDays)
        });
    } else {
        bar.style.width = '100%';
        nextEl.textContent = t('happeningNow.allAchieved');
    }
}

function extractCurrentProcess(milestone, totalDays) {
    // Try i18n first, fallback to milestone description
    const key = `happeningNow.descriptions.${milestone.id}`;
    const translated = t(key);
    if (translated !== key) {
        return translated;
    }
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
        const wholeDays = Math.ceil(days);
        return t('time.days', { count: wholeDays });
    } else if (days < 30) {
        const weeks = Math.ceil(days / 7);
        return t('time.weeks', { count: weeks });
    } else if (days < 365) {
        const months = Math.ceil(days / 30);
        return t('time.months', { count: months });
    } else {
        const years = Math.floor(days / 365);
        const remainingMonths = Math.ceil((days % 365) / 30);
        if (remainingMonths > 0) {
            return t('happeningNow.yearsAndMonths', { years, months: remainingMonths });
        }
        return t('time.years', { count: years });
    }
}
