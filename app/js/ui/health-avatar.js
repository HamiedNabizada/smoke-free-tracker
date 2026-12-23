import { t } from '../i18n/i18n.js';

import { healthMilestones } from '../data/milestones.js';
import { getMilestoneAccounts, accountsForDays } from '../utils/smoking-phases.js';

// Organ-Bereich im Avatar -> Meilenstein-Bereich in data/milestones.js
const AREAS = {
    lung: 'lung',
    heart: 'heart',
    blood: 'blood',
    skin: 'mind'
};

// Status je Bereich für Tooltips
let currentAreaStatus = {};

function milestoneText(milestone, field) {
    const key = `milestonesData.${milestone.id}.${field}`;
    const translated = t(key);
    return translated !== key ? translated : (milestone[field] || '');
}

/**
 * Zählt je Körperbereich, wie viele belegte Veränderungen schon eingetreten sind.
 * Keine Prozentwerte: Für "x % erholt" gibt es keine Messgröße.
 * @param {number|Object<string, number>} accounts Meilenstein-Konten (id -> Tage) oder rauchfreie Tage ohne Phasen
 */
export function getAreaStatus(accounts, area) {
    const acc = typeof accounts === 'number' ? accountsForDays(accounts).accounts : accounts;
    const items = healthMilestones.filter(m => m.area === area);
    const reachedItems = items.filter(m => acc[m.id] >= m.days);
    return {
        reached: reachedItems.length,
        total: items.length,
        latest: reachedItems.length > 0 ? reachedItems[reachedItems.length - 1] : null,
        next: items.find(m => acc[m.id] < m.days) || null
    };
}

export function updateHealthAvatar(stats) {
    if (!stats || stats.totalDays === undefined) return;

    const { accounts, openPhase } = getMilestoneAccounts(stats);

    // Während einer offenen Raucherphase neutrale Überschrift
    const titleEl = document.getElementById('healthAvatarTitle');
    if (titleEl && openPhase) {
        titleEl.textContent = t('dashboard.healthAvatar.titleDuringPhase');
    }

    const ratios = {};
    for (const [organ, area] of Object.entries(AREAS)) {
        const status = getAreaStatus(accounts, area);
        currentAreaStatus[organ] = status;
        ratios[organ] = status.total > 0 ? status.reached / status.total : 0;

        updateProgressBar(`${organ}RegenBar`, ratios[organ] * 100);

        const valueEl = document.getElementById(`${organ}RegenValue`);
        if (valueEl) {
            valueEl.textContent = t('healthAvatar.status', { reached: status.reached, total: status.total });
        }
    }

    updateOrganColors(ratios.lung, ratios.heart, ratios.blood, ratios.skin);
    initializeTooltips();
}

function tooltipText(organ) {
    const status = currentAreaStatus[organ];
    if (!status) return '';
    if (status.latest) {
        return t('healthAvatar.tooltipLatest', { text: milestoneText(status.latest, 'description') });
    }
    if (status.next) {
        return t('healthAvatar.tooltipNext', { text: milestoneText(status.next, 'description') });
    }
    return '';
}

function initializeTooltips() {
    const tooltip = document.getElementById('healthTooltip');
    if (!tooltip) return;

    // Check if already initialized
    const heart = document.querySelector('.organ-heart');
    if (!heart || heart.dataset.tooltipInitialized) return;

    // Helper to show tooltip
    const showTooltip = (e, text) => {
        tooltip.textContent = text;
        tooltip.classList.remove('hidden');

        const rect = e.target.getBoundingClientRect();
        const containerRect = tooltip.parentElement.getBoundingClientRect();

        tooltip.style.left = `${rect.left - containerRect.left + rect.width / 2}px`;
        tooltip.style.top = `${rect.top - containerRect.top - 40}px`;
        tooltip.style.transform = 'translateX(-50%)';
    };

    const hideTooltip = () => {
        tooltip.classList.add('hidden');
    };

    // Lungs
    const lungs = document.querySelector('.organ-lungs');
    if (lungs) {
        lungs.addEventListener('mouseenter', (e) => {
            showTooltip(e, tooltipText('lung'));
        });
        lungs.addEventListener('mouseleave', hideTooltip);
        lungs.dataset.tooltipInitialized = 'true';
    }

    // Heart (already defined above for check)
    if (heart) {
        heart.addEventListener('mouseenter', (e) => {
            showTooltip(e, tooltipText('heart'));
        });
        heart.addEventListener('mouseleave', hideTooltip);
        heart.dataset.tooltipInitialized = 'true';
    }

    // Blood vessels
    const blood = document.querySelector('.organ-blood');
    if (blood) {
        blood.addEventListener('mouseenter', (e) => {
            showTooltip(e, tooltipText('blood'));
        });
        blood.addEventListener('mouseleave', hideTooltip);
        blood.dataset.tooltipInitialized = 'true';
    }

    // Skin glow
    const skin = document.getElementById('skin-glow');
    if (skin) {
        skin.addEventListener('mouseenter', (e) => {
            showTooltip(e, tooltipText('skin'));
        });
        skin.addEventListener('mouseleave', hideTooltip);
        skin.dataset.tooltipInitialized = 'true';
        skin.style.cursor = 'pointer';
    }
}

function updateProgressBar(barId, percentage) {
    const bar = document.getElementById(barId);
    if (bar) {
        bar.style.width = `${Math.min(percentage, 100)}%`;
    }
}

// Werte jeweils 0..1 = Anteil der eingetretenen Veränderungen im Bereich
function updateOrganColors(lungRegen, heartRegen, bloodRegen, skinRegen) {
    // Update lung colors (gray → pink)
    const lungLeft = document.querySelector('.lung-left');
    const lungRight = document.querySelector('.lung-right');

    if (lungLeft && lungRight) {
        const lungColor = interpolateColor('#95a5a6', '#ffc0cb', lungRegen);
        lungLeft.setAttribute('fill', lungColor);
        lungRight.setAttribute('fill', lungColor);
    }

    // Update heart color intensity (darker red → bright red)
    const heart = document.querySelector('.organ-heart .organ-fill');
    if (heart) {
        const heartColor = interpolateColor('#c0392b', '#ff6b6b', heartRegen);
        heart.setAttribute('fill', heartColor);
    }

    // Update blood vessel opacity
    const vessels = document.querySelectorAll('.vessel');
    vessels.forEach(vessel => {
        const opacity = 0.4 + bloodRegen * 0.4;
        vessel.setAttribute('opacity', opacity.toString());

        // Also change color from dark to bright red
        const vesselColor = interpolateColor('#c0392b', '#e74c3c', bloodRegen);
        vessel.setAttribute('stroke', vesselColor);
    });

    // Update skin glow
    const skinGlow = document.getElementById('skin-glow');
    if (skinGlow) {
        const glowOpacity = 0.2 + skinRegen * 0.4;
        skinGlow.setAttribute('opacity', glowOpacity.toString());

        // Change color from orange to gold
        const glowColor = interpolateColor('#e67e22', '#f1c40f', skinRegen);
        skinGlow.setAttribute('stroke', glowColor);
    }
}

// Helper function to interpolate between two hex colors
function interpolateColor(color1, color2, factor) {
    const c1 = hexToRgb(color1);
    const c2 = hexToRgb(color2);

    const r = Math.round(c1.r + (c2.r - c1.r) * factor);
    const g = Math.round(c1.g + (c2.g - c1.g) * factor);
    const b = Math.round(c1.b + (c2.b - c1.b) * factor);

    return rgbToHex(r, g, b);
}

function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}
