import { calculateStats } from '../utils/calculations.js';
import { getDailyMotivation } from '../data/motivations.js';
import { healthMilestones } from '../data/milestones.js';
import { updateHealthMilestones } from './milestones.js';
import { updateAchievements } from './achievements.js';
import { updateChart } from './charts.js';
import { updateHealthScore, updateMilestoneTimeline, updateFutureProjection } from './statistics.js';
import { updateHealthAvatar } from './health-avatar.js';
import { updateProgressVisuals } from './progress-visuals.js';
import { updateHappeningNow } from './happening-now.js';
import { checkMilestoneNotifications } from './notifications.js';
import { t } from '../i18n/i18n.js';
import { formatCurrency, formatDecimal } from '../i18n/formatters.js';
import { updatePreparation } from './preparation.js';
import { updateFirstWeeks } from './first-weeks.js';
import { getMilestoneAccounts } from '../utils/smoking-phases.js';

export function updateDashboard() {
    // Rauchstopp erst geplant: nur Countdown und Vorbereitung
    if (updatePreparation()) return;

    const stats = calculateStats();

    // Update daily motivation
    document.getElementById('dailyMotivation').textContent = getDailyMotivation();

    // Hinweis-Karte während einer offenen Raucherphase
    updateSmokingPhaseCard(stats);

    // Tageskarte in den ersten zwei Wochen
    updateFirstWeeks();

    // Update health avatar
    updateHealthAvatar(stats);

    // Update stats - show hours and minutes if less than 1 day, otherwise show days
    let timeDisplay;
    if (stats.totalDays < 1) {
        if (stats.totalDays < (1/24)) {
            // Less than 1 hour - show minutes
            timeDisplay = `${stats.minutes} Min`;
        } else {
            // Less than 1 day - show hours and minutes
            timeDisplay = `${stats.hours}h ${stats.minutes}m`;
        }
    } else {
        // More than 1 day - show days, hours, minutes
        timeDisplay = `${stats.days}d ${stats.hours}h ${stats.minutes}m`;
    }

    document.getElementById('daysSmokeFree').textContent = timeDisplay;
    updateContinuousInfo(stats);
    document.getElementById('moneySaved').textContent = formatCurrency(stats.money);
    document.getElementById('cigarettesNotSmoked').textContent = formatDecimal(stats.cigarettes);

    // Update dynamic info texts with i18n
    const moneySavedInfo = document.getElementById('moneySavedInfo');
    if (moneySavedInfo) {
        moneySavedInfo.textContent = t('dashboard.stats.basedOn', {
            cigs: stats.cigarettesPerDay,
            price: formatCurrency(stats.pricePerCigarette)
        });
    }
    const cigarettesInfo = document.getElementById('cigarettesNotSmokedInfo');
    if (cigarettesInfo) {
        cigarettesInfo.textContent = t('dashboard.stats.cigarettesAvoided', {
            count: stats.cigarettesPerDay
        });
    }

    // Update lifetime gained
    let lifeDisplay;
    if (stats.lifeGained.days > 0) {
        lifeDisplay = `${stats.lifeGained.days}d ${stats.lifeGained.hours}h`;
    } else {
        lifeDisplay = `${stats.lifeGained.totalHours}h`;
    }
    document.getElementById('lifeGained').textContent = lifeDisplay;

    // Update toxins avoided
    document.getElementById('toxinsAvoided').textContent = formatDecimal(stats.toxins, 1) + ' g';

    // Erreichte Gesundheits-Meilensteine
    document.getElementById('milestonesReached').textContent = `${stats.milestonesReached}/${stats.milestonesTotal}`;

    // Update time saved
    let timeSavedDisplay;
    if (stats.timeSaved.days > 0) {
        timeSavedDisplay = `${stats.timeSaved.days}d ${stats.timeSaved.hours}h`;
    } else if (stats.timeSaved.totalHours > 0) {
        timeSavedDisplay = `${stats.timeSaved.totalHours}h`;
    } else {
        timeSavedDisplay = `${stats.timeSaved.totalMinutes}m`;
    }
    document.getElementById('timeSaved').textContent = timeSavedDisplay;

    // Update CO2 avoided
    document.getElementById('co2Avoided').textContent = formatDecimal(stats.co2Avoided, 2) + ' kg';

    // Packungen nicht gekauft
    document.getElementById('packsNotBought').textContent = formatDecimal(Math.floor(stats.packs));

    // Update environmental stats
    document.getElementById('waterSaved').textContent = formatDecimal(Math.floor(stats.waterSaved));
    document.getElementById('treesSaved').textContent = formatDecimal(stats.treesSaved, 2);

    // Update next milestone progress
    updateNextMilestoneProgress(stats);

    // Update progress visualizations
    updateProgressVisuals(stats);

    // Update comparison stats
    updateComparisonStats(stats);

    // Update health milestones
    updateHealthMilestones(stats);

    // Check for milestone notifications
    const currentMilestone = findCurrentMilestone(getMilestoneAccounts(stats).accounts);
    if (currentMilestone) {
        checkMilestoneNotifications(currentMilestone);
    }

    // Update achievements
    updateAchievements(stats);

    // Update chart
    updateChart(stats);

    // Update milestone timeline (only if statistics tab, to save performance)
    if (document.querySelector('[data-tab="statistics"]').classList.contains('active')) {
        updateHealthScore(stats);
        updateMilestoneTimeline(stats);
        updateFutureProjection(stats);
    }

    // Update "What's Happening NOW" (only if milestones tab)
    if (document.querySelector('[data-tab="milestones"]').classList.contains('active')) {
        updateHappeningNow(stats);
    }
}

