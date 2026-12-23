// Raucherphasen: Liste in den Einstellungen und "Ich bin wieder rauchfrei" auf der Übersicht.
// Rechnung in utils/smoking-phases.js.
import { t, getLocale } from '../i18n/i18n.js';
import { userData } from '../config.js';
import { sortPhases, validatePhases, endOpenPhase } from '../utils/smoking-phases.js';

const DAY_MS = 24 * 60 * 60 * 1000;

let api = null;          // { getUserData, updateUserData }
let quitDate = null;
let phases = [];

function formatDate(value) {
    const locale = getLocale() === 'en' ? 'en-US' : 'de-DE';
    return new Date(value).toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDuration(startMs, endMs) {
    const days = (endMs - startMs) / DAY_MS;
    if (days < 1) return t('smokingPhases.list.lessThanOneDay');
    const count = Math.round(days);
    return count === 1 ? `1 ${t('time.day')}` : t('time.days', { count });
}

/**
 * Speichert die Phasenliste. Bei Erfolg Hinweis und Neuladen, sonst false
 * (Demo-Modus und Tageslimit melden sich in updateUserData selbst).
 */
async function savePhases(newPhases, options = {}) {
    try {
        const result = await api.updateUserData({ smoking_phases: sortPhases(newPhases) }, options);
        if (!result || !result.success) return false;
        alert(t('smokingPhases.settings.saved'));
        window.location.reload();
        return true;
    } catch (error) {
        console.error('[SmokingPhases] Save error:', error);
        alert(t('settings.saveError', { message: error.message }));
        return false;
    }
}

// Beenden zählt nicht gegen das Tageslimit, sonst könnte man nach dem Limit nicht mehr aufhören
async function endPhase(button) {
    if (button) button.disabled = true;
    const saved = await savePhases(endOpenPhase(phases), { countsTowardLimit: false });
    if (!saved && button) button.disabled = false;
}

async function deletePhase(index, button) {
    if (!confirm(t('smokingPhases.settings.confirmDelete'))) return;
    button.disabled = true;
    const saved = await savePhases(phases.filter((_, i) => i !== index));
    if (!saved) button.disabled = false;
}

export function renderSmokingPhaseList(container = document.getElementById('smokingPhasesList')) {
    if (!container) return;
    container.innerHTML = '';

    if (phases.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'smoking-phases-empty';
        empty.textContent = t('smokingPhases.settings.empty');
        container.appendChild(empty);
        return;
    }

    phases.forEach((phase, index) => {
        const startMs = new Date(phase.start).getTime();
        const endMs = phase.end ? new Date(phase.end).getTime() : Date.now();

        const li = document.createElement('li');
        li.className = 'smoking-phase-item' + (phase.end ? '' : ' open');

        const text = document.createElement('div');
        text.className = 'smoking-phase-dates';
        text.textContent = phase.end
            ? t('smokingPhases.list.closed', { start: formatDate(phase.start), end: formatDate(phase.end) })
            : t('smokingPhases.list.open', { start: formatDate(phase.start) });

        const duration = document.createElement('div');
        duration.className = 'smoking-phase-duration';
        duration.textContent = formatDuration(startMs, endMs);

        const actions = document.createElement('div');
        actions.className = 'smoking-phase-actions';

        if (!phase.end) {
            const endBtn = document.createElement('button');
            endBtn.type = 'button';
            endBtn.className = 'smoking-phase-btn end';
            endBtn.textContent = t('smokingPhases.settings.end');
            endBtn.addEventListener('click', () => endPhase(endBtn));
            actions.appendChild(endBtn);
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'smoking-phase-btn delete';
        deleteBtn.textContent = t('smokingPhases.settings.delete');
        deleteBtn.addEventListener('click', () => deletePhase(index, deleteBtn));
        actions.appendChild(deleteBtn);

        const info = document.createElement('div');
        info.className = 'smoking-phase-info';
        info.append(text, duration);
        li.append(info, actions);
        container.appendChild(li);
    });
}

/**
 * Aktuelle Daten aus dem User-Dokument übernehmen (beim Öffnen der Einstellungen).
 */
export function setSmokingPhaseData(userDoc) {
    quitDate = userDoc?.quit_date ?? userData.quitDate;
    phases = sortPhases(userDoc?.smoking_phases ?? userData.smokingPhases ?? []);
    renderSmokingPhaseList();
    hideForm();
}

function showError(key) {
    const el = document.getElementById('smokingPhaseError');
    if (!el) return;
    el.textContent = key ? t(`smokingPhases.errors.${key}`) : '';
    el.classList.toggle('phase-hidden', !key);
}

function hideForm() {
    const form = document.getElementById('smokingPhaseForm');
    const addBtn = document.getElementById('addSmokingPhaseBtn');
    if (form) {
        form.reset();
        form.classList.add('phase-hidden');
        document.getElementById('smokingPhaseEnd').disabled = false;
    }
    if (addBtn) addBtn.classList.remove('phase-hidden');
    showError(null);
}

async function handleFormSubmit(e) {
    e.preventDefault();
    const start = document.getElementById('smokingPhaseStart').value;
    const stillSmoking = document.getElementById('smokingPhaseOpen').checked;
    const end = stillSmoking ? null : document.getElementById('smokingPhaseEnd').value;

    if (!start) return showError('invalidDate');
    if (!stillSmoking && !end) return showError('missingEnd');

    const candidate = sortPhases([...phases, { start, end }]);
    const error = validatePhases(candidate, quitDate);
    if (error) return showError(error);
    showError(null);

    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    const saved = await savePhases(candidate);
    if (!saved) submitBtn.disabled = false;
}

export function initializeSmokingPhases({ getUserData, updateUserData }) {
    api = { getUserData, updateUserData };
    phases = sortPhases(userData.smokingPhases);
    quitDate = userData.quitDate;

    // Übersicht: offene Phase beenden
    const endBtn = document.getElementById('endSmokingPhaseBtn');
    if (endBtn) {
        endBtn.addEventListener('click', async () => {
            try {
                setSmokingPhaseData(await getUserData());
            } catch (error) {
                console.error('[SmokingPhases] Could not refresh user data:', error);
            }
            await endPhase(endBtn);
        });
    }

    // Einstellungen: Phase nachtragen
    const addBtn = document.getElementById('addSmokingPhaseBtn');
    const form = document.getElementById('smokingPhaseForm');
    if (addBtn && form) {
        addBtn.addEventListener('click', () => {
            form.classList.remove('phase-hidden');
            addBtn.classList.add('phase-hidden');
        });
        document.getElementById('cancelSmokingPhaseBtn')?.addEventListener('click', hideForm);
        document.getElementById('smokingPhaseOpen')?.addEventListener('change', (e) => {
            const endInput = document.getElementById('smokingPhaseEnd');
            endInput.disabled = e.target.checked;
            if (e.target.checked) endInput.value = '';
        });
        form.addEventListener('submit', handleFormSubmit);
    }
}
