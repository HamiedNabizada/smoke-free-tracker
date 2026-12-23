import { userData } from '../config.js';
import { generateLotusSVG, getStageProgressInfo, setCurrentScore } from './lotus.js';
import { t, isInitialized, localizedPage } from '../i18n/i18n.js';
import { formatCurrency, formatDecimal } from '../i18n/formatters.js';

// Helper for translation with fallback
function tr(key, fallback, params = {}) {
    if (isInitialized()) {
        const translated = t(key, params);
        if (translated !== key) return translated;
    }
    // Replace params in fallback
    return fallback.replace(/\{(\w+)\}/g, (match, p) => params[p] !== undefined ? params[p] : match);
}


/**
 * Lotus: wächst mit den erreichten Gesundheits-Meilensteinen.
 * Bewusst kein "Gesundheitsscore": Es gibt keine Messgröße für "x % erholt".
 */
export function updateHealthScore(stats) {
    if (stats.milestonesTotal === undefined) return;

    const reached = stats.milestonesReached;
    const total = stats.milestonesTotal;
    const score = total > 0 ? Math.min(99, Math.round((reached / total) * 100)) : 0;
    const label = `${reached}/${total}`;

    setCurrentScore(score, label);

    const lotusContainer = document.getElementById('lotusContainer');
    if (lotusContainer) {
        lotusContainer.innerHTML = generateLotusSVG(score);
    }

    const scoreDisplay = document.getElementById('lotusScore');
    if (scoreDisplay) {
        scoreDisplay.textContent = label;
    }

    const stageInfo = getStageProgressInfo(score);
    const stageNameEl = document.getElementById('lotusStageName');
    const stageProgressEl = document.getElementById('lotusStageProgress');
    const nextStageEl = document.getElementById('lotusNextStage');

    if (stageNameEl) {
        stageNameEl.textContent = tr('statistics.lotus.stageFormat', '{name} (Stufe {current}/{total})', {
            name: stageInfo.stageName,
            current: stageInfo.stageIndex,
            total: stageInfo.totalStages
        });
    }
    if (stageProgressEl) {
        stageProgressEl.textContent = stageInfo.description;
    }
    if (nextStageEl) {
        nextStageEl.textContent = stageInfo.nextStage;
    }

    const detailsContainer = document.getElementById('healthScoreDetails');
    if (detailsContainer) {
        const explanation = tr('statistics.lotus.explanation', 'Die Lotus wächst mit jeder belegten Veränderung in deinem Körper, die du erreicht hast. Sie ist eine Motivationshilfe und keine medizinische Messung.');
        const viewSources = tr('statistics.healthScore.viewSources', 'Quellen einsehen');
        detailsContainer.innerHTML = `
            <div class="health-score-explanation">${explanation}</div>
            <div class="health-score-source">
                <a href="${localizedPage('quellen.html')}">${viewSources}</a>
            </div>
        `;
    }
}

export function updateMilestoneTimeline(stats) {
    const container = document.getElementById('milestoneTimeline');
    if (!container) return;

    container.innerHTML = '';

    // Select key milestones for timeline
    const keyMilestones = [
        { days: 1, icon: '🌱', title: tr('statistics.timeline.1d', '1 Tag') },
        { days: 3, icon: '🔥', title: tr('statistics.timeline.3d', '3 Tage') },
        { days: 7, icon: '⭐', title: tr('statistics.timeline.1w', '1 Woche') },
        { days: 14, icon: '💎', title: tr('statistics.timeline.2w', '2 Wochen') },
        { days: 30, icon: '🏅', title: tr('statistics.timeline.1m', '1 Monat') },
        { days: 90, icon: '🎗️', title: tr('statistics.timeline.3m', '3 Monate') },
        { days: 180, icon: '🎊', title: tr('statistics.timeline.6m', '6 Monate') },
        { days: 365, icon: '❤️', title: tr('statistics.timeline.1y', '1 Jahr') },
        { days: 730, icon: '🏆', title: tr('statistics.timeline.2y', '2 Jahre') },
        { days: 1825, icon: '🥉', title: tr('statistics.timeline.5y', '5 Jahre') },
        { days: 3650, icon: '👑', title: tr('statistics.timeline.10y', '10 Jahre') }
    ];

    const stillText = tr('statistics.timeline.still', 'Noch');
    const daysText = tr('statistics.timeline.days', 'Tage');

    const timelineHTML = keyMilestones.map((milestone, index) => {
        const achieved = stats.days >= milestone.days;
        const isCurrent = !achieved && (index === 0 || stats.days >= keyMilestones[index - 1].days);

        let statusClass = achieved ? 'achieved' : isCurrent ? 'current' : 'future';
        let statusIcon = achieved ? '✓' : isCurrent ? '→' : '';

        return `
            <div class="timeline-item ${statusClass}">
                <div class="timeline-marker">
                    <div class="timeline-icon">${milestone.icon}</div>
                    <div class="timeline-status">${statusIcon}</div>
                </div>
                <div class="timeline-content">
                    <div class="timeline-title">${milestone.title}</div>
                    ${!achieved && isCurrent ? `<div class="timeline-progress">${stillText} ${Math.ceil(milestone.days - stats.days)} ${daysText}</div>` : ''}
                </div>
                ${index < keyMilestones.length - 1 ? '<div class="timeline-connector"></div>' : ''}
            </div>
        `;
    }).join('');

    container.innerHTML = timelineHTML;
}

export function updateFutureProjection(stats) {
    const container = document.getElementById('futureProjection');
    if (!container) return;

    container.innerHTML = '';

    // Calculate projections for different time periods
    const projections = [
        { label: tr('statistics.projection.in1m', 'In 1 Monat'), days: 30 },
        { label: tr('statistics.projection.in3m', 'In 3 Monaten'), days: 90 },
        { label: tr('statistics.projection.in6m', 'In 6 Monaten'), days: 180 },
        { label: tr('statistics.projection.in1y', 'In 1 Jahr'), days: 365 }
    ];

    const savedLabel = tr('statistics.projection.saved', 'gespart');
    const avoidedLabel = tr('statistics.projection.avoided', 'vermieden');
    const lifeGainedLabel = tr('statistics.projection.lifeGained', 'Leben gewonnen');

    const projectionsHTML = projections.map(projection => {
        const futureDays = stats.days + projection.days;
        const futureCigarettes = Math.floor(futureDays * userData.cigarettesPerDay);
        const pricePerCigarette = userData.pricePerPack / userData.cigarettesPerPack;
        const futureMoney = futureCigarettes * pricePerCigarette;
        const futureLifeHours = Math.floor((futureCigarettes * 20) / 60);
        const futureLifeDays = Math.floor(futureLifeHours / 24);

        return `
            <div class="projection-item">
                <div class="projection-header">${projection.label}</div>
                <div class="projection-stats">
                    <div class="projection-stat">
                        <span class="projection-icon">💰</span>
                        <span class="projection-value">${formatCurrency(futureMoney, 0)}</span>
                        <span class="projection-label">${savedLabel}</span>
                    </div>
                    <div class="projection-stat">
                        <span class="projection-icon">🚬</span>
                        <span class="projection-value">${formatDecimal(futureCigarettes)}</span>
                        <span class="projection-label">${avoidedLabel}</span>
                    </div>
                    <div class="projection-stat">
                        <span class="projection-icon">⏳</span>
                        <span class="projection-value">${futureLifeDays}d</span>
                        <span class="projection-label">${lifeGainedLabel}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = projectionsHTML;
}