function formatDayCount(count) {
    return count === 1 ? `1 ${t('time.day')}` : t('time.days', { count });
}

// Hinweis-Karte oben in der Übersicht, solange eine Raucherphase offen ist
export function updateSmokingPhaseCard(stats) {
    const card = document.getElementById('smokingPhaseCard');
    if (!card) return;

    const phase = stats.openSmokingPhase;
    card.classList.toggle('phase-hidden', !phase);
    if (!phase) return;

    const smokingDays = Math.floor(phase.days);
    let sinceText;
    if (smokingDays < 1) sinceText = t('smokingPhases.card.sinceToday');
    else if (smokingDays === 1) sinceText = t('smokingPhases.card.sinceOneDay');
    else sinceText = t('smokingPhases.card.sinceDays', { count: smokingDays });

    document.getElementById('smokingPhaseText').textContent = sinceText;
    document.getElementById('smokingPhaseProgress').textContent =
        t('smokingPhases.card.progressKept', { time: formatDayCount(Math.max(0, Math.floor(stats.totalDays))) });
}

// "am Stück" nur, wenn es Raucherphasen gibt (und keine gerade offen ist)
function updateContinuousInfo(stats) {
    const el = document.getElementById('daysContinuous');
    const info = document.getElementById('daysSmokeFreeInfo');
    const show = Boolean(stats.hasSmokingPhases) && !stats.openSmokingPhase;
    if (el) {
        el.classList.toggle('phase-hidden', !show);
        if (show) {
            el.textContent = t('smokingPhases.continuous', { time: formatDayCount(Math.floor(stats.continuousDays)) });
        }
    }
    if (info && stats.hasSmokingPhases) {
        info.textContent = t('smokingPhases.netInfo');
    }
}

