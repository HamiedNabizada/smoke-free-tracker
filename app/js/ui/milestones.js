import { healthMilestones } from '../data/milestones.js';
import { formatTimeRemaining } from './happening-now.js';
import { t, isInitialized } from '../i18n/i18n.js';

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

export function updateHealthMilestones(daysPassed) {
    const container = document.getElementById('healthMilestones');
    container.innerHTML = '';

    healthMilestones.forEach((milestone, index) => {
        const div = document.createElement('div');
        div.className = 'milestone';

        const achieved = daysPassed >= milestone.days;
        const running = !achieved && daysPassed >= (milestone.from ?? milestone.days);
        div.classList.add(achieved ? 'achieved' : running ? 'running' : 'locked');

        let statusText;
        if (achieved) {
            statusText = `✓ ${t('milestonesSection.reached')}`;
        } else if (running) {
            statusText = t('milestonesSection.running');
        } else {
            statusText = t('milestonesSection.timeRemaining', { time: formatTimeRemaining(milestone.days - daysPassed) });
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
                <p class="milestone-source"><a href="quellen.html">${sourceLabel}</a>: ${milestone.source}</p>
            </div>
        `;

        // Add click event to toggle details
        div.addEventListener('click', () => {
            div.classList.toggle('expanded');
        });

        container.appendChild(div);
    });
}
