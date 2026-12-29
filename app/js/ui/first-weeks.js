// Tageskarte in den ersten zwei Wochen: was typisch ist und was hilft
import { firstWeekSources, getFirstWeeksDay } from '../data/first-weeks.js';
import { computeTimeline } from '../utils/smoking-phases.js';
import { userData } from '../config.js';
import { t } from '../i18n/i18n.js';

export function updateFirstWeeks(now = new Date()) {
    const card = document.getElementById('firstWeeksCard');
    if (!card) return;

    const { continuousMs } = computeTimeline(userData.quitDate, userData.smokingPhases, now, []);
    const day = getFirstWeeksDay(continuousMs);
    card.classList.toggle('phase-hidden', !day);
    if (!day) return;

    document.getElementById('firstWeeksDay').textContent = t('firstWeeks.day', { day });
    document.getElementById('firstWeeksTitle').textContent = t(`firstWeeks.day${day}.title`);
    document.getElementById('firstWeeksText').textContent = t(`firstWeeks.day${day}.text`);
    document.getElementById('firstWeeksTip').textContent = t(`firstWeeks.day${day}.tip`);
    document.getElementById('firstWeeksSource').textContent = t('firstWeeks.source', { source: firstWeekSources[day - 1] });
}
