// Vorbereitungskarte: Countdown bis zum Rauchstopp statt Statistiken
import { userData } from '../config.js';
import { isPreparing, getCountdown } from '../utils/preparation.js';
import { toLocalInputValue } from '../utils/smoking-phases.js';
import { t, getLocale } from '../i18n/i18n.js';

/**
 * Schaltet die Ansicht um und füllt die Karte.
 * @returns {boolean} true, solange der Rauchstopp in der Zukunft liegt
 */
export function updatePreparation(now = new Date()) {
    const preparing = isPreparing(userData.quitDate, now);
    document.body.classList.toggle('prep-mode', preparing);
    if (!preparing) return false;

    const countdown = document.getElementById('preparationCountdown');
    if (countdown) countdown.textContent = formatCountdown(getCountdown(userData.quitDate, now));

    const date = document.getElementById('preparationDate');
    if (date) {
        date.textContent = t('preparation.date', {
            date: new Date(userData.quitDate).toLocaleString(getLocale(), { dateStyle: 'full', timeStyle: 'short' })
        });
    }
    return true;
}

export function initializePreparation({ updateUserData }) {
    const button = document.getElementById('quitNowBtn');
    if (!button) return;

    button.addEventListener('click', async () => {
        if (!confirm(t('preparation.quitNowConfirm'))) return;
        button.disabled = true;
        try {
            // Zählt nicht gegen das Tageslimit: Aufhören darf daran nicht scheitern
            const result = await updateUserData(
                { quit_date: toLocalInputValue(new Date()) },
                { countsTowardLimit: false }
            );
            if (result && result.success) {
                window.location.reload();
                return;
            }
        } catch (error) {
            console.error('Error setting quit date:', error);
            alert(t('settings.saveError', { message: error.message }));
        }
        button.disabled = false;
    });
}

function formatCountdown({ days, hours, minutes }) {
    const parts = [];
    if (days > 0) parts.push(days === 1 ? `1 ${t('time.day')}` : t('time.days', { count: days }));
    if (hours > 0) parts.push(`${hours} ${t(hours === 1 ? 'time.hour' : 'time.hours')}`);
    if (days === 0 && minutes > 0) parts.push(`${minutes} ${t(minutes === 1 ? 'time.minute' : 'time.minutes')}`);
    return parts.join(', ');
}