export function updateNextMilestoneProgress(stats) {
    const container = document.getElementById('nextMilestoneProgress');
    if (!container) return;

    // Während einer offenen Raucherphase ausgeblendet
    const { accounts, openPhase } = getMilestoneAccounts(stats);
    const card = container.closest('.card');
    if (card) card.classList.toggle('phase-hidden', Boolean(openPhase));
    if (openPhase) return;

    // Erster Meilenstein, dessen Konto noch nicht voll ist
    let nextMilestone = null;
    for (const milestone of healthMilestones) {
        if (accounts[milestone.id] < milestone.days) {
            nextMilestone = milestone;
            break;
        }
    }

    if (!nextMilestone) {
        // All milestones achieved
        container.innerHTML = `
            <div class="next-milestone-content">
                <div class="next-milestone-icon">🎉</div>
                <div>
                    <div class="next-milestone-title">${t('dashboard.nextMilestone.allComplete')}</div>
                    <div class="next-milestone-desc">${t('dashboard.nextMilestone.allCompleteDesc')}</div>
                </div>
            </div>
        `;
        return;
    }

    // Calculate progress to next milestone
    const account = accounts[nextMilestone.id];
    const progress = (account / nextMilestone.days) * 100;
    const daysRemaining = nextMilestone.days - account;

    let timeRemaining;
    if (daysRemaining < 1) {
        const hoursRemaining = Math.ceil(daysRemaining * 24);
        timeRemaining = t('time.hoursShort', { count: hoursRemaining });
    } else if (daysRemaining < 7) {
        const days = Math.ceil(daysRemaining);
        timeRemaining = days === 1 ? `1 ${t('time.day')}` : t('time.days', { count: days });
    } else if (daysRemaining < 30) {
        const weeks = Math.ceil(daysRemaining / 7);
        timeRemaining = weeks === 1 ? `1 ${t('time.week')}` : t('time.weeks', { count: weeks });
    } else if (daysRemaining < 365) {
        const months = Math.ceil(daysRemaining / 30);
        timeRemaining = months === 1 ? `1 ${t('time.month')}` : t('time.months', { count: months });
    } else {
        const years = Math.floor(daysRemaining / 365);
        timeRemaining = years === 1 ? `1 ${t('time.year')}` : t('time.years', { count: years });
    }

    // Get milestone text from translations (using ID)
    const milestoneId = nextMilestone.id || nextMilestone.title.toLowerCase().replace(/\s+/g, '_');
    const milestoneTitle = t(`milestonesData.${milestoneId}.title`) !== `milestonesData.${milestoneId}.title`
        ? t(`milestonesData.${milestoneId}.title`)
        : nextMilestone.title;
    const milestoneDesc = t(`milestonesData.${milestoneId}.description`) !== `milestonesData.${milestoneId}.description`
        ? t(`milestonesData.${milestoneId}.description`)
        : nextMilestone.description;

    container.innerHTML = `
        <div class="next-milestone-content">
            <div class="next-milestone-icon">${nextMilestone.icon}</div>
            <div class="next-milestone-info">
                <div class="next-milestone-title">${milestoneTitle}</div>
                <div class="next-milestone-desc">${milestoneDesc}</div>
                <div class="next-milestone-time">${t('time.remaining', { time: timeRemaining })}</div>
            </div>
        </div>
        <div class="next-milestone-progress-bar">
            <div class="progress-bar-fill" style="width: ${progress}%"></div>
        </div>
    `;
}

// Rückfall-Wissen passend zur Phase (Hughes 2004, Hughes 2007, García-Rodríguez 2013).
// Das Rückfallrisiko hängt an der aktuellen Abstinenzdauer: Tage am Stück.
export function updateComparisonStats(stats) {
    const container = document.getElementById('comparisonStats');
    if (!container) return;

    const card = container.closest('.card');
    if (card) card.classList.toggle('phase-hidden', Boolean(stats.openSmokingPhase));
    if (stats.openSmokingPhase) return;

    const days = stats.continuousDays !== undefined ? Math.floor(stats.continuousDays) : stats.days;

    let phase;
    if (days < 7) phase = 'week1';
    else if (days < 30) phase = 'month1';
    else if (days < 365) phase = 'year1';
    else phase = 'longTerm';

    container.innerHTML = `
        <div class="comparison-stat">
            <h3>${t(`dashboard.comparison.${phase}.title`)}</h3>
            <p>${t(`dashboard.comparison.${phase}.text`)}</p>
        </div>
    `;
}

/**
 * Letzter erreichter Meilenstein am Anfang der Liste (Konto voll)
 */
function findCurrentMilestone(accounts) {
    let currentMilestone = null;
    for (let i = 0; i < healthMilestones.length; i++) {
        if (accounts[healthMilestones[i].id] >= healthMilestones[i].days) {
            currentMilestone = {
                ...healthMilestones[i],
                index: i
            };
        } else {
            break;
        }
    }
    return currentMilestone;
}
