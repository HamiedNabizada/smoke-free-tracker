import { healthMilestones } from '../data/milestones.js';
import { formatTimeRemaining } from './happening-now.js';
import { t, isInitialized, localizedPage } from '../i18n/i18n.js';
import { getMilestoneAccounts, getMilestoneState } from '../utils/smoking-phases.js';

// Get milestone text with i18n fallback
function getMilestoneText(milestone, field) {
    if (isInitialized()) {
        const translated = t(`milestonesData.${milestone.id}.${field}`);
        // Check if translation was found (not returning the key)
        if (translated !== `milestonesData.${milestone.id}.${field}`) {
            return translated;
        }
    }
    return milestone[field] || '';
}

// "Kommt in X Tagen zurück" (X = m.days - konto)
function returningText(remainingDays) {
    const days = Math.ceil(remainingDays);
    if (remainingDays < 1) return t('milestonesSection.returningSoon');
    if (days === 1) return t('milestonesSection.returningInOneDay');
    return t('milestonesSection.returningInDays', { count: days });
}

// stats: Ergebnis von calculateStats() (oder { totalDays } ohne Raucherphasen)
export function updateHealthMilestones(stats) {
    const container = document.getElementById('healthMilestones');
    container.innerHTML = '';

    const { accounts, everReached, openPhase } = getMilestoneAccounts(stats);

    healthMilestones.forEach((milestone, index) => {
        const div = document.createElement('div');
        div.className = 'milestone';

        const account = accounts[milestone.id];
        const state = getMilestoneState(milestone, account, everReached[milestone.id]);
        div.classList.add(state);

        let statusText;
        if (state === 'achieved') {
            statusText = `✓ ${t('milestonesSection.reached')}`;
        } else if (state === 'returning') {
            // Während einer offenen Phase würde X täglich wachsen: dann ohne Zahl
            statusText = openPhase ? t('milestonesSection.returningAfterPhase') : returningText(milestone.days - account);
        } else if (state === 'running') {
            statusText = openPhase ? t('milestonesSection.pausedDuringPhase') : t('milestonesSection.running');
        } else {
            statusText = t('milestonesSection.timeRemaining', { time: formatTimeRemaining(milestone.days - account) });
        }

        const title = getMilestoneText(milestone, 'title');
        const description = getMilestoneText(milestone, 'description');
        const detailedInfo = getMilestoneText(milestone, 'detailedInfo');
        const sourceLabel = t('milestonesSection.source');

        div.innerHTML = `
            <div class="milestone-header">
                <div class="milestone-icon">${milestone.icon}</div>
                <div class="milestone-content">
                    <div class="milestone-title">${title}</div>
                    <div class="milestone-description">${description}</div>
                </div>
                <div class="milestone-time">${statusText}</div>
                <div class="milestone-expand-icon">ℹ️</div>
            </div>
            <div class="milestone-details">
                <p>${detailedInfo}</p>
                <p class="milestone-source"><a href="${localizedPage('quellen.html')}">${sourceLabel}</a>: ${milestone.source}</p>
            </div>
        `;

        // Add click event to toggle details
        div.addEventListener('click', () => {
            div.classList.toggle('expanded');
        });

        container.appendChild(div);
    });
}
